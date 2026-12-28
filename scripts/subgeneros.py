#!/usr/bin/env python3
"""Prepara datos/subgeneros.json: qué artistas pertenecen a cada subgénero de metal.

Se ejecuta a mano, de vez en cuando, porque la clasificación cambia muy poco:
    python3 scripts/subgeneros.py

El género lo deciden los votos de la comunidad de MusicBrainz: un artista entra si el subgénero tiene
al menos VOTOS votos y casi tantos como su etiqueta más votada. Después se busca el artista en Deezer por su nombre
exacto y se comprueba que su música esté catalogada allí como metal o rock, para no confundirlo con un homónimo.
El proceso diario (actualizar.py) usa este archivo para pedir a Deezer las canciones más populares.
"""
import time
import urllib.error
import urllib.parse

from actualizar import PAISES, SUBGENEROS, deezer, guardar, norm, pedir_json

VOTOS = 3
VOTOS_LOCALES = 2          # basta con dos en los países de la app, menos votados
PROPORCION = .6
PAGINAS = 5                # 500 artistas por subgénero, los que mejor encajan
GENEROS_DEEZER = {464, 152, 85}   # metal, rock y alternativo


def musicbrainz(consulta, desde=0):
    ruta = "https://musicbrainz.org/ws/2/artist?" + urllib.parse.urlencode({"query": consulta, "fmt": "json", "limit": 100, "offset": desde})
    for n in range(40):    # el servidor responde a menudo que está ocupado
        time.sleep(min(1.5 + n / 4, 6))
        try:
            return pedir_json(ruta, intentos=1)["artists"]
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            pass
    raise SystemExit(f"MusicBrainz no respondió a {consulta}. No se guarda nada, prueba más tarde.")


def candidatos(etiqueta):
    vistos = {}
    for consulta, paginas in [(f'tag:"{etiqueta}"', PAGINAS)] + [(f'tag:"{etiqueta}" AND country:{cc.upper()}', 1) for cc in PAISES]:
        for n in range(paginas):
            pagina = musicbrainz(consulta, n * 100)
            vistos.update({a["id"]: a for a in pagina})
            if len(pagina) < 100:
                break
    for a in vistos.values():
        votos = {t["name"]: t["count"] for t in a.get("tags", [])}
        mios, pais = votos.get(etiqueta, 0), a.get("country", "")
        if mios >= (VOTOS_LOCALES if pais.lower() in PAISES else VOTOS) and mios >= PROPORCION * max(votos.values()):
            yield a, mios, pais


def en_deezer(a):
    nombres = {norm(x["name"]) for x in [a, *a.get("aliases", [])]}
    for nombre in dict.fromkeys([a["name"], *(x["name"] for x in a.get("aliases", []) if x["name"].isascii())]):
        lista = [x for x in deezer("search/artist?limit=10&q=" + urllib.parse.quote(nombre)).get("data", []) if norm(x["name"]) in nombres]
        for x in sorted(lista, key=lambda x: -x["nb_fan"])[:2]:
            top = deezer(f"artist/{x['id']}/top?limit=1").get("data", [])
            if top and GENEROS_DEEZER & {g["id"] for g in deezer(f"album/{top[0]['album']['id']}").get("genres", {}).get("data", [])}:
                return x
    return None


def main():
    salida = {}
    for clave, etiqueta in SUBGENEROS.items():
        lista = []
        for a, votos, pais in sorted(candidatos(etiqueta), key=lambda x: -x[1]):
            try:
                x = en_deezer(a)
            except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError) as e:
                print("  Deezer:", a["name"], e)
                continue
            if x and all(y["deezer"] != x["id"] for y in lista):
                lista.append({"mbid": a["id"], "deezer": x["id"], "nombre": x["name"], "paises": [pais] if pais else [], "votos": votos})
        if not lista:
            raise SystemExit(f"{etiqueta}: no se encontró ningún artista, no se guarda nada")
        salida[clave] = lista
        print(f"{etiqueta}: {len(lista)} artistas", flush=True)
    guardar("subgeneros.json", salida, compacto=False)


if __name__ == "__main__":
    main()
