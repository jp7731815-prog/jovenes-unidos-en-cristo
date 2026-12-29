// ===================== 2. TEMAS: lee contenido/temas-*.js, y arma tema, examen y tarea =====================
const GRUPOS = [], TEMAS = [];
for (const r of (T1 + T2 + T3).split('\n')) {
  const c = r[0], z = r.slice(2), t = TEMAS.at(-1);
  if (c === '#') { const [k, n] = z.split('|'); GRUPOS.push([k, n]); }
  else if (c === '=') { const [n, s] = z.split('|'); TEMAS.push({ g: GRUPOS.at(-1)[0], n, s, p: [], q: [], e: [] }); }
  else if (c === 'V') t.v = z; else if (c === 'I') t.x = z; else if (c === 'T') t.t = z;
  else if (c === 'P') t.p.push(z.split('|')); else if (c === '?') t.q.push(z);
  else if (c === 'E') { const [q, ...o] = z.split('|'); t.e.push([q, o]); }
  else if (c === 'D') t.d = z.split('|');
  else if (c === 'W') t.w = z.split(';').map(x => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; });
}
const PTEMAS = TEMAS.flatMap(t => t.e.map(([q, o]) => [q, o, t.v]));
const nomG = g => GRUPOS.find(x => x[0] === g)[1];
const semana = () => Math.floor((numDia() + 3) / 7);            // cambia los lunes, igual en todos los celulares
const temaSem = () => ((semana() * 11) % TEMAS.length + TEMAS.length) % TEMAS.length;   // salta de grupo en grupo sin repetir

let grupoT = '';
const filaTema = (t, i) => `<button data-a="ir" data-i="tema/${i}"><span><b>${i + 1}. ${esc(t.n)}</b>${esc(t.s)}</span>${S.lec[i] ? '<i>Visto</i>' : ''}</button>`;
const listaTemas = q => TEMAS.map((t, i) => (!grupoT || t.g === grupoT) && (!q || llano([t.n, t.s, t.x, ...t.p.flat()].join(' ')).includes(llano(q))) ? filaTema(t, i) : '').join('') || '<p style="padding:14px 0">No hay un tema con esa palabra. Prueba con otra.</p>';
const vTemas = () => { const n = Object.keys(S.lec).length; return `<h2>Temas</h2><p class="s" style="margin-top:4px">Llevas ${n} de ${TEMAS.length}</p><div class="ba"><i style="width:${n / TEMAS.length * 100}%"></i></div>
  <input id="qt" type="search" aria-label="Buscar tema" placeholder="Buscar: noviazgo, enojo, dinero…" style="margin-top:16px">
  <div class="chips"><button data-a="grupoT" data-i="" aria-pressed="${!grupoT}">Todos</button>${GRUPOS.map(([k, t]) => `<button data-a="grupoT" data-i="${k}" aria-pressed="${grupoT === k}">${esc(t)}</button>`).join('')}</div><div class="li" id="lt">${listaTemas('')}</div>
  <div class="fi"><button class="b w" data-a="ir" data-i="estudios">Estudiar la Biblia libro por libro</button></div>`; };

const vTema = i => {
  i = +i; const t = TEMAS[i], ex = S.ex[i], ta = S.tar[i];
  return `<p class="s">Tema ${i + 1}. ${esc(nomG(t.g))}</p><h2>${esc(t.n)}</h2><p class="s">${esc(t.s)}</p>
  <div class="lee">${verso(t.v)}<p>${esc(t.x)}</p>${t.p.map(([a, b, r], n) => `<div class="pt"><h3>${n + 1}. ${esc(a)}</h3><p>${esc(b)}</p>${r === t.v ? '' : verso(r)}</div>`).join('')}
  <h3>Para platicar</h3><ul>${t.q.map(q => `<li>${esc(q)}</li>`).join('')}</ul></div>
  <div class="fi"><button class="b" data-a="visto" data-i="${i}">${S.lec[i] ? 'Marcar como no visto' : 'Ya lo vi'}</button><button class="b w" data-a="oirTema" data-i="${i}">Escuchar</button><button class="b w" data-a="comTema" data-i="${i}">Compartir</button></div>
  <section class="sec"><h2>¿Qué aprendiste?</h2><div class="li"><button data-a="examen" data-i="${i}"><span><b>Examen</b>Cinco preguntas del tema</span><i>${ex === undefined ? 'Empezar' : 'Mejor: ' + ex + ' de 5'}</i></button><button data-a="ir" data-i="tarea/${i}"><span><b>Tarea</b>${esc(t.t)}</span><i>${ta?.ok ? 'Hecha' : 'Abrir'}</i></button></div></section>
  <section class="sec"><h2>Juegos de este tema</h2><div class="li">${[['sopa', 'Sopa de letras'], ['cruci', 'Crucigrama'], ['memorama', 'Memorama']].map(([k, n]) => `<button data-a="juegoTema" data-i="${k}:${i}"><span><b>${n}</b></span></button>`).join('')}</div></section>
  ${lid() ? `<section class="sec"><h2>Para el líder</h2><div class="ca"><h3>Dinámica: ${esc(t.d[0])}</h3><p>${esc(t.d[1])}</p><div class="fi"><button class="b" data-a="preparaTema" data-i="${i}">Preparar la reunión con este tema</button></div></div></section>` : ''}
  <div class="fi">${TEMAS[i + 1] ? `<button class="b w" data-a="cambia" data-i="tema/${i + 1}">Siguiente: ${esc(TEMAS[i + 1].n)}</button>` : ''}</div>`;
};
const vTarea = i => { const t = TEMAS[i], y = S.tar[i] || {}; return `<p class="s">Tarea del tema</p><h2>${esc(t.n)}</h2><div class="ca reto"><p>${esc(t.t)}</p></div><label for="tx">¿Qué hiciste o qué aprendiste?<textarea id="tx" rows="7" maxlength="3000" placeholder="Escribe aquí. Se guarda en tu celular.">${esc(y.x || '')}</textarea></label><p class="s" style="margin-top:8px">Solo la ve quien tú decidas. Si es algo personal, no tienes que mandarlo.</p><div class="fi"><button class="b" data-a="tareaLista" data-i="${i}">${y.ok ? 'Marcar como pendiente' : 'Ya la hice'}</button><button class="b w" data-a="mandaTarea" data-i="${i}">Mandar a mi líder</button></div>`; };

// El examen usa la pantalla de los juegos: tres preguntas del tema y dos sobre su versículo
const armaExamen = i => {
  const t = TEMAS[i], R = partes(t.v), corto = t.v.replace(/-\d+$/, ''), x = cita(corto), P = palabrasDe(x).filter(w => w.length < 14), w = P[azar(P.length)];
  const bolsa = [...new Set(TEMAS.flatMap(z => palabrasDe(cita(z.v.replace(/-\d+$/, '')))))].filter(z => !P.includes(z) && Math.abs(z.length - w.length) < 3 && (z[0] === z[0].toUpperCase()) === (w[0] === w[0].toUpperCase()));
  const l = BI[R.l].n, otros = revuelve([...new Set(TEMAS.map(z => BI[partes(z.v).l].n))].filter(z => z !== l)).slice(0, 2);
  const q = [...t.e.map(([a, o]) => [a, o]), ['Completa: ' + x.replace(new RegExp('(^|[^a-záéíóúñü])' + w + '(?![a-záéíóúñü])', 'i'), '$1_____'), [w, ...revuelve(bolsa).slice(0, 2)], corto], [`¿En qué libro está? "${x}"`, [l, ...otros], corto]];
  return q.map(([a, o, c]) => [a, o[0], revuelve(o), c]);
};
const vFinExamen = () => { const t = TEMAS[J.ex], b = J.pts; return `<div class="ca" style="text-align:center;margin-top:24px"><h2>${b === 5 ? '¡Todas correctas!' : b > 2 ? '¡Bien hecho!' : 'Dale otra leída'}</h2><p>Acertaste ${b} de 5 en "${esc(t.n)}".</p>${dentro() && !S.lider ? '<p>Tu líder ya puede ver tu mejor resultado.</p>' : ''}</div><div class="fi"><button class="b" data-a="mandaExamen">${dentro() && !S.lider ? 'Compartir mi resultado' : 'Mandar resultado a mi líder'}</button><button class="b w" data-a="examen" data-i="${J.ex}">Intentar otra vez</button><button class="b w" data-a="cambia" data-i="tema/${J.ex}">Volver al tema</button></div>`; };

// ---- Libro por libro (usa pasajes.js y versos.js)
const vEstudios = () => { preparaExp(); return `<h2>Libro por libro</h2><p style="margin-top:6px">De qué trata cada libro, sus partes y los versículos explicados.</p>${[['Antiguo Testamento', 0, 39], ['Nuevo Testamento', 39, 66]].map(([t, a, b]) => `<section class="sec"><h2>${t}</h2><div class="li">${BI.slice(a, b).map((l, i) => `<button data-a="ir" data-i="estudio/${a + i}"><span><b>${esc(l.n)}</b>${esc(expP[a + i].t.split(/(?<=\.) /)[0])}</span></button>`).join('')}</div></section>`).join('')}`; };
const nomPas = (l, g) => BI[l].c.length === 1 ? BI[l].n : g.a === g.b ? nomCap(l, g.a - 1) : `${BI[l].n} ${g.a} al ${g.b}`;
const vEstudio = l => { preparaExp(); l = +l; const L = expP[l], vs = VERSOS.trim().split('\n').map(r => r.split('|')[0]).map(q => [q, partes(q)]).filter(x => x[1].l === l); return `<h2>${esc(BI[l].n)}</h2><p style="margin-top:8px">${esc(L.t)}</p><p class="s" style="margin-top:6px">${BI[l].c.length} ${BI[l].c.length === 1 ? 'capítulo' : 'capítulos'}</p>
  ${L.g.map((g, i) => `<div class="ca"><h3>${esc(nomPas(l, g))}</h3><p>${esc(g.s)}</p><p><strong>Enseñanza:</strong> ${esc(g.e)}</p><div class="fi"><button class="b w pq" data-a="abreCap2" data-i="${l}:${g.a - 1}">Leer</button>${lid() ? `<button class="b pq" data-a="preparaPas" data-i="${l}:${i}">Dar este tema</button>` : ''}</div></div>`).join('')}
  ${vs.length ? `<section class="sec"><h2>Versículos explicados</h2><div class="li">${vs.map(([q, p]) => `<button data-a="ir" data-i="explica/${p.l}:${p.c}:${p.a - 1}"><span><b>${esc(q)}</b>${esc(cita(q).slice(0, 80))}…</span></button>`).join('')}</div></section>` : ''}
  <div class="fi">${l < 65 ? `<button class="b w" data-a="cambia" data-i="estudio/${l + 1}">Siguiente: ${esc(BI[l + 1].n)}</button>` : ''}</div>`; };
