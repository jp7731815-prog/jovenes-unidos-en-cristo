// ===================== 3. BIBLIA =====================
const ERRATAS = [[0, 0, 4, 'Noque', 'Noche'], [42, 5, 36, 'no le hecho fuera', 'no le echo fuera'], [59, 4, 6, 'Ecando', 'Echando'], [43, 0, 7, 'sereís', 'seréis']]; // libro, capítulo, versículo (desde 0)
let BI = null;                                    // se carga de biblia.json, que viene dentro de la app
const cargaBiblia = fetch('biblia.json').then(r => r.json()).then(j => { BI = j.libros; ERRATAS.forEach(([l, c, v, a, b]) => { BI[l].c[c][v] = BI[l].c[c][v].replace(a, b); }); }).catch(() => {});
const partes = r => { const x = r.match(/^(.+) (\d+):(\d+)(?:-(\d+))?$/); return { l: BI.findIndex(b => b.n === (x[1] === 'Salmo' ? 'Salmos' : x[1])), c: x[2] - 1, a: +x[3], b: +(x[4] || x[3]) }; };
const cita = r => { if (!BI) return ''; const p = partes(r); return BI[p.l].c[p.c].slice(p.a - 1, p.b).join(' '); };
const nomCap = (l, c) => (BI[l].n === 'Salmos' ? 'Salmo' : BI[l].n) + ' ' + (c + 1);
let elegidos = [];

const vBiblia = () => {
  if (!BI) return '<p>No se pudo abrir la Biblia. Cierra la app y ábrela otra vez.</p>';
  const L = BI[S.lib], v = L.c[S.cap], id = i => `${S.lib}:${S.cap}:${i}`;
  return `<div class="cap"><button class="b w fl" data-a="cap" data-i="-1" aria-label="Capítulo anterior">‹</button><button class="b" data-a="ir" data-i="libros">${esc(nomCap(S.lib, S.cap))}</button><button class="b w fl" data-a="cap" data-i="1" aria-label="Capítulo siguiente">›</button></div>
  <div class="fi" style="margin-top:2px"><button class="b w pq" data-a="ir" data-i="buscar">Buscar</button><button class="b w pq" data-a="ir" data-i="marcados">Marcados</button><button class="b w pq" data-a="ir" data-i="dicc">Diccionario</button><button class="b w pq" data-a="oirCap">Escuchar</button><button class="b w pq" data-a="letra" data-i="-2" aria-label="Letra más chica">A-</button><button class="b w pq" data-a="letra" data-i="2" aria-label="Letra más grande">A+</button></div>
  ${L.t?.[S.cap + 1] ? `<p class="s" style="margin-top:14px">${esc(L.t[S.cap + 1])}</p>` : ''}
  <div class="bi" id="bi">${v.map((x, i) => `<span data-v="${i}" class="${S.mar[id(i)] ? 'm' : ''}${elegidos.includes(i) ? ' sel' : ''}"><sup>${i + 1}</sup>${esc(x)} </span>`).join('')}</div>
  <div class="fi"><button class="b w" data-a="cap" data-i="-1">Anterior</button><button class="b" data-a="cap" data-i="1">Siguiente</button></div>
  <p class="s" style="margin-top:22px">Reina-Valera 1909, de dominio público, con ortografía y algunas palabras actualizadas. Toca un versículo para saber qué significa, marcarlo o compartirlo.</p><button class="b w pq" style="margin-top:10px" data-a="rv60">Leer este capítulo en Reina-Valera 1960 (internet)</button>
  ${elegidos.length ? `<div class="ac"><p>${esc(refElegida())}</p><button class="b oro" style="flex:1 1 100%" data-a="explica">¿Qué significa?</button><button class="b pq" data-a="marca">${elegidos.every(i => S.mar[id(i)]) ? 'Quitar marca' : 'Marcar'}</button><button class="b w pq" data-a="comV">Compartir</button><button class="b w pq" data-a="oirV">Oír</button><button class="b w pq" data-a="nadaV">Cerrar</button></div>` : ''}`;
};
const refElegida = () => { const e = [...elegidos].sort((a, b) => a - b).map(i => i + 1), g = []; e.forEach(n => { const u = g.at(-1); if (u && u[1] === n - 1) u[1] = n; else g.push([n, n]); }); return nomCap(S.lib, S.cap) + ':' + g.map(([a, b]) => a === b ? a : a + '-' + b).join(', '); };
const vLibros = () => `<h2>Libros</h2>${[['Antiguo Testamento', 0, 39], ['Nuevo Testamento', 39, 66]].map(([t, a, b]) => `<h3 style="margin-top:22px">${t}</h3><div class="chips" style="flex-wrap:wrap">${BI.slice(a, b).map((l, i) => `<button data-a="libro" data-i="${a + i}" aria-pressed="${a + i === S.lib}">${esc(l.n)}</button>`).join('')}</div>`).join('')}`;
const vCaps = l => `<h2>${esc(BI[l].n)}</h2><p class="s">Escoge el capítulo.</p><div class="gn">${BI[l].c.map((_, i) => `<button data-a="abreCap" data-i="${l}:${i}">${i + 1}</button>`).join('')}</div>`;
const vMarcados = () => { const k = Object.keys(S.mar).sort((a, b) => { const x = a.split(':').map(Number), y = b.split(':').map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }); return `<h2>Versículos marcados</h2>${k.length ? `<div class="li">${k.map(x => { const [l, c, v] = x.split(':').map(Number); return `<button data-a="abreCap" data-i="${l}:${c}:${v}"><span><b>${esc(nomCap(l, c))}:${v + 1}</b>${esc(BI[l].c[c][v])}</span></button>`; }).join('')}</div>` : '<p style="margin-top:10px">Todavía no marcas ninguno. En la Biblia, toca un versículo y luego Marcar.</p>'}`; };
const vBuscar = () => `<h2>Buscar en la Biblia</h2><form id="fb" class="fi"><input id="q" type="search" aria-label="Palabra o cita" placeholder="Ej. fe, o Juan 3:16" style="flex:1 1 200px;margin:0"><button class="b">Buscar</button></form><div id="rb"></div>`;
const buscaEn = q => {
  const m = q.match(/^(.+?)\s+(\d+)(?:[:.](\d+))?$/);
  if (m) { const l = BI.findIndex(b => llano(b.n).startsWith(llano(m[1])) || (llano(m[1]) === 'salmo' && b.n === 'Salmos')); if (l >= 0 && BI[l].c[m[2] - 1]) return A.abreCap(`${l}:${m[2] - 1}${m[3] ? ':' + (m[3] - 1) : ''}`); }
  const p = llano(q).split(/\s+/).filter(Boolean); if (!p.length || llano(q).length < 2) return;
  const r = []; let n = 0; const re = p.map(x => new RegExp('(^|[^a-zñ])' + x.replace(/[^a-z0-9ñ]/g, '')));
  BI.forEach((b, l) => b.c.forEach((c, i) => c.forEach((v, j) => { const t = llano(v); if (re.every(x => x.test(t))) { n++; if (r.length < 80) r.push([l, i, j, v]); } })));
  $('rb').innerHTML = `<p style="margin-top:14px" role="status">${n ? n + (n === 1 ? ' versículo' : ' versículos') + (n > 80 ? '. Aquí van los primeros 80.' : '.') : 'No se encontró. Prueba con otra palabra.'}</p><div class="li">${r.map(([l, i, j, v]) => `<button data-a="abreCap" data-i="${l}:${i}:${j}"><span><b>${esc(nomCap(l, i))}:${j + 1}</b>${esc(v)}</span></button>`).join('')}</div>`;
};

// ---- ¿Qué significa? Busca primero el versículo (versos.js) y siempre muestra su pasaje (pasajes.js)
let expV, expP;
const preparaExp = () => {
  if (expV) return; expV = {}; expP = {}; let l;
  VERSOS.trim().split('\n').forEach(r => { const [q, s, e] = r.split('|'), p = partes(q); for (let i = p.a; i <= p.b; i++) expV[`${p.l}:${p.c}:${i - 1}`] ||= { q, s, e }; });
  PASAJES.trim().split('\n').forEach(r => { const x = r.split('|'); if (r[0] === '#') { l = BI.findIndex(b => b.n === x[0].slice(2)); expP[l] = { t: x[1], g: [] }; } else { const [a, b] = x[0].split('-').map(Number); expP[l].g.push({ a, b: b || a, s: x[1], e: x[2] }); } });
};
const explicacion = k => { preparaExp(); const [l, c, v] = k.split(':').map(Number), L = expP[l]; return { l, c, v, r: `${nomCap(l, c)}:${v + 1}`, t: BI[l].c[c][v], x: expV[k], g: L.g.find(z => c + 1 >= z.a && c + 1 <= z.b), libro: L.t }; };
const vExplica = k => {
  const e = explicacion(k), { l, c, v, x, g } = e, n = BI[l].n, uno = BI[l].c.length === 1;
  const pas = uno ? n : g.a === g.b ? nomCap(l, g.a - 1) : `${n} ${g.a} al ${g.b}`;
  return `<h2>${esc(e.r)}</h2><div class="ve"><p style="margin:0">${esc(e.t)}</p></div><div class="lee">
  ${x ? `<h3>Qué quiere decir</h3>${x.q !== e.r ? `<p class="s">${esc(x.q)}</p>` : ''}<p>${esc(x.s)}</p><h3>Para tu vida</h3><p>${esc(x.e)}</p>` : `<p class="s">Este versículo todavía no tiene su propia explicación. Aquí está la de su pasaje.</p>`}
  <h3>De qué trata ${esc(pas)}</h3><p>${esc(g.s)}</p><p><strong>Enseñanza:</strong> ${esc(g.e)}</p>
  <h3>Sobre ${esc(n)}</h3><p>${esc(e.libro)}</p></div>
  ${palabrasV(e.t).length ? `<section class="sec"><h2>Palabras de este versículo</h2><div class="li">${palabrasV(e.t).map(i => `<button data-a="ir" data-i="palabra/${i}"><span><b>${esc(DICC[i].n)}</b>${esc(DICC[i].x)}</span></button>`).join('')}</div></section>` : ''}${lid() ? `<div class="fi"><button class="b oro" data-a="preparaPas" data-i="v:${k}">Dar este versículo</button><button class="b w" data-a="iaVerso" data-i="${esc(e.r)}">Preguntar a la IA</button></div>` : ''}
  <div class="fi"><button class="b" data-a="oirExp" data-i="${k}">Escuchar</button><button class="b w" data-a="comExp" data-i="${k}">Compartir</button></div>
  <div class="fi">${v ? `<button class="b w" data-a="cambia" data-i="explica/${l}:${c}:${v - 1}">Versículo anterior</button>` : ''}${BI[l].c[c][v + 1] ? `<button class="b w" data-a="cambia" data-i="explica/${l}:${c}:${v + 1}">Versículo siguiente</button>` : ''}</div>`;
};
