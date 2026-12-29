// ===================== 1. BASE: datos guardados, avisos en pantalla y formularios =====================
const $ = i => document.getElementById(i);
const T = window.Telefono;                       // funciones de Android (null si se abre en un navegador)
const LINK = 'https://github.com/jp7731815-prog/jovenes-unidos-en-cristo/releases/latest/download/JovenesUnidos.apk';
// La misma app abierta como página, para quien tiene iPhone
const WEB = 'https://jp7731815-prog.github.io/jovenes-unidos-en-cristo/';
const IPHONE = !T && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1));
const EN_INICIO = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const LLAVE = window.NUBE_PRUEBA?.llave || 'jovenes1';                        // no la cambies: de ella dependen los datos guardados
const INICIAL = { n: '', lider: 0, verj: 0, sil: null, ok: 0, pide: 0, cd: 0, cm: 0, mail: '', P: [], u: '', pers: [], chat: [], chM: '', vis: 0, visM: 0, visC: 0, ia: '', lec: {}, ex: {}, tar: {}, dias: [], mar: {}, lib: 42, cap: 0, tam: 18, hora: 7, gru: [], asi: {}, mrc: [0, 0], prep: { t: 0, m: 60, n: 10 } };
let S = { ...INICIAL };
try { S = { ...S, ...JSON.parse(localStorage.getItem(LLAVE) || '{}') }; } catch (e) { /* empieza de cero */ }
if (!S.n && window.NUBE_PRUEBA?.inicio) S = { ...S, ...window.NUBE_PRUEBA.inicio };
const lid = () => S.lider && !S.verj;              // el líder puede ver la app como la ve un joven
const save = () => { try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch (e) { toast('El celular no tiene espacio para guardar.'); } };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const azar = n => Math.floor(Math.random() * n);
const revuelve = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = azar(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Fechas: siempre 'AAAA-MM-DD' con la hora del celular
const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hoy = () => key(new Date());
const fecha = (k, h = '12:00') => { const [a, m, d] = k.split('-').map(Number), [x, y] = h.split(':').map(Number); return new Date(a, m - 1, d, x, y); };
const larga = k => { const t = fecha(k).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }); return t[0].toUpperCase() + t.slice(1); };
const hora12 = h => { const [a, b] = h.split(':'); return (a % 12 || 12) + ':' + b + (a < 12 ? '\u00a0a.m.' : '\u00a0p.m.'); };
const numDia = () => Math.floor((fecha(hoy()) - new Date(2026, 0, 1, 12)) / 864e5 + .5);

let relojT;
const toast = t => { $('to').textContent = t; $('to').hidden = false; clearTimeout(relojT); relojT = setTimeout(() => $('to').hidden = true, 3800); };

// Formulario: campos = [id, etiqueta, tipo, valor, opciones]. "listo" regresa un texto si algo falta.
let listo;
const pide = (titulo, campos, alListo, boton = 'Guardar') => {
  listo = alListo; $('dt').textContent = titulo; $('de').textContent = ''; $('dk').textContent = boton;
  $('dc').innerHTML = campos.map(([i, l, t, v = '', o]) => t === 'txt' ? `<p style="margin-top:10px">${esc(l)}</p>` : `<label for="f-${i}">${esc(l)}${
    t === 'area' ? `<textarea id="f-${i}" rows="6" maxlength="8000">${esc(v)}</textarea>` :
    t === 'sel' ? `<select id="f-${i}">${o.map(([a, b]) => `<option value="${esc(a)}"${a === v ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select>` :
    `<input id="f-${i}" type="${t}" value="${esc(v)}" autocomplete="${t === 'password' ? 'current-password' : 'off'}" maxlength="150">`}</label>`).join('');
  $('dg').showModal();
};
const val = i => $('f-' + i).value.trim();
$('dn').onclick = () => $('dg').close();
$('fo').onsubmit = async e => {
  e.preventDefault(); if ($('dk').disabled) return;
  $('dk').disabled = true; $('de').textContent = '';
  let mal; try { mal = await listo(); } catch (x) { mal = x.message; } finally { $('dk').disabled = false; }
  if (mal) $('de').textContent = mal; else $('dg').close();
};
const comparte = t => { if (T) T.compartir(t); else if (navigator.share) navigator.share({ text: t }).catch(e => { if (e.name !== 'AbortError') copia(t); }); else copia(t); };
const copia = t => navigator.clipboard?.writeText(t).then(() => toast('Copiado. Ya lo puedes pegar en WhatsApp.')).catch(() => toast('No se pudo copiar.'));
const lee = t => { if (T?.hablar) T.hablar(t); else if (window.speechSynthesis) { speechSynthesis.cancel(); const v = new SpeechSynthesisUtterance(t); v.lang = 'es-MX'; speechSynthesis.speak(v); } };
