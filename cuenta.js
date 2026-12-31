"use strict";
/* ───────────── Cuentas y biblioteca en la nube ─────────────
   Usa las API públicas de Firebase (Authentication y Firestore) sin instalar nada.
   Estos dos datos son públicos por diseño: identifican el proyecto, no dan acceso a él.
   Lo que protege cada biblioteca son las reglas de Firestore, copiadas en firestore.rules.
   Con los datos vacíos, la app funciona igual pero sin cuentas. */
const FIREBASE = { apiKey: "AIzaSyAIKWsqx04noGnqC4HGqeMwNabZhton0ME", projectId: "j-pop-radar" };

const Cuenta = (() => {
  const LIMITE = 1000;
  let sesion = store.get("sesion", null);      // { uid, email, refresh, verificado }
  let token = { valor: "", caduca: 0 };
  let cola = store.get("cola", {});            // cambios que aún no están en la nube: clave → canción o null
  let estado = "", ocupado = false, modo = "entrar", turno = Promise.resolve();

  const ERRORES = {
    EMAIL_EXISTS: txk("Ya hay una cuenta con ese correo. Prueba a entrar."),
    INVALID_LOGIN_CREDENTIALS: txk("El correo o la contraseña no son correctos."),
    INVALID_PASSWORD: txk("El correo o la contraseña no son correctos."),
    EMAIL_NOT_FOUND: txk("El correo o la contraseña no son correctos."),
    INVALID_EMAIL: txk("Ese correo no parece válido."),
    MISSING_PASSWORD: txk("Escribe la contraseña."),
    WEAK_PASSWORD: txk("La contraseña debe tener al menos 8 caracteres."),
    PASSWORD_DOES_NOT_MEET_REQUIREMENTS: txk("La contraseña es demasiado débil. Prueba con una más larga."),
    TOO_MANY_ATTEMPTS_TRY_LATER: txk("Demasiados intentos. Espera unos minutos y vuelve a probar."),
    QUOTA_EXCEEDED: txk("Se ha alcanzado el límite de hoy. Vuelve a probar mañana."),
    USER_DISABLED: txk("Esta cuenta está desactivada."),
    OPERATION_NOT_ALLOWED: txk("El registro con correo no está activado."),
  };
  const SIN_RED = txk("No se ha podido conectar. Revisa la conexión y vuelve a probar.");
  const SINC = txk("Sincronizando…"), PENDIENTE = txk("Sin sincronizar. Los cambios están guardados aquí y se enviarán al recuperar la conexión.");
  const fallo = (codigo, texto) => Object.assign(new Error(texto), { codigo });

  async function pedir(url, opciones) {
    let r;
    try { r = await fetch(url, { ...opciones, signal: AbortSignal.timeout(15000), credentials: "omit" }); } catch { throw fallo("RED", tr(SIN_RED)); }
    const d = await r.json().catch(() => ({}));
    if (r.ok) return d;
    const codigo = String(d.error?.message || d.error || "").split(/[ :]/)[0];
    throw fallo(r.status === 404 ? "NO_EXISTE" : codigo || "HTTP_" + r.status, ERRORES[codigo] ? tr(ERRORES[codigo]) : tx`El servicio de cuentas ha devuelto un error. Vuelve a probar en unos minutos.`);
  }
  const auth = (accion, datos) => pedir(`https://identitytoolkit.googleapis.com/v1/accounts:${accion}?key=${FIREBASE.apiKey}`, {
    method: "POST", headers: { "Content-Type": "application/json", "X-Firebase-Locale": lang }, body: JSON.stringify(datos) });

  function abrirSesion(d, email) {
    token = { valor: d.idToken, caduca: Date.now() + (+d.expiresIn - 60) * 1000 };
    sesion = { uid: d.localId, email, refresh: d.refreshToken, verificado: false };
    store.set("sesion", sesion); store.set("conCuenta", true);
  }
  function cerrarSesion() {
    sesion = null; token = { valor: "", caduca: 0 }; cola = {}; estado = "";
    store.set("sesion", null); store.set("cola", cola);
  }
  async function idToken() {
    if (token.valor && Date.now() < token.caduca) return token.valor;
    const uid = sesion.uid;
    try {
      const d = await pedir(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE.apiKey}`, { method: "POST", body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: sesion.refresh }) });
      if (sesion?.uid !== uid) throw fallo("SESION", tx`La sesión ha cambiado.`);
      token = { valor: d.id_token, caduca: Date.now() + (+d.expires_in - 60) * 1000 };
      sesion.refresh = d.refresh_token; store.set("sesion", sesion);
      return token.valor;
    } catch (e) {
      if (["TOKEN_EXPIRED", "INVALID_REFRESH_TOKEN", "USER_NOT_FOUND", "USER_DISABLED"].includes(e.codigo)) {
        // La biblioteca se queda en este navegador: al volver a entrar se une a la de la cuenta.
        cerrarSesion(); pintar(); throw fallo("SESION", tx`La sesión ha caducado. Vuelve a entrar.`);
      }
      throw e;
    }
  }

  /* ── Biblioteca: un documento por persona, con una entrada por canción ── */
  const documento = () => `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents/bibliotecas/${sesion.uid}`;
  const cabeceras = async () => ({ Authorization: "Bearer " + await idToken(), "Content-Type": "application/json" });
  /* Clave corta y estable a partir del título y el artista (cyrb53). */
  function clave(t) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (const c of libKey(t)) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return "k" + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }
  async function leerNube() {
    try {
      const d = await pedir(documento(), { headers: await cabeceras() }), m = new Map();
      for (const [k, v] of Object.entries(d.fields?.canciones?.mapValue?.fields || {})) try { const t = JSON.parse(v.stringValue); if (t.title && t.artist) m.set(k, t); } catch {}
      return m;
    } catch (e) { if (e.codigo === "NO_EXISTE") return null; throw e; }
  }
  async function enviarCola(existe) {
    const lote = Object.entries(cola).filter(([, t]) => t || existe).slice(0, 100);
    if (!existe) for (const [k, t] of Object.entries(cola)) if (!t) delete cola[k];
    if (!lote.length) { store.set("cola", cola); return; }
    const campos = Object.fromEntries(lote.filter(([, t]) => t).map(([k, t]) => [k, { stringValue: JSON.stringify(t) }]));
    await pedir(documento() + "?" + lote.map(([k]) => "updateMask.fieldPaths=canciones." + k).join("&"), {
      method: "PATCH", headers: await cabeceras(), body: JSON.stringify({ fields: { canciones: { mapValue: { fields: campos } } } }) });
    for (const [k, t] of lote) if (cola[k] === t) delete cola[k];
    store.set("cola", cola);
    if (Object.keys(cola).length) await enviarCola(true);
  }
  async function sincronizar({ unir = false } = {}) {
    const uid = sesion.uid, nube = await leerNube();
    if (sesion?.uid !== uid) return;
    if (unir) for (const t of library) { const k = clave(t); if (!nube?.has(k)) cola[k] = t; }
    const total = new Map(nube || []);
    for (const [k, t] of Object.entries(cola)) if (t) total.set(k, t); else total.delete(k);
    if (total.size > LIMITE) throw fallo("LLENA", tx`La biblioteca en la nube admite ${LIMITE} canciones.`);
    library = [...total.values()].sort((a, b) => (b.saved || 0) - (a.saved || 0));
    store.set("library", library); store.set("cola", cola);
    renderNav(); refreshRows();
    await enviarCola(!!nube);
  }
  /* Las sincronizaciones van de una en una para que no se pisen. */
  function sync(opciones) {
    if (!FIREBASE.apiKey || !sesion) return Promise.resolve(false);
    turno = turno.then(async () => {
      if (!sesion) return false;
      estado = SINC; pintar();
      try { await sincronizar(opciones); estado = ""; pintar(); return true; }
      catch (e) { if (sesion) estado = e.codigo === "LLENA" ? e.message : PENDIENTE; else toast(e.message); pintar(); return false; }
    });
    return turno;
  }
  let espera;
  function cambio(t, quitada) {
    if (!sesion) return;
    cola[clave(t)] = quitada ? null : library.find(x => libKey(x) === libKey(t)); store.set("cola", cola);
    clearTimeout(espera); espera = setTimeout(sync, 800);
  }
  async function comprobarCorreo() {
    if (!sesion || sesion.verificado) return;
    try { const d = await auth("lookup", { idToken: await idToken() }); if (sesion && d.users?.[0]?.emailVerified) { sesion.verificado = true; store.set("sesion", sesion); pintar(); } } catch {}
  }

  /* ── Interfaz ── */
  const MODOS = {
    entrar: { titulo: txk("Tu cuenta"), nota: txk("Entra para ver aquí tu biblioteca."), boton: txk("Entrar"), pass: "current-password" },
    crear: { titulo: txk("Tu cuenta"), boton: txk("Crear cuenta"), pass: "new-password", nota: txk("Es opcional y gratis. Tus canciones guardadas estarán en cualquier dispositivo donde entres. Las que ya tienes aquí se añaden a tu cuenta.") },
    recuperar: { titulo: txk("Recuperar la contraseña"), boton: txk("Enviar correo"), nota: txk("Te enviaremos un enlace para elegir otra.") },
    borrar: { titulo: txk("Borrar la cuenta"), boton: txk("Borrar mi cuenta"), pass: "current-password", nota: txk("Se borran tu cuenta y la biblioteca guardada en la nube. No se puede deshacer. Las canciones se quedan solo en este navegador.") },
  };
  function abrir(m) {
    modo = m; const c = MODOS[m];
    $("cuTitulo").textContent = tr(c.titulo); $("cuNota").textContent = tr(c.nota || ""); $("cuEnviar").textContent = tr(c.boton); $("cuError").textContent = "";
    $("cuPassCaja").hidden = !c.pass; $("cuPass").required = !!c.pass; $("cuPass").autocomplete = c.pass || "off"; $("cuPass").value = "";
    $("cuPass").minLength = m === "crear" ? 8 : 0; $("cuPassAyuda").hidden = m !== "crear";
    $("cuEmail").readOnly = m === "borrar"; if (m === "borrar") $("cuEmail").value = sesion.email;
    $("cuPrivacidad").hidden = m !== "crear";
    $("cuTabs").hidden = m === "recuperar" || m === "borrar";
    for (const b of $("cuTabs").children) { const on = b.dataset.cuenta === m; b.setAttribute("aria-pressed", on); b.classList.toggle("bg-raise", on); b.classList.toggle("text-fg", on); b.classList.toggle("text-mute", !on); }
    const enlace = (a, t) => `<button type="button" data-cuenta="${a}" class="underline underline-offset-4 cursor-pointer">${t}</button>`;
    $("cuOtros").innerHTML = m === "entrar" ? enlace("recuperar", tx`He olvidado la contraseña`) : m === "recuperar" ? enlace("entrar", tx`Volver`) : "";
    $("cuPanel").close();
    if (!$("cuDialogo").open) $("cuDialogo").showModal();
    $(m === "borrar" ? "cuPass" : "cuEmail").focus();
  }
  async function enviar(e) {
    e.preventDefault(); if (ocupado) return;
    const email = $("cuEmail").value.trim(), password = $("cuPass").value;
    ocupado = true; $("cuEnviar").disabled = true; $("cuError").textContent = "";
    try {
      if (modo === "recuperar") {
        await auth("sendOobCode", { requestType: "PASSWORD_RESET", email }).catch(e => { if (e.codigo !== "EMAIL_NOT_FOUND") throw e; });
        toast(tx`Si hay una cuenta con ese correo, recibirás un enlace en unos minutos. Mira también en spam.`);
      } else if (modo === "borrar") {
        const d = await auth("signInWithPassword", { email: sesion.email, password, returnSecureToken: true });
        token = { valor: d.idToken, caduca: Date.now() + (+d.expiresIn - 60) * 1000 };
        clearTimeout(espera); await turno;
        await pedir(documento(), { method: "DELETE", headers: await cabeceras() });
        await auth("delete", { idToken: d.idToken });
        cerrarSesion(); store.set("conCuenta", false); toast(tx`Tu cuenta y su biblioteca en la nube se han borrado`);
      } else {
        const d = await auth(modo === "crear" ? "signUp" : "signInWithPassword", { email, password, returnSecureToken: true });
        cola = {}; abrirSesion(d, d.email || email);
        if (modo === "crear") auth("sendOobCode", { requestType: "VERIFY_EMAIL", idToken: d.idToken }).catch(() => {});
        toast(modo === "crear" ? tx`Cuenta creada. Te hemos enviado un correo para confirmarla.` : tx`Has entrado en tu cuenta`);
        sync({ unir: true }).then(comprobarCorreo);
      }
      $("cuPass").value = ""; $("cuDialogo").close(); pintar(); renderLibrary();
    } catch (err) { $("cuError").textContent = err.message; }
    ocupado = false; $("cuEnviar").disabled = false;
  }
  async function salir() {
    clearTimeout(espera);
    if (Object.keys(cola).length || estado) { if (!await sync() && sesion) return toast(tx`Hay cambios sin enviar. Cierra sesión cuando vuelva la conexión para no perderlos.`); }
    cerrarSesion(); library = []; store.set("library", library);
    toast(tx`Has cerrado sesión. Tu biblioteca sigue en tu cuenta.`); pintar(); renderNav(); refreshRows();
  }
  async function reenviar() {
    try { await auth("sendOobCode", { requestType: "VERIFY_EMAIL", idToken: await idToken() }); toast(tx`Correo enviado. Mira también en spam.`); } catch (e) { toast(e.message); }
  }
  const PERSONA = '<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/></svg>';
  function pintar() {
    const el = $("cuenta"); el.hidden = !FIREBASE.apiKey; if (el.hidden) return;
    const aviso = sesion && estado && estado !== SINC;
    el.innerHTML = (sesion ? `<span class="grid place-items-center size-6 rounded-full bg-accent text-ink ring-2 ring-ink text-xs font-bold uppercase">${esc(sesion.email[0])}</span>` : PERSONA) + `<span class="max-sm:sr-only">${tx`Cuenta`}</span>` + (aviso ? '<span class="size-2 rounded-full bg-amber-300"></span>' : "");
    el.setAttribute("aria-label", sesion ? `${tx`Tu cuenta`}: ${sesion.email}${aviso ? ", " + tx`con cambios sin sincronizar` : ""}` : tx`Cuenta: entrar o crear una`);
    if (!sesion) { $("cuPanel").close(); return; }
    $("cuPanelDatos").innerHTML = `<p class="font-semibold break-words">${esc(sesion.email)}</p><p class="text-sm ${aviso ? "text-amber-300" : "text-soft"}" role="status">${esc(estado ? tr(estado) : tx`Biblioteca sincronizada con tu cuenta`)}</p>
      ${sesion.verificado ? "" : `<p class="text-sm text-amber-300">${tx`Confirma tu correo con el enlace que te enviamos.`} <button class="underline underline-offset-4 cursor-pointer" data-cuenta="reenviar">${tx`Enviar otra vez`}</button></p>`}`;
  }
  $("cuenta").addEventListener("click", () => sesion ? $("cuPanel").showModal() : abrir(store.get("conCuenta", false) ? "entrar" : "crear"));
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-cuenta]")?.dataset.cuenta; if (!a) return;
    if (a === "salir") salir(); else if (a === "reenviar") reenviar(); else if (a === "privacidad") $("privacidad").showModal(); else abrir(a);
  });
  $("cuForm").addEventListener("submit", enviar);
  for (const id of ["cuDialogo", "cuPanel", "privacidad"]) $(id).addEventListener("click", e => { if (e.target === e.currentTarget || e.target.closest("[data-close]")) $(id).close(); });
  addEventListener("storage", e => {
    if (e.key === "jpr:cola") cola = store.get("cola", {});
    if (e.key === "jpr:sesion") { const s = store.get("sesion", null); if (s?.uid !== sesion?.uid) token = { valor: "", caduca: 0 }; sesion = s; estado = ""; pintar(); renderLibrary(); }
  });
  addEventListener("online", () => sync());
  document.addEventListener("visibilitychange", () => { if (!document.hidden && sesion) sync().then(comprobarCorreo); });
  pintar();
  if (sesion) sync().then(comprobarCorreo);
  return { cambio, activa: () => !!sesion, idioma: pintar };
})();
renderLibrary();
