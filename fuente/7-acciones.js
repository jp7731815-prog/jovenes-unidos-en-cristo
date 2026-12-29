// ===================== 7. ACCIONES: lo que pasa al tocar cada botón (data-a) =====================
const VISTAS = { comu: vComu, chat: vChat, avisos: vAvisos, aviso: vAviso, calendario: vCalendario, mensajes: vMensajes, buzon: vBuzon, jugar: vJugar, sala: vSala, devocional: vDevocional, dicc: vDicc, palabra: vPalabra, ia: vIA, gente: vGente, entregas: vEntregas, buzonL: vBuzonL, inicio: vInicio, temas: vTemas, tema: vTema, tarea: vTarea, estudios: vEstudios, estudio: vEstudio, biblia: vBiblia, libros: vLibros, caps: vCaps, marcados: vMarcados, buscar: vBuscar, explica: vExplica, juegos: vJuegos, juego: vJuego, cantos: vCantos, himno: vHimno, memoria: vMemoria, aprende: vAprende, ajustes: vAjustes, lider: vLider, prepara: vPrepara, anfitrion: vAnfitrion, ruleta: vRuleta, equipos: vEquipos, marcador: vMarcador, grupo: vGrupo, cantomes: vCantomes, dinamicas: vDinamicas, dinamica: vDinamica };
let vista = { v: 'inicio', i: '' }, pila = [];
const esTab = v => TABS().some(t => t[0] === v);
const SOLOL = ['lider', 'prepara', 'anfitrion', 'ruleta', 'equipos', 'marcador', 'grupo', 'dinamicas', 'dinamica', 'ia', 'gente', 'entregas', 'buzonL'];   // un joven nunca llega aquí
const pintaNav = () => { const raiz = esTab(vista.v) ? vista.v : pila.map(p => p.v).findLast(esTab), nu = { comu: porVer(), lider: nuevosB() + esperan() }; $('nv').innerHTML = TABS().map(([k, t]) => `<button data-a="tab" data-i="${k}"${k === raiz ? ' aria-current="page"' : ''}>${ico(k)}${t}${nu[k] ? `<span class="nu">${nu[k] > 99 ? '99+' : nu[k]}</span>` : ''}</button>`).join(''); };
const pinta = (quieto = false) => {
  if (!S.n) {
    $('m').innerHTML = vBienvenida(); $('nv').hidden = $('aj').hidden = $('atras').hidden = true; preguntaRol(); if (hayL === undefined) { hayL = null; hayLider().then(x => { hayL = x; preguntaRol(); }); }
    $('fn').onsubmit = e => { e.preventDefault(); const n = $('nom').value.trim(), d = +$('nd').value, m = +$('nm').value, soyL = $('rol')?.value === '1'; if (n.length < 2) return $('en').textContent = 'Escribe tu nombre para entrar.'; if ((d || m) && !fechaBien(d, m)) return $('en').textContent = 'Revisa el día y el mes de tu cumpleaños.'; S.n = n; S.cd = d; S.cm = m; save(); pinta(); recuerda(); if (soyL) A.cuenta('n'); else traer(true); }; return;
  }
  if (!lid() && SOLOL.includes(vista.v)) vista = { v: 'inicio', i: '' };
  const y = scrollY; document.documentElement.style.setProperty('--tam', S.tam + 'px');
  $('m').innerHTML = VISTAS[vista.v](vista.i); $('nv').hidden = $('aj').hidden = false; $('atras').hidden = !pila.length;
  pintaNav(); $('vj').hidden = !S.verj;
  if ($('hd')) $('hd').onchange = e => { S.hora = +e.target.value; save(); recuerda(); toast(S.hora < 0 ? 'Ya no te avisamos del versículo.' : 'Listo, te avisamos cada día.'); };
  if ($('fb')) $('fb').onsubmit = e => { e.preventDefault(); $('q').blur(); buscaEn($('q').value.trim()); };
  if ($('qt')) $('qt').oninput = e => { $('lt').innerHTML = listaTemas(e.target.value.trim()); };
  if ($('ql')) $('ql').oninput = e => { const q = e.target.value.trim(); $('rl').innerHTML = q.length > 1 ? hallaCantos(q) : ''; };
  if ($('tx')) $('tx').oninput = e => { S.tar[vista.i] = { ...S.tar[vista.i], x: e.target.value }; save(); };
  if ($('pt')) { const c = () => { const t = $('pt').value; S.prep = { t: t.includes(':') ? t : +t, m: +$('pm').value, n: Math.max(1, +$('pn').value || 1) }; H = null; save(); pinta(true); }; $('pt').onchange = $('pm').onchange = $('pn').onchange = c; }
  if ($('qd')) $('qd').oninput = e => { $('ld').innerHTML = hallaDic(e.target.value.trim()); };
  if ($('iq')) $('iq').oninput = e => { IA.q = e.target.value; };
  if ($('fz')) $('fz').onsubmit = async e => { e.preventDefault(); const t = $('zt').value.trim(), con = document.querySelector('[name=zq]:checked').value === '1', b = e.target.querySelector('.b'); if (!t) return $('ze').textContent = 'Escribe tu mensaje.'; b.disabled = true; try { await llave(); await escribe('buzon/' + nuevoId(), { d: con ? S.sil.uid : '', n: con ? S.n : '', k: $('zk').value, t, e: 'nueva' }, ['s'], true); window.atras(); toast(con ? 'Le llegó a tu líder. Va a orar por ti.' : 'Se mandó sin tu nombre.'); } catch (x) { $('ze').textContent = x.message; b.disabled = false; } };
  if ($('fc')) { $('fc').onsubmit = async e => { e.preventDefault(); const t = $('ct').value.trim(); if (!t) return; $('ct').value = ''; try { await mandaChat(t); } catch (x) { $('ct').value ||= t; toast(x.message); } }; $('cf').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) intenta(async () => { toast('Mandando foto…'); await mandaChat('', 'foto', await achica(f)); }, 'Foto mandada.'); }; $('ca').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) intenta(() => mandaDoc(f), 'Archivo mandado.'); }; vistoChat(); if (!quieto) return setTimeout(abajo, 30); }
  if (vista.v === 'avisos' || vista.v === 'aviso') { const u = Math.max(S.vis, ...S.P.map(x => Date.parse(x.s))); if (u > S.vis) { S.vis = u; save(); pintaNav(); } }
  if (vista.v === 'mensajes') { const u = Math.max(S.visM, ...S.pers.map(x => Date.parse(x.s))); if (u > S.visM) { S.visM = u; save(); pintaNav(); } }
  scrollTo(0, quieto ? y : 0);
};
const abreFuera = u => { window.open(u, '_blank'); };
const ir = (v, i = '') => { pila.push({ ...vista, y: scrollY }); vista = { v, i }; elegidos = []; tapa = 0; pinta(); if (v === 'cantomes' || v === 'jugar') traer(); };
window.atras = () => { if (elegidos.length) { elegidos = []; pinta(true); return true; } const p = pila.pop(); if (p) { vista = p; pinta(); scrollTo(0, p.y || 0); return true; } if (S.n && vista.v !== 'inicio') { vista = { v: 'inicio', i: '' }; pinta(); return true; } return false; };
$('atras').onclick = () => window.atras(); $('aj').onclick = () => { if (vista.v !== 'ajustes') ir('ajustes'); };
// El versículo de los próximos 40 días, aunque la app esté cerrada
const recuerda = () => { if (!T?.recordatorios || !BI || !S.n) return; const l = [], ya = Date.now(); if (S.hora >= 0) for (let i = 0; i < 40; i++) { const d = fecha(hoy()); d.setDate(d.getDate() + i); d.setHours(S.hora, 0, 0, 0); if (+d > ya) { const r = VERSICULOS[(numDia() + i) % VERSICULOS.length]; const v = DEVOCIONALES[(numDia() + i) % DEVOCIONALES.length]; l.push([+d, 'Versículo de hoy: ' + r, cita(r) + '\nDevocional: ' + v[0]]); } } T.recordatorios(JSON.stringify(l)); };
const textoTema = t => [t.n, `"${cita(t.v)}" (${t.v})`, t.x, ...t.p.map(([a, b, r], i) => `${i + 1}. ${a}. ${b} (${r})`), 'Para platicar:\n' + t.q.join('\n')].join('\n\n');
const conVuelta = f => { const y = pila.concat({ ...vista, y: scrollY }); f(); pila = y; $('atras').hidden = false; };

const A = {
  ...JUEGA, ...GRUPOA,
  tab(v) { vista = { v, i: '' }; pila = []; elegidos = []; pinta(); if (v === 'comu' || v === 'lider') traer(); },
  ir(x) { const [v, ...i] = x.split('/'); ir(v, i.join('/')); }, cambia(x) { const [v, i = ''] = x.split('/'); vista = { v, i }; tapa = 0; pinta(); },
  // Inicio y temas
  leiHoy() { anota(); pinta(true); toast('¡Muy bien! Quedó anotado.'); },
  grupoT(g) { grupoT = g; pinta(true); },
  visto(i) { if (S.lec[i]) delete S.lec[i]; else { S.lec[i] = 1; anota(); toast('Tema visto. ¿Te animas al examen?'); } save(); pinta(true); },
  oirTema(i) { lee(textoTema(TEMAS[i]).slice(0, 3900)); }, comTema(i) { comparte(textoTema(TEMAS[i])); },
  examen(i) { J = { k: 'examen', ex: +i, i: 0, pts: 0, res: null, q: armaExamen(+i) }; vista.v === 'juego' ? pinta() : ir('juego'); },
  sig() { JUEGA.sig(); if (J?.k === 'examen' && J.i >= J.q.length) { S.ex[J.ex] = Math.max(S.ex[J.ex] || 0, J.pts); anota(); if (dentro() && !S.lider) mandaEntrega('e' + J.ex, { k: 'examen', i: String(J.ex), x: String(S.ex[J.ex]) }).catch(() => {}); } },
  mandaExamen() { comparte(`${S.n} contestó el examen "${TEMAS[J.ex].n}": ${J.pts} de 5.`); },
  juegoTema(x) { const [k, i] = x.split(':'), t = TEMAS[i]; nuevoJuego(k, k === 'sopa' ? [t.n, t.w.map(w => w[0])] : t.w); ir('juego'); },
  tareaLista(i) { const t = S.tar[i] || {}; S.tar[i] = { ...t, ok: !t.ok }; if (!t.ok) anota(); save(); pinta(true); if (!t.ok) toast('¡Tarea cumplida!'); },
  mandaTarea(i) { const x = S.tar[i]?.x?.trim(); if (!x) return toast('Primero escribe qué hiciste.'); if (dentro() && !S.lider) return intenta(async () => { await mandaEntrega('t' + i, { k: 'tarea', i: String(i), x }); S.tar[i].ok = true; anota(); pinta(true); }, 'Tu líder ya la recibió.'); comparte(`Tarea de ${S.n}\nTema: ${TEMAS[i].n}\n\n${x}`); },
  // Biblia
  cap(n) { let c = S.cap + +n, l = S.lib; if (c < 0) { l--; if (l < 0) return; c = BI[l].c.length - 1; } else if (c >= BI[l].c.length) { l++; c = 0; if (l > 65) return; } S.lib = l; S.cap = c; elegidos = []; save(); pinta(); },
  libro(l) { BI[l].c.length === 1 ? A.abreCap(l + ':0') : ir('caps', +l); },
  abreCap(x) { const [l, c, v] = x.split(':'); S.lib = +l; S.cap = +c; save(); vista = { v: 'biblia', i: '' }; pila = []; elegidos = v ? [+v] : []; pinta(); if (v) document.querySelector(`[data-v="${v}"]`)?.scrollIntoView({ block: 'center' }); },
  abreCap2(x) { conVuelta(() => A.abreCap(x)); },
  abreRef(r) { const p = partes(r); conVuelta(() => A.abreCap(`${p.l}:${p.c}:${p.a - 1}`)); },
  letra(n) { S.tam = Math.min(30, Math.max(14, S.tam + +n)); save(); pinta(true); },
  marca() { const k = elegidos.map(i => `${S.lib}:${S.cap}:${i}`), q = k.every(x => S.mar[x]); k.forEach(x => { if (q) delete S.mar[x]; else S.mar[x] = 1; }); elegidos = []; save(); pinta(true); },
  textoV() { const v = BI[S.lib].c[S.cap]; return [...elegidos].sort((a, b) => a - b).map(i => v[i]).join(' '); },
  comV() { comparte(A.textoV() + '\n' + refElegida()); }, oirV() { lee(A.textoV()); }, explica() { ir('explica', `${S.lib}:${S.cap}:${Math.min(...elegidos)}`); },
  textoExp(k) { const e = explicacion(k), x = e.x || e.g; return [e.r, e.t, x.s, x.e]; }, oirExp(k) { lee(A.textoExp(k).join('. ').slice(0, 3900)); }, comExp(k) { const [r, t, s, e] = A.textoExp(k); comparte(`${t}\n${r}\n\n${s}\n\n${e}`); },
  nadaV() { elegidos = []; pinta(true); }, oirCap() { lee((nomCap(S.lib, S.cap) + '. ' + BI[S.lib].c[S.cap].join(' ')).slice(0, 3900)); },
  rv60() { abreFuera(`https://www.biblegateway.com/passage/?search=${encodeURIComponent(BI[S.lib].n + ' ' + (S.cap + 1))}&version=RVR1960`); },
  comRef(r) { comparte(cita(r) + '\n' + r); }, oirRef(r) { lee(cita(r)); }, tapa() { tapa = (tapa + 1) % 4; pinta(true); },
  // Líder
  preparaTema(i) { S.prep.t = +i; H = null; save(); ir('prepara'); }, preparaPas(x) { S.prep.t = x; H = null; save(); ir('prepara'); },
  comPlan() { comparte(`Reunión de jóvenes: ${fuenteP().n} (${S.prep.m} minutos)\n\n` + planP().map((p, i) => `${i + 1}. ${p.t} (${p.m} min)\n${p.x}`).join('\n\n')); },
  iaPlan() { const f = fuenteP(); IA = { q: `Voy a dar el tema "${f.n}"${f.v ? `, con base en ${f.v}` : ''}, a ${S.prep.n} jóvenes, en ${S.prep.m} minutos. Dame: una historia o ejemplo actual para empezar, dos dinámicas sin gastar, cinco preguntas que los hagan pensar y cómo cerrar.`, r: '', va: 0, e: '' }; ir('ia'); },
  iaVerso(r) { IA = { q: `Explícame ${r} en palabras sencillas: qué pasaba, qué quiere decir y cómo lo platico con jóvenes. El texto dice: "${cita(r)}"`, r: '', va: 0, e: '' }; ir('ia'); }, bat() { T.bateria(); },
  anfitrion() { const p = planP(); H = { p, i: 0, fin: Date.now() + p[0].m * 6e4 }; despierta(true); ir('anfitrion'); },
  pausaH() { if (H.fin) { H.resto = quedan(); H.fin = 0; } else H.fin = Date.now() + H.resto * 1000; pinta(true); },
  masH() { if (H.fin) H.fin = Math.max(H.fin, Date.now()) + 6e4; else H.resto = Math.max(0, H.resto) + 60; H.son = 0; pinta(true); },
  pasoH(n) { const i = H.i + +n; if (i >= H.p.length) { H = null; despierta(false); window.atras(); return toast('¡Buen trabajo! Reunión terminada.'); } H = { ...H, i, son: 0, fin: Date.now() + H.p[i].m * 6e4 }; pinta(); },
  gira() { const l = presentes().filter(x => !RU.ya.includes(x.id)); if (!l.length || RU.v) return; RU.v = 1; const g = l[azar(l.length)]; let n = 0; const id = setInterval(() => { const e = $('ru'); if (++n > 14 || !e) { clearInterval(id); RU = { ya: [...RU.ya, g.id], n: g.n }; if (e) pinta(true); } else e.textContent = l[n % l.length].n; }, 90); },
  ruCero() { RU = { ya: [], n: '' }; pinta(true); },
  haceEq(n) { n = +n; EQ = Array.from({ length: n }, () => []); revuelve(presentes()).forEach((x, i) => EQ[i % n].push(x.n)); pinta(true); },
  punto(x) { const [i, n] = x.split(':').map(Number); S.mrc[i] = Math.max(0, S.mrc[i] + n); save(); pinta(true); }, masEq() { S.mrc.push(0); save(); pinta(true); }, menosEq() { S.mrc.pop(); save(); pinta(true); }, mrcCero() { S.mrc = S.mrc.map(() => 0); save(); pinta(true); },
  joven() { pide('Agregar joven', [['n', 'Nombre', 'text'], ['d', 'Día de cumpleaños (opcional)', 'number'], ['m', 'Mes', 'sel', '0', [['0', 'Sin anotar'], ...MESES.map((x, i) => [String(i + 1), x])]]], () => { const n = val('n'), d = +val('d'), m = +val('m'); if (n.length < 2) return 'Escribe el nombre.'; if ((d || m) && !(m && d >= 1 && d <= new Date(2024, m, 0).getDate())) return 'Revisa el día y el mes, o deja los dos vacíos.'; S.gru.push({ id: Date.now().toString(36) + azar(1e6).toString(36), n: n.slice(0, 40), d, m }); save(); pinta(true); }); },
  vino(id) { const k = hoy(), a = S.asi[k] || []; S.asi[k] = a.includes(id) ? a.filter(x => x !== id) : [...a, id]; EQ = null; save(); pinta(true); },
  comLista() { comparte(`Asistencia, ${larga(hoy())}\n` + S.gru.filter(x => S.asi[hoy()].includes(x.id)).map(x => x.n).join('\n')); },
  quitaJoven() { pide('Quitar a alguien', [['q', '¿A quién?', 'sel', '', [['', 'Escoge'], ...S.gru.map(x => [x.id, x.n])]]], () => { const i = val('q'); if (!i) return 'Escoge a alguien.'; S.gru = S.gru.filter(x => x.id !== i); for (const k in S.asi) S.asi[k] = S.asi[k].filter(x => x !== i); save(); pinta(true); }, 'Quitar'); },
  // Ajustes
  nombre() { pide('Tu nombre', [['n', '¿Cómo te llamas?', 'text', S.n]], () => { if (val('n').length < 2) return 'Escribe tu nombre.'; S.n = val('n').slice(0, 40); save(); pinta(); registra().catch(() => {}); }); },
  invitar() { comparte(`Jóvenes Unidos en Cristo\n\nBaja la app: temas, Biblia, retos y juegos. Es gratis.\n\nAndroid: descárgala, ábrela, escribe tu nombre y espera a que el líder te acepte. Si el celular pregunta, permite instalar.\n${LINK}\n\niPhone: abre este enlace en Safari, toca Compartir y luego Agregar a pantalla de inicio. Entra desde el ícono nuevo.\n${WEB}`); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.i);
  const v = e.target.closest('#bi [data-v]'); if (v) { const i = +v.dataset.v; elegidos = elegidos.includes(i) ? elegidos.filter(x => x !== i) : [...elegidos, i]; pinta(true); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.n) traer(); if (!document.hidden && H) despierta(true); });
cargaBiblia.then(() => { pinta(); recuerda(); if (S.n) traer(true); document.documentElement.dataset.listo = '1'; }); // la revisión de GitHub busca esto: no lo borres
