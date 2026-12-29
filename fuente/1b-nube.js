// ===================== 1b. NUBE: Firebase. Todo vive en grupos/jovenes, y firestore.rules dice quién puede qué =====================
// grupos/jovenes    { dueno, jefes }   la cuenta del líder. Solo hay una: el primero que la crea
// .../miembros      cada joven; ok=true cuando el líder lo acepta        .../publicado   avisos, tareas, exámenes, eventos
// .../personales    mensajes del líder para una sola persona             .../buzon       solo lo lee el líder
// .../entregas      tareas y resultados                                  .../chat, .../medios   mensajes, fotos y audios
// .../cantos, .../votos   canto del mes                                  .../partidas/x/jugadores   juegos entre todos
const N = window.NUBE_PRUEBA || { p: 'mi-servicio-fad39', k: 'AIzaSyBj88ExnzX2an8Y2OOgWfHmcDAh0189v_c', db: 'https://firestore.googleapis.com', au: 'https://identitytoolkit.googleapis.com' };
const RAIZ = `projects/${N.p}/databases/(default)/documents`, CASA = RAIZ + '/grupos/jovenes';
const ERR = { EMAIL_EXISTS: 'Ese correo ya tiene cuenta. Elige "Ya tengo cuenta".', INVALID_LOGIN_CREDENTIALS: 'El correo o la contraseña no coinciden.', EMAIL_NOT_FOUND: 'No hay cuenta con ese correo.', INVALID_PASSWORD: 'La contraseña no es correcta.', INVALID_EMAIL: 'Revisa el correo.', WEAK_PASSWORD: 'La contraseña debe tener al menos 6 letras o números.', OPERATION_NOT_ALLOWED: 'Falta activar Correo electrónico/contraseña en Authentication, dentro de Firebase.', CONFIGURATION_NOT_FOUND: 'Falta tocar Comenzar en Authentication, dentro de Firebase.', PERMISSION_DENIED: 'La nube no dio permiso. Avísale al encargado: faltan las reglas nuevas en Firestore.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Demasiados intentos. Espera unos minutos.' };

const llama = async (u, cuerpo, token, metodo = 'POST') => {
  if (N.falsa) return N.falsa(metodo, u, cuerpo, token);    // solo en la vista previa y en las pruebas
  let r; try { r = await fetch(u, { method: metodo, cache: 'no-store', headers: { ...(cuerpo ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: cuerpo ? JSON.stringify(cuerpo) : undefined }); }
  catch (e) { throw Error('No hay internet. Inténtalo otra vez.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const x = Array.isArray(j) ? j[0]?.error : j.error, c = String(x?.message || '').split(/[ :]/)[0], e = Error(ERR[c] || ERR[x?.status] || 'La nube no respondió bien (' + r.status + ').'); e.no = r.status === 404; throw e; }
  return j;
};
const entra = (correo, clave, nueva) => llama(`${N.au}/v1/accounts:${nueva ? 'signUp' : 'signInWithPassword'}?key=${N.k}`, { email: correo, password: clave, returnSecureToken: true });

// Cada celular tiene una cuenta callada, sin correo real, para que la nube sepa de quién es cada petición
let tok = '', vence = 0, enCurso = null;
const llave = () => {
  if (tok && Date.now() < vence) return Promise.resolve(tok);
  return enCurso ||= (async () => {
    try {
      const al = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
      let j;
      if (S.sil) j = await entra(S.sil.e, S.sil.k);
      else { const e = 'p' + al() + '@' + N.p + '.firebaseapp.com', k = al(); j = await entra(e, k, true); S.sil = { e, k, uid: j.localId }; save(); }
      tok = j.idToken; vence = Date.now() + j.expiresIn * 1000 - 12e4; enlaza(); return tok;
    } finally { enCurso = null; }
  })();
};

const aNube = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'boolean' ? { booleanValue: v } : { stringValue: String(v) }]));
const deNube = d => { const o = { id: d.name.split('/').pop() }; for (const k in d.fields) { const f = d.fields[k]; o[k] = f.stringValue ?? f.booleanValue ?? f.timestampValue ?? null; } return o; };
const nuevoId = () => Date.now().toString(36) + azar(1e9).toString(36);
// Escribe un documento; "sellos" son los campos que pone el reloj del servidor
const escribe = async (ruta, datos, sellos = [], nuevo = false) => llama(`${N.db}/v1/${RAIZ}:commit?key=${N.k}`, { writes: [{ update: { name: `${CASA}/${ruta}`, fields: aNube(datos) }, ...(nuevo ? {} : { updateMask: { fieldPaths: Object.keys(datos) } }), ...(sellos.length ? { updateTransforms: sellos.map(f => ({ fieldPath: f, setToServerValue: 'REQUEST_TIME' })) } : {}) }] }, await llave());
const borra = async ruta => llama(`${N.db}/v1/${CASA}/${ruta}?key=${N.k}`, null, await llave(), 'DELETE');
const busca = async (col, { orden, desde, campo, igual, tope = 100, padre = '' }) => {
  const f = desde ? { fieldFilter: { field: { fieldPath: orden }, op: 'GREATER_THAN', value: { timestampValue: desde } } } : campo ? { fieldFilter: { field: { fieldPath: campo }, op: 'EQUAL', value: { stringValue: igual } } } : null;
  const j = await llama(`${N.db}/v1/${CASA}${padre}:runQuery?key=${N.k}`, { structuredQuery: { from: [{ collectionId: col }], ...(f ? { where: f } : {}), ...(orden ? { orderBy: [{ field: { fieldPath: orden }, direction: 'DESCENDING' }] } : {}), limit: tope } }, await llave());
  return j.filter(x => x.document).map(x => deNube(x.document));
};
const lee1 = async ruta => { try { return deNube(await llama(`${N.db}/v1/${CASA}/${ruta}?key=${N.k}`, null, await llave(), 'GET')); } catch (e) { if (e.no) return null; throw e; } };


// ---- Entrar al grupo: el joven pide permiso y el líder lo acepta
const dentro = () => !!(S.lider || S.ok);
const registra = async () => {
  await llave(); if (S.lider) return;
  const m = await lee1('miembros/' + S.sil.uid), d = { n: S.n, d: String(S.cd || ''), m: String(S.cm || '') };
  if (!m) await escribe('miembros/' + S.sil.uid, { ...d, ok: false }, ['s']);
  else if (m.n !== d.n || m.d !== d.d || m.m !== d.m) await escribe('miembros/' + S.sil.uid, d, ['s']);
  const antes = S.ok; S.ok = m?.ok ? 1 : 0; S.pide = 1; save(); if (S.ok && !antes) toast('Tu líder ya te aceptó en el grupo.');
};
// ¿Ya hay líder? Si ya hay, a los nuevos ni se les pregunta
const hayLider = async () => { try { await llave(); const t = await llama(`${N.db}/v1/${CASA}?key=${N.k}`, null, await llave(), 'GET'); return !!t.fields?.dueno; } catch (e) { return e.no ? false : null; } };

// ---- Traer lo nuevo. Lo publicado y el chat guardan hasta dónde llevan, para no bajar todo cada vez
let trayendo = false, malNube = '', buzon = [], gente = [], entregas = [], partidas = [], cantosN = [], votosN = [];
const mezcla = (viejo, nuevo) => { const m = new Map(viejo.map(x => [x.id, x])); nuevo.forEach(x => m.set(x.id, x)); return [...m.values()].filter(x => !x.b); };
const reciente = (a, b) => a.s < b.s ? 1 : -1;
const mesK = () => hoy().slice(0, 7);
const VIVAS = ['inicio', 'comu', 'avisos', 'aviso', 'calendario', 'cantomes', 'sala', 'jugar', 'lider', 'buzonL', 'gente', 'entregas', 'mensajes', 'grupo'];
const traer = async (todo = false) => {
  if (trayendo || !S.n) return; trayendo = true;
  try {
    if (!dentro() || todo) await registra();
    if (dentro()) {
      const v = vista.v, L = [
        busca('publicado', { orden: 's', desde: todo ? '' : S.u, tope: 200 }).then(p => { if (p.length) S.u = p[0].s; S.P = (todo ? p.filter(x => !x.b) : mezcla(S.P, p)).sort(reciente).slice(0, 200); }),
        busca('partidas', { orden: 's', tope: 6 }).then(p => { partidas = p.filter(x => x.e !== 'fin' && Date.now() - Date.parse(x.s) < 2 * 36e5); }),
        busca('chat', { orden: 'm', desde: todo ? '' : S.chM, tope: 60 }).then(c => { if (c.length) S.chM = c[0].m; S.chat = (todo ? c.filter(x => !x.b) : mezcla(S.chat, c)).sort((a, b) => a.s < b.s ? -1 : 1).slice(-120); })
      ];
      if (!S.lider) L.push(busca('personales', { campo: 'a', igual: S.sil.uid, tope: 60 }).then(p => { S.pers = p.sort(reciente); }));
      if (S.lider) L.push(busca('buzon', { orden: 's', tope: 80 }).then(b => { buzon = b; }), busca('miembros', { orden: 's', tope: 300 }).then(g => { gente = g; g.filter(x => x.ok).forEach(x => { const y = S.gru.find(z => z.id === x.id), z = { id: x.id, n: x.n, d: +x.d || 0, m: +x.m || 0 }; if (y) Object.assign(y, z); else S.gru.push(z); }); }), busca('entregas', { orden: 's', tope: 100 }).then(e => { entregas = e; }));
      if (v === 'cantomes') L.push(traeCantos());
      await Promise.all(L);
    }
    malNube = '';
  } catch (e) { malNube = e.message; } finally { trayendo = false; save(); enlaza(); refresca(); }
};
const traeCantos = async () => { [cantosN, votosN] = await Promise.all(['cantos', 'votos'].map(c => busca(c, { campo: 'mes', igual: mesK(), tope: 200 }))); };
// Vuelve a pintar solo donde hace falta, y nunca mientras alguien escribe
const refresca = () => { if (!S.n || $('dg').open) return; if (vista.v === 'chat') return pintaChat(); if (VIVAS.includes(vista.v) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) pinta(true); else pintaNav(); };
let vuelta = 0;
setInterval(() => { if (document.hidden || !S.n) return; vuelta++; if (vista.v === 'chat' ? vuelta % 2 === 0 : vuelta % 8 === 0) traer(); if (vista.v === 'sala') traeSala(); }, 3000);

// ---- Avisos con la app cerrada (solo Android)
let enl = '';
const enlaza = () => { if (!T?.enlace || !S.sil || !dentro()) return; const j = JSON.stringify({ e: S.sil.e, k: S.sil.k, sil: S.sil.uid, jefe: !!S.lider, api: N.k, p: N.p }); if (j !== enl) { enl = j; T.enlace(j); } };
const deTipo = k => S.P.filter(x => x.k === k);
const porVer = () => S.P.filter(x => x.d !== S.sil?.uid && Date.parse(x.s) > S.vis).length + S.pers.filter(x => Date.parse(x.s) > S.visM).length + S.chat.filter(x => x.d !== S.sil?.uid && Date.parse(x.s) > S.visC).length;
const nuevosB = () => buzon.filter(x => x.e === 'nueva').length, esperan = () => gente.filter(x => !x.ok).length;

// ---- IA básica: solo para el líder. Usa el nivel gratis de Firebase AI Logic
const MODELO = 'gemini-3.5-flash-lite';
const pideIA = async t => {
  const u = `https://firebasevertexai.googleapis.com/v1beta/projects/${N.p}/models/${MODELO}:generateContent`, reglas = 'Ayudas a un líder de jóvenes de una iglesia cristiana en México a preparar sus reuniones. Escribe en español sencillo, breve y práctico, sin asteriscos ni símbolos de formato. Pon títulos cortos y listas con guiones. Da la cita bíblica de lo que afirmes y no inventes versículos. Las dinámicas deben ser seguras y sin gastar dinero. Nunca pidas nombres. Si el caso suena a violencia, abuso o a que alguien pueda hacerse daño, di primero que lo hable hoy con el pastor y con un adulto responsable, y que en peligro inmediato llame al 911.';
  if (N.falsa) return N.falsa('IA', u, t);
  let r; try { r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': N.k }, body: JSON.stringify({ systemInstruction: { parts: [{ text: reglas }] }, contents: [{ role: 'user', parts: [{ text: t }] }], generationConfig: { maxOutputTokens: 2000 } }) }); } catch (e) { throw Error('No hay internet. Inténtalo otra vez.'); }
  if (r.status === 401) throw Error('Firebase está bloqueando la IA con App Check (401). Mientras, usa "Mandar a otra IA".');
  if (!r.ok) throw Error(r.status === 429 ? 'Se acabó lo gratis de la IA por ahora. Prueba más tarde.' : r.status === 403 || r.status === 404 ? 'Falta activar la IA en Firebase. Mientras, usa "Mandar a otra IA".' : 'La IA no respondió (' + r.status + '). ' + String((await r.json().catch(() => ({}))).error?.message || 'Prueba otra vez.').slice(0, 200));
  const j = await r.json(), x = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim(); if (!x) throw Error('La IA no quiso contestar eso. Escríbelo de otra manera.'); return x.replace(/\*\*|^#+ /gm, '');
};
