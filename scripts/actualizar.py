#!/usr/bin/env python3
"""Actualiza los datos de Music Radar. Solo usa la biblioteca estándar de Python.

Cada ejecución:
  1. lee el Top 200 diario de Spotify de cada país en kworb.net;
  2. busca portada, álbum, género y audio de las canciones nuevas en iTunes y Deezer;
  3. busca el país de los artistas nuevos en MusicBrainz, por su identificador exacto de Spotify;
  4. guarda el ranking del día y el de la semana, el historial y la copia de Apple Music;
  5. guarda el ranking de Apple Music en China, donde no hay Spotify;
  6. pide a Deezer las canciones más populares de los subgéneros de metal;
  7. guarda lo más comprado en iTunes con las etiquetas Anime y Videojuegos;
  8. anota las reproducciones del día y suma las de cada mes natural.

Si una fuente falla, se conserva lo último que se guardó. Nunca se rellenan datos inventados.
"""
import argparse
import datetime as dt
import html
import json
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

PAISES = ["jp", "kr", "fi", "pe", "id", "ph", "br", "ar", "mx"]
PAISES_APPLE = ["cn"]     # Spotify no funciona allí: su ranking es el Top 100 de Apple Music
DATOS = Path(__file__).resolve().parent.parent / "datos"
DIAS_HISTORIAL = 60
DIAS_TOLERADOS = 2  # días que pueden faltar en un mes para comparar con él
DIAS_MARGEN = 2     # diferencia admitida entre el lanzamiento y la primera aparición en una lista
SUBGENEROS = {"power-metal": "power metal", "gothic-metal": "gothic metal", "symphonic-metal": "symphonic metal", "heavy-metal": "heavy metal"}
ETIQUETAS_ITUNES = {"anime": 29, "videojuegos": 100032}   # géneros oficiales de iTunes: Anime, y Bandas sonoras > Videojuegos
TIENDAS_ITUNES = ["pe", "mx", "ar", "br", "fi", "id", "ph", "jp"]   # en Corea y China iTunes no publica ventas. El título sale de la primera
POR_ARTISTA = 3           # canciones de cada artista en la lista de un subgénero
REPETIDA = re.compile(r"\b(live|en vivo|ao vivo|remaster\w*|re-?issue|anniversary|instrumental|karaoke|demos?|acoustic|orchestral|remix\w*)\b", re.I)
REINTENTO_DIAS = 4        # cada cuánto se vuelve a buscar lo que no se encontró
PAUSA_ITUNES = 3.2        # iTunes admite unas 20 búsquedas por minuto
AGENTE = "jpop-radar/2.0"


# ───────────── Utilidades ─────────────
def leer(ruta, defecto):
    ruta = DATOS / ruta
    return json.loads(ruta.read_text("utf-8")) if ruta.exists() else defecto


def guardar(ruta, dato, compacto=True):
    ruta = DATOS / ruta
    ruta.parent.mkdir(parents=True, exist_ok=True)
    forma = {"separators": (",", ":")} if compacto else {"indent": 2}
    temporal = ruta.with_suffix(".tmp")
    temporal.write_text(json.dumps(dato, ensure_ascii=False, **forma) + "\n", "utf-8")
    temporal.replace(ruta)


def pedir(url, intentos=3, espera=2):
    for i in range(intentos):
        try:
            peticion = urllib.request.Request(url, headers={"User-Agent": AGENTE})
            with urllib.request.urlopen(peticion, timeout=25) as r:
                return r.read().decode("utf-8")
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if i == intentos - 1 or getattr(e, "code", 0) == 404:
                raise
            time.sleep(espera * 2 ** i)


def pedir_json(url, **k):
    return json.loads(pedir(url, **k))


def norm(s):
    s = unicodedata.normalize("NFD", unicodedata.normalize("NFKC", s or "").lower())
    s = "".join(c for c in s if not "\u0300" <= c <= "\u036f")
    return re.sub(r"[\W_]+", " ", unicodedata.normalize("NFC", s)).strip()


def base(titulo):
    """Título sin paréntesis ni añadidos como « - Remastered»."""
    return norm(re.sub(r"\s*[(\[（].*?[)\]）]|\s+-\s+.*$", "", titulo)) or norm(titulo)


def parecido(a, b):
    a, b = norm(a), norm(b)
    return bool(a and b) and (a == b or (min(len(a), len(b)) >= 3 and (a in b or b in a)))


def hace_poco(fecha):
    return bool(fecha) and (dt.date.today() - dt.date.fromisoformat(fecha)).days < REINTENTO_DIAS


# ───────────── 1. Ranking ─────────────
def leer_kworb(pagina, semanal=False):
    """Convierte la página de kworb.net en (día, canciones). Falla si el formato no es el esperado.
    En el ranking semanal, «dias» son semanas y no existe la columna de 7 días."""
    dia = re.search(r"(\d{4})/(\d\d)/(\d\d)", pagina[:pagina.index("<table")])
    if not dia:
        raise ValueError("kworb.net: no aparece la fecha")
    numero = lambda s: int(re.sub(r"[^\d]", "", s) or 0)
    canciones = []
    for fila in re.findall(r"<tr[^>]*>(.*?)</tr>", pagina[pagina.index("<tbody"):], re.S):
        td = [html.unescape(re.sub("<[^>]+>", "", x)).strip() for x in re.findall(r"<td[^>]*>(.*?)</td>", fila, re.S)]
        enlaces = re.findall(r'<a href="\.\./(artist|track)/(\w+)\.html">(.*?)</a>', fila)
        artistas = [[i, html.unescape(n)] for tipo, i, n in enlaces if tipo == "artist"]
        pista = next(((i, html.unescape(n)) for tipo, i, n in enlaces if tipo == "track"), None)
        if len(td) < (9 if semanal else 11) or not artistas or not pista:
            continue
        cambio = td[1]
        canciones.append({
            "n": int(td[0]), "sp": pista[0], "titulo": pista[1], "artistas": artistas,
            "cambio": "new" if cambio == "NEW" else "re" if cambio == "RE" else int(cambio) if re.fullmatch(r"[+-]\d+", cambio) else 0,
            "dias": numero(td[3]), "mejor": numero(td[4]), "oyes": numero(td[6]), "semana": 0 if semanal else numero(td[8]),
        })
    if len(canciones) < 150 or [c["n"] for c in canciones] != list(range(1, len(canciones) + 1)):
        raise ValueError(f"kworb.net: ranking incompleto ({len(canciones)} filas)")
    return "-".join(dia.groups()), canciones


# ───────────── 2. Portada, álbum, género y audio ─────────────
class Itunes:
    """Búsquedas espaciadas. Si Apple limita las peticiones, se deja para el día siguiente."""
    def __init__(self, maximo):
        self.quedan, self.ultima, self.fallos = maximo, 0, 0

    def buscar(self, cc, cancion):
        if self.quedan <= 0 or self.fallos >= 5:
            return None
        self.quedan -= 1
        time.sleep(max(0, self.ultima + PAUSA_ITUNES - time.time()))
        self.ultima = time.time()
        artista, titulo = cancion["artistas"][0][1], cancion["titulo"]
        q = urllib.parse.urlencode({"media": "music", "entity": "song", "limit": 25, "country": cc, "term": f"{base(titulo)} {artista}"})
        try:
            lista = pedir_json("https://itunes.apple.com/search?" + q, intentos=1).get("results", [])
            self.fallos = 0
        except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError):
            self.fallos += 1
            time.sleep(20 * self.fallos)      # Apple corta unos segundos cuando hay demasiadas
            return None
        validas = [y for y in lista if y.get("trackId") and parecido(y.get("artistName"), artista) and base(y.get("trackName", "")) == base(titulo)]
        validas.sort(key=lambda y: (norm(y["trackName"]) == norm(titulo), bool(y.get("previewUrl"))), reverse=True)
        if not validas:
            return {}
        y = validas[0]
        return {"apple": str(y["trackId"]), "album": y.get("collectionName", ""), "cover": y.get("artworkUrl100", ""), "preview": y.get("previewUrl", ""),
                "primary": y.get("primaryGenreName", ""), "release": (y.get("releaseDate") or "")[:10], "url": y.get("trackViewUrl", "")}


def deezer(ruta):
    d = pedir_json("https://api.deezer.com/" + ruta)
    if d.get("error", {}).get("code") == 4:      # cuota: 50 peticiones cada 5 segundos
        time.sleep(5)
        d = pedir_json("https://api.deezer.com/" + ruta)
    if "error" in d:
        raise ValueError(d["error"].get("message", "error de Deezer"))
    return d


def buscar_deezer(cancion):
    artista, titulo = cancion["artistas"][0][1], cancion["titulo"]
    lista = deezer("search?limit=25&q=" + urllib.parse.quote(f"{artista} {base(titulo)}")).get("data", [])
    validas = [y for y in lista if norm(y["artist"]["name"]) == norm(artista) and base(y["title"]) == base(titulo)]
    validas.sort(key=lambda y: (norm(y["title"]) == norm(titulo), bool(y.get("preview"))), reverse=True)
    if not validas:
        return {}
    y = validas[0]
    album = deezer(f"album/{y['album']['id']}")
    return {"id": str(y["id"]), "aid": str(y["artist"]["id"]), "album": y["album"]["title"], "alb": y["album"]["id"],
            "cover": (y["album"].get("cover_big") or "").replace("500x500", "400x400"), "prev": int(bool(y.get("preview"))),
            "genres": [[g["id"], g["name"]] for g in album.get("genres", {}).get("data", [])], "release": album.get("release_date", "")}


def completar_canciones(listas, catalogo, itunes):
    """Primero las que más se ven: locales y Top 50. Cada canción se busca una sola vez."""
    pendientes = {}
    for cc, r in listas:
        for c in r["canciones"]:
            m = catalogo.get(c["sp"])
            if m is None or (not m.get("cover") and not hace_poco(m.get("visto"))):
                orden = (not (c["local"] or c["n"] <= 50), c["n"])
                if c["sp"] not in pendientes or orden < pendientes[c["sp"]][0]:
                    pendientes[c["sp"]] = (orden, cc, c)
    hoy = dt.date.today().isoformat()
    for _, cc, c in sorted(pendientes.values(), key=lambda x: x[0]):
        meta = fallo = None
        # iTunes describe mejor el género de la música japonesa y coreana; en el resto basta Deezer.
        for fuente in (["itunes", "deezer"] if cc in ("jp", "kr") else ["deezer", "itunes"]):
            try:
                meta = itunes.buscar(cc, c) if fuente == "itunes" else buscar_deezer(c)
            except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError):
                meta = None
            if meta:
                break
            fallo = fallo or meta is None
        if meta:
            catalogo[c["sp"]] = {**meta, "visto": hoy}
        elif not fallo:
            catalogo[c["sp"]] = {"visto": hoy}
    return len(pendientes)


# ───────────── 3. Origen de los artistas ─────────────
def completar_artistas(listas, artistas):
    faltan = {}
    for _, r in listas:
        for c in r["canciones"]:
            i, nombre = c["artistas"][0]
            a = artistas.get(i)
            if a is None or (not a["paises"] and not hace_poco(a.get("visto"))):
                faltan[i] = nombre
    ids, hoy = list(faltan), dt.date.today().isoformat()
    for k in range(0, len(ids), 80):
        lote = ids[k:k + 80]
        q = "&".join("resource=" + urllib.parse.quote(f"https://open.spotify.com/artist/{i}", safe="") for i in lote)
        try:
            d = pedir_json("https://musicbrainz.org/ws/2/url?fmt=json&inc=artist-rels&" + q, intentos=5)
        except urllib.error.HTTPError as e:
            if e.code != 404:
                raise
            d = {}
        halladas = {}
        for u in d.get("urls") or ([d] if d.get("resource") else []):
            for rel in u.get("relations", []):
                pais = (rel.get("artist") or {}).get("country") or ""
                if re.fullmatch(r"[A-WYZ][A-Z]", pais):
                    halladas.setdefault(u["resource"].rsplit("/", 1)[-1], []).append(pais)
        for i in lote:
            artistas[i] = {"nombre": faltan[i], "paises": sorted(set(halladas.get(i, []))), "visto": hoy}
        time.sleep(1.2)
    return len(ids)


def origen(cancion, artistas, correcciones):
    i = cancion["artistas"][0][0]
    if i in correcciones:
        return correcciones[i]["paises"]
    return artistas.get(i, {}).get("paises", [])


# ───────────── 4. Apple Music ─────────────
def actualizar_apple(cc):
    f = pedir_json(f"https://rss.marketingtools.apple.com/api/v2/{cc}/music/most-played/50/songs.json")["feed"]
    if len(f.get("results", [])) < 25 or f.get("country") != cc:
        raise ValueError("ranking incompleto")
    campos = ("id", "name", "artistName", "artistId", "releaseDate", "artworkUrl100", "url")
    guardar(f"apple/{cc}.json", {"updated": f["updated"], "country": cc, "results": [
        {**{k: r[k] for k in campos if r.get(k)}, "genres": [{"genreId": g["genreId"], "name": g["name"]} for g in r.get("genres", [])]} for r in f["results"]]})


def origen_apple(ids, artistas, nombres):
    """País de los artistas por su identificador exacto de Apple Music en MusicBrainz, que puede estar anotado en cualquier tienda."""
    faltan = [i for i in ids if "a" + i not in artistas or (not artistas["a" + i]["paises"] and not hace_poco(artistas["a" + i].get("visto")))]
    enlaces = [f"https://music.apple.com/{t}/artist/{i}" for i in faltan for t in ("us", "cn", "tw", "hk", "sg", "my", "jp", "gb")]
    halladas = {}
    for k in range(0, len(enlaces), 80):
        q = "&".join("resource=" + urllib.parse.quote(u, safe="") for u in enlaces[k:k + 80])
        try:
            d = pedir_json("https://musicbrainz.org/ws/2/url?fmt=json&inc=artist-rels&" + q, intentos=5)
        except urllib.error.HTTPError as e:
            if e.code != 404:
                raise
            d = {}
        for u in d.get("urls") or ([d] if d.get("resource") else []):
            for rel in u.get("relations", []):
                pais = (rel.get("artist") or {}).get("country") or ""
                if re.fullmatch(r"[A-WYZ][A-Z]", pais):
                    halladas.setdefault(u["resource"].rsplit("/", 1)[-1], set()).add(pais)
        time.sleep(1.2)
    for i in faltan:
        artistas["a" + i] = {"nombre": nombres[i], "paises": sorted(halladas.get(i, [])), "visto": dt.date.today().isoformat()}


def ranking_apple(cc, artistas, correcciones):
    """Top 100 de Apple Music, con el mismo formato que los demás. Apple no publica reproducciones, récord ni días en
    lista, así que esos campos no existen. El movimiento sale del ranking que se guardó aquí el día anterior."""
    f = pedir_json(f"https://rss.marketingtools.apple.com/api/v2/{cc}/music/most-played/100/songs.json")["feed"]
    lista = f.get("results", [])
    if len(lista) < 80 or f.get("country") != cc:
        raise ValueError("ranking incompleto")
    dia = dt.datetime.strptime(f["updated"], "%a, %d %b %Y %H:%M:%S %z").astimezone(dt.timezone.utc).date()
    fichas = {}
    try:
        d = pedir_json(f"https://itunes.apple.com/lookup?entity=song&country={cc}&id=" + ",".join(r["id"] for r in lista))
        fichas = {str(y["trackId"]): y for y in d.get("results", []) if y.get("trackId")}
    except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError) as e:
        print("Álbumes de China no disponibles:", e)
    nombres = {r["artistId"]: r["artistName"] for r in lista if r.get("artistId")}
    try:
        origen_apple(list(nombres), artistas, nombres)
    except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError) as e:
        print("Orígenes de China no disponibles:", e)
    historial = leer(f"historial/{cc}.json", {})
    ayer = historial.get((dia - dt.timedelta(days=1)).isoformat())
    antes = {i for d, ids in historial.items() if d < dia.isoformat() for i in ids}
    tracks = []
    for n, r in enumerate(lista, 1):
        clave, ficha = "a" + r["id"], fichas.get(r["id"], {})
        artista = "a" + r.get("artistId", "")
        c = {"artistas": [[artista, r["artistName"]]]}
        cambio = None if ayer is None else ayer.index(clave) + 1 - n if clave in ayer else "re" if clave in antes else "new"
        tracks.append({"nat": n, "apple": r["id"], "title": r["name"], "artists": c["artistas"], "delta": cambio, "origin": origen(c, artistas, correcciones),
                       "album": ficha.get("collectionName", ""), "cover": r.get("artworkUrl100", ""), "preview": ficha.get("previewUrl", ""),
                       "genres": [[int(g["genreId"]), g["name"]] for g in r.get("genres", []) if g["genreId"] != "34"],
                       "release": r.get("releaseDate", ""), "url": r["url"]})
    guardar(f"ranking/{cc}.json", {"dia": dia.isoformat(), "fuente": "apple", "tracks": tracks})
    historial[dia.isoformat()] = ["a" + r["id"] for r in lista]
    guardar(f"historial/{cc}.json", dict(sorted(historial.items())[-DIAS_HISTORIAL:]))
    print(f"{cc}: {dia}, {len(tracks)} canciones de Apple Music, {sum(bool(t['origin']) for t in tracks)} con origen")


# ───────────── 5. Semana y mes ─────────────
def anotar_primera(rankings, semanales, catalogo):
    """Anota la fecha más tardía en que cada canción pudo entrar por primera vez en una lista. Si la fecha de
    lanzamiento es posterior, corresponde a una reedición o a un álbum, y no se publica."""
    for grupo, paso in ((rankings, 1), (semanales, 7)):
        for r in grupo.values():
            for c in r["canciones"]:
                entrada = (dt.date.fromisoformat(r["dia"]) - dt.timedelta(days=paso * max(c["dias"] - 1, 0))).isoformat()
                m = catalogo.setdefault(c["sp"], {})
                m["primera"] = min(m.get("primera", entrada), entrada)


def lanzamiento(m):
    fecha, primera = m.get("release", ""), m.get("primera")
    if len(fecha) != 10 or not primera:
        return fecha
    margen = dt.date.fromisoformat(primera) + dt.timedelta(days=DIAS_MARGEN)
    return fecha if fecha <= margen.isoformat() else ""


def fila(c, catalogo, **extra):
    m = catalogo.get(c["sp"], {})
    m = {**m, "release": lanzamiento(m)}
    return {"nat": c["n"], "sp": c["sp"], "title": c["titulo"], "artists": c["artistas"], **extra, "streams": c["oyes"], "origin": c["origen"],
            **{k: v for k, v in m.items() if k not in ("visto", "primera") and v}}


def anotar_dia(cc, dia, canciones):
    """Guarda las reproducciones de un día. La fuente solo enseña el último, así que un día sin anotar se pierde."""
    ruta = f"dias/{cc}/{dia[:7]}.json"
    m = leer(ruta, {"dias": {}, "canciones": {}})
    m["dias"][dia] = [[c["sp"], c["oyes"]] for c in canciones]
    m["dias"] = dict(sorted(m["dias"].items()))
    m["canciones"].update({c["sp"]: [c["titulo"], c["artistas"]] for c in canciones})
    guardar(ruta, m)


def sumar_mes(m):
    """Suma las reproducciones de los días anotados. Un día fuera del Top 200 no suma."""
    suma = {}
    for lista in m["dias"].values():
        for sp, oyes in lista:
            suma[sp] = suma.get(sp, 0) + oyes
    dias = Counter(sp for lista in m["dias"].values() for sp in {x[0] for x in lista})
    orden = sorted(suma, key=lambda sp: -suma[sp])[:200]
    return [{"n": n, "sp": sp, "titulo": m["canciones"][sp][0], "artistas": m["canciones"][sp][1], "oyes": suma[sp], "dias": dias[sp]}
            for n, sp in enumerate(orden, 1)]


def guardar_meses(cc, catalogo, artistas, correcciones):
    """Escribe el mes más reciente en mensual/{cc}.json y el anterior en mensual/{cc}-{mes}.json, donde queda archivado."""
    meses = sorted((r.stem for r in (DATOS / "dias" / cc).glob("*.json")), reverse=True)
    for mes in meses[:2]:
        m = leer(f"dias/{cc}/{mes}.json", None)
        dias, canciones = list(m["dias"]), sumar_mes(m)
        # El movimiento solo se calcula si el mes natural anterior está prácticamente entero.
        previo = (dt.date.fromisoformat(mes + "-01") - dt.timedelta(days=1)).isoformat()
        p = leer(f"dias/{cc}/{previo[:7]}.json", {"dias": {}})
        puesto = {c["sp"]: c["n"] for c in sumar_mes(p)} if len(p["dias"]) >= int(previo[8:]) - DIAS_TOLERADOS else None
        for c in canciones:
            c["origen"] = origen(c, artistas, correcciones)
            c["cambio"] = None if puesto is None else puesto[c["sp"]] - c["n"] if c["sp"] in puesto else "new"
        dato = {"mes": mes, "desde": dias[0], "dia": dias[-1], "dias": len(dias),
                "tracks": [fila(c, catalogo, delta=c["cambio"], days=c["dias"]) for c in canciones]}
        if mes == meses[0]:
            guardar(f"mensual/{cc}.json", {"meses": meses, **dato})
        else:
            guardar(f"mensual/{cc}-{mes}.json", dato)


# ───────────── 6. Subgéneros ─────────────
def fecha_fiable(y, fecha):
    """Mes y año de lanzamiento según Deezer. El ISRC lleva el año en que se registró la grabación: si es
    bastante anterior a la fecha, el disco es una reedición o un recopilatorio y la fecha no vale."""
    isrc = y.get("isrc") or ""
    if not re.fullmatch(r"20\d\d-\d\d-\d\d|19\d\d-\d\d-\d\d", fecha or "") or not re.fullmatch(r"\w{5}\d{7}", isrc):
        return ""
    corto = int(isrc[5:7])
    registro = corto + (2000 if corto <= dt.date.today().year % 100 else 1900)
    return fecha if registro >= int(fecha[:4]) - 1 else ""


def cancion_deezer(y, a, album, fecha):
    return {"id": str(y["id"]), "title": y["title"], "artists": [[a["mbid"], a["nombre"]]], "rank": y["rank"], "origin": a["paises"],
            "aid": str(a["deezer"]), "album": album["title"], "alb": album["id"], "genres": [[464, "Metal"]], "release": fecha,
            "cover": (album.get("cover_big") or "").replace("500x500", "400x400"), "prev": int(bool(y.get("preview")))}


def novedades_de(a, desde, vistas):
    """Las canciones nuevas más populares de un artista: discos del último año, sin directos ni reediciones."""
    nuevas = []
    discos = [d for d in deezer(f"artist/{a['deezer']}/albums?limit=100").get("data", [])
              if desde <= d.get("release_date", "") <= dt.date.today().isoformat() and d.get("record_type") != "compile" and not REPETIDA.search(d["title"])]
    for d in discos:
        for y in deezer(f"album/{d['id']}/tracks?limit=50").get("data", []):
            fecha = fecha_fiable(y, d["release_date"])
            if fecha and y["artist"]["id"] == a["deezer"] and not REPETIDA.search(y["title"]):
                nuevas.append(cancion_deezer(y, a, d, fecha))
    elegidas = []
    # De una canción que salió antes como sencillo vale la fecha más antigua.
    nuevas.sort(key=lambda c: c["release"])
    unicas = {}
    for c in nuevas:
        unicas.setdefault(base(c["title"]), c)
    for c in sorted(unicas.values(), key=lambda c: -c["rank"]):
        if base(c["title"]) not in vistas and len(elegidas) < POR_ARTISTA:
            elegidas.append(c)
    return elegidas, {t: c["release"] for t, c in unicas.items()}


def canciones_de(a, desde, fechas):
    """Lo más popular de un artista y sus novedades. None si Deezer no responde."""
    try:
        suyas = {}
        for y in deezer(f"artist/{a['deezer']}/top?limit=15").get("data", []):
            # Solo canciones suyas como artista principal, sin repetir versiones de la misma.
            if y["artist"]["id"] != a["deezer"] or base(y["title"]) in suyas or len(suyas) == POR_ARTISTA:
                continue
            if str(y["id"]) not in fechas:
                detalle = deezer(f"track/{y['id']}")
                fechas[str(y["id"])] = fecha_fiable(detalle, detalle.get("release_date"))
            suyas[base(y["title"])] = cancion_deezer(y, a, y["album"], fechas[str(y["id"])])
        recientes, primeras = novedades_de(a, desde, suyas)
    except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError):
        return None
    for titulo, c in suyas.items():
        if c["release"] and titulo in primeras:
            c["release"] = min(c["release"], primeras[titulo])
    return list(suyas.values()), recientes


def actualizar_subgenero(clave, elegidos, fechas):
    """Dos partes: las canciones más populares en Deezer de los artistas de subgeneros.json y sus lanzamientos del último año."""
    desde = (dt.date.today() - dt.timedelta(days=365)).isoformat()
    with ThreadPoolExecutor(4) as grupo:
        resultados = list(grupo.map(lambda a: canciones_de(a, desde, fechas), elegidos))
    fallos = resultados.count(None)
    populares = [c for r in resultados if r for c in r[0]]
    nuevas = [c for r in resultados if r for c in r[1]]
    if fallos > len(elegidos) / 5 or not populares:
        raise ValueError(f"Deezer no respondió para {fallos} de {len(elegidos)} artistas")
    populares.sort(key=lambda c: -c["rank"])
    nuevas.sort(key=lambda c: -c["rank"])
    guardar(f"generos/{clave}.json", {"dia": dt.date.today().isoformat(), "artistas": len(elegidos),
                                      "tracks": [{"nat": n, **c} for n, c in enumerate(populares, 1)], "nuevas": nuevas})
    print(f"{clave}: {len(populares)} canciones populares y {len(nuevas)} nuevas de {len(elegidos) - fallos} artistas")


# ───────────── 7. Anime y videojuegos ─────────────
def actualizar_anime():
    """Las canciones más compradas en iTunes con cada etiqueta, con su puesto en cada país. Casi ninguna entra en los
    rankings generales, y Spotify y Deezer no tienen una etiqueta propia para ellas."""
    def lista(pedido):
        tipo, cc = pedido
        try:
            d = pedir_json(f"https://itunes.apple.com/{cc}/rss/topsongs/limit=100/genre={ETIQUETAS_ITUNES[tipo]}/json")["feed"].get("entry", [])
            return d if isinstance(d, list) else [d]
        except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError, KeyError):
            return None
    pedidos = [(tipo, cc) for tipo in ETIQUETAS_ITUNES for cc in TIENDAS_ITUNES]
    with ThreadPoolExecutor(3) as grupo:
        listas = list(grupo.map(lista, pedidos))
    if sum(not x for x in listas) > 3:
        raise ValueError("iTunes no respondió para varios países")
    por_id, por_nombre, tracks = {}, {}, []
    for (tipo, cc), entradas in zip(pedidos, listas):
        for n, e in enumerate(entradas or [], 1):
            clave, titulo, artista = e["id"]["attributes"]["im:id"], e["im:name"]["label"], e["im:artist"]["label"]
            nombre = (tipo, norm(titulo), norm(artista))
            c = por_id.get(clave) or por_nombre.get(nombre)
            if c is None:
                fecha = (e.get("im:releaseDate") or {}).get("label", "")[:10]   # el 1 de enero es un relleno de Apple cuando no sabe el día
                enlaces = e["link"] if isinstance(e["link"], list) else [e["link"]]
                id_artista = re.search(r"/(?:id)?(\d+)(?:\?|$)", (e["im:artist"].get("attributes") or {}).get("href", ""))
                c = {"apple": clave, "title": titulo, "artists": [["a" + id_artista[1] if id_artista else "", artista]], "tipo": tipo, "pos": {},
                     "album": ((e.get("im:collection") or {}).get("im:name") or {}).get("label", ""), "cover": e["im:image"][-1]["label"],
                     "preview": next((x["attributes"]["href"] for x in enlaces if "audio" in x["attributes"].get("type", "")), ""),
                     "release": "" if fecha.endswith("-01-01") else fecha, "url": e["id"]["label"]}
                tracks.append(c)
            por_id[clave] = por_nombre[nombre] = c
            c["pos"].setdefault(cc, n)
    # Primero las que se compran en más países y, a igualdad, por su mejor puesto.
    tracks.sort(key=lambda c: (-len(c["pos"]), min(c["pos"].values())))
    for tipo in ETIQUETAS_ITUNES:
        suyas = [{k: v for k, v in c.items() if k != "tipo"} for c in tracks if c["tipo"] == tipo]
        guardar(f"generos/{tipo}.json", {"dia": dt.date.today().isoformat(), "tracks": suyas})
        print(f"{tipo}: {len(suyas)} canciones")


# ───────────── Programa ─────────────
def main():
    p = argparse.ArgumentParser(description="Actualiza los datos de Music Radar")
    p.add_argument("--max-itunes", type=int, default=120, help="búsquedas máximas en iTunes")
    op = p.parse_args()
    catalogo, artistas = leer("catalogo.json", {}), leer("artistas.json", {})
    correcciones = leer("origenes.json", {"artistas": {}})["artistas"]
    avisos, rankings, semanales = [], {}, {}

    for cc in PAISES:
        try:
            dia, canciones = leer_kworb(pedir(f"https://kworb.net/spotify/country/{cc}_daily.html"))
            rankings[cc] = {"dia": dia, "canciones": canciones}
            anotar_dia(cc, dia, canciones)  # antes de las consultas lentas, para no perder el día
        except Exception as e:
            avisos.append(f"{cc}: ranking no actualizado ({e})")
        try:
            dia, canciones = leer_kworb(pedir(f"https://kworb.net/spotify/country/{cc}_weekly.html"), semanal=True)
            semanales[cc] = {"dia": dia, "canciones": canciones}
        except Exception as e:
            avisos.append(f"{cc}: ranking semanal no actualizado ({e})")
        try:
            actualizar_apple(cc)
        except Exception as e:
            avisos.append(f"{cc}: Apple Music no actualizado ({e})")

    todos = [*rankings.items(), *semanales.items()]
    try:
        print("Artistas consultados:", completar_artistas(todos, artistas))
    except Exception as e:
        avisos.append(f"MusicBrainz: {e}")
    for cc, r in todos:
        for c in r["canciones"]:
            c["origen"] = origen(c, artistas, correcciones)
            c["local"] = cc.upper() in c["origen"]
    for cc in PAISES_APPLE:
        try:
            ranking_apple(cc, artistas, correcciones)
        except Exception as e:
            avisos.append(f"{cc}: ranking no actualizado ({e})")
    print("Canciones consultadas:", completar_canciones(todos, catalogo, Itunes(op.max_itunes)))
    anotar_primera(rankings, semanales, catalogo)
    guardar("catalogo.json", catalogo)
    guardar("artistas.json", artistas)

    for cc, r in rankings.items():
        anterior = leer(f"ranking/{cc}.json", {}).get("dia", "")
        if r["dia"] < anterior:
            avisos.append(f"{cc}: kworb.net devolvió un día anterior al guardado")
            continue
        guardar(f"ranking/{cc}.json", {"dia": r["dia"], "tracks": [
            fila(c, catalogo, delta=c["cambio"], days=c["dias"], peak=c["mejor"], week=c["semana"])
            for c in r["canciones"]]})
        historial = leer(f"historial/{cc}.json", {})
        historial[r["dia"]] = [c["sp"] for c in r["canciones"]]
        guardar(f"historial/{cc}.json", dict(sorted(historial.items())[-DIAS_HISTORIAL:]))
        con = sum(bool(catalogo.get(c["sp"], {}).get("cover")) for c in r["canciones"])
        print(f"{cc}: {r['dia']}, {len(r['canciones'])} canciones, {sum(c['local'] for c in r['canciones'])} locales, {con} con portada")

    for cc, r in semanales.items():
        if r["dia"] >= leer(f"semanal/{cc}.json", {}).get("dia", ""):
            guardar(f"semanal/{cc}.json", {"dia": r["dia"], "tracks": [
                fila(c, catalogo, delta=c["cambio"], weeks=c["dias"], peak=c["mejor"]) for c in r["canciones"]]})
            print(f"{cc}: semana hasta el {r['dia']}, {sum(c['local'] for c in r['canciones'])} locales")

    for cc in PAISES:
        guardar_meses(cc, catalogo, artistas, correcciones)

    fechas = leer("fechas.json", {})   # lanzamiento de cada canción de Deezer ya consultada
    for clave, elegidos in leer("subgeneros.json", {}).items():
        try:
            actualizar_subgenero(clave, elegidos, fechas)
        except Exception as e:
            avisos.append(f"{clave}: subgénero no actualizado ({e})")
    guardar("fechas.json", fechas)

    try:
        actualizar_anime()
    except Exception as e:
        avisos.append(f"Anime y videojuegos no actualizados ({e})")

    for a in avisos:
        print("::warning::" + a)
    if not rankings:
        sys.exit("No se pudo leer ningún ranking")


if __name__ == "__main__":
    main()
