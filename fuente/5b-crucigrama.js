// ---- CRUCIGRAMA: acomoda las palabras solo. Prueba muchas veces y se queda con el que cruza más.
const cruza = lista => {
  let mejor = null;
  for (let t = 0; t < 120; t++) {
    const L = revuelve(lista), G = new Map(), P = [], k = (x, y) => x + ',' + y; let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    const cabe = (w, x, y, d) => {
      const dx = d ? 0 : 1, dy = d ? 1 : 0, n = w.length, ex = x + dx * (n - 1), ey = y + dy * (n - 1);
      if (Math.max(x1, ex) - Math.min(x0, x) > 10 || Math.max(y1, ey) - Math.min(y0, y) > 11) return false;
      if (G.has(k(x - dx, y - dy)) || G.has(k(ex + dx, ey + dy))) return false;
      for (let i = 0; i < n; i++) { const a = x + dx * i, b = y + dy * i, g = G.get(k(a, b)); if (g) { if (g !== w[i]) return false; } else if (G.has(k(a + dy, b + dx)) || G.has(k(a - dy, b - dx))) return false; }
      return true;
    };
    const pon = ([w, p], x, y, d) => { [...w].forEach((c, i) => G.set(d ? k(x, y + i) : k(x + i, y), c)); P.push({ w, p, x, y, d }); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, d ? x : x + w.length - 1); y1 = Math.max(y1, d ? y + w.length - 1 : y); };
    pon(L[0], 0, 0, 0); let falta = L.slice(1);
    for (let v = 0; v < 2; v++) falta = falta.filter(z => { const o = []; for (const q of P) [...q.w].forEach((c, i) => [...z[0]].forEach((e, j) => { if (c === e) { const d = 1 - q.d, cx = q.d ? q.x : q.x + i, cy = q.d ? q.y + i : q.y, x = d ? cx : cx - j, y = d ? cy - j : cy; if (cabe(z[0], x, y, d)) o.push([x, y, d]); } })); if (!o.length) return true; pon(z, ...o[azar(o.length)]); return false; });
    if (!mejor || P.length > mejor.P.length) mejor = { P, x0, y0, an: x1 - x0 + 1, al: y1 - y0 + 1 }; if (P.length === lista.length) break;
  }
  const { P, x0, y0, an, al } = mejor; P.forEach(p => { p.x -= x0; p.y -= y0; }); P.sort((a, b) => a.y - b.y || a.x - b.x || a.d - b.d);
  let n = 0, u = ''; P.forEach(p => { const c = p.x + ',' + p.y; if (c !== u) { n++; u = c; } p.n = n; });
  return { P, an, al };
};
const armaCruci = d => { const l = d || revuelve(TEMAS.flatMap(t => t.w)).filter((x, i, a) => x[0].length > 2 && x[0].length < 10 && a.findIndex(y => y[0] === x[0]) === i).slice(0, 10), c = cruza(l); return { ...c, le: {}, s: 0, c: 0 }; };
const celdas = p => [...p.w].map((l, i) => [p.d ? p.x : p.x + i, p.d ? p.y + i : p.y, l]);
const vCruci = () => {
  const { P, an, al, le } = J, sol = {}, num = {}, mal = {}, bien = {}; P.forEach(p => { const z = celdas(p); num[p.x + ',' + p.y] = p.n; z.forEach(([x, y, l]) => sol[x + ',' + y] = l); if (z.every(([x, y]) => le[x + ',' + y])) { const ok = z.every(([x, y, l]) => le[x + ',' + y] === l); z.forEach(([x, y, l]) => { if (ok) bien[x + ',' + y] = 1; else if (le[x + ',' + y] !== l) mal[x + ',' + y] = 1; }); } });
  if (Object.keys(sol).every(k => le[k] === sol[k])) return fin('¡Crucigrama completo!', P.map(p => esc(p.w)).join(', ') + '.');
  const p = P[J.s], z = celdas(p).map(([x, y]) => x + ',' + y);
  return `<h2>Crucigrama</h2><p class="pis" role="status">${p.n} ${p.d ? 'vertical' : 'horizontal'}: ${esc(p.p)}</p><div class="cr" style="grid-template-columns:repeat(${an},minmax(0,1fr));${an < 9 ? `max-width:${an * 46}px` : ''}">${Array.from({ length: al * an }, (_, i) => { const k = (i % an) + ',' + (i / an | 0); return sol[k] ? `<button data-a="celda" data-i="${k}" class="${k === z[J.c] ? 'x' : z.includes(k) ? 'a' : ''}${bien[k] ? ' ok' : mal[k] ? ' no' : ''}" aria-label="${le[k] || 'vacía'}">${num[k] ? `<small>${num[k]}</small>` : ''}${le[k] || ''}</button>` : '<span></span>'; }).join('')}</div>
  <div class="tec">${[...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', '⌫'].map(x => `<button data-a="tecla" data-i="${x}"${x === '⌫' ? ' aria-label="Borrar"' : ''}>${x}</button>`).join('')}</div><div class="fi"><button class="b w" data-a="ayudaC">Dame una letra</button><button class="b w" data-a="otraP">Otra pista</button></div>
  <section class="sec"><h2>Pistas</h2><div class="li">${P.map((q, i) => `<button data-a="pistaC" data-i="${i}"><span><b>${q.n} ${q.d ? 'vertical' : 'horizontal'}</b>${esc(q.p)}</span>${celdas(q).every(([x, y, l]) => le[x + ',' + y] === l) ? '<i>Lista</i>' : ''}</button>`).join('')}</div></section>`;
};
Object.assign(JUEGA, {
  celda(k) { const o = J.P.map((p, i) => [i, celdas(p).findIndex(([x, y]) => x + ',' + y === k)]).filter(x => x[1] >= 0), y = o.findIndex(x => x[0] === J.s), igual = y >= 0 && o[y][1] === J.c, n = igual ? o[(y + 1) % o.length] : y >= 0 ? o[y] : o[0]; [J.s, J.c] = n; pinta(true); },
  tecla(l) { const z = celdas(J.P[J.s]).map(([x, y]) => x + ',' + y); if (l === '⌫') { if (J.le[z[J.c]]) delete J.le[z[J.c]]; else if (J.c) delete J.le[z[--J.c]]; } else { J.le[z[J.c]] = l; if (J.c < z.length - 1) J.c++; } pinta(true); },
  ayudaC() { const z = celdas(J.P[J.s]), i = z.findIndex(([x, y, l]) => J.le[x + ',' + y] !== l); if (i < 0) return JUEGA.otraP(); const [x, y, l] = z[i]; J.le[x + ',' + y] = l; J.c = Math.min(i + 1, z.length - 1); pinta(true); },
  otraP() { for (let i = 1; i <= J.P.length; i++) { const s = (J.s + i) % J.P.length; if (!celdas(J.P[s]).every(([x, y, l]) => J.le[x + ',' + y] === l)) { J.s = s; J.c = 0; break; } } pinta(true); },
  pistaC(i) { J.s = +i; J.c = 0; pinta(); }
});
