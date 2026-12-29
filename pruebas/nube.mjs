// Prueba la app contra una copia local de Firebase con las mismas reglas: un líder, dos jóvenes y un curioso
import { chromium } from 'playwright-core';
import assert from 'node:assert';
import http from 'node:http';
import fs from 'node:fs';
const P = 'demo-jovenes', DB = 'http://127.0.0.1:8080', AU = 'http://127.0.0.1:9099';
const srv = http.createServer((q, r) => { const f = q.url === '/' ? 'index.html' : 'biblia.json'; r.setHeader('Content-Type', f.endsWith('html') ? 'text/html; charset=utf-8' : 'application/json'); r.end(fs.readFileSync('pantalla/' + f)); }).listen(8765);
const nav = await chromium.launch({ channel: 'chrome' }), mal = [];
const abre = async (nombre, lider) => {
  const c = await nav.newContext({ timezoneId: 'America/Mexico_City', viewport: { width: 375, height: 800 } });
  await c.addInitScript(([P, DB, AU]) => { window.NUBE_PRUEBA = { p: P, k: 'x', db: DB, au: AU + '/identitytoolkit.googleapis.com' }; window.Telefono = { recordatorios() {}, enlace: x => window.en = JSON.parse(x), compartir() {}, hablar() {}, bateria() {} }; }, [P, DB, AU]);
  const g = await c.newPage(); g.on('pageerror', e => mal.push(nombre + ': ' + e.message)); await g.route(/fonts\./, r => r.abort());
  await g.goto('http://127.0.0.1:8765/', { waitUntil: 'domcontentloaded' }); await g.waitForSelector('[data-listo]');
  if (lider) await g.waitForSelector('#rol'); else { await g.waitForTimeout(2500); assert.equal(await g.locator('#rol').count(), 0, 'a un joven no se le pregunta quién es'); }
  await g.fill('#nom', nombre); if (lider) await g.selectOption('#rol', '1'); else { await g.fill('#nd', '12'); await g.selectOption('#nm', '5'); }
  await g.click('#fn button'); return g;
};
const cierra = g => g.waitForSelector('dialog', { state: 'hidden' });
const ve = (g, x) => g.evaluate(async x => { pila = []; vista = { v: 'inicio', i: '' }; A.ir(x); while (trayendo) await new Promise(r => setTimeout(r, 50)); await traer(); }, x);
const paso = x => console.log('bien:', x);

const j = await abre('Jorge', true); await j.waitForSelector('#f-c'); await j.fill('#f-c', 'jorge@example.com'); await j.fill('#f-p', 'secreta1'); await j.click('#dk'); await cierra(j);
await j.waitForFunction(() => window.en?.jefe); assert.ok(!JSON.stringify(await j.evaluate(() => ({ ...localStorage }))).includes('secreta1')); paso('el primero crea la cuenta de líder');
const a = await abre('Ana Lopez'), b = await abre('Beto Ruiz');
for (const g of [a, b]) await g.waitForFunction(() => S.pide && !S.ok && !malNube);
await b.evaluate(() => A.cuenta('n')); await b.fill('#f-c', 'curioso@example.com'); await b.fill('#f-p', 'secreta2'); await b.click('#dk'); await b.waitForFunction(() => $('de').textContent.includes('ya tiene líder')); await b.click('#dn'); paso('nadie más puede ser líder');

// Peticiones directas, saltándose la app
const sesion = async g => { const e = await g.evaluate(() => S.sil); const t = (await (await fetch(`${AU}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=x`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e.e, password: e.k, returnSecureToken: true }) })).json()).idToken; return { uid: e.uid, H: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' } }; };
const N = `projects/${P}/databases/(default)/documents/grupos/jovenes`, s = x => typeof x === 'boolean' ? { booleanValue: x } : { stringValue: x };
const pon = (z, r, o, sellos = ['s'], parte) => fetch(`${DB}/v1/projects/${P}/databases/(default)/documents:commit`, { method: 'POST', headers: z.H, body: JSON.stringify({ writes: [{ update: { name: `${N}/${r}`, fields: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, s(v)])) }, ...(parte ? { updateMask: { fieldPaths: Object.keys(o) } } : {}), ...(sellos.length ? { updateTransforms: sellos.map(f => ({ fieldPath: f, setToServerValue: 'REQUEST_TIME' })) } : {}) }] }) }).then(r => r.status);
const lee = (z, r) => fetch(`${DB}/v1/${N}/${r}`, { headers: z?.H || {} }).then(r => r.status);
const zb = await sesion(b), za = await sesion(a);
for (const c of ['chat', 'publicado', 'miembros', 'buzon', 'partidas', 'cantos', 'personales', 'entregas']) { assert.equal(await lee(zb, c), 403, 'sin aceptar no lee ' + c); assert.equal(await lee(null, c), 403, 'sin cuenta no lee ' + c); }
assert.equal(await pon(zb, 'miembros/' + zb.uid, { ok: true }, [], true), 403, 'no se acepta solo');
assert.equal(await pon(zb, 'chat/x1', { d: zb.uid, n: 'Beto', t: 'hola', f: '', j: false, b: false }, ['s', 'm']), 403, 'sin aceptar no escribe');
paso('sin permiso del líder no se ve ni se escribe nada');

await ve(j, 'gente'); for (const n of ['Ana', 'Beto']) { await j.locator(`.ca:has-text("${n}") [data-a=acepta]`).click(); await j.waitForFunction(n => gente.some(x => x.n.startsWith(n) && x.ok), n); }
for (const g of [a, b]) { await g.evaluate(() => A.revisa()); await g.waitForFunction(() => S.ok && window.en && !malNube); } paso('el líder acepta');
assert.equal(await pon(zb, 'chat/x2', { d: zb.uid, n: 'Beto', t: 'soy el lider', f: '', j: true, b: false }, ['s', 'm']), 403, 'no se hace pasar por líder');
assert.equal(await pon(zb, 'chat/x3', { d: za.uid, n: 'Ana', t: 'x', f: '', j: false, b: false }, ['s', 'm']), 403, 'no escribe por otro');
assert.equal(await pon(zb, 'publicado/x', { k: 'aviso', t: 'falso', x: '', b: false }), 403, 'no publica');
for (const c of ['miembros', 'buzon', 'entregas', 'personales', 'miembros/' + za.uid]) assert.equal(await lee(zb, c), 403, 'un joven no lee ' + c);
assert.equal((await fetch(`${DB}/v1/${N}`, { method: 'PATCH', headers: zb.H, body: JSON.stringify({ fields: { dueno: s(zb.uid), jefes: { arrayValue: { values: [s(zb.uid)] } } } }) })).status, 403, 'no se queda con el grupo'); paso('un joven no puede hacer cosas de líder');

// Buzón: privado y sin nombre
for (const [t, q] of [['Mis papas se pelean mucho', '1'], ['Tengo dudas de la Biblia', '0']]) { await ve(a, 'buzon'); await a.fill('#zt', t); await a.check(`[name=zq][value="${q}"]`); await a.click('#fz .b'); await a.waitForFunction(() => vista.v !== 'buzon'); }
await ve(j, 'buzonL'); await j.waitForSelector('.ca:has-text("Ana Lopez"):has-text("se pelean")'); await j.waitForSelector('.ca:has-text("sin nombre"):has-text("Tengo dudas")');
const an = await j.evaluate(() => buzon.find(x => x.t.startsWith('Tengo'))); assert.equal(an.d + an.n, ''); assert.equal(await pon(zb, 'buzon/x', { d: '', n: 'Ana', k: 'tema', t: 'x', e: 'nueva' }), 403);
await j.locator('.ca:has-text("se pelean") [data-a=orarB]').click(); await j.click('#dk'); await cierra(j); await j.waitForFunction(() => buzon.some(x => x.e === 'orando')); paso('buzón');

// Publicar, contestar y entregar
await j.evaluate(() => forma('examen')); await j.selectOption('#f-i', '24'); await j.click('#dk'); await cierra(j);
await ve(b, 'avisos'); await b.click('text=Examen: Noviazgo con'); await b.click('text=Contestar el examen'); for (let i = 0; i < 5; i++) { await b.evaluate(() => A.resp(J.q[J.i][1])); await b.evaluate(() => A.sig()); }
await b.waitForTimeout(1200); await ve(j, 'entregas'); await j.waitForSelector('.ca:has-text("Beto Ruiz"):has-text("5 de 5")');
await a.evaluate(async () => { S.tar[24] = { x: 'Hable con un matrimonio' }; A.mandaTarea(24); }); await a.waitForTimeout(1200); await ve(j, 'entregas'); await j.waitForSelector('.ca:has-text("Hable con un matrimonio")'); paso('examen y tarea');
await j.evaluate(() => personal(gente.find(x => x.n.startsWith('Ana')).id, 'Feliz cumple', 'Dios te bendiga')); await j.click('#dk'); await cierra(j); await ve(a, 'mensajes'); await a.waitForSelector('text=Dios te bendiga'); await ve(b, 'mensajes'); assert.ok(!(await b.innerText('#m')).includes('bendiga')); paso('mensaje para una sola persona');

// Chat con foto, y el líder borra
await ve(a, 'chat'); await a.fill('#ct', 'Hola a todos'); await a.click('#fc button.b'); await a.waitForSelector('.bu:has-text("Hola a todos")'); await a.setInputFiles('#cf', { name: 'x.png', mimeType: 'image/png', buffer: await a.screenshot() }); await a.waitForSelector('.bu img');
await ve(b, 'chat'); await b.locator('text=Ver foto').click(); await b.waitForSelector('.bu img'); await ve(j, 'chat'); await j.locator('.bu:has-text("Hola a todos") small button').click(); await j.click('#dk'); await cierra(j); await ve(b, 'chat'); await b.waitForFunction(() => !$('cl').innerText.includes('Hola a todos')); await ve(a, 'chat'); await a.setInputFiles('#ca', { name: 'Guia.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(3900000, 65) }); await a.waitForSelector('.bu:has-text("Guia.pdf")', { timeout: 60000 }); await ve(b, 'chat'); await b.evaluate(() => { window.Telefono.archivo = (n, t, x) => window.arch = [n, t, atob(x).length]; }); await b.locator('.bu:has-text("Guia.pdf") [data-a=medio]').click(); await b.waitForFunction(() => window.arch); assert.deepEqual(await b.evaluate(() => window.arch), ['Guia.pdf', 'application/pdf', 3900000]);
await a.locator('.bu:has-text("Guia.pdf") small button').click(); await a.click('#dk'); await cierra(a); await a.waitForFunction(() => !$('cl').innerText.includes('Guia.pdf')); paso('chat');

// Canto y juego entre todos
await ve(a, 'cantomes'); await a.evaluate(() => A.propon()); await a.fill('#f-t', 'Noche de paz'); await a.click('#dk'); await cierra(a); await a.click('[data-a=voto]'); await a.waitForSelector('text=Tu voto >> nth=0'); await ve(j, 'cantomes'); await j.click('[data-a=gana]'); await j.click('#dk'); await cierra(j); await ve(b, 'cantomes'); await b.waitForSelector('.tema:has-text("Noche de paz")'); paso('canto del mes');
await j.evaluate(() => A.nuevaSala()); await j.click('#dk'); await cierra(j); await j.click('text=Juego yo'); await j.waitForSelector('text=Ya estás dentro');
await ve(b, 'jugar'); await b.click('[data-a=sala]'); await b.click('text=Somos un equipo'); await b.fill('#f-n', 'Los Valientes'); await b.click('#dk'); await cierra(b); await j.waitForSelector('text=Los Valientes'); await j.click('text=Empezar');
for (const [g, n] of [[j, 2], [b, 5]]) for (let i = 0; i < 5; i++) { await g.waitForFunction(i => L && !L.fin && L.i === i && L.res === null && L.t0, i, { timeout: 30000 }); await g.evaluate(ok => A.respJ(SA.q[L.i][2].findIndex(x => (x === SA.q[L.i][1]) === ok)), i < n); }
await j.waitForSelector('.tema:has-text("Los Valientes")', { timeout: 30000 }); await b.waitForSelector('.tema:has-text("Los Valientes")', { timeout: 30000 }); paso('juego entre todos');

// Sacar a alguien le cierra la puerta; y el líder puede cambiar de celular
await ve(j, 'gente'); await j.locator('.fc:has-text("Beto") [data-a=saca]').click(); await j.click('#dk'); await cierra(j); assert.equal(await lee(zb, 'chat'), 403); paso('sacar a alguien');
const j2 = await abre('Jorge'); await j2.waitForFunction(() => S.pide); await j2.evaluate(() => A.cuenta('v')); await j2.fill('#f-c', 'jorge@example.com'); await j2.fill('#f-p', 'mala123'); await j2.click('#dk'); await j2.waitForFunction(() => $('de').textContent.includes('contraseña')); await j2.fill('#f-p', 'secreta1'); await j2.click('#dk'); await cierra(j2); await ve(j2, 'buzonL'); await j2.waitForSelector('.ca:has-text("Ana Lopez")'); paso('el líder entra en otro celular');
assert.deepEqual(mal, []); console.log('GRUPO BIEN'); await nav.close(); srv.close();
