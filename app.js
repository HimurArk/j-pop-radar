"use strict";
/* ───────────── Configuración ─────────────
   Para añadir un país basta con una entrada nueva en COUNTRIES: su código de territorio, las fuentes
   en orden de preferencia y, si se usa Deezer, el id de su lista oficial «Top <país>». Su nombre va en idiomas.js.
   China no tiene Spotify: `svc` y `top` dicen de qué servicio es su ranking y cuántas canciones trae. */
const COUNTRIES = {
  jp: { accent: "#ff5a47", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1362508955", deezerWeak: true,
    flag: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>' },
  kr: { accent: "#ffb938", sources: ["splocal", "spotify", "apple", "deezer"], deezer: "1362510315", deezerWeak: true,
    flag: '<rect width="30" height="20" fill="#fff"/><g transform="rotate(33.700 15 10)"><path d="M10 10a5 5 0 0 1 10 0z" fill="#cd2e3a"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047a0"/><circle cx="12.500" cy="10" r="2.500" fill="#cd2e3a"/><circle cx="17.500" cy="10" r="2.500" fill="#0047a0"/></g><g stroke="#111" stroke-width=".9"><path d="m4.200 6.400 2.700-4M5.300 7.100l2.700-4M6.400 7.900l2.700-4"/><path d="m20.900 16.100 2.700-4M22 16.900l2.700-4M23.100 17.600l2.700-4"/><path d="m4.200 13.600 2.700 4M5.300 12.900l2.700 4M6.400 12.100l2.700 4"/><path d="m20.900 3.900 2.700 4M22 3.100l2.700 4M23.100 2.400l2.700 4"/></g>' },
  fi: { accent: "#6cc4ff", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1221034071",
    flag: '<rect width="30" height="20" fill="#fff"/><path d="M0 10h30M11 0v20" stroke="#002f6c" stroke-width="5"/>' },
  pe: { accent: "#ff8fc4", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1362518525", deezerWeak: true,
    flag: '<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#d91023"/><rect x="20" width="10" height="20" fill="#d91023"/>' },
  id: { accent: "#5fd9b3", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1116188761", deezerWeak: true,
    flag: '<rect width="30" height="20" fill="#fff"/><rect width="30" height="10" fill="#ce1126"/>' },
  ph: { accent: "#8c9eff", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1362518895", deezerWeak: true,
    flag: '<rect width="30" height="20" fill="#0038a8"/><rect width="30" height="10" y="10" fill="#ce1126"/><path d="M0 0L15 10L0 20Z" fill="#fff"/><circle cx="4.2" cy="10" r="1.25" fill="#fcd116"/><path d="M4.2 3.2l.55 1.35 1.45.1-1.1.95.35 1.4-1.25-.75-1.25.75.35-1.4-1.1-.95 1.45-.1zM4.2 12.8l.55 1.35 1.45.1-1.1.95.35 1.4-1.25-.75-1.25.75.35-1.4-1.1-.95 1.45-.1zM11.1 9.3l.55 1.35 1.45.1-1.1.95.35 1.4-1.25-.75-1.25.75.35-1.4-1.1-.95 1.45-.1z" fill="#fcd116"/>' },
  br: { accent: "#c0e04a", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1111141961",
    flag: '<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.200 27.500 10 15 17.800 2.500 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.300" fill="#002776"/><path d="M10.900 8.900a9 9 0 0 1 8.200 2.700" fill="none" stroke="#fff" stroke-width=".9"/>' },
  ar: { accent: "#4fd8e8", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1279119721", deezerWeak: true,
    flag: '<rect width="30" height="20" fill="#fff"/><path d="M0 0h30v6.670H0zM0 13.330h30V20H0z" fill="#74acdf"/><path d="M15 6.900l.5 1.900 1.690-1-1 1.690 1.900.510-1.900.510 1 1.690-1.690-1-.5 1.900-.5-1.900-1.690 1 1-1.690-1.900-.510 1.900-.510-1-1.690 1.690 1z" fill="#f6b40e"/><circle cx="15" cy="10" r="1.500" fill="#f6b40e"/>' },
  mx: { accent: "#6fdc7c", sources: ["splocal", "spotify", "itunes", "apple", "deezer"], deezer: "1111142361",
    flag: '<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#006847"/><rect x="20" width="10" height="20" fill="#ce1126"/><path d="M12.700 10.600a2.500 2.500 0 0 0 4.600 0" fill="none" stroke="#006847" stroke-width=".9"/><path d="M13.500 9.700c.2-1.700 1.300-2.500 2.700-2.200l.8.700-1 .2c.4 1.200-.2 2.300-1.400 2.400z" fill="#8a5a2b"/>' },
  cn: { accent: "#ffd23f", sources: ["spotify"], svc: "Apple Music", top: 100,
    flag: '<rect width="30" height="20" fill="#de2910"/><g fill="#ffde00"><path d="M5 2l.700 2.150h2.260L6.130 5.480l.7 2.150L5 6.300 3.170 7.630l.7-2.150L2.040 4.150H4.300z"/><circle cx="10" cy="2" r=".85"/><circle cx="12" cy="4" r=".85"/><circle cx="12" cy="7" r=".85"/><circle cx="10" cy="9" r=".85"/></g>' }
};
for (const [cc, c] of Object.entries(COUNTRIES)) for (const [i, k] of ["name", "adj", "inn"].entries()) Object.defineProperty(c, k, { get: () => COUNTRY_TEXT[cc][lang][i] });
/* Japón y Corea del Sur van siempre primero. El resto, por orden alfabético en el idioma elegido. */
const FIRST = ["jp", "kr"];
const countryList = () => { const at = cc => (FIRST.indexOf(cc) + 1) || 9; return Object.entries(COUNTRIES).sort(([a, x], [b, y]) => at(a) - at(b) || x.name.localeCompare(y.name, locale())); };
const topName = cc => "Top " + (COUNTRIES[cc].top || 200), svcName = cc => COUNTRIES[cc].svc || "Spotify";
const LIMIT = 50, MIN = 60e3, HOUR = 60 * MIN, DAY = 24 * HOUR;
const CACHE_TTL = HOUR, HISTORY_GAP = 12 * HOUR, HISTORY_KEEP = 14;

/* Categorías de los filtros. `apple` y `deezer` son los id oficiales de género; `re` reconoce
   el nombre que devuelve la API; `text` solo busca menciones explícitas en título o álbum. */
const GENRES = [
  { id: "pop", label: "Pop", apple: [14,27,51,1132,1133,1134,1135,1174,1176,1250,1251,1252,1253,1254,1255,1256,1259,1260,1117,1185,100019,100020,50000064,50000066], deezer: [132], re: /(^|[^a-z])pop([^a-z]|$)|ポップ|팝|流行/i },
  { id: "rock", label: "Rock", apple: [21,1004,1065,1098,1133,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1248,1249,1121], deezer: [152,464], re: /\brock\b|metal\b|\bpunk\b|ロック|메탈|(^|\s)록(\s|$)|摇滚/i },
  { id: "indie", label: txk("Indie / Alternativo"), apple: [20,1004,1062,1231,100020], deezer: [85], re: /\bindie\b|alternativ|オルタナ|インディ|얼터너티브|인디|另类/i },
  { id: "hiphop", label: "Hip-hop / Rap", apple: [18,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1097,1241,1242,100016], deezer: [116], re: /hip.?hop|\brap\b|ヒップホップ|ラップ|힙합|랩|嘻哈|说唱/i },
  { id: "rnb", label: "R&B", apple: [15,1136], deezer: [165,169], re: /r\s?&\s?b|\bsoul\b|알앤비|소울|ソウル|灵魂/i },
  { id: "electronic", label: txk("Electrónica"), apple: [7,17,1058,100007], deezer: [106,113], re: /[eé]le[ck]tr|\bdance\b|\bhouse\b|techno|\btrance\b|エレクトロ|ダンス|일렉트로|댄스|舞曲|电子/i },
  { id: "latin", label: txk("Latina / Reggaetón"), optional: true, apple: [12,1115,1116,1117,1118,1119,1120,1121], deezer: [197,122], re: /m[uú]sica latina|\blatin|reggaet[oó]n/i },
  { id: "cumbia", label: "Cumbia", optional: true, apple: [], deezer: [], re: /\bcumbia\b/i, text: /\bcumbia\b/i },
  { id: "salsa", label: "Salsa", optional: true, apple: [], deezer: [], re: /\bsalsa\b/i },
  { id: "folk", label: txk("Folk / Tradicional"), apple: [28,30,1062,1063,1065,1067,1181,1189,1237,1239,1245,1246,1247,1252,1279,1289,50000068], deezer: [466], re: /\bfolk\b|\benka\b|kayokyoku|\btrad\b|traditional|演歌|歌謡|民謡|フォーク|포크|트로트|\btrot\b|국악|民谣/i },
  { id: "ost", label: txk("Bandas sonoras"), apple: [16,1165,1166,1167,1168,1169,1172], deezer: [173], re: /soundtrack|original score|bande.?originale|サウンドトラック|사운드트랙|原声/i,
    text: /\bO\.?S\.?T\b\.?|original (motion picture |television |tv |series |game |anime |cast )*(sound ?track|score|recording)|\bsoundtrack\b|サウンドトラック|サントラ|사운드트랙|bande originale/i },
  { id: "anime", label: txk("Anime / Videojuegos"), optional: true, apple: [29], deezer: [], re: /\banime\b|video ?game|jeux vid|アニメ|애니메이션/i,
    text: /\banime\b|アニメ|애니메이션|video ?game|original game sound|ゲーム(「|『|音楽|サウンド)/i },
  { id: "xmas", label: txk("Navidad"), optional: true, apple: [8], deezer: [], re: /christmas|holiday|홀리데이|クリスマス|크리스마스|캐럴|joulu|f[eê]tes|no[eë]l/i,
    text: /navidad|navideñ|villancico|christmas|クリスマス|크리스마스|joulu/i },
];

/* Subgéneros de metal. Casi no entran en el Top 200, así que tienen su propia lista: las canciones más populares
   en Deezer de los artistas que MusicBrainz clasifica en cada uno (datos/generos). */
const SUBGENRES = [
  { id: "power-metal", label: "Power Metal" },
  { id: "symphonic-metal", label: "Symphonic Metal" },
  { id: "gothic-metal", label: "Gothic Metal" },
  { id: "heavy-metal", label: "Heavy Metal" },
];
/* Lo más comprado en iTunes con las etiquetas Anime y Videojuegos (datos/generos/anime). */
const ANIME = { id: "anime", label: txk("Anime / Videojuegos") }, KINDS = { anime: "Anime", game: txk("Videojuegos") };
const LISTS = [...SUBGENRES, ANIME];
/* Pop y rock de Japón y Corea: lo decide el género que da la fuente junto con el origen confirmado del artista. */
const SCENES = [
  { id: "jpop", label: "J-Pop", base: "pop", from: "JP", re: /j-?pop/i, not: "KR" },
  { id: "jrock", label: "J-Rock", base: "rock", from: "JP", re: /j-?rock/i, not: "KR" },
  { id: "kpop", label: "K-Pop", base: "pop", from: "KR", re: /k-?pop/i },
];
/* Orden en que se exploran: primero metal, J-Pop, J-Rock y K-Pop. */
const CHART_GENRES = [...SCENES, ...GENRES];

const SOURCES = {
  itunes: { name: "iTunes", what: txk("canciones más compradas en iTunes") },
  apple:  { name: "Apple Music", what: txk("canciones más reproducidas en Apple Music") },
  splocal: { name: txk("Spotify, artistas locales"), what: "" },
  spotify: { name: txk("Spotify, Top 50 general"), what: txk("canciones más escuchadas en Spotify") },
  deezer: { name: "Deezer", what: txk("canciones más escuchadas en Deezer") },
};
/* Los periodos largos salen solo de Spotify: las demás fuentes no publican rankings semanales ni mensuales. */
const PERIODS = {
  day:   { name: txk("Diario"), dir: "ranking", late: 4 },   // kworb.net publica con uno o dos días de retraso
  week:  { name: txk("Semanal"), dir: "semanal", late: 11 },
  month: { name: txk("Mensual"), dir: "mensual", late: 4 },
};

/* ───────────── Utilidades ───────────── */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const https = u => { try { const x = new URL(u); return x.protocol === "https:" ? x.href : ""; } catch { return ""; } };
const norm = s => String(s ?? "").normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("jpr:" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("jpr:" + k, JSON.stringify(v)); return true; } catch { return false; } },
};
const fmtTime = t => new Intl.DateTimeFormat(locale(), { hour: "2-digit", minute: "2-digit" }).format(t);
const fmtDay = t => new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long" }).format(t);
const fmtDate = t => new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(t);
const ago = t => { const m = Math.round((Date.now() - t) / MIN); return m < 1 ? tx`hace un momento` : m < 60 ? tx`hace ${m} min` : m < 1440 ? tx`hace ${Math.floor(m / 60)} h` : tx`hace ${Math.floor(m / 1440)} d`; };
const flag = (cc, cls) => `<svg viewBox="0 0 30 20" class="${cls} rounded-[3px] shrink-0" aria-hidden="true">${COUNTRIES[cc].flag}</svg>`;
const svg = (d, cls = "size-5") => `<svg viewBox="0 0 24 24" class="${cls}" fill="currentColor" aria-hidden="true">${d}</svg>`;
const ICON = {
  play: '<path d="M7 4.500v15a1 1 0 0 0 1.500.860l12-7.500a1 1 0 0 0 0-1.720l-12-7.500A1 1 0 0 0 7 4.500z"/>',
  pause: '<rect x="6" y="4" width="4.500" height="16" rx="1"/><rect x="13.500" y="4" width="4.500" height="16" rx="1"/>',
  next: '<path d="M5 5v14l10-7zM16.500 5H19v14h-2.500z"/>', prev: '<path d="M19 5v14L9 12zM5 5h2.500v14H5z"/>',
  vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m16 9.500 5 5m0-5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  heart: '<path d="M12 20.500S3.500 15.500 3.500 9.300A4.800 4.800 0 0 1 12 6.300a4.800 4.800 0 0 1 8.500 3c0 6.200-8.500 11.200-8.500 11.200z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  heartOn: '<path d="M12 21S3 15.800 3 9.300A5.300 5.300 0 0 1 12 5.600a5.300 5.300 0 0 1 9 3.700C21 15.800 12 21 12 21z"/>',
  yt: '<path d="M22.500 7.200a2.800 2.800 0 0 0-2-2C18.800 4.700 12 4.700 12 4.700s-6.800 0-8.500.5a2.800 2.800 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 4.800 2.800 2.800 0 0 0 2 2c1.700.5 8.500.5 8.500.5s6.800 0 8.500-.5a2.800 2.800 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-4.800zM9.800 15.300V8.700l5.700 3.300z"/>',
  sp: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.600 14.400a.6.6 0 0 1-.9.200c-2.400-1.400-5.300-1.700-8.800-.9a.6.6 0 1 1-.3-1.200c3.800-.9 7.100-.5 9.800 1.100.300.200.400.500.200.800zm1.200-2.700a.8.8 0 0 1-1.100.300c-2.700-1.700-6.800-2.100-10-1.200a.8.8 0 0 1-.4-1.500c3.600-1.100 8.200-.6 11.300 1.300.300.200.400.700.200 1.100zm.1-2.900C14.700 8.900 9.400 8.700 6.300 9.700a.9.9 0 1 1-.5-1.800c3.500-1.100 9.400-.9 13.100 1.300a.9.900 0 1 1-1 1.600z"/>',
};

/* Detecta cuándo la ventana en la que se abre la app impide conectarse a las fuentes. */
const net = { bad: 0, good: 0, blocked: false };
function checkNet(sure) { if (!net.blocked && (sure || (net.bad >= 4 && !net.good))) { net.blocked = true; renderStatus(); } }
document.addEventListener("securitypolicyviolation", e => { if (/apple\.com|mzstatic\.com|dzcdn\.net|deezer\.com/.test(e.blockedURI)) checkNet(true); });
document.addEventListener("load", e => { if (e.target.matches?.("img.cover") && !e.target.src.startsWith("data:")) net.good++; }, true);

let toastT;
function toast(msg) { const el = $("toast"); el.textContent = msg; el.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => el.style.opacity = 0, 4200); }

async function getJSON(url, ms = 9000) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal, credentials: "omit" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } catch (e) { throw new Error(e.name === "AbortError" ? tx`sin respuesta` : e instanceof TypeError ? tx`conexión bloqueada` : e.message); }
  finally { clearTimeout(t); }
}

/* JSONP: mecanismo documentado por Deezer y por la iTunes Search API para navegadores. */
let jsonpN = 0;
function jsonp(url, ms = 9000) {
  return new Promise((ok, ko) => {
    const cb = "jpr" + Date.now().toString(36) + jsonpN++, s = document.createElement("script");
    const end = () => { clearTimeout(t); s.remove(); window[cb] = () => {}; setTimeout(() => delete window[cb], 30000); };
    const t = setTimeout(() => { end(); ko(new Error(tx`sin respuesta`)); }, ms);
    window[cb] = d => { end(); ok(d); };
    s.onerror = () => { end(); ko(new Error(tx`conexión bloqueada`)); };
    s.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cb;
    document.head.appendChild(s);
  });
}
const deezer = async path => {
  const d = await jsonp(`https://api.deezer.com/${path}${path.includes("?") ? "&" : "?"}output=jsonp`);
  if (d?.error) throw new Error(d.error.message || tx`error de Deezer`);
  return d;
};
const itunesApi = async path => {
  const u = "https://itunes.apple.com/" + path;
  if (location.origin !== "null" && location.protocol !== "file:") try { return await getJSON(u); } catch {}
  return jsonp(u);   // al abrir el archivo desde el disco, Apple no envía cabeceras CORS
};

/* ───────────── Fuentes del ranking ───────────── */
const art = (u, n) => https(String(u || "").replace(/\/\d+x\d+(bb|cc)?/, `/${n}x${n}bb`));

const LOADERS = {
  /* Apple no permite leer este ranking desde un navegador: el proceso diario guarda una copia. */
  async apple(cc) {
    const f = await dataFile(`apple/${cc}`);
    return { fetched: Date.parse(f.updated), tracks: f.results.slice(0, LIMIT).map((r, i) => ({
      id: "a" + r.id, appleId: String(r.id), rank: i + 1, title: r.name, artist: r.artistName, artistId: r.artistId ? String(r.artistId) : "",
      cover: art(r.artworkUrl100, 400), url: https(r.url), release: r.releaseDate || "", album: "", primary: "", preview: "", looked: false,
      genreIds: (r.genres || []).map(g => +g.genreId).filter(g => g !== 34), genreNames: (r.genres || []).filter(g => +g.genreId !== 34).map(g => g.name) })) };
  },
  async itunes(cc) {
    const d = await itunesApi(`${cc}/rss/topsongs/limit=${LIMIT}/json`);
    const list = [].concat(d?.feed?.entry || []);
    if (!list.length) throw new Error(tx`ranking vacío`);
    return { tracks: list.slice(0, LIMIT).map((e, i) => {
      const id = e.id.attributes["im:id"], cat = e.category?.attributes || {}, links = [].concat(e.link || []);
      const aUrl = e["im:artist"]?.attributes?.href || "";
      return { id: "a" + id, appleId: String(id), rank: i + 1, title: e["im:name"].label, artist: e["im:artist"].label,
        artistId: (aUrl.match(/\/(?:id)?(\d+)(?:\?|$)/) || [])[1] || "", album: e["im:collection"]?.["im:name"]?.label || "",
        cover: art(e["im:image"]?.at(-1)?.label, 400), url: https(e.id.label), release: (e["im:releaseDate"]?.label || "").slice(0, 10),
        preview: https(links.find(l => /audio/.test(l.attributes?.type))?.attributes?.href), genreIds: cat["im:id"] ? [+cat["im:id"]] : [], genreNames: [cat.term || cat.label].filter(Boolean), primary: cat.term || cat.label || "" };
    }).map(t => ({ ...t, looked: !!(t.album && t.preview && t.primary) })) };
  },
  /* Spotify no ofrece su ranking por país a otras páginas: el proceso diario lo guarda en datos/ranking. */
  async spotify(cc) { const r = await ranking(cc, S.period); return { ...r, tracks: r.tracks.filter(t => t.nat <= LIMIT) }; },
  async splocal(cc) { const r = await ranking(cc, S.period); return { ...r, tracks: r.tracks.filter(t => t.origin.includes(cc.toUpperCase())).slice(0, LIMIT).map((t, i) => ({ ...t, rank: i + 1 })) }; },
  async deezer(cc) {
    const d = await deezer(`playlist/${COUNTRIES[cc].deezer}`);
    if (!/^top /i.test(d.title || "") || !d.tracks?.data?.length) throw new Error(tx`ranking no disponible`);
    return { tracks: d.tracks.data.slice(0, LIMIT).map((t, i) => ({
      id: "d" + t.id, deezerId: String(t.id), rank: i + 1, title: t.title, artist: t.artist.name, dzArtistId: String(t.artist.id),
      album: t.album?.title || "", dzAlbumId: t.album?.id, cover: https(t.album?.cover_big || t.album?.cover_medium), url: https(t.link),
      preview: https(t.preview), genreIds: [], genreNames: [] })) };
  },
};
const showsLocal = () => S.chart?.source === "splocal";
const chosen = () => S.src !== "auto" && sources().includes(S.src) ? S.src : "auto";

const srcName = k => isSpotify(k) && COUNTRIES[S.cc].svc || tr(SOURCES[k].name);
const isSpotify = src => src === "spotify" || src === "splocal";
const sources = () => COUNTRIES[S.cc].sources.filter(s => S.period === "day" || isSpotify(s));
const isDaily = src => src === "apple" || isSpotify(src);

/* ───────────── Datos diarios ─────────────
   El proceso de GitHub Actions escribe estos archivos una vez al día. Si no hay conexión se usa
   la última copia que guardó el navegador, y se avisa. */
const files = {}, FILE_TTL = 30 * MIN;
async function dataFile(name, force) {
  const m = files[name];
  if (m && !force && Date.now() - m.t < FILE_TTL) return m.data;
  try {
    const data = await getJSON(`datos/${name}.json`, 15000);
    files[name] = { data, t: Date.now(), stale: false };
    if (!/^(historial|semanal|mensual|generos)/.test(name)) store.set("file:" + name, data);
    return data;
  } catch (e) {
    const old = m?.data || store.get("file:" + name, null);
    if (!old) throw new Error(tx`no se han podido leer los datos del día`);
    files[name] = { data: old, t: 0, stale: true };
    return old;
  }
}
/* Identificador de Spotify de cada canción vista en los rankings, para enlazar también las que vienen de otras fuentes. */
const spIds = new Map();
function learnIds(tracks) {
  for (const t of tracks) if (t.sp) for (const k of [t.apple && "a" + t.apple, t.id && "d" + t.id, libKey({ title: t.title, artist: t.artists.map(a => a[1]).join(", ") })]) if (k) spIds.set(k, t.sp);
}
const spId = t => t.sp || (t.appleId && spIds.get("a" + t.appleId)) || (t.deezerId && spIds.get("d" + t.deezerId)) || spIds.get(libKey(t)) || "";
/* Las canciones guardadas antes no tenían identificador: se completa con los rankings de sus países. */
async function linkLibrary() {
  if (S.view !== "library") return;
  const cc = new Set(library.filter(t => !t.sp && COUNTRIES[t.cc]).map(t => t.cc));
  if (!cc.size) return;
  await Promise.allSettled([...cc].map(c => ranking(c)));
  library = store.get("library", library);
  let n = 0; for (const t of library) if (!t.sp && (t.sp = spId(t))) n++;
  if (n) { store.set("library", library); renderLibrary(); }
}
async function ranking(cc, period = "day") {
  let f = await dataFile(`${PERIODS[period].dir}/${cc}`);
  const months = f.meses;
  if (period === "month" && S.month !== f.mes && months.includes(S.month)) f = await dataFile(`mensual/${cc}-${S.month}`);
  learnIds(f.tracks);
  return { day: f.dia, period, month: f.mes && { id: f.mes, all: months, from: f.desde, days: f.dias }, fetched: Date.parse(f.dia + "T12:00:00"), tracks: f.tracks.map(fromData) };
}
/* Canción tal como la guarda el proceso diario, con los campos que usa la app. */
const fromData = t => ({
    id: t.apple ? "a" + t.apple : t.id ? "d" + t.id : "s" + t.sp, sp: t.sp || "", key: t.sp || "a" + t.apple, spArtist: t.artists[0], appleId: t.apple || "", deezerId: t.id || "", rank: t.nat, nat: t.nat,
    title: t.title, artist: t.artists.map(a => a[1]).join(", "), dzArtistId: t.aid || "", dzAlbumId: t.alb || 0, album: t.album || "",
    cover: t.apple ? art(t.cover, 400) : https(t.cover), url: https(t.url), preview: https(t.preview), hasPreview: !!(t.prev || t.preview), release: t.release || "", looked: true,
    delta: t.delta, days: t.days, peak: t.peak, streams: t.streams, origin: originOf(t.artists[0][0], t.origin), originSrc: "MusicBrainz",
    genreIds: (t.genres || []).map(g => g[0]), genreNames: t.primary ? [t.primary] : (t.genres || []).map(g => g[1]), primary: t.primary || t.genres?.[0]?.[1] || "" });

/* Correcciones de origen hechas a mano en este navegador. Mandan sobre los datos publicados. */
let fixes = store.get("originfix", {});
const originOf = (id, published) => fixes[id]?.paises || published || [];

/* ───────────── Enriquecimiento con datos reales ───────────── */
async function addDetails(chart) {
  if (isSpotify(chart.source)) return;
  if (chart.source === "deezer") return addDeezerGenres(chart);
  const pending = () => chart.tracks.filter(t => t.appleId && !t.looked);
  const stores = [...new Set([chart.cc, "us", "jp"])];
  if (!pending().length) return;   // el propio ranking ya trae álbum, género y vista previa
  let failed = 0;
  for (const st of stores) {
    const list = pending(); if (!list.length) break;
    try {
      const d = await itunesApi(`lookup?id=${list.map(t => t.appleId).join(",")}&country=${st}&entity=song`);
      const by = new Map((d.results || []).filter(r => r.trackId).map(r => [String(r.trackId), r]));
      for (const t of list) { const r = by.get(t.appleId); if (r) applyItunes(t, r); }
    } catch { failed++; }
  }
  if (failed && pending().length === chart.tracks.length) throw new Error(tx`iTunes no respondió`);
}
function applyItunes(t, r) {
  t.looked = true;
  t.album ||= r.collectionName || "";
  t.preview ||= https(r.previewUrl);
  t.release ||= (r.releaseDate || "").slice(0, 10);
  if (r.primaryGenreName) { t.primary = r.primaryGenreName; if (!t.genreNames.includes(t.primary)) t.genreNames.push(t.primary); }
}
async function addDeezerGenres(chart) {
  const cache = store.get("dzgenres", {}), ids = [...new Set(chart.tracks.map(t => t.dzAlbumId).filter(Boolean))].filter(id => !cache[id]);
  let fails = 0;
  for (let i = 0; i < ids.length && fails < 5; i += 8) {
    await Promise.all(ids.slice(i, i + 8).map(async id => {
      try { const a = await deezer("album/" + id); cache[id] = { g: (a.genres?.data || []).map(g => [g.id, g.name]), r: a.release_date || "" }; } catch { fails++; }
    }));
    if (i + 8 < ids.length) await sleep(900);   // cuota pública: 50 peticiones cada 5 s
  }
  store.set("dzgenres", Object.fromEntries(Object.entries(cache).slice(-600)));
  for (const t of chart.tracks) { const c = cache[t.dzAlbumId]; if (c) { t.genreIds = c.g.map(g => g[0]); t.genreNames = c.g.map(g => g[1]); t.primary = c.g[0]?.[1] || ""; t.release = c.r; } }
}

/* MusicBrainz responde 503 cuando hay demasiadas peticiones seguidas: se espera y se reintenta. */
async function mbJSON(url) {
  for (let i = 0; ; i++) try { return await getJSON(url, 15000); } catch (e) { if (i === 3) throw e; await sleep(1500 * 2 ** i); }
}
/* Origen del artista: solo por coincidencia exacta del identificador oficial, nunca por el nombre. */
async function addOrigins(chart) {
  if (isSpotify(chart.source)) return;
  const cache = store.get("origins", {}), dz = chart.source === "deezer", key = t => dz ? (t.dzArtistId && "d" + t.dzArtistId) : (t.artistId && "a" + t.artistId);
  const known = k => cache[k] && Date.now() - cache[k].t < (cache[k].c.length ? 90 : 5) * DAY;
  const missing = [...new Set(chart.tracks.map(key).filter(Boolean))].filter(k => !known(k));
  let wikiOk = !missing.length, mbOk = false;
  if (missing.length) {
    const found = {}, add = (k, iso, src) => { (found[k] ||= { c: [], src }).c.includes(iso) || found[k].c.push(iso); };
    try {
      const q = `SELECT DISTINCT ?id ?iso WHERE { VALUES ?id { ${missing.map(k => `"${k.slice(1)}"`).join(" ")} } ?a wdt:${dz ? "P2722" : "P2850"} ?id . { ?a wdt:P495 ?c } UNION { ?a wdt:P27 ?c } UNION { ?a wdt:P740/wdt:P17 ?c } ?c wdt:P297 ?iso }`;
      const d = await getJSON("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(q), 15000);
      for (const b of d.results.bindings) add(missing[0][0] + b.id.value, b.iso.value, "Wikidata");
      wikiOk = true;
    } catch {}
    const rest = missing.filter(k => !found[k]);
    if (rest.length) try {
      const res = rest.flatMap(k => dz ? [`https://www.deezer.com/artist/${k.slice(1)}`] : [...new Set(["us", chart.cc])].map(s => `https://music.apple.com/${s}/artist/${k.slice(1)}`)).slice(0, 100);
      const d = await mbJSON("https://musicbrainz.org/ws/2/url?fmt=json&inc=artist-rels&" + res.map(r => "resource=" + encodeURIComponent(r)).join("&"), 15000);
      for (const u of d.urls || (d.resource ? [d] : [])) {
        const id = (u.resource.match(/(\d+)$/) || [])[1];
        for (const r of u.relations || []) if (r.artist?.country && /^[A-Z]{2}$/.test(r.artist.country) && !/^X/.test(r.artist.country)) add(missing[0][0] + id, r.artist.country, "MusicBrainz");
      }
      mbOk = true;
    } catch {}
    for (const k of missing) if (found[k] || (wikiOk && (mbOk || !rest.length))) cache[k] = { c: found[k]?.c || [], src: found[k]?.src || "", t: Date.now() };
    store.set("origins", Object.fromEntries(Object.entries(cache).slice(-1500)));
  }
  for (const t of chart.tracks) { const o = cache[key(t)]; t.origin = o?.c || []; t.originSrc = o?.src || ""; }
  if (!wikiOk && !mbOk && !chart.tracks.some(t => t.origin.length)) throw new Error(tx`sin respuesta`);
}

function categories(t) {
  const set = new Set(), sys = t.id[0] === "d" ? "deezer" : "apple", txt = `${t.title} ${t.album || ""}`;
  for (const g of GENRES) if (t.genreIds?.some(i => g[sys].includes(i)) || t.genreNames?.some(n => g.re.test(n)) || g.text?.test(txt)) set.add(g.id);
  for (const g of SCENES) if ((set.has(g.base) && t.origin?.includes(g.from)) || (t.genreNames?.some(n => g.re.test(n)) && !t.origin?.includes(g.not))) set.add(g.id);
  return set;
}
const LATIN = /^[\p{Script=Latin}\p{N}\p{P}\p{S}\s]+$/u;
const named = n => LATIN.test(n) ? n : tr([...GENRES].reverse().find(g => g.re.test(n))?.label || n);
const genreLabel = t => t.primary && named(t.primary).replace("Latin Music", tx`Música latina`).replace("Asian Music", tx`Música asiática`) || tr((t.genreIds?.length && GENRES.find(g => g[t.id[0] === "d" ? "deezer" : "apple"].includes(t.genreIds[0]))?.label) || "") || named(t.genreNames?.[0] || "");

/* Tendencias: comparación con rankings reales guardados en visitas anteriores de este navegador. */
function applyTrend(chart) {
  if (isSpotify(chart.source)) { chart.trendSince = null; for (const t of chart.tracks) t.trend = t.delta === "re" ? "new" : t.delta; return; }
  const key = `hist:${chart.cc}:${chart.source}`, hist = store.get(key, []);
  const prev = hist.filter(h => chart.fetched - h.t >= HISTORY_GAP).at(-1);
  chart.trendSince = prev?.t || null;
  for (const t of chart.tracks) { const i = prev ? prev.ids.indexOf(t.id) : -1; t.trend = !prev ? null : i < 0 ? "new" : i + 1 - t.rank; }
  const last = hist.at(-1), before = hist.at(-2), snap = { t: chart.fetched, ids: chart.tracks.map(t => t.id) };
  if (last && last.t === snap.t) return;
  /* Una captura cada 12 h como mínimo: la más reciente se reemplaza hasta que se cumple el plazo. */
  if (last && last.t - (before?.t ?? -Infinity) < HISTORY_GAP) hist.pop();
  hist.push(snap); store.set(key, hist.slice(-HISTORY_KEEP));
}

/* ───────────── Estado ───────────── */
const S = { cc: store.get("cc", "jp"), src: store.get("src", "auto"), period: "day", month: null, view: "home", gid: "pop", known: store.get("cc", null) !== null, chart: null, busy: false, enriching: false, error: null, notes: [], origin: "all", genre: "all", q: "", scope: "all", sort: "asc", libQ: "", req: 0 };
if (!COUNTRIES[S.cc]) S.cc = "jp";
if (S.src !== "auto" && !SOURCES[S.src]) S.src = "auto";
let library = store.get("library", []);
const libKey = t => norm(t.title) + "|" + norm(t.artist);
const inLib = t => library.some(x => libKey(x) === libKey(t));

async function load(force = false) {
  const req = ++S.req, cc = S.cc, live = () => req === S.req, src0 = chosen(), ckey = `chart:${cc}:${src0}`;
  const cached = isDaily(src0 === "auto" ? sources()[0] : src0) ? null : store.get(ckey, null);
  document.documentElement.style.setProperty("--accent", COUNTRIES[cc].accent);
  S.error = null; S.notes = []; S.enriching = false;
  if (COUNTRIES[cc].svc && S.period !== "day") S.period = "day";   // solo hay ranking diario
  const same = S.chart?.cc === cc;
  if (cached) { S.chart = cached; S.chart.cached = true; if (!same) resetFilters(); }
  else if (!same || !force) { S.chart = null; resetFilters(); }
  if (cached && !force && Date.now() - cached.fetched < CACHE_TTL) {
    S.busy = false; render(!same);
    if (!cached.complete) enrich(cached, ckey, live);
    return;
  }
  S.busy = true; render(!same);
  if (force) for (const n of [...Object.values(PERIODS).map(p => `${p.dir}/${cc}`), `apple/${cc}`, `historial/${cc}`]) if (files[n]) files[n].t = 0;
  const attempts = [];
  for (const src of src0 === "auto" ? sources() : [src0]) {
    try {
      const r = await LOADERS[src](cc);
      if (!live()) return;
      const chart = { cc, source: src, period: r.period || "day", month: r.month, fetched: r.fetched || Date.now(), tracks: r.tracks, skipped: attempts, complete: false };
      applyTrend(chart); reuse(chart, cached);
      const animate = !S.chart;
      S.chart = chart; S.busy = false; if (!isDaily(src)) store.set(ckey, chart); render(animate);
      if (!isSpotify(src)) ranking(cc).then(() => live() && refreshRows()).catch(() => {});
      enrich(chart, ckey, live);
      return;
    } catch (e) { if (!live()) return; console.warn(src, e); attempts.push(`${srcName(src)}: ${e.message}`); }
  }
  S.busy = false; S.error = attempts; render(false);
}
/* Conserva lo ya consultado para las canciones que siguen en el ranking. */
function reuse(chart, old) {
  if (!old || old.source !== chart.source) return;
  const by = new Map(old.tracks.map(t => [t.id, t]));
  for (const t of chart.tracks) { const o = by.get(t.id); if (o) for (const k of ["looked", "album", "primary", "origin", "originSrc", "release"]) t[k] ||= o[k];
    if (o && chart.source !== "deezer") { t.preview ||= o.preview; t.genreNames = [...new Set([...t.genreNames, ...o.genreNames])]; } }
}
async function enrich(chart, ckey, live) {
  S.enriching = true; if (live()) render(false);
  const step = async (fn, msg) => { let ok = true; try { await fn(chart); } catch (e) { console.warn(msg, e); ok = false; if (live()) S.notes.push(msg); } if (live()) { if (!isDaily(chart.source)) store.set(ckey, stripFlags(chart)); render(false); } return ok; };
  const ok = await Promise.all([step(addDetails, tx`No se han podido cargar todos los álbumes, géneros y vistas previas.`), step(addOrigins, tx`No se ha podido consultar el origen de los artistas.`)]);
  if (ok.every(Boolean)) chart.complete = true;
  if (live()) { if (!isDaily(chart.source)) store.set(ckey, stripFlags(chart)); S.enriching = false; render(false); }
}
const stripFlags = c => ({ ...c, cached: undefined });
function resetFilters() { S.origin = "all"; S.genre = "all"; S.q = ""; $("q").value = ""; }

/* ───────────── Render ───────────── */
function matchOrigin(t, o) { return o === "all" || (o === "local" ? isLocal(t) : (t.origin || []).includes(o.toUpperCase())); }
const isLocal = t => (t.origin || []).includes(S.cc.toUpperCase());
function filtered() {
  if (!S.chart) return [];
  const q = norm(S.q);
  const out = S.chart.tracks.filter(t => matchOrigin(t, S.origin) && (S.genre === "all" || categories(t).has(S.genre)) &&
    (!q || (S.scope !== "artist" && norm(t.title).includes(q)) || (S.scope !== "title" && norm(t.artist).includes(q))));
  return S.sort === "desc" ? out.reverse() : out;
}
const isFiltered = () => S.origin !== "all" || S.genre !== "all" || norm(S.q) || S.sort !== "asc";

const searchLinks = t => { const q = encodeURIComponent(`${t.title} ${t.artist}`), id = spId(t); return { exact: !!id, yt: `https://www.youtube.com/results?search_query=${q}`, sp: id ? `https://open.spotify.com/track/${encodeURIComponent(id)}` : `https://open.spotify.com/search/${q}` }; };
function trendHTML(t) {
  if (t.trend == null && S.chart?.period === "month") return `<span class="text-mute" title="${tx`No hay un mes anterior completo con el que comparar`}">${tx`N/D`}</span>`;
  if (t.trend == null) return `<span class="text-mute" title="${isSpotify(S.chart?.source) ? tx`No hay un día anterior con el que comparar` : tx`Sin historial previo en este navegador`}">${tx`N/D`}</span>`;
  const since = isSpotify(S.chart?.source) ? ", " + topName(S.cc) + ". " + { day: tx`Respecto al día anterior`, week: tx`Respecto a la semana anterior`, month: tx`Respecto al mes anterior` }[S.chart.period] : S.chart?.trendSince ? ", " + tx`desde ${fmtDate(S.chart.trendSince)}` : "";
  if (t.trend === "new") return `<span class="text-accent font-semibold" title="${tx`No estaba en el ranking anterior`}${since}">${tx`Entra`}</span>`;
  if (t.trend > 0) return `<span class="text-emerald-400 font-semibold" title="${tx`Sube ${t.trend}`}${since}">▲ ${t.trend}</span>`;
  if (t.trend < 0) return `<span class="text-rose-400 font-semibold" title="${tx`Baja ${-t.trend}`}${since}">▼ ${-t.trend}</span>`;
  return `<span class="text-mute" title="${tx`Sin cambios`}${since}">=</span>`;
}
const img = (t, cls, eager) => t.cover ? `<img src="${esc(t.cover)}" data-src="${esc(t.cover)}" alt="" class="cover ${cls}" ${eager ? "" : 'loading="lazy"'} decoding="async">` : `<div class="cover ${cls} grid place-items-center text-mute text-xs">${tx`Sin portada`}</div>`;
const playing = t => P.track && libKey(P.track) === libKey(t);
function playBtn(t, cls) { const on = playing(t) && P.state !== "paused"; return `<button data-act="play" class="${cls}" aria-label="${on ? tx`Pausar` : tx`Reproducir`} ${esc(t.title)}">${P.track && playing(t) && P.state === "loading" ? '<span class="eq opacity-60"><i></i><i></i><i></i></span>' : svg(on ? ICON.pause : ICON.play, "size-5")}</button>`; }
function actions(t, lib) {
  const l = searchLinks(t), fav = inLib(t);
  return `<a class="ico" href="${esc(l.yt)}" target="_blank" rel="noopener noreferrer" aria-label="${tx`Buscar en YouTube`}: ${esc(t.title)}" title="${tx`Buscar en YouTube`}">${svg(ICON.yt)}</a>
    <a class="ico" href="${esc(l.sp)}" target="_blank" rel="noopener noreferrer" aria-label="${l.exact ? tx`Abrir en Spotify` : tx`Buscar en Spotify`}: ${esc(t.title)}" title="${l.exact ? tx`Abrir en Spotify` : tx`Buscar en Spotify`}">${svg(ICON.sp)}</a>
    ${lib ? `<button data-act="fav" class="btn px-3!" aria-label="${tx`Quitar de Mi biblioteca`}: ${esc(t.title)}">${tx`Eliminar`}</button>`
      : `<button data-act="fav" class="ico ${fav ? "text-accent!" : ""}" aria-pressed="${fav}" aria-label="${fav ? tx`Quitar de Mi biblioteca` : tx`Guardar en Mi biblioteca`}: ${esc(t.title)}" title="${fav ? tx`Quitar de Mi biblioteca` : tx`Guardar en Mi biblioteca`}">${svg(fav ? ICON.heartOn : ICON.heart)}</button>`}`;
}
const regionName = iso => { if (iso === "ZZ") return tx`Otro país`; try { return new Intl.DisplayNames(locale(), { type: "region" }).of(iso); } catch { return iso; } };
const originText = t => t.origin?.length ? t.origin.map(regionName).join(" / ") : "";

const infoBtn = t => `<button data-act="info" class="inline text-left cursor-pointer hover:underline underline-offset-4" aria-haspopup="dialog">${esc(t.title)}</button>`;
function row(t, i, animate, lib, signal) {
  const on = playing(t), wait = S.enriching && !t.looked;
  const genre = genreLabel(t), album = t.album || (wait && !lib ? "" : tx`Álbum no disponible`), og = originText(t);
  return `<li data-id="${esc(t.id)}" style="--i:${i}" class="row ${on ? "on" : ""} ${animate ? "rise" : ""} rounded-xl bg-panel hover:bg-raise transition-colors cursor-pointer p-2 sm:p-2.5 grid items-center gap-x-3 ${lib ? "grid-cols-[3.5rem_minmax(0,1fr)_auto]" : "grid-cols-[2.25rem_3.5rem_minmax(0,1fr)_auto] sm:grid-cols-[3.25rem_4rem_minmax(0,1fr)_auto]"}">
    ${lib ? "" : `<div class="text-center tabular-nums"><div class="wide font-extrabold text-lg sm:text-xl leading-tight">${t.rank}</div><div class="text-[11px] leading-tight">${t.places ? flag(t.cc, "w-5 mx-auto mt-1") : t.sub ? "" : trendHTML(t)}</div></div>`}
    <div class="relative">${img(t, "w-full aspect-square rounded-md")}</div>
    <div class="min-w-0 md:grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-4 md:items-center">
      <div class="min-w-0"><p class="font-semibold truncate" title="${esc(t.title)}">${infoBtn(t)}</p>
        <p class="text-sm text-soft truncate" title="${esc(t.artist)}">${esc(t.artist)}</p></div>
      <div class="min-w-0 text-xs sm:text-sm text-mute"><p class="truncate max-md:hidden" title="${esc(album)}">${esc(album)}</p>
        <p class="${signal ? "text-soft" : "truncate"}">${signal ? signal : esc(genre || (wait ? "…" : tx`Género no disponible`))}${signal ? "" : !lib && showsLocal() ? ` · ${tx`n.º ${t.nat}`} ${COUNTRIES[S.cc].inn}` : og ? " · " + esc(og) : ""}</p></div>
    </div>
    <div class="flex items-center max-sm:col-span-full max-sm:justify-end max-sm:-mb-1">${playBtn(t, "ico text-fg! bg-raise mr-1")}${actions(t, lib)}</div>
  </li>`;
}

function render(animate) { renderNav(); renderCountries(); renderStatus(); renderStats(); renderViews(); renderPodium(animate); renderDiscover(); renderList(animate); renderLibrary(); renderRadar(); }
const VIEWS = { home: "viewHome", countries: "viewCountries", genres: "viewGenres", search: "viewSearch", genre: "viewGenre", chart: "viewChart", library: "viewLibrary", radar: "viewRadar", new: "viewNew" };
/* Pestaña subrayada: periodos del ranking y partes de Novedades. */
const bigTab = (data, label, on) => `<button ${data} aria-pressed="${on}" class="wide font-extrabold text-base sm:text-xl h-12 -mb-px border-b-4 cursor-pointer transition-colors whitespace-nowrap ${on ? "border-accent text-fg" : "border-transparent text-mute hover:text-fg"}">${label}</button>`;
function renderNav() {
  document.querySelectorAll("[data-view]").forEach(b => { const on = b.dataset.view === (S.view === "radar" ? "new" : S.view); b.setAttribute("aria-current", on ? "page" : "false"); for (const c of ["bg-accent", "text-ink"]) b.classList.toggle(c, on); for (const c of ["text-fg", "hover:bg-raise"]) b.classList.toggle(c, !on); });
  $("libCount").textContent = library.length || "";
  const C = COUNTRIES[S.cc];
  $("navCountry").innerHTML = !S.known ? "" : `<span class="max-sm:hidden">· ${C.name}</span>${flag(S.cc, "sm:hidden w-4")}<span class="sr-only sm:hidden">${C.name}</span>`;
  const news = S.view === "new" || S.view === "radar"; $("newsHead").hidden = !news;
  if (news) {
    $("newsCountry").textContent = tx`Novedades ${C.inn}`;
    setHTML($("newsTabs"), [["new", tx`Recién lanzadas`], ["radar", tx`Suben y entran`]].map(([k, label]) => bigTab(`data-news="${k}"`, label, k === S.view)).join(""));
  }
  for (const [v, id] of Object.entries(VIEWS)) $(id).hidden = S.view !== v;
  $("countries").hidden = !["chart", "new", "radar"].includes(S.view); if (!$("countries").hidden) showCountry();
  $("searchBtn").setAttribute("aria-current", S.view === "search" ? "page" : "false");
  $("radar").classList.toggle("busy", S.busy || S.enriching);
}
function renderCountries() {
  const box = $("countries");
  if (box.dataset.lang !== lang) {
    box.dataset.lang = lang; box.dataset.on = "";
    box.innerHTML = countryList().map(([cc, c]) => `<button data-cc="${cc}" class="flex items-center gap-2.5 rounded-xl px-3.5 h-12 text-left cursor-pointer transition-colors border-2 min-w-0 max-md:shrink-0">${flag(cc, "w-7")}<span class="font-bold text-sm lg:text-base leading-tight max-md:whitespace-nowrap">${c.name}</span></button>`).join("");
  }
  for (const b of box.children) { const on = b.dataset.cc === S.cc; b.setAttribute("aria-pressed", on); for (const c of ["border-accent", "bg-raise"]) b.classList.toggle(c, on); for (const c of ["border-transparent", "bg-panel", "text-soft", "hover:bg-raise", "hover:text-fg"]) b.classList.toggle(c, !on); }
  showCountry();
}
/* En el móvil los países van en una fila que se desliza: el elegido queda siempre a la vista. */
function showCountry() {
  const box = $("countries"), on = box.querySelector(`[data-cc="${S.cc}"]`);
  if (!on || box.dataset.on === S.cc || getComputedStyle(box).display !== "flex" || getComputedStyle(on).flexShrink !== "0") return;   // aún sin estilos
  box.scrollLeft += on.getBoundingClientRect().left - box.getBoundingClientRect().left - 16; box.dataset.on = S.cc;
}
const netHelp = () => tx`El navegador no logra conectar con las portadas y el audio. Revisa la conexión y desactiva los bloqueadores de contenido para esta página.`;
/* Semana de un ranking semanal: los siete días que acaban en su fecha. */
const weekSpan = end => {
  const from = end - 6 * DAY, same = new Date(from).getMonth() === new Date(end).getMonth();
  if (lang === "en") return new Intl.DateTimeFormat("en", { day: "numeric", month: "long" }).formatRange(from, end);
  return tx`del ${same ? new Date(from).getDate() : fmtDay(from)} al ${fmtDay(end)}`;
};
const monthName = id => { const [y, m] = id.split("-"), n = new Intl.DateTimeFormat(locale(), { month: "long", year: "numeric" }); return n.format(new Date(y, m - 1, 15)); };
/* Días del mes ya transcurridos hasta la fecha del ranking, y cuántos de ellos faltan. */
function monthState(c) {
  const last = new Date(c.fetched), first = +c.month.from.slice(8), len = new Date(last.getFullYear(), last.getMonth() + 1, 0).getDate();
  return { open: c.month.id === c.month.all[0] && last.getDate() < len, first, gaps: last.getDate() - first + 1 - c.month.days, tail: c.month.id === c.month.all[0] ? 0 : len - last.getDate() };
}
function renderStatus() {
  const c = S.chart, el = $("status"); let h = "";
  if (S.busy && !c) h = tx`Consultando el ranking…`;
  else if (c) {
    const C = COUNTRIES[c.cc], checking = ` · ${tx`comprobando…`}`, warn = x => `<br><span class="text-amber-300">${x}</span>`;
    const localText = order => tx`${c.tracks.length} canciones de artistas ${C.adj}, ${order}`;
    const file = files[`${c.source === "apple" ? "apple" : PERIODS[c.period].dir}/${c.cc}`];
    if (c.period !== "day") {
      const m = c.month && monthState(c);
      h = `<span class="font-semibold text-fg">Spotify, ${m ? monthName(c.month.id) + (m.open ? ` (${tx`en curso`})` : "") : weekSpan(c.fetched)}</span> · ${m ? tx`suma de ${plural(c.month.days, tx`día`, tx`días`)}, hasta el ${fmtDay(c.fetched)}` : tx`ranking semanal oficial`}${S.busy ? checking : ""}<br>
      ${C.name}: ${showsLocal() ? localText(m ? tx`ordenadas por la suma de reproducciones` : tx`ordenadas por su puesto en el Top 200 semanal`) : m ? tx`canciones más escuchadas en Spotify según la suma de reproducciones` : tx`canciones más escuchadas en Spotify durante la semana`}.`;
      if (m && (m.first > 1 || m.gaps + m.tail)) h += warn(`${tx`Mes incompleto`}: ${[m.first > 1 && tx`solo hay datos desde el ${fmtDay(Date.parse(c.month.from + "T12:00:00"))}`, m.gaps + m.tail && tx`días que no se pudieron recoger: ${m.gaps + m.tail}`].filter(Boolean).join("; ")}.`);
    }
    else if (isDaily(c.source)) h = `<span class="font-semibold text-fg">${c.source === "apple" ? "Apple Music" : svcName(c.cc)}, ${fmtDay(c.fetched)}</span> · ${tx`se actualiza solo cada día`}${S.busy ? checking : ""}<br>
      ${C.name}: ${C.svc ? tx`las 50 canciones más reproducidas en Apple Music. Spotify no está disponible en China, así que no hay ranking semanal ni mensual` : showsLocal() ? localText(tx`ordenadas por su puesto en el Top 200 nacional`) : tr(SOURCES[c.source].what)}.`;
    else h = `<span class="font-semibold text-fg">${c.cached ? tx`Datos en caché` : tx`Datos recién consultados`}</span> · ${tx`última actualización ${fmtDate(c.fetched)}`} (${ago(c.fetched)})${S.busy ? ` · ${tx`actualizando…`}` : ""}<br>
      ${C.name}: ${tr(SOURCES[c.source].what)}.${c.source === "deezer" && C.deezerWeak ? ` <span class="text-amber-300">${tx`Deezer tiene pocos oyentes aquí y su lista apenas refleja la música local.`}</span>` : ""}`;
    if (isDaily(c.source) && file?.stale) h += warn(tx`Sin conexión con los datos del día. Ves la última copia guardada en este navegador.`);
    else if (isDaily(c.source) && !(c.month && c.month.id !== c.month.all[0]) && Date.now() - c.fetched > PERIODS[c.period].late * DAY) h += warn(tx`La fuente lleva ${Math.floor((Date.now() - c.fetched) / DAY)} días sin publicar un ranking nuevo.`);
    if (net.blocked) h += warn(netHelp());
    else if (S.error) h += warn(tx`No se ha podido actualizar, se muestran los últimos datos guardados.` + " " + esc(S.error.join(". ")));
    else if (c.skipped?.length) h += warn(tx`Fuente alternativa` + ": " + esc(c.skipped.join(". ")));
    if (c.tracks.length < LIMIT && !isSpotify(c.source)) h += warn(tx`La fuente solo publica ${c.tracks.length} canciones para este país.`);
    if (S.notes.length && !net.blocked) h += warn(esc(S.notes.join(" ")));
  }
  el.innerHTML = h;
  $("source").innerHTML = `<option value="auto">${tx`Automática`}</option>` + sources().map(k => `<option value="${k}">${srcName(k)}</option>`).join("");
  $("source").value = chosen(); $("sourceBox").hidden = S.period !== "day" || sources().length < 2;
  const months = S.period === "month" && c?.month?.all || [];
  $("monthBox").hidden = months.length < 2;
  if (months.length) { $("month").innerHTML = months.map(m => `<option value="${m}">${monthName(m)}</option>`).join(""); $("month").value = c.month.id; }
  $("refresh").disabled = S.busy; $("refresh").textContent = S.busy ? tx`Actualizando…` : tx`Actualizar`;
}
function topGenre() {
  const n = {}; let total = 0;
  for (const t of S.chart?.tracks || []) { const g = genreLabel(t); if (g) { n[g] = (n[g] || 0) + 1; total++; } }
  const max = Math.max(0, ...Object.values(n)), top = Object.keys(n).filter(k => n[k] === max);
  return total ? { name: top.slice(0, 2).join(" / "), n: max, total } : null;
}
function renderStats() {
  const c = S.chart, g = c && topGenre(), wait = S.busy && !c ? "…" : tx`No disponible`;
  const cell = (k, v, s) => `<div class="p-4 sm:p-5 min-w-0"><dt class="text-sm text-mute">${k}</dt><dd class="wide font-extrabold text-lg sm:text-xl mt-1 leading-tight break-words">${v}</dd><dd class="text-xs text-mute mt-1">${s || ""}</dd></div>`;
  $("stats").innerHTML = cell(tx`País`, COUNTRIES[S.cc].name, tx`Territorio ${S.cc.toUpperCase()}`) + cell(tx`Canciones`, c ? c.tracks.length : wait, c ? tx`${c.tracks.filter(t => t.preview || t.hasPreview).length} con vista previa` : "") +
    cell(tx`Género predominante`, g ? esc(g.name) : wait, g ? tx`${g.n} de ${g.total} con género conocido` : "") + cell(S.period === "day" ? tx`Última actualización` : tx`Datos hasta`, c ? isDaily(c.source) ? fmtDay(c.fetched) : (Date.now() - c.fetched < DAY ? fmtTime(c.fetched) : fmtDate(c.fetched)) : wait, c ? isDaily(c.source) ? { day: tx`Ranking diario`, week: tx`Ranking semanal`, month: c.month && tx`Suma de ${plural(c.month.days, tx`día`, tx`días`)}` }[c.period] : (c.cached ? tx`Desde la caché` + ", " : "") + ago(c.fetched) : "");
}
const TOP = 5;
const hasTop = () => S.chart && !isFiltered() && S.chart.tracks.length > TOP;
function renderViews() {
  $("periods").hidden = !!COUNTRIES[S.cc].svc;
  setHTML($("periods"), Object.entries(PERIODS).map(([k, p]) => bigTab(`data-period="${k}"`, tr(p.name), k === S.period)).join(""));
  const el = $("views"), on = COUNTRIES[S.cc].sources.includes("splocal"); el.hidden = !on; if (!on) return;
  const src = S.chart?.source, b = (v, label, act) => `<button data-src="${v}" aria-pressed="${act}" class="flex-1 rounded-full h-10 px-4 sm:px-5 text-sm font-semibold cursor-pointer whitespace-nowrap ${act ? "bg-accent text-ink" : "text-soft hover:text-fg"}">${label}</button>`;
  setHTML(el, b("auto", tx`Artistas ${COUNTRIES[S.cc].adj}`, src === "splocal") + b("spotify", tx`Top 50 general`, src === "spotify"));
}
function renderPodium(animate) {
  const el = $("podium"), c = S.chart, grid = "grid gap-3 grid-cols-2 md:grid-cols-4 lg:grid-cols-5";
  if (!c) { el.innerHTML = S.busy ? `<div class="${grid}"><div class="sk rounded-2xl h-80 md:h-64 lg:h-96 col-span-full lg:col-span-1"></div>${'<div class="sk rounded-2xl h-72 lg:h-96"></div>'.repeat(TOP - 1)}</div>` : ""; return; }
  if (!hasTop()) { el.innerHTML = ""; return; }
  paintHTML(el, `<ol class="${grid}">${c.tracks.slice(0, TOP).map((t, i) => `
    <li data-id="${esc(t.id)}" style="--i:${i * 2}" class="row ${playing(t) ? "on" : ""} ${animate ? "rise" : ""} ${i ? "" : "col-span-full lg:col-span-1 md:max-lg:flex-row"} rounded-2xl bg-panel overflow-hidden flex flex-col min-w-0 cursor-pointer">
      <div class="relative ${i ? "" : "md:max-lg:w-64 md:max-lg:shrink-0"}">${img(t, "w-full aspect-square", true)}
        <span class="wide absolute left-0 bottom-0 bg-panel rounded-tr-2xl px-3.5 pt-2 font-black ${i ? "text-3xl" : "text-5xl lg:text-3xl"} leading-none tabular-nums">${t.rank}</span></div>
      <div class="p-3.5 flex-1 flex flex-col min-w-0"><p class="font-bold leading-snug line-clamp-2 ${i ? "" : "max-lg:text-xl"}" title="${esc(t.title)}">${infoBtn(t)}</p>
        <p class="text-sm text-soft mt-0.5 line-clamp-1">${esc(t.artist)}</p>
        <p class="text-xs text-mute mt-1 line-clamp-1">${[genreLabel(t) || tx`Género no disponible`, originText(t)].filter(Boolean).map(esc).join(" · ")}</p>
        <p class="text-xs mt-1">${showsLocal() ? `<span class="text-soft">${tx`N.º ${t.nat}`} ${COUNTRIES[S.cc].inn}</span> · ` : tx`Tendencia` + ": "}${trendHTML(t)}</p>
        <div class="flex items-center max-[359px]:flex-wrap mt-auto pt-3 -ml-1 [&>*]:size-9! max-sm:[&>*]:size-[2.125rem]!">${playBtn(t, "inline-grid place-items-center rounded-full bg-accent text-ink cursor-pointer shrink-0 mr-0.5")}${actions(t)}</div></div></li>`).join("")}</ol>`);
}
/* Repinta conservando las portadas ya cargadas, para que no parpadeen ni vuelvan a pedirse. */
function paintHTML(el, h) {
  const old = new Map();
  for (const i of el.querySelectorAll("img.cover")) if (i.complete && i.naturalWidth) old.set(i.dataset.src, (old.get(i.dataset.src) || []).concat(i));
  el.innerHTML = h;
  for (const i of el.querySelectorAll("img.cover")) { const o = old.get(i.dataset.src)?.pop(); if (o) { o.className = i.className; i.replaceWith(o); } }
}
function renderDiscover() {
  const c = S.chart, C = COUNTRIES[S.cc], ts = c?.tracks || [], n = ts.length;
  const local = ts.filter(isLocal), known = ts.filter(t => t.origin?.length).length, other = known - local.length, unk = n - known;
  const pct = x => n ? (x / n * 100) + "%" : 0;
  $("originChips").hidden = showsLocal();
  $("localShare").innerHTML = showsLocal() ? `<p class="text-soft max-w-prose">${tx`Aquí solo hay artistas ${C.adj}. En «Top 50 general» puedes ver cuánto pesan frente al resto.`}</p>` : !c ? "" : `<p class="text-soft max-w-prose">${known ? `${tx`<strong class="text-fg">${local.length} de ${n}</strong> canciones son de artistas ${C.adj}, ${other} de artistas de otros países y ${unk} sin origen confirmado.`}${unk && isSpotify(c.source) ? ` <button data-act="origins" class="underline underline-offset-4 cursor-pointer text-fg">${tx`Revisar`}</button>` : ""}` : S.enriching ? tx`Consultando el origen de los artistas…` : tx`No hay datos de origen disponibles para estos artistas.`}</p>
    ${known ? `<div class="flex gap-0.5 h-2.5 mt-3 rounded-full overflow-hidden" aria-hidden="true"><div class="bg-accent" style="width:${pct(local.length)}"></div><div class="bg-soft" style="width:${pct(other)}"></div><div class="bg-line" style="width:${pct(unk)}"></div></div>` : ""}`;
  const picks = local.filter(t => t.rank > 10).slice(0, 12), box = $("picks"), pos = box.firstElementChild?.querySelector(".scroller")?.scrollLeft || 0;
  paintHTML(box, isFiltered() || showsLocal() || picks.length < 3 ? "" : `<div><h3 class="font-bold mt-6">${tx`Artistas ${C.adj} más allá del Top 10`}</h3><ul class="scroller flex gap-3 mt-3 -mx-4 px-4 sm:mx-0 sm:px-0 py-1">${picks.map(t => `
    <li data-id="${esc(t.id)}" class="w-36 shrink-0"><button data-act="play" class="block w-full text-left cursor-pointer group" aria-label="${tx`Reproducir`} ${esc(t.title)}"><span class="relative block">${img(t, "w-36 h-36 rounded-xl")}<span class="absolute right-2 bottom-2 grid place-items-center size-9 rounded-full bg-accent text-ink">${svg(playing(t) && P.state !== "paused" ? ICON.pause : ICON.play, "size-4")}</span></span>
      <span class="block font-semibold text-sm mt-2 truncate">${esc(t.title)}</span><span class="block text-sm text-soft truncate">${t.rank}. ${esc(t.artist)}</span></button></li>`).join("")}</ul></div>`);
  const sc = box.querySelector(".scroller"); if (sc) sc.scrollLeft = pos;
  const chip = (kind, id, label, count) => `<button class="chip shrink-0" data-${kind}="${id}" aria-pressed="${S[kind] === id}">${label}<small>${!c ? "" : kind === "origin" && id !== "all" && !known ? (S.enriching ? "…" : tx`N/D`) : count}</small></button>`;
  /* Solo los orígenes con canciones: los países de la app y cualquier otro que tenga al menos tres. */
  const from = cc => ts.filter(t => matchOrigin(t, cc)).length, others = [...new Set(ts.flatMap(t => t.origin || []))].map(x => x.toLowerCase()).filter(x => !COUNTRIES[x] && (from(x) > 2 || S.origin === x)).sort((a, b) => from(b) - from(a));
  setHTML($("originChips"), chip("origin", "all", tx`Todos los orígenes`, n) + chip("origin", "local", tx`Música local`, local.length) + countryList().map(([cc, x]) => cc !== S.cc && (from(cc) || S.origin === cc) ? chip("origin", cc, x.name, from(cc)) : "").join("") + others.map(x => chip("origin", x, esc(regionName(x.toUpperCase())), from(x))).join(""));
  const cats = ts.map(categories);
  setHTML($("genreChips"), chip("genre", "all", tx`Todos los géneros`, n) + CHART_GENRES.map(g => { const k = cats.filter(s => s.has(g.id)).length; return (g.optional || g.from) && !k ? "" : chip("genre", g.id, esc(tr(g.label)), k); }).join(""));
}
/* Reemplaza los chips sin perder el foco del teclado ni la posición de desplazamiento. */
function setHTML(el, h) {
  const f = el.contains(document.activeElement) ? { ...document.activeElement.dataset } : null, x = el.scrollLeft;
  el.innerHTML = h; el.scrollLeft = x;
  if (f) { const [k, v] = Object.entries(f)[0] || []; if (k) el.querySelector(`[data-${k}="${CSS.escape(v)}"]`)?.focus({ preventScroll: true }); }
}
function visible() { const l = filtered(); return hasTop() ? l.slice(TOP) : l; }
function renderList(animate) {
  const el = $("list"), c = S.chart;
  if (!c) {
    $("resultNote").textContent = "";
    el.innerHTML = S.busy ? '<li class="sk rounded-xl h-20"></li>'.repeat(8) : S.error ? `<li class="rounded-2xl bg-panel p-6 sm:p-8"><p class="font-bold text-lg">${tx`No se ha podido cargar el ranking`}: ${COUNTRIES[S.cc].name}</p><p class="text-soft text-sm mt-2 max-w-prose">${tx`Ninguna fuente ha respondido y no hay datos guardados. Comprueba la conexión o si un bloqueador de contenido está activo.`}</p><p class="text-mute text-sm mt-2 break-words">${esc(S.error.join(". "))}</p><button class="btn mt-4 bg-accent! text-ink!" data-act="retry">${tx`Reintentar`}</button></li>` : "";
    return;
  }
  const all = filtered(), list = visible();
  $("resultNote").textContent = isFiltered() ? tx`${all.length} de ${c.tracks.length} canciones` : "";
  paintHTML(el, all.length ? list.map((t, i) => row(t, i, animate)).join("") : `<li class="rounded-2xl bg-panel p-6"><p class="font-bold">${tx`Ninguna canción coincide`}</p><p class="text-sm text-soft mt-1 max-w-prose">${S.enriching ? tx`Todavía se están consultando géneros y orígenes.` : tx`Solo se clasifican canciones cuyo género u origen confirma una fuente.`}</p><button class="btn mt-4" data-act="clear">${tx`Quitar filtros`}</button></li>`);
}
function renderLibrary() {
  const q = norm(S.libQ), list = library.filter(t => !q || norm(t.title + " " + t.artist).includes(q));
  $("libNote").textContent = library.length ? `${plural(library.length, tx`canción guardada`, tx`canciones guardadas`)} ${typeof Cuenta !== "undefined" && Cuenta.activa() ? tx`en tu cuenta` : tx`en este navegador`}.` : "";
  $("libQ").hidden = library.length < 2;
  paintHTML($("libList"), library.length ? (list.length ? list.map((t, i) => row(t, i, false, true)).join("") : `<li class="text-soft">${tx`Ninguna canción guardada coincide.`}</li>`)
    : `<li class="rounded-2xl bg-panel p-6 sm:p-8"><p class="font-bold text-lg">${tx`Aún no has guardado canciones`}</p><p class="text-soft text-sm mt-2">${tx`Pulsa el corazón de cualquier canción del ranking y aparecerá aquí, sea del país que sea.`}</p><button class="btn mt-4 bg-accent! text-ink!" data-view="chart">${tx`Ir al ranking`}</button></li>`);
}

/* ───────────── Radar ─────────────
   Todo sale del Top 200 completo del país. «Días» y «mejor puesto» son los que publica kworb.net;
   la comparación a 7 días usa el historial que guarda el proceso diario. */
/* ───────────── Rutas ─────────────
   La dirección guarda dónde está cada uno: #inicio, #paises, #generos, #buscar, #pe, #pe/novedades, #pe/radar, #genero/pop y #biblioteca.
   Así funcionan el botón Atrás, recargar y compartir enlaces. */
const PATHS = { new: "novedades", radar: "radar" }, PAGES = { home: "inicio", countries: "paises", genres: "generos", search: "buscar", library: "biblioteca" };
const route = () => PAGES[S.view] || (S.view === "genre" ? "genero/" + S.gid : S.cc + (PATHS[S.view] ? "/" + PATHS[S.view] : ""));
function saveRoute() { if (location.hash.slice(1) !== route()) history.pushState(null, "", "#" + route()); }
function pickCountry(cc) {
  const same = cc === S.cc; S.cc = cc; S.known = true; store.set("cc", cc);
  if (!same) load(); else renderNav();
}
function readRoute() {
  const [a, b] = location.hash.slice(1).split("/");
  if (Object.hasOwn(COUNTRIES, a)) { S.view = Object.keys(PATHS).find(k => PATHS[k] === b) || "chart"; if (a !== S.cc || !S.known) pickCountry(a); }
  else if (a === "genero" && [...CHART_GENRES, ...LISTS].some(g => g.id === b)) { if (b !== S.gid) { W.more = false; W.rel = ""; } S.view = "genre"; S.gid = b; }
  else S.view = Object.keys(PAGES).find(k => PAGES[k] === a) || "home";
}
function showView() { renderNav(); renderLibrary(); linkLibrary(); loadRadar(); loadWorld(); scrollTo({ top: 0 }); if (S.view === "search") $("homeQ").focus(); }

/* ───────────── Inicio y géneros ─────────────
   Reúnen los rankings diarios de todos los países: el Top 200 de Spotify y, en China, el Top 100 de Apple Music. */
const W = { by: {}, subs: {}, sort: "top", rel: "", q: "", all: false, found: [], failed: 0, busy: false, cc: "all", kind: "all", more: false, list: [] };
const GENRE_SHOW = 50;
const loadingWorld = () => W.busy ? Object.keys(W.by).length < Object.keys(COUNTRIES).length : !Object.keys(W.by).length && !W.failed;
async function loadWorld() {
  if (!["home", "countries", "genres", "search", "genre"].includes(S.view)) return;
  renderHome(); renderGenre();
  if (W.busy) return;
  W.busy = true; let failed = 0;
  await Promise.all(Object.keys(COUNTRIES).map(async cc => {
    try { const r = await ranking(cc); W.by[cc] = { day: r.fetched, tracks: r.tracks.map(t => ({ ...t, cc, cats: categories(t) })) }; } catch { failed++; }
    renderHome();
  }).concat(LISTS.map(async g => {
    try { const f = await dataFile("generos/" + g.id); W.subs[g.id] = { day: Date.parse(f.dia + "T12:00:00"), artists: f.artistas, tracks: f.tracks.map((t, i) => ({ ...fromData(t), sub: g.id, ...(t.pos && { kind: t.kind, rank: i + 1, primary: KINDS[t.kind], pos: countryList().filter(([cc]) => t.pos[cc]).map(([cc]) => [cc, t.pos[cc]]).sort((a, b) => a[1] - b[1]) }) })), fresh: (f.nuevas || []).map(t => ({ ...fromData(t), sub: g.id, rank: "" })) }; } catch (e) { console.warn(g.id, e); }
  })));
  W.busy = false; W.failed = failed; renderHome(); renderGenre();
}
/* Une las canciones repetidas entre países. Cada una queda con su mejor puesto y la lista de países donde suena. */
function worldTracks() {
  const by = new Map();
  for (const { tracks } of Object.values(W.by)) for (const t of tracks) { const k = spId(t) || t.key, l = by.get(k); if (!l) by.set(k, [t]); else if (!l.some(x => x.cc === t.cc)) l.push(t); }
  return [...by.values()].map(l => { l.sort((a, b) => a.nat - b.nat); return { ...l[0], places: l }; }).sort((a, b) => a.nat - b.nat);
}
const where = t => [t, ...t.places.filter(p => p.cc !== t.cc)].map((p, i) => i ? `${tx`n.º ${p.nat}`} ${COUNTRIES[p.cc].inn}` : `<span class="text-fg font-semibold">${tx`N.º ${p.nat}`} ${COUNTRIES[p.cc].inn}</span>${moveMark(t.delta)}`);
/* Buscador general: todas las palabras deben estar en el título o el artista. Mira los rankings diarios de todos
   los países y las listas de metal, anime y videojuegos. */
const SEARCH_SHOW = 30;
const missing = n => !n ? "" : " " + (n > 1 ? tx`Faltan ${n} países por un fallo de conexión.` : tx`Falta un país por un fallo de conexión.`);
function renderSearch() {
  if (S.view !== "search") return;
  const words = norm(W.q).split(" ").filter(Boolean); W.found = [];
  $("homeResults").hidden = !words.length; $("searchHint").hidden = !!words.length;
  if (!words.length) return;
  if (loadingWorld()) { $("homeFound").textContent = tx`Buscando…`; $("homeList").innerHTML = '<div class="grid gap-1.5">' + '<div class="sk rounded-xl h-20"></div>'.repeat(3) + "</div>"; return; }
  const q = words.join(" "), hit = t => { const x = norm(t.title) + " " + norm(t.artist); return words.every(w => x.includes(w)); };
  /* Primero lo que coincide exactamente o empieza igual; después, por puesto. */
  const near = t => Math.min(...[norm(t.title), ...t.artist.split(", ").map(norm)].map(x => x === q ? 0 : x.startsWith(q) ? 1 : 2));
  const charts = worldTracks().filter(hit).map(t => [near(t), t]).sort((a, b) => a[0] - b[0] || a[1].nat - b[1].nat).map(x => x[1]);
  const seen = new Set(charts.map(libKey)), metal = [];
  for (const g of LISTS) for (const t of [...W.subs[g.id]?.tracks || [], ...W.subs[g.id]?.fresh || []]) if (hit(t) && !seen.has(libKey(t))) { seen.add(libKey(t)); metal.push(t); }
  const all = [...charts, ...metal]; W.found = W.all ? all : all.slice(0, SEARCH_SHOW);
  const typed = esc(W.q.trim()), out = `<a class="underline underline-offset-4 text-fg" href="https://open.spotify.com/search/${encodeURIComponent(W.q.trim())}" target="_blank" rel="noopener noreferrer">${tx`Buscar en Spotify`}</a>`;
  $("homeFound").innerHTML = (all.length ? tx`${plural(all.length, tx`canción`, tx`canciones`)} con «${typed}».` + (charts.length ? "" : " " + tx`Ninguna está hoy en los rankings de los países.`) : tx`«${typed}» no está hoy en los rankings de los países ni en las listas de metal, anime y videojuegos.` + ` ${out}.`) + missing(W.failed);
  paintHTML($("homeList"), all.length ? `<ol data-section="search" class="grid gap-1.5">${W.found.map((t, i) => row(t, i, false, false, t.places ? where(t).join(" · ") : tx`En la lista de <span class="text-fg font-semibold">${tr(LISTS.find(g => g.id === t.sub).label)}</span>`)).join("")}</ol>${all.length > W.found.length ? `<button class="btn mt-4" data-act="moreFound">${tx`Ver las ${all.length} canciones`}</button>` : ""}` : "");
}
/* Primera vista: solo dos caminos, por país o por género. */
function renderDoors() {
  const covers = W.busy && !Object.keys(W.subs).length ? [] : doorCovers();
  paintHTML($("homeDoors"), [
    ["paises", tx`Top Canciones por País`, tx`Los rankings de hoy en ${countryList().length} países`, countryList().map(([cc]) => flag(cc, "w-9 sm:w-11")).join(""), "grid-cols-5"],
    ["generos", tx`Top Canciones por Género`, tx`Metal, J-Pop, J-Rock, K-Pop y muchos más`, covers.length ? covers.map(t => img(t, "size-11 sm:size-14 rounded-lg", true)).join("") : W.busy ? '<span class="sk size-11 sm:size-14 rounded-lg"></span>'.repeat(8) : "", "grid-cols-4"],
  ].map(([to, title, text, art, cols]) => `<a href="#${to}" class="group flex flex-col rounded-3xl bg-panel hover:bg-raise transition-colors p-6 sm:p-8 min-w-0 sm:min-h-72">
      <h2 class="wide font-black text-[1.7rem] sm:text-4xl leading-[1.05] text-balance max-w-[22rem]">${title}</h2>
      <p class="text-soft mt-3">${text}</p>
      <span class="flex items-end justify-between gap-4 mt-auto pt-7"><span class="grid ${cols} gap-2">${art}</span>
        <span class="grid place-items-center size-12 rounded-full bg-accent text-ink shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true">${svg('<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>')}</span></span></a>`).join(""));
}
/* La canción más alta de cada uno de los primeros géneros, sin repetir portada. */
function doorCovers() {
  const out = [];
  for (const x of genreCards(worldTracks())) { const t = x.l.find(t => t.cover && !out.some(o => o.cover === t.cover || o.artist === t.artist)); if (t) out.push(t); if (out.length === 8) break; }
  return out;
}
/* Géneros con canciones: primero metal, J-Pop, J-Rock y K-Pop, en ese orden; después, los demás de más a menos canciones. */
function genreCards(all) {
  const of = g => ({ g, l: all.filter(t => t.cats.has(g.id)) });
  return [...SUBGENRES.filter(g => W.subs[g.id]).map(g => ({ g, l: W.subs[g.id].tracks })), ...SCENES.map(of), { g: ANIME, l: W.subs.anime?.tracks || [] }, ...GENRES.filter(g => g.id !== "anime").map(of).sort((a, b) => b.l.length - a.l.length)].filter(x => x.l.length);
}
function renderHome() {
  if (S.view === "home") return renderDoors();
  if (S.view === "search") return renderSearch();
  const wait = loadingWorld();
  if (S.view === "countries") {
    paintHTML($("homeCountries"), countryList().map(([cc, c]) => { const w = W.by[cc], t = w?.tracks[0];
      return `<a href="#${cc}" class="flex lg:flex-col items-center lg:items-stretch gap-4 lg:gap-3 rounded-2xl bg-panel hover:bg-raise transition-colors p-3 min-w-0">
      ${t ? img(t, "size-20 lg:size-auto lg:w-full lg:aspect-square rounded-xl shrink-0", true) : `<div class="${wait ? "sk " : "bg-raise "}size-20 lg:size-auto lg:w-full lg:aspect-square rounded-xl shrink-0"></div>`}
      <span class="min-w-0 lg:px-1 lg:pb-1"><span class="flex items-center gap-2 font-bold text-lg leading-tight">${flag(cc, "w-6")}${c.name}</span>
        <span class="block text-sm truncate mt-1">${t ? `<span class="text-mute">${tx`N.º ${1}`}</span> ${esc(t.title)}` : wait ? "…" : tx`Número 1 no disponible`}</span><span class="block text-sm text-soft truncate">${t ? esc(t.artist) : ""}</span></span></a>`; }).join(""));
    $("homeDay").textContent = tx`Cada país, con su número 1 más reciente en Spotify. En China, en Apple Music.` + missing(W.failed);
  }
  if (S.view !== "genres") return;
  if (wait) { $("homeGenres").innerHTML = '<div class="sk rounded-2xl h-24"></div>'.repeat(12); return; }
  const all = worldTracks(), none = all.filter(t => !t.cats.size).length;
  $("homeGenreNote").textContent = tx`Las canciones de todos los países, juntas. Las listas de metal salen de la popularidad en Deezer, y la de anime y videojuegos, de las ventas en iTunes.` + (none ? " " + tx`${none} de ${all.length} canciones no aparecen porque su género no se conoce o es demasiado general.` : "") + missing(W.failed);
  paintHTML($("homeGenres"), genreCards(all).map(({ g, l }) => { const c = l.find(t => t.cover); return `
    <a href="#genero/${g.id}" class="flex items-center justify-between gap-2 rounded-2xl bg-panel hover:bg-raise transition-colors p-3.5 sm:p-4 min-h-24 min-w-0">
      <span class="min-w-0"><span class="block font-bold max-sm:text-[15px] leading-snug">${esc(tr(g.label))}</span><span class="block text-sm text-soft mt-1">${plural(l.length, tx`canción`, tx`canciones`)}</span></span>
      ${c ? img(c, "size-11 sm:size-14 rounded-lg shrink-0 max-[359px]:hidden", true) : ""}</a>`; }).join(""));
}
const genreTab = (g, n) => `<button class="chip shrink-0" data-gid="${g.id}" aria-pressed="${g.id === S.gid}">${esc(tr(g.label))}<small>${n}</small></button>`;
const countryTab = (cc, label, n) => `<button class="chip shrink-0" data-gcc="${cc}" aria-pressed="${cc === W.cc}">${cc === "all" ? "" : flag(cc, "w-4")}${label}<small>${n}</small></button>`;
const moreBtn = n => n > W.list.length ? `<button class="btn mt-4" data-act="moreGenre">${tx`Ver las ${n} canciones`}</button>` : "";
/* Movimiento desde el día anterior, para ver qué novedades están subiendo. */
const moveMark = d => d === "new" ? ' <span class="text-accent font-semibold whitespace-nowrap">' + tx`Entra hoy` + "</span>" : d > 0 ? ` <span class="text-emerald-400 font-semibold whitespace-nowrap" title="${tx`Sube ${d}`}. ${tx`Respecto al día anterior`}">▲ ${d}</span>` : d < 0 ? ` <span class="text-rose-400 font-semibold whitespace-nowrap" title="${tx`Baja ${-d}`}. ${tx`Respecto al día anterior`}">▼ ${-d}</span>` : "";
/* Aplica el orden y el filtro de lanzamiento. «every» son todas las canciones y «top» las que tienen puesto. */
function releaseView(every, top) {
  const dated = every.filter(releaseText), since = new Date(Date.now() - 365 * DAY).toISOString().slice(0, 7);
  const months = new Map(), years = new Map(), add = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  for (const t of dated) { if (t.release.slice(0, 7) >= since) add(months, t.release.slice(0, 7)); add(years, t.release.slice(0, 4)); }
  if (W.rel && !months.has(W.rel) && !years.has(W.rel)) W.rel = "";
  const desc = m => [...m].sort((a, b) => b[0].localeCompare(a[0])), opt = (v, label, n) => `<option value="${v}">${label}${n ? ` (${n})` : ""}</option>`;
  $("genreRel").innerHTML = opt("", tx`Cualquier fecha`) + (months.size ? `<optgroup label="${tx`Por mes`}">${desc(months).map(([m, n]) => opt(m, cap(monthName(m)), n)).join("")}</optgroup>` : "") + (years.size ? `<optgroup label="${tx`Por año`}">${desc(years).map(([y, n]) => opt(y, y, n)).join("")}</optgroup>` : "");
  $("genreRel").value = W.rel; $("relBox").hidden = false;
  setHTML($("genreSort"), [["top", tx`Más populares`], ["new", tx`Más recientes`]].map(([k, label]) => `<button data-gsort="${k}" aria-pressed="${k === W.sort}" class="rounded-full h-10 px-4 text-sm font-semibold cursor-pointer whitespace-nowrap ${k === W.sort ? "bg-accent text-ink" : "text-soft hover:text-fg"}">${label}</button>`).join(""));
  const byDate = W.sort === "new", full = W.rel ? dated.filter(t => t.release.startsWith(W.rel)) : byDate ? dated : top;
  const out = byDate ? [...full].sort((a, b) => b.release.localeCompare(a.release)) : full, none = every.length - dated.length;
  $("relNote").textContent = (byDate || W.rel) && none ? tx`Canciones que no aparecen porque no se conoce su fecha de lanzamiento con seguridad: ${none}.` : "";
  W.list = W.more ? out : out.slice(0, GENRE_SHOW);
  return out;
}
const boxText = (title, text, cls = "") => `<div class="rounded-2xl bg-panel p-6 ${cls}"><p class="font-bold">${title}</p><p class="text-sm text-soft mt-1">${text}</p></div>`;
function paintGenre(full, signal) {
  const item = (t, i) => row(t, i, false, false, `<span class="text-fg font-semibold">${releaseText(t) || tx`Fecha no disponible`}</span> · ${signal(t)}`);
  const list = (l, cls = "") => `<ol data-section="genre" class="grid gap-1.5 ${cls}">${l.map(item).join("")}</ol>`;
  const months = W.sort === "new" ? [...new Set(W.list.map(t => t.release.slice(0, 7)))] : [];
  paintHTML($("genreBody"), !full.length ? boxText(tx`No hay canciones con esta selección`, tx`Elige otro género, país o fecha.`)
    : (months.length ? months.map(m => `<section class="mt-7"><h3 class="wide font-extrabold text-xl">${cap(monthName(m))}</h3>${list(W.list.filter(t => t.release.startsWith(m)), "mt-3")}</section>`).join("") : list(W.list)) + moreBtn(full.length));
}
/* Pestañas de todos los géneros. Al entrar se deja a la vista la elegida. */
function renderGenreTabs(all) {
  const tabs = $("genreTabs");
  const l = genreCards(all); if (!l.some(x => x.g.id === S.gid)) l.push({ g: CHART_GENRES.find(g => g.id === S.gid), l: [] });
  setHTML(tabs, l.filter(x => x.g).map(x => genreTab(x.g, x.l.length)).join(""));
  const on = tabs.querySelector('[aria-pressed="true"]');
  if (on && W.shown !== S.gid) { tabs.scrollLeft += on.getBoundingClientRect().left - tabs.getBoundingClientRect().left - 16; W.shown = S.gid; }
}
/* Anime y videojuegos: el puesto es el de ventas en iTunes, dentro de cada etiqueta y de cada país. */
function renderAnime() {
  const D = W.subs.anime, pill = (k, label, n) => `<button class="chip shrink-0" data-kind="${k}" aria-pressed="${k === W.kind}">${label}<small>${n}</small></button>`;
  renderGenreTabs(worldTracks());
  const mine = D.tracks.filter(t => W.kind === "all" || t.kind === W.kind), at = (t, cc) => t.pos.find(p => p[0] === cc)?.[1];
  if (W.cc !== "all" && !mine.some(t => at(t, W.cc))) W.cc = "all";
  const full = W.cc === "all" ? mine.map((t, i) => ({ ...t, rank: i + 1 })) : mine.filter(t => at(t, W.cc)).map(t => ({ ...t, rank: at(t, W.cc) })).sort((a, b) => a.rank - b.rank);
  $("genreKind").hidden = false;
  setHTML($("genreKind"), pill("all", tx`Todas`, D.tracks.length) + Object.entries(KINDS).map(([k, label]) => pill(k, tr(label), D.tracks.filter(t => t.kind === k).length)).join(""));
  $("genreNote").textContent = tx`Canciones más compradas en iTunes con las etiquetas oficiales «Anime» y «Videojuegos», del ${fmtDay(D.day)}. Mide ventas, no reproducciones.` + " " + (W.cc === "all" ? tx`Primero, las que se compran en más países. En Corea del Sur y China iTunes no publica esta lista.` : tx`Ordenadas por su puesto en ese país. Cada etiqueta tiene su propio número 1.`);
  setHTML($("genreCountries"), [["all", tx`Todos los países`, mine.length], ...countryList().map(([cc, C]) => [cc, C.name, mine.filter(t => at(t, cc)).length]).filter(x => x[2])].map(x => countryTab(...x)).join(""));
  const view = releaseView(full, full);
  paintGenre(view, t => `${tr(KINDS[t.kind])} · ` + posText(W.cc === "all" ? t.pos : [[W.cc, t.rank], ...t.pos.filter(p => p[0] !== W.cc)]));
}
const posText = l => l.slice(0, 3).map(([cc, n]) => `${tx`n.º ${n}`} ${COUNTRIES[cc].inn}`).join(" · ") + (l.length > 3 ? " " + tx`y ${l.length - 3} más` : "");
function renderSubgenre(g) {
  const D = W.subs[g.id], of = cc => D.tracks.filter(t => t.origin.includes(cc.toUpperCase()));
  $("genreTitle").textContent = tr(g.label); W.list = [];
  if (!D) {
    for (const id of ["genreCountries", "genreNote"]) $(id).innerHTML = "";
    $("genreBody").innerHTML = W.busy ? '<div class="grid gap-1.5">' + '<div class="sk rounded-xl h-20"></div>'.repeat(6) + "</div>" : boxText(tx`No se ha podido cargar esta lista`, tx`Revisa la conexión y vuelve a entrar.`);
    return;
  }
  if (g === ANIME) return renderAnime();
  renderGenreTabs(worldTracks());
  if (W.cc !== "all" && !of(W.cc).length) W.cc = "all";
  /* Las novedades solo entran al ordenar o filtrar por fecha: no forman parte de la lista de populares. */
  const all = [...D.tracks, ...D.fresh], base = W.cc === "all" ? all : all.filter(t => t.origin.includes(W.cc.toUpperCase()));
  const view = releaseView(base, base.filter(t => t.nat));
  $("genreNote").textContent = tx`Canciones de ${D.artists} artistas que MusicBrainz clasifica como ${g.label}, con su popularidad mundial en Deezer del ${fmtDay(D.day)}: no mide lo que suena en cada país. «Más populares» lleva tres canciones por artista como máximo, y «Más recientes» suma sus lanzamientos del último año.`;
  setHTML($("genreCountries"), countryTab("all", tx`Todos los artistas`, D.tracks.length) + countryList().filter(([cc]) => of(cc).length).map(([cc, C]) => countryTab(cc, tx`Artistas ${C.adj}`, of(cc).length)).join(""));
  paintGenre(view, t => esc(originText(t) || tx`Origen sin confirmar`));
}
function renderGenre() {
  if (S.view !== "genre") return;
  $("genreKind").hidden = true;
  const sub = LISTS.find(x => x.id === S.gid); if (sub) return renderSubgenre(sub);
  const g = CHART_GENRES.find(x => x.id === S.gid), ccs = Object.keys(W.by), wait = loadingWorld();
  $("genreTitle").textContent = tr(g.label);
  if (wait || !ccs.length) {
    for (const id of ["genreTabs", "genreCountries", "genreNote"]) $(id).innerHTML = ""; W.list = [];
    $("genreBody").innerHTML = wait ? '<div class="grid gap-1.5">' + '<div class="sk rounded-xl h-20"></div>'.repeat(6) + "</div>" : boxText(tx`No se han podido cargar los rankings`, tx`Revisa la conexión y vuelve a entrar.`);
    return;
  }
  const all = worldTracks(), mine = all.filter(t => t.cats.has(g.id));
  if (W.cc !== "all" && !mine.some(t => t.places.some(p => p.cc === W.cc))) W.cc = "all";
  /* Con un país elegido manda el puesto de ese país. */
  const full = W.cc === "all" ? mine : mine.filter(t => t.places.some(p => p.cc === W.cc)).map(t => ({ ...t.places.find(p => p.cc === W.cc), places: t.places })).sort((a, b) => a.nat - b.nat);
  const view = releaseView(full, full);
  const newest = W.sort === "new", C = COUNTRIES[W.cc], vague = g.from ? all.filter(t => t.origin.includes(g.from) && !t.cats.size).length : 0;
  $("genreNote").textContent = [
    g.from && (g.id === "jrock" ? tx`Canciones catalogadas como rock, de artistas con origen confirmado en Japón.` : g.id === "jpop" ? tx`Canciones catalogadas como pop, de artistas con origen confirmado en Japón.` : tx`Canciones catalogadas como pop, de artistas con origen confirmado en Corea del Sur, o como K-Pop.`),
    C ? newest ? tx`Canciones del ${topName(W.cc)} diario de ${svcName(W.cc)}, de la más nueva a la más antigua.` : tx`Canciones del ${topName(W.cc)} diario de ${svcName(W.cc)}, ordenadas por su puesto.` : newest ? tx`Canciones de los rankings diarios de todos los países, de la más nueva a la más antigua.` : tx`Canciones de los rankings diarios de todos los países, ordenadas por su mejor puesto en cualquiera de ellos.`,
    vague && tx`Canciones de artistas de ese país que no aparecen porque ninguna fuente indica su género exacto: ${vague}.`].filter(Boolean).join(" ") + missing(W.failed);
  renderGenreTabs(all);
  setHTML($("genreCountries"), [["all", tx`Todos los países`, mine.length], ...countryList().filter(([cc]) => W.by[cc]).map(([cc, C]) => [cc, C.name, mine.filter(t => t.places.some(p => p.cc === cc)).length]).filter(x => x[2])].map(x => countryTab(...x)).join(""));
  const few = l => l.slice(0, 3).join(" · ") + (l.length > 3 ? " " + tx`y ${l.length - 3} más` : "");
  paintGenre(view, t => few(where(t)));
}

/* ───────────── Novedades ─────────────
   Canciones del Top 200 diario lanzadas en los últimos meses. Las fechas de reediciones ya vienen descartadas. */
const NV = { cc: null, day: 0, tracks: [], list: [], unknown: 0, local: false, error: "", req: 0 };
const NEW_DAYS = 90;
async function loadNew() {
  const cc = S.cc, req = ++NV.req;
  if (NV.cc !== cc) Object.assign(NV, { cc, day: 0, tracks: [], list: [], error: "" });
  renderNew();
  try {
    const r = await ranking(cc); if (req !== NV.req) return;
    const since = new Date(r.fetched - NEW_DAYS * DAY).toISOString().slice(0, 10);
    Object.assign(NV, { day: r.fetched, error: "", unknown: r.tracks.filter(t => !releaseText(t)).length,
      tracks: r.tracks.filter(t => releaseText(t) && t.release >= since).map(t => ({ ...t, trend: t.delta === "re" ? "new" : t.delta })).sort((a, b) => b.release.localeCompare(a.release) || a.nat - b.nat) });
  } catch (e) { if (req !== NV.req) return; NV.error = e.message; }
  renderNew();
}
const cap = s => s.replace(/^./, x => x.toUpperCase());
/* «Diciembre de 2026», a partir de una fecha completa. Sin fecha completa no se supone el mes. */
const releaseText = t => /^\d{4}-\d\d-\d\d$/.test(t.release || "") ? cap(monthName(t.release.slice(0, 7))) : "";
function renderNew() {
  if (S.view !== "new") return;
  const C = COUNTRIES[S.cc], iso = S.cc.toUpperCase(); 
  if (NV.error || !NV.day || NV.cc !== S.cc) {
    $("newNote").textContent = ""; $("newChips").innerHTML = "";
    $("newBody").innerHTML = NV.error ? boxText(tx`No se han podido cargar las novedades`, `${esc(NV.error)}. ${tx`Revisa la conexión y vuelve a entrar.`}`) : '<div class="grid gap-1.5">' + '<div class="sk rounded-xl h-20"></div>'.repeat(6) + "</div>";
    return;
  }
  const local = NV.tracks.filter(t => t.origin.includes(iso)); NV.list = NV.local ? local : NV.tracks;
  $("newNote").textContent = tx`Lanzadas en los últimos ${NEW_DAYS} días y presentes en el ${topName(S.cc)} de ${svcName(S.cc)} del ${fmtDay(NV.day)}. Las más recientes van primero.` + (NV.unknown ? " " + tx`Canciones de esa lista sin fecha conocida: ${NV.unknown}.` : "");
  const chip = (v, label, n) => `<button class="chip shrink-0" data-new="${v}" aria-pressed="${NV.local === (v === "local")}">${label}<small>${n}</small></button>`;
  setHTML($("newChips"), chip("all", tx`Todas`, NV.tracks.length) + chip("local", tx`Artistas ${C.adj}`, local.length));
  const months = [...new Set(NV.list.map(t => t.release.slice(0, 7)))];
  paintHTML($("newBody"), months.map(m => { const l = NV.list.filter(t => t.release.startsWith(m)); return `<section class="mt-7"><h3 class="wide font-extrabold text-xl">${cap(monthName(m))} <span class="text-sm font-semibold text-mute">${plural(l.length, tx`canción`, tx`canciones`)}</span></h3>
    <ol data-section="new" class="mt-3 grid gap-1.5">${l.map((t, i) => row(t, i, false, false, `<span class="text-fg font-semibold">${releaseText(t)}</span>${genreLabel(t) ? " · " + esc(genreLabel(t)) : ""}`)).join("")}</ol></section>`; }).join("")
    || boxText(tx`No hay canciones nuevas con esta selección`, NV.local ? tx`Prueba con «Todas».` : tx`Vuelve en unos días.`, "mt-4"));
}

const RD = { cc: null, day: "", tracks: [], hist: {}, error: "", busy: false, local: false, noXmas: false, period: "day", more: {}, lists: {}, req: 0 };
const RECENT = 30, SHOW = 8;
const sectionList = sec => sec === "new" ? NV.list : sec === "genre" ? W.list : sec === "search" ? W.found : RD.lists[sec] || [];
async function loadRadar(force) {
  if (S.view === "new") return loadNew();
  if (S.view !== "radar") return;
  const cc = S.cc, req = ++RD.req;
  if (RD.cc !== cc) Object.assign(RD, { cc, tracks: [], hist: {}, more: {}, error: "", busy: true });
  renderRadar();
  try {
    const r = await ranking(cc), h = await dataFile("historial/" + cc, force).catch(() => ({}));
    if (req !== RD.req) return;
    Object.assign(RD, { day: r.day, tracks: r.tracks.map(t => ({ ...t, trend: t.delta === "re" ? "new" : t.delta })), hist: h, error: "" });
  } catch (e) { if (req !== RD.req) return; RD.error = e.message; }
  RD.busy = false; renderRadar();
}
/* Día guardado más cercano a hace una semana (entre 6 y 8 días antes). */
function weekAgo() {
  const at = d => Date.parse(d + "T12:00:00Z"), now = at(RD.day);
  return Object.keys(RD.hist).filter(d => { const n = (now - at(d)) / DAY; return n >= 6 && n <= 8; }).sort((a, b) => Math.abs(now - at(a) - 7 * DAY) - Math.abs(now - at(b) - 7 * DAY))[0];
}
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
function spark(t) {
  const days = Object.keys(RD.hist).sort().slice(-14); if (days.length < 3) return "";
  const pts = days.map((d, i) => [i / (days.length - 1) * 60 + 2, RD.hist[d].indexOf(t.key)]);
  let d = "", up = false; for (const [x, r] of pts) { if (r < 0) { up = false; continue; } d += `${up ? "L" : "M"}${x.toFixed(1)} ${(2 + r / 199 * 16).toFixed(1)}`; up = true; }
  return `<svg viewBox="0 0 64 20" class="inline-block w-16 h-5 ml-2 align-middle text-accent" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${tx`Puesto en los últimos ${days.length} días`}"><path d="${d}"/></svg>`;
}
function radarLists() {
  const iso = S.cc.toUpperCase(), ts = RD.tracks.filter(t => (!RD.local || t.origin.includes(iso)) && (!RD.noXmas || !categories(t).has("xmas")));
  const wk = weekAgo(), old = wk && RD.hist[wk], period = old ? RD.period : "day";
  const jump = t => { if (period === "day") return typeof t.delta === "number" ? t.delta : 0; const i = old.indexOf(t.key); return i < 0 ? 0 : i + 1 - t.nat; };
  return { wk, period, jump,
    enter: ts.filter(t => typeof t.delta === "string").sort((a, b) => (a.delta === "re") - (b.delta === "re") || a.nat - b.nat),
    up: ts.map(t => [jump(t), t]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]),
    fresh: RD.tracks.filter(t => t.origin.includes(iso) && t.days <= RECENT && (!RD.noXmas || !categories(t).has("xmas"))) };
}
function renderRadar() {
  if (S.view !== "radar") return;
  const C = COUNTRIES[S.cc]; 
  if (RD.error || !RD.tracks.length) {
    $("radarNote").textContent = ""; $("radarChips").innerHTML = "";
    $("radarBody").innerHTML = RD.error ? boxText(tx`No se han podido cargar las novedades`, `${esc(RD.error)}. ${tx`Revisa la conexión y vuelve a entrar.`}`) : '<div class="grid gap-1.5">' + '<div class="sk rounded-xl h-20"></div>'.repeat(6) + "</div>";
    return;
  }
  const L = radarLists(), saved = Object.keys(RD.hist).length, xmas = RD.tracks.filter(t => categories(t).has("xmas")).length;
  RD.lists = { enter: L.enter, up: L.up, fresh: L.fresh };
  $("radarNote").textContent = tx`Cambios en el ${topName(S.cc)} de ${svcName(S.cc)} del ${fmtDay(Date.parse(RD.day + "T12:00:00"))}.`;
  const chip = (k, label, on) => `<button class="chip shrink-0" data-radar="${k}" aria-pressed="${!!on}">${label}</button>`;
  setHTML($("radarChips"), chip("local", tx`Solo artistas ${C.adj}`, RD.local) + (xmas ? chip("noXmas", tx`Sin canciones de Navidad`, RD.noXmas) : ""));
  const block = (key, title, sub, signal, extra = "") => {
    const l = L[key], n = RD.more[key] ? l.length : SHOW;
    return `<section class="mt-8" data-section="${key}"><h3 class="wide font-extrabold text-lg sm:text-xl">${title}</h3><p class="text-sm text-soft mt-1 max-w-prose">${sub}</p>${extra}
      <ul class="mt-3 grid gap-1.5">${l.length ? l.slice(0, n).map((t, i) => row({ ...t, rank: t.nat }, i, false, false, signal(t))).join("") : `<li class="rounded-xl bg-panel p-4 text-sm text-soft">${RD.tracks.every(t => t.delta == null) ? tx`Todavía no hay un día anterior con el que comparar. Estará listo mañana.` : tx`Hoy no hay ninguna.`}</li>`}</ul>
      ${l.length > n ? `<button class="btn mt-3" data-radar="more:${key}">${tx`Ver las ${l.length} canciones`}</button>` : ""}</section>`;
  };
  const next = new Date(Date.parse(Object.keys(RD.hist).sort()[0] + "T12:00:00") + 7 * DAY);
  const period = `<div class="flex flex-wrap items-center gap-2 mt-3">${chip("day", tx`Desde el día anterior`, L.period === "day")}${L.wk ? chip("week", tx`En 7 días`, L.period === "week") : saved ? `<span class="text-sm text-mute">${tx`La comparación a 7 días estará lista con el ranking del ${fmtDay(next)}.`}</span>` : ""}</div>`;
  paintHTML($("radarBody"),
    (C.svc ? "" : block("fresh", tx`Artistas ${C.adj} que despegan`, tx`Canciones de artistas locales con ${RECENT} días o menos en el Top 200, de mejor a peor puesto.`, t => tx`${plural(t.days, tx`día`, tx`días`)} en el Top 200, mejor puesto ${t.peak}` + spark(t))) +
    block("up", tx`Las que más suben`, L.period === "week" ? tx`Puestos ganados desde el ${fmtDay(noon(L.wk))}.` : tx`Puestos ganados desde el día anterior.`, t => tx`Sube ${plural(L.jump(t), tx`puesto`, tx`puestos`)}: del ${t.nat + L.jump(t)} al ${t.nat}` + spark(t), period) +
    block("enter", tx`Entran al ${topName(S.cc)}`, tx`No estaban el día anterior. Primero las que aparecen por primera vez.`, t => (t.delta === "new" ? `<span class="text-accent font-semibold">${tx`Nueva`}</span>` : tx`Vuelve a la lista` + (t.days ? " · " + tx`${plural(t.days, tx`día`, tx`días`)} en total` : "")) + spark(t)));
}

/* ───────────── Corrección de orígenes ───────────── */
const OR = { all: [] };
async function openOrigins() {
  $("orQ").value = ""; $("origins").showModal();
  try { const f = await dataFile("ranking/" + S.cc), m = new Map(); for (const t of f.tracks) if (!m.has(t.artists[0][0])) m.set(t.artists[0][0], { id: t.artists[0][0], name: t.artists[0][1], origin: t.origin, nat: t.nat }); OR.all = [...m.values()]; }
  catch { OR.all = []; }
  renderOrigins();
}
function renderOrigins() {
  const q = norm($("orQ").value), un = a => !originOf(a.id, a.origin).length, list = OR.all.filter(a => q ? norm(a.name).includes(q) : un(a) || fixes[a.id]).slice(0, 40);
  const left = OR.all.filter(un).length;
  $("orNote").textContent = !OR.all.length ? tx`No se han podido leer los artistas.` : q ? plural(list.length, tx`artista`, tx`artistas`) : `${COUNTRIES[S.cc].name}: ` + (left ? tx`${plural(left, tx`artista`, tx`artistas`)} sin origen confirmado.` : tx`todos los artistas tienen origen. Busca uno para corregirlo.`);
  const base = Object.keys(COUNTRIES).map(c => c.toUpperCase());
  $("orList").innerHTML = list.map(a => {
    const o = originOf(a.id, a.origin), v = o.join(","), opts = [...new Set([...base, ...a.origin, ...o])];
    return `<li class="rounded-xl bg-raise p-3 flex flex-wrap items-center gap-x-3 gap-y-2"><span class="min-w-0 grow basis-40"><span class="font-semibold block break-words">${esc(a.name)}</span><span class="text-xs text-mute">${tx`N.º ${a.nat}`}${fixes[a.id] ? " · " + tx`corregido por ti` : ""}</span></span>
      <select data-artist="${esc(a.id)}" class="field h-10! bg-ink!" aria-label="${tx`Origen`}: ${esc(a.name)}"><option value="">${tx`Sin confirmar`}</option>${opts.map(c => `<option value="${c}" ${c === v ? "selected" : ""}>${esc(regionName(c))}</option>`).join("")}${o.length > 1 ? `<option value="${v}" selected>${esc(o.map(regionName).join(" / "))}</option>` : ""}${a.origin.length || fixes[a.id] ? `<option value="*">${tx`Volver al dato original`}</option>` : ""}<option value="ZZ" ${v === "ZZ" ? "selected" : ""}>${tx`Otro país`}</option></select></li>`;
  }).join("");
  $("orSave").hidden = !Object.keys(fixes).length;
  const m = location.hostname.match(/^([\w-]+)\.github\.io$/), repo = location.pathname.split("/")[1];
  $("orLink").hidden = !(m && repo); if (m && repo) $("orLink").href = `https://github.com/${m[1]}/${repo}/edit/main/datos/origenes.json`;
}
async function fixOrigin(id, v) {
  const a = OR.all.find(x => x.id === id); if (!a) return;
  if (v === "*") delete fixes[id]; else fixes[id] = { nombre: a.name, paises: v ? v.split(",") : [] };
  if (!store.set("originfix", fixes)) toast(tx`El navegador no permite guardar datos: el cambio se perderá al cerrar la página`);
  renderOrigins();
  if (isSpotify(S.chart?.source)) { S.chart = null; await load(); }
  loadRadar();
}
async function copyFixes() {
  try {
    const f = await getJSON("datos/origenes.json"); Object.assign(f.artistas, fixes);
    await navigator.clipboard.writeText(JSON.stringify(f, null, 2) + "\n"); toast(tx`Texto copiado`);
  } catch { toast(tx`No se ha podido copiar el texto. Inténtalo de nuevo con conexión.`); }
}

/* ───────────── Biblioteca ───────────── */
function toggleFav(t) {
  library = store.get("library", library);
  const k = libKey(t), had = library.some(x => libKey(x) === k);
  if (had) library = library.filter(x => libKey(x) !== k);
  else { const { id, sp = spId(t), appleId, deezerId, hasPreview, title, artist, album, cover, url, preview, primary, genreIds, genreNames, origin } = t; library.unshift({ id, sp, appleId, deezerId, hasPreview, title, artist, album, cover, url, preview, primary, genreIds, genreNames, origin, cc: t.cc || S.cc, links: searchLinks(t), saved: Date.now() }); }
  toast(store.set("library", library) ? (had ? tx`Eliminada de Mi biblioteca` : tx`Guardada en Mi biblioteca`) : tx`El navegador no permite guardar datos: la biblioteca se perderá al cerrar la página`);
  if (typeof Cuenta !== "undefined") Cuenta.cambio(t, had);
  renderNav(); refreshRows();
}
addEventListener("storage", e => { if (e.key === "jpr:library") { library = store.get("library", []); renderNav(); refreshRows(); } });
function refreshRows() {
  const a = document.activeElement, li = a?.closest?.("[data-id]"), sec = li?.closest("[data-section]")?.dataset.section, sel = li && `${sec ? `[data-section="${sec}"]` : "#" + li.closest("[id]").id} [data-id="${CSS.escape(li.dataset.id)}"] [data-act="${a.dataset.act}"]`;
  renderPodium(false); renderDiscover(); renderList(false); renderLibrary(); renderNew(); renderRadar(); renderGenre(); renderSearch(); renderSong();
  if (sel && a.dataset.act) document.querySelector(sel)?.focus({ preventScroll: true });
}

/* ───────────── Ficha de una canción ─────────────
   Reúne lo guardado de la canción en su país: puesto de hoy, récord, semana, mes e historial diario. */
const SG = { t: null, cc: "", queue: [], req: 0, data: null };
const num = n => new Intl.NumberFormat(locale()).format(n);
const noon = d => Date.parse(d + "T12:00:00");
async function openSong(t, cc, queue) {
  Object.assign(SG, { t, cc, queue, data: null }); const req = ++SG.req;
  renderSong(); if (!$("song").open) $("song").showModal(); $("song").scrollTop = 0;
  if (t.sub) return;
  const only = COUNTRIES[cc].svc;   // sin ranking semanal ni mensual
  const [day, week, month, hist] = await Promise.all([ranking(cc), only ? null : ranking(cc, "week"), only ? null : ranking(cc, "month"), dataFile("historial/" + cc)].map(p => p?.catch(() => null)));
  if (req !== SG.req) return;
  const id = only ? t.appleId && "a" + t.appleId : spId(t), find = r => r && id ? r.tracks.find(x => x.key === id) : null;
  SG.data = { id, day, week, month, now: find(day), wk: find(week), mo: find(month), hist: hist && id ? songDays(hist, id) : [] };
  renderSong();
}
/* Un punto por día natural: rank es null si estaba fuera del Top 200 y undefined si ese día no se recogió. */
function songDays(hist, id) {
  const days = Object.keys(hist).sort(), out = [];
  if (!days.length) return out;
  for (let t = noon(days[0]); t <= noon(days.at(-1)) + 1; t += DAY) {
    const x = new Date(t), d = [x.getFullYear(), String(x.getMonth() + 1).padStart(2, "0"), String(x.getDate()).padStart(2, "0")].join("-");
    out.push({ d, t, rank: hist[d] ? hist[d].indexOf(id) + 1 || null : undefined });
  }
  return out;
}
const dayText = p => p.rank ? tx`N.º ${p.rank}` : p.rank === null ? tx`Fuera del ${topName(SG.cc)}` : tx`Sin datos`;
function songMove(d) { return d === "new" ? tx`Nueva en la lista` : d === "re" ? tx`Vuelve a la lista` : d > 0 ? `<span class="text-emerald-400">▲ ${d}</span> ${tx`desde el día anterior`}` : d < 0 ? `<span class="text-rose-400">▼ ${-d}</span> ${tx`desde el día anterior`}` : d === 0 ? tx`Igual que el día anterior` : ""; }
function renderSong() {
  const { t, cc, data: D } = SG; if (!t) return;
  const C = COUNTRIES[cc], body = $("songBody"), f = body.contains(document.activeElement) && document.activeElement.dataset.act, open = body.querySelector("details")?.open;
  const cell = (k, v, s) => `<div class="bg-raise rounded-xl p-3.5 min-w-0"><dt class="text-xs text-mute">${k}</dt><dd class="wide font-extrabold text-lg leading-tight mt-1">${v}</dd><dd class="text-xs text-soft mt-1">${s || ""}</dd></div>`;
  const about = [t.album, releaseText(t) ? `${tx`Lanzamiento`}: ${monthName(t.release.slice(0, 7))}` : ""].filter(Boolean).join(" · "), kind = [genreLabel(t), originText(t)].filter(Boolean).join(" · ");
  const seen = D?.hist.filter(p => p.rank) || [], last = seen.at(-1);
  let h = "";
  if (t.pos) h = `<dl class="grid grid-cols-2 gap-2 mt-5">${cell(tx`Mejor puesto`, tx`N.º ${t.pos[0][1]}`, `${tr(KINDS[t.kind])}, ${COUNTRIES[t.pos[0][0]].name}`)}${cell(tx`Se compra en`, plural(t.pos.length, tx`país`, tx`países`), tx`Entre los más vendidos`)}</dl>
    <ul class="mt-4 text-sm text-soft grid gap-1">${t.pos.map(([p, n]) => `<li class="flex items-center gap-2">${flag(p, "w-5")}${COUNTRIES[p].name}: <strong class="text-fg">${tx`n.º ${n}`}</strong></li>`).join("")}</ul><p class="mt-4 text-sm text-soft">${tx`Puesto de ventas en iTunes entre las canciones con su misma etiqueta.`}</p>`;
  else if (t.sub) h = `<dl class="grid grid-cols-2 gap-2 mt-5">${cell(tx`Puesto en la lista`, t.nat ? tx`N.º ${t.nat}` : tx`Novedad`, tx`De ${SUBGENRES.find(g => g.id === t.sub).label}`)}${cell(tx`País del artista`, esc(originText(t)) || tx`Sin confirmar`, tx`Según MusicBrainz`)}</dl><p class="mt-4 text-sm text-soft">${tx`La lista ordena por popularidad en Deezer en todo el mundo. No hay historial de puestos para estas canciones.`}</p>`;
  else if (!D) h = '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">' + '<div class="sk rounded-xl h-24"></div>'.repeat(4) + '</div><div class="sk rounded-xl h-48 mt-6"></div>';
  else {
    const n = D.now;
    if (n) h += `<dl class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">${cell(tx`Puesto actual`, tx`N.º ${n.nat}`, songMove(n.delta))}${n.peak ? cell(tx`Mejor puesto`, tx`N.º ${n.peak}`, n.peak === n.nat ? tx`Lo tiene ahora` : tx`En el ranking diario`) : ""}${n.days ? cell(tx`En el Top 200`, plural(n.days, tx`día`, tx`días`), tx`En total`) : ""}${n.streams ? cell(tx`Reproducciones`, num(n.streams), fmtDay(D.day.fetched)) : cell(tx`Reproducciones`, tx`No disponible`, tx`${svcName(cc)} no las publica`)}</dl>`;
    else h += `<p class="bg-raise rounded-xl p-4 mt-5 text-sm text-soft">${!D.day ? tx`No se ha podido leer el ranking diario. Revisa la conexión.` : `${C.name}: ${tx`no aparece en el ${topName(cc)} diario de ${svcName(cc)} del ${fmtDay(D.day.fetched)}.`}${last ? " " + tx`La última vez fue el ${fmtDay(last.t)}, en el n.º ${last.rank}.` : ""}`}</p>`;
    const per = [D.wk && `<li>${tx`Semana ${weekSpan(D.week.fetched)}`}: <strong class="text-fg">${tx`n.º ${D.wk.nat}`}</strong></li>`, D.mo && `<li>${cap(monthName(D.month.month.id))}, ${tx`suma de ${plural(D.month.month.days, tx`día`, tx`días`)}`}: <strong class="text-fg">${tx`n.º ${D.mo.nat}`}</strong></li>`].filter(Boolean);
    if (per.length) h += `<ul class="mt-4 text-sm text-soft grid gap-1">${per.join("")}</ul>`;
    if (seen.length) h += `<h3 class="font-bold mt-6">${tx`Evolución en el ${topName(cc)}`}</h3>
      <p class="text-xs text-mute mt-1">${tx`Puesto de cada día. El historial empieza el ${fmtDay(D.hist[0].t)}.`}</p>
      ${D.hist.length > 1 ? '<div id="songChart" class="relative mt-3 h-48"></div>' : ""}
      <details class="mt-3 text-sm" ${open ? "open" : ""}><summary class="cursor-pointer text-soft hover:text-fg w-max">${tx`Ver puestos por día`}</summary><table class="mt-2 w-full max-w-xs tabular-nums"><thead class="sr-only"><tr><th>${tx`Día`}</th><th>${tx`Puesto`}</th></tr></thead><tbody>${[...D.hist].reverse().map(p => `<tr class="border-b border-line"><td class="py-1.5 text-soft">${fmtDay(p.t)}</td><td class="py-1.5 text-right">${dayText(p)}</td></tr>`).join("")}</tbody></table></details>`;
  }
  paintHTML(body, `<div data-id="${esc(t.id)}"><div class="flex gap-4 items-start">
      <div class="w-24 sm:w-32 shrink-0">${img(t, "w-full aspect-square rounded-xl", true)}</div>
      <div class="min-w-0 flex-1"><h2 id="sgTitle" class="font-extrabold text-xl sm:text-2xl leading-tight break-words">${esc(t.title)}</h2><p class="text-soft mt-1 break-words">${esc(t.artist)}</p>
        <p class="text-xs text-mute mt-1.5">${esc(about)}</p><p class="text-xs text-mute mt-0.5">${esc(kind)}</p></div>
      <button data-close class="ico -mr-2 -mt-2" aria-label="${tx`Cerrar`}" title="${tx`Cerrar`}">${svg('<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>')}</button></div>
    <div class="flex items-center gap-1 mt-4">${playBtn(t, "inline-grid place-items-center size-11 rounded-full bg-accent text-ink cursor-pointer shrink-0 mr-1")}${actions(t)}<span class="ml-auto text-sm text-mute text-right">${t.pos ? "iTunes" : t.sub ? "Deezer" : svcName(cc) + ", " + C.name}</span></div>${h}</div>`);
  drawSong();
  if (f) body.querySelector(`[data-act="${f}"]`)?.focus({ preventScroll: true });
}
/* Línea de puestos, con el n.º 1 arriba. Los días fuera del Top 200 cortan la línea. */
function drawSong() {
  const box = $("songChart"); if (!box || !box.clientWidth) return;
  const pts = SG.data.hist, W = box.clientWidth, H = box.clientHeight, L = 34, R = 72, T = 14, B = 24, ranks = pts.filter(p => p.rank).map(p => p.rank);
  let lo = Math.min(...ranks), hi = Math.max(...ranks); const pad = Math.max(2, Math.ceil((hi - lo) * .12), Math.ceil((8 - hi + lo) / 2)); lo = Math.max(1, lo - pad); hi = Math.min(COUNTRIES[SG.cc].top || 200, Math.max(hi + pad, lo + 8));
  const x = i => L + i / (pts.length - 1) * (W - L - R), y = r => T + (r - lo) / (hi - lo) * (H - T - B), ticks = [lo, Math.round((lo + hi) / 2), hi];
  let d = "", pen = false, dots = "";
  pts.forEach((p, i) => { if (!p.rank) { pen = false; return; } d += `${pen ? "L" : "M"}${x(i).toFixed(1)} ${y(p.rank).toFixed(1)}`; const alone = !pen && !pts[i + 1]?.rank; pen = true; if (alone || pts.length <= 14) dots += `<circle cx="${x(i)}" cy="${y(p.rank)}" r="4" fill="var(--accent)" stroke="var(--color-panel)" stroke-width="2"/>`; });
  const li = pts.findLastIndex(p => p.rank), end = pts[li], short = t => new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).format(t);
  box.innerHTML = `<svg width="${W}" height="${H}" class="block" style="touch-action:pan-y" role="img" aria-label="${tx`Puesto por día, del ${fmtDay(pts[0].t)} al ${fmtDay(pts.at(-1).t)}. Mejor: ${Math.min(...ranks)}. Último: ${end.rank}.`}" font-size="12">
    ${ticks.map(r => `<line x1="${L}" x2="${W - R}" y1="${y(r)}" y2="${y(r)}" stroke="var(--color-line)"/><text x="${L - 8}" y="${y(r) + 4}" text-anchor="end" fill="var(--color-mute)">${r}</text>`).join("")}
    <text x="${L}" y="${H - 4}" fill="var(--color-mute)">${short(pts[0].t)}</text><text x="${W - R}" y="${H - 4}" text-anchor="end" fill="var(--color-mute)">${short(pts.at(-1).t)}</text>
    <line id="sgLine" y1="${T}" y2="${H - B}" stroke="var(--color-mute)" visibility="hidden"/>
    <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${dots}
    <circle id="sgDot" r="5" fill="var(--accent)" stroke="var(--color-panel)" stroke-width="2" ${dots && pts.length <= 14 ? 'visibility="hidden"' : ""} cx="${x(li)}" cy="${y(end.rank)}"/>
    <text x="${x(li) + 10}" y="${y(end.rank) + 4}" font-size="13" font-weight="700" fill="var(--color-fg)">${tx`N.º ${end.rank}`}</text></svg>
    <div id="sgTip" class="absolute top-0 pointer-events-none rounded-lg bg-ink border border-line px-2.5 py-1.5 text-xs whitespace-nowrap" hidden></div>`;
  const s = box.firstElementChild, tip = $("sgTip"), line = $("sgLine");
  const hide = () => { tip.hidden = true; line.setAttribute("visibility", "hidden"); };
  s.onpointermove = s.onpointerdown = e => {
    const i = Math.max(0, Math.min(pts.length - 1, Math.round((e.clientX - s.getBoundingClientRect().left - L) / (W - L - R) * (pts.length - 1)))), p = pts[i];
    line.setAttribute("x1", x(i)); line.setAttribute("x2", x(i)); line.setAttribute("visibility", "visible");
    tip.innerHTML = `<strong>${dayText(p)}</strong> <span class="text-soft">${fmtDay(p.t)}</span>`; tip.hidden = false;
    tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(i) - tip.offsetWidth / 2)) + "px"; tip.style.top = p.rank && y(p.rank) < 50 ? H - B - 34 + "px" : "0";
  };
  s.onpointerleave = hide;
}

/* ───────────── Reproductor ───────────── */
const audio = new Audio(); audio.preload = "none";
const P = { track: null, state: "idle", queue: [], token: 0 };
audio.volume = Math.min(1, Math.max(0, +store.get("vol", 0.8) || 0));
async function findPreview(t) {
  if (t.deezerId) {   // las URL de Deezer caducan: se pide una nueva en cada reproducción
    try { const d = await deezer("track/" + t.deezerId); if (d.preview) return https(d.preview); } catch {}
  } else if (t.preview) return t.preview;
  const country = t.cc || S.cc;
  if (t.appleId) for (const st of new Set([country, "us"])) try {
    const r = (await itunesApi(`lookup?id=${t.appleId}&country=${st}&entity=song`)).results?.find(r => String(r.trackId) === t.appleId);
    if (r?.previewUrl) return https(r.previewUrl);
  } catch {}
  try {
    const d = await itunesApi(`search?term=${encodeURIComponent(t.title + " " + t.artist)}&country=${country}&media=music&entity=song&limit=15`);
    const ti = norm(t.title), ar = norm(t.artist);
    const hit = (d.results || []).find(r => { const a = norm(r.artistName); return r.previewUrl && norm(r.trackName) === ti && a && (a === ar || ar.includes(a) || a.includes(ar)); });
    if (hit) return https(hit.previewUrl);
  } catch {}
  return "";
}
async function play(t, queue) {
  if (P.track && libKey(P.track) === libKey(t) && P.state !== "idle") return toggle();
  const tk = ++P.token;
  audio.pause(); audio.removeAttribute("src");
  if (queue) P.queue = queue;
  P.track = t; P.state = "loading"; paint();
  const url = await findPreview(t);
  if (tk !== P.token) return;
  if (!url) return fail(net.blocked ? tx`El navegador bloquea el audio de esta página. Revisa los bloqueadores de contenido.` : tx`«${t.title}» no tiene vista previa disponible. Puedes buscarla en YouTube o Spotify.`);
  if (!t.deezerId) t.preview = url;
  audio.src = url;
  try { await audio.play(); } catch (e) { if (tk === P.token && e.name !== "AbortError") fail(e.name === "NotAllowedError" ? tx`El navegador ha bloqueado el audio. Pulsa reproducir de nuevo.` : net.blocked ? tx`El navegador bloquea el audio de esta página. Revisa los bloqueadores de contenido.` : tx`No se ha podido cargar la vista previa de «${t.title}».`); }
}
function fail(msg) { P.token++; audio.pause(); audio.removeAttribute("src"); P.track = null; P.state = "idle"; paint(); toast(msg); }
function toggle() { if (P.state === "loading") return; if (audio.paused) audio.play().catch(() => fail(tx`No se ha podido reanudar la vista previa.`)); else audio.pause(); }
function skip(d) { const i = P.queue.findIndex(t => P.track && libKey(t) === libKey(P.track)), n = P.queue[i + d]; if (n) play(n); else toast(d > 0 ? tx`Has llegado al final de la lista` : tx`Esta es la primera canción de la lista`); }
audio.addEventListener("playing", () => { P.state = "playing"; paint(); });
audio.addEventListener("pause", () => { if (P.state === "playing") { P.state = "paused"; paint(); } });
audio.addEventListener("ended", () => { P.state = "paused"; audio.currentTime = 0; paint(); });
audio.addEventListener("timeupdate", () => {
  const d = audio.duration || 30, c = audio.currentTime; $("pBar").style.width = Math.min(100, c / d * 100) + "%";
  $("pTime").textContent = `0:${String(Math.floor(c)).padStart(2, "0")} / 0:${String(Math.round(d)).padStart(2, "0")}`;
  if (c >= 30) { audio.pause(); audio.currentTime = 0; }
});
function paint() {
  const t = P.track; $("player").hidden = !t;
  if (t) {
    const pc = $("pCover"); if (pc.dataset.src !== (t.cover || "")) { pc.dataset.src = t.cover || ""; pc.dataset.retry = 0; if (t.cover) pc.src = t.cover; else pc.removeAttribute("src"); }
    $("pTitle").textContent = t.title; $("pArtist").textContent = (P.state === "loading" ? tx`Cargando vista previa…` + " " : "") + t.artist;
    const on = P.state !== "paused"; $("pPlay").innerHTML = svg(on ? ICON.pause : ICON.play, "size-6"); $("pPlay").setAttribute("aria-label", on ? tx`Pausar` : tx`Reanudar`);
    if (P.state === "loading") { $("pBar").style.width = 0; $("pTime").textContent = ""; }
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, artwork: t.cover ? [{ src: t.cover }] : [] });
  }
  document.title = t && P.state === "playing" ? `${t.title} · Music Radar` : "Music Radar";
  refreshRows();
}
function paintVol() { $("pVol").value = audio.muted ? 0 : audio.volume; $("pMute").innerHTML = svg(audio.muted || !audio.volume ? ICON.mute : ICON.vol); $("pMute").setAttribute("aria-label", audio.muted ? tx`Activar sonido` : tx`Silenciar`); }

/* ───────────── Eventos ───────────── */
document.addEventListener("click", e => {
  let b = e.target.closest("button");
  /* Tocar cualquier parte libre de una canción abre su ficha. */
  if (!b && !e.target.closest("a, dialog")) b = e.target.closest("li.row[data-id]")?.querySelector('[data-act="info"]');
  if (!b) return;
  const d = b.dataset;
  if (d.view) {
    /* «Ranking» vuelve siempre al ranking completo del país elegido, sin filtros. */
    if (d.view === "chart") { resetFilters(); S.sort = $("sort").value = "asc"; render(false); }
    S.view = d.view; saveRoute(); showView();
  }
  else if (d.lang) return;
  else if (d.cc) { if (d.cc !== S.cc) { pickCountry(d.cc); saveRoute(); loadRadar(); } }
  else if (d.news) { if (d.news !== S.view) { S.view = d.news; saveRoute(); showView(); } }
  else if (d.act === "moreFound") { W.all = true; renderSearch(); }
  else if (d.gid) { S.gid = d.gid; W.more = false; W.rel = ""; saveRoute(); renderGenre(); }
  else if (d.kind) { W.kind = d.kind; W.more = false; renderGenre(); }
  else if (d.gsort) { W.sort = d.gsort; W.more = false; renderGenre(); }
  else if (d.gcc) { W.cc = d.gcc; W.more = false; renderGenre(); }
  else if (d.act === "moreGenre") { W.more = true; renderGenre(); }
  else if (d.period) { if (d.period !== S.period) { S.period = d.period; S.chart = null; load(); } }
  else if (d.src) { S.src = d.src; store.set("src", S.src); S.chart = null; load(); }
  else if (d.origin || d.genre) { if (d.origin) S.origin = d.origin; else S.genre = d.genre; renderPodium(false); renderDiscover(); renderList(true); }
  else if (d.new) { NV.local = RD.local = d.new === "local"; renderNew(); }
  else if (d.radar) { const k = d.radar; if (k === "week" || k === "day") RD.period = k; else if (k.startsWith("more:")) RD.more[k.slice(5)] = true; else RD[k] = !RD[k]; NV.local = RD.local; renderRadar(); }
  else if (d.act === "origins") openOrigins();
  else if (d.act === "clear") { resetFilters(); S.sort = $("sort").value = "asc"; render(true); }
  else if (d.act === "retry") load(true);
  else if (d.act) {
    if (b.closest("#song")) { if (d.act === "fav") toggleFav(SG.t); else play(SG.t, SG.queue); return; }
    const id = b.closest("[data-id]")?.dataset.id, lib = !!b.closest("#libList"), sec = b.closest("[data-section]")?.dataset.section;
    const t = (lib ? library : sec ? sectionList(sec) : S.chart?.tracks || []).find(x => x.id === id); if (!t) return;
    const queue = lib ? [...library] : sec ? sectionList(sec) : filtered();
    if (d.act === "info") openSong(t, (lib || sec === "genre" || sec === "search") && COUNTRIES[t.cc] ? t.cc : S.cc, queue); else if (d.act === "fav") toggleFav(t); else play(t, queue);
  }
});
addEventListener("hashchange", () => { readRoute(); showView(); });
$("refresh").onclick = () => load(true);
$("source").onchange = e => { S.src = e.target.value; store.set("src", S.src); S.chart = null; load(); };
$("homeQ").oninput = e => { W.q = e.target.value; W.all = false; renderSearch(); };
$("searchBtn").onclick = () => { if (S.view === "search") return $("homeQ").focus(); W.q = $("homeQ").value = ""; S.view = "search"; saveRoute(); showView(); };
$("langs").onclick = e => { const l = e.target.closest("[data-lang]")?.dataset.lang; if (l && l !== lang) { store.set("lang", l); setLang(l); } };
$("genreRel").onchange = e => { W.rel = e.target.value; W.more = false; renderGenre(); };
$("month").onchange = e => { const all = S.chart.month.all; S.month = e.target.value === all[0] ? null : e.target.value; S.chart = null; load(); };
$("q").oninput = e => { S.q = e.target.value; renderPodium(false); renderDiscover(); renderList(false); };
$("scope").onchange = e => { S.scope = e.target.value; renderList(false); };
$("sort").onchange = e => { S.sort = e.target.value; renderPodium(false); renderDiscover(); renderList(true); };
$("libQ").oninput = e => { S.libQ = e.target.value; renderLibrary(); };
$("pPlay").onclick = toggle; $("pNext").onclick = () => skip(1); $("pPrev").onclick = () => skip(-1);
$("pMute").onclick = () => { audio.muted = !audio.muted; paintVol(); };
$("pVol").oninput = e => { audio.muted = false; audio.volume = +e.target.value; store.set("vol", audio.volume); paintVol(); };
$("originsBtn").onclick = openOrigins; $("orQ").oninput = renderOrigins; $("orCopy").onclick = copyFixes;
$("orList").onchange = e => { if (e.target.dataset.artist) fixOrigin(e.target.dataset.artist, e.target.value); };
$("origins").onclick = e => { if (e.target === e.currentTarget || e.target.closest("[data-close]")) $("origins").close(); };
/* Al volver a la app se comprueba si ya hay un ranking más nuevo. */
document.addEventListener("visibilitychange", async () => {
  if (document.hidden || S.busy || !isDaily(S.chart?.source) || (S.period === "month" && S.month)) return;
  const key = S.chart.source === "apple" ? "apple/" + S.cc : `${PERIODS[S.chart.period].dir}/${S.cc}`, chart = S.chart, f = await dataFile(key).catch(() => null);
  if (f && chart === S.chart && Date.parse(f.dia ? f.dia + "T12:00:00" : f.updated) > chart.fetched) { await load(true); loadRadar(true); toast(tx`Hay un ranking nuevo`); }
});
$("song").onclick = e => { if (e.target === e.currentTarget || e.target.closest("[data-close]")) $("song").close(); };
$("song").onclose = () => { SG.t = null; SG.req++; };
addEventListener("resize", () => { if ($("song").open) drawSong(); });
$("aboutBtn").onclick = () => $("about").showModal();
$("about").onclick = e => { if (e.target === e.currentTarget || e.target.closest("[data-close]")) $("about").close(); };
/* Si una portada falla se prueban otros tamaños oficiales de la misma imagen antes de darla por perdida. */
const altCovers = u => /mzstatic\.com/.test(u) ? [300, 200, 100].map(n => art(u, n)) : /dzcdn\.net/.test(u) ? [u.replace(/\/\d+x\d+-/, "/250x250-")] : [];
document.addEventListener("error", e => {
  const i = e.target; if (!i.matches?.("img.cover") || !i.getAttribute("src")) return;
  if (!i.src.startsWith("data:")) { net.bad++; checkNet(); }
  const n = +(i.dataset.retry || 0), next = altCovers(i.dataset.src)[n];
  if (next) { i.dataset.retry = n + 1; setTimeout(() => i.src = next, 400 * (n + 1)); return; }
  if (i.id === "pCover") { i.removeAttribute("src"); return; }
  const x = document.createElement("div"); x.className = i.className + " grid place-items-center text-center text-mute text-xs"; x.textContent = tx`Sin portada`; i.replaceWith(x);
}, true);
addEventListener("load", () => [300, 1500].forEach(t => setTimeout(showCountry, t)));   // los estilos llegan después del primer pintado
setInterval(() => { if (!document.hidden && S.chart) { renderStatus(); renderStats(); } }, MIN);

/* ───────────── Inicio ───────────── */
$("pPrev").innerHTML = svg(ICON.prev); $("pNext").innerHTML = svg(ICON.next); paintVol();
/* Cambia el idioma sin recargar: textos fijos primero y después todo lo que se pinta desde los datos. */
function setLang(l) {
  lang = l; staticTexts();
  document.querySelectorAll("[data-lang]").forEach(b => { if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", b.dataset.lang === l); });
  $("about").innerHTML = aboutText(); render(false); renderNew(); renderHome(); renderGenre(); renderSong(); paintVol(); if ($("origins").open) renderOrigins();
  if (P.track) paint(); if (typeof Cuenta !== "undefined") Cuenta.idioma();
}
const aboutText = () => `<h2 class="wide font-extrabold text-xl">${tx`Fuentes de datos y limitaciones`}</h2>
  <div class="mt-4 grid gap-3 text-sm text-soft leading-relaxed">${ABOUT[lang].map(([t, x]) => `<p><strong class="text-fg">${t}.</strong> ${x}</p>`).join("")}</div>
  <button data-close class="btn mt-6">${tx`Cerrar`}</button>`;
readRoute(); setLang(lang); load(); showView();
