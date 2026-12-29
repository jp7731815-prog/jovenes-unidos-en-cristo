// NUBE DE MENTIRAS para la vista previa y las pruebas: guarda todo en la memoria de la página, sin internet. No va en la app.
(() => {
  const casa = window.parent !== window && window.parent.NUBE ? window.parent : window, D = casa.NUBE ||= { docs: {}, cuentas: {}, t: Date.now() };
  const quien = { joven: 'uAna', lider: 'uJorge', nuevo: 'uNuevo' }[window.name], R = 'projects/muestra/databases/(default)/documents';
  const reloj = () => new Date(D.t = Math.max(Date.now(), D.t + 1)).toISOString(), va = f => f?.stringValue ?? f?.booleanValue ?? f?.timestampValue ?? '';
  const mal = (m, st) => { const e = Error(m); e.no = st === 404; throw e; };
  const falsa = async (met, u, c, tok) => {
    await new Promise(r => setTimeout(r, 40));
    if (met === 'IA') { await new Promise(r => setTimeout(r, 700)); return 'EJEMPLO, NO ES UNA RESPUESTA REAL\n\nEn la vista previa la IA no está conectada. Ya en la app, aquí saldrá:\n\n- Cómo empezar la plática\n- Un mensaje sencillo con versículos, como Romanos 12:18 y Mateo 11:28\n- Una dinámica sin gastar\n- Qué cuidar para que nadie se sienta señalado'; }
    if (u.includes('accounts:')) { const n = u.includes('signUp'); if (n && D.cuentas[c.email]) mal('Ese correo ya tiene cuenta. Elige "Sí, entrar con ella".'); if (n) D.cuentas[c.email] = { k: c.password, u: quien && c.email.startsWith('p') && !Object.values(D.cuentas).some(x => x.u === quien) ? quien : 'u' + Math.random().toString(36).slice(2) }; const x = D.cuentas[c.email]; if (!x || x.k !== c.password) mal('El correo o la contraseña no coinciden.'); return { idToken: x.u, localId: x.u, expiresIn: '3600' }; }
    const p = decodeURIComponent(u.split('/v1/')[1].split('?')[0]).replace(R, '').replace(/^\//, ''), doc = k => ({ name: R + '/' + k, fields: structuredClone(D.docs[k]) });
    if (p === ':commit') { for (const w of c.writes) { const k = w.update.name.replace(R + '/', ''); D.docs[k] = { ...(w.updateMask ? D.docs[k] : {}), ...w.update.fields }; (w.updateTransforms || []).forEach(t => D.docs[k][t.fieldPath] = { timestampValue: reloj() }); } return {}; }
    if (p.endsWith(':runQuery')) { const q = c.structuredQuery, b = p.replace(':runQuery', '') + '/' + q.from[0].collectionId + '/', f = q.where?.fieldFilter; let l = Object.keys(D.docs).filter(k => k.startsWith(b) && !k.slice(b.length).includes('/')); if (f) l = l.filter(k => f.op === 'EQUAL' ? va(D.docs[k][f.field.fieldPath]) === f.value.stringValue : va(D.docs[k][f.field.fieldPath]) > f.value.timestampValue); if (q.orderBy) { const o = q.orderBy[0].field.fieldPath; l.sort((x, y) => va(D.docs[x][o]) < va(D.docs[y][o]) ? 1 : -1); } return l.slice(0, q.limit).map(k => ({ document: doc(k) })); }
    if (met === 'DELETE') { delete D.docs[p]; return {}; } if (met === 'PATCH') { D.docs[p] = structuredClone(c.fields); return doc(p); }
    if (!D.docs[p]) mal('No está.', 404); return doc(p);
  };
  window.NUBE_PRUEBA = { p: 'muestra', k: 'x', db: 'https://falsa', au: 'https://falsa', falsa, llave: 'muestra-' + (window.name || 'x') + (casa.VEZ || '') };
  if (quien && quien !== 'uNuevo') {
    const e = 'p' + quien + '@muestra', d = new Date(), h = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    D.cuentas[e] = { k: 'x', u: quien }; NUBE_PRUEBA.inicio = quien === 'uJorge' ? { n: 'Jorge', lider: 1, mail: 'tu-correo@ejemplo.com', cd: 1, cm: 6, sil: { e, k: 'x', uid: quien } } : { n: 'Ana Ejemplo', ok: 1, cd: d.getDate(), cm: d.getMonth() + 1, sil: { e, k: 'x', uid: quien } };
    if (!D.lista) { D.lista = 1; const G = 'grupos/jovenes/', s = x => typeof x === 'boolean' ? { booleanValue: x } : { stringValue: String(x) }, pon = (k, o, min = 0) => { const t = { timestampValue: new Date(Date.now() - min * 6e4).toISOString() }; D.docs[G + k] = { ...Object.fromEntries(Object.entries(o).map(([a, b]) => [a, s(b)])), s: t, m: o.m !== undefined ? s(o.m) : t }; };
      D.docs['grupos/jovenes'] = { dueno: s('dueno'), jefes: { arrayValue: { values: [s('uJorge')] } } };
      pon('miembros/uAna', { n: 'Ana Ejemplo', d: d.getDate(), m: d.getMonth() + 1, ok: true }, 9000); pon('miembros/uBeto', { n: 'Beto Ejemplo', d: 14, m: d.getMonth() + 1, ok: true }, 8000); pon('miembros/uCarla', { n: 'Carla Ejemplo', d: 3, m: 2, ok: false }, 20);
      const P = (id, o, min) => pon('publicado/' + id, { x: '', f: '', h: '', i: '', lu: '', nu: true, b: false, d: 'uJorge', ...o }, min);
      P('a1', { k: 'aviso', t: 'El sábado llevamos Biblia', x: 'Vamos a leer juntos. Si no tienes, usa la de la app.' }, 300); P('a2', { k: 'tarea', t: 'Tarea: Pleitos en la casa', x: 'Durante tres días, deja que el otro termine de hablar antes de contestar. Anota qué pasó.', f: h(4), i: '31' }, 200); P('a3', { k: 'examen', t: 'Examen: Pleitos en la casa', x: 'Repasen el tema.', f: h(4), h: '18:00', i: '31', lu: 'app' }, 190); P('a4', { k: 'evento', t: 'Reunión de jóvenes', x: 'Traigan a un amigo.', f: h(2), h: '18:00' }, 180);
      const C = (id, n, u, t, min, j = false) => pon('chat/' + id, { d: u, n, t, f: '', j, b: false }, min); C('c1', 'Jorge', 'uJorge', '¡Buenas tardes, jóvenes! ¿Listos para el sábado?', 60, true); C('c2', 'Beto Ejemplo', 'uBeto', '¡Sí! ¿Llevamos algo?', 55);
      pon('buzon/b1', { d: 'uAna', n: 'Ana Ejemplo', k: 'tema', t: 'Quiero que hablen de por qué los papás se pelean. En mi casa pasa mucho y me pone triste.', e: 'nueva' }, 40); pon('buzon/b2', { d: '', n: '', k: 'duda', t: '¿Es malo tener dudas de la Biblia?', e: 'nueva' }, 100);
      const mes = h(0).slice(0, 7); pon('cantos/k1', { t: 'Cuán grande es él', n: 'Beto Ejemplo', d: 'uBeto', mes }); pon('cantos/k2', { t: 'Levántate, Señor', n: 'Jorge', d: 'uJorge', mes }); pon(`votos/${mes}_uBeto`, { c: 'k1', mes });
      pon('entregas/uBeto_e31', { d: 'uBeto', n: 'Beto Ejemplo', k: 'examen', i: '31', x: '4', t: '' }, 30); }
  }
})();
