// Piezas que usan la aplicación y el catálogo de Ricas Cremositas.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./config.js";
export const EMU = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('emu');
export const cfg = EMU ? { ...firebaseConfig, apiKey: 'demo', projectId: 'demo-cremositas' } : firebaseConfig;
export const app = initializeApp(cfg), db = getFirestore(app);
if (EMU) connectFirestoreEmulator(db, '127.0.0.1', 8080);
export const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
export const mil = n => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+$)/g, '.'), pe = n => '$' + mil(n);
export const num = s => { const t = String(s ?? '').replace(/[$.\s]/g, ''); return /^\d{1,9}$/.test(t) ? +t : NaN };
export const digitos = c => String(c || '').replace(/\D/g, '');
export const wa = (c, t) => { let d = digitos(c); if (d.length === 10) d = '57' + d; return `https://wa.me/${d}?text=${encodeURIComponent(t)}` };
export const MUN = ['Barranquilla', 'Malambo', 'Cartagena', 'Sincelejo', 'María la Baja', 'Piojó', 'Otro'];
export const NEG0 = { minimo: 50, wa: '573024451685', recibe: true };
const BASE = new URL('./fotos/', import.meta.url).href;
export const urlFoto = f => !f ? '' : /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f) ? f : /^[a-z-]{2,30}$/.test(f) ? BASE + f + '.jpg' : '';
export const foto = p => urlFoto(p.foto) ? `<img src="${urlFoto(p.foto)}" alt="" loading="lazy">` : `<span class="sf" aria-hidden="true">${esc((p.n || '?')[0])}</span>`;
let tm; export const av = t => { $('#av').textContent = t; $('#av').classList.add('v'); clearTimeout(tm); tm = setTimeout(() => $('#av').classList.remove('v'), 3000) };
export const paso = (p, q, mx) => `<div class="ps"><button type="button" data-ps="${p.id}|-10" aria-label="Quitar 10 de ${esc(p.n)}" ${q ? '' : 'disabled'}>−</button><input id="q-${p.id}" data-pi="${p.id}" inputmode="numeric" value="${q || ''}" placeholder="0" aria-label="Unidades de ${esc(p.n)}"><button type="button" data-ps="${p.id}|10" aria-label="Sumar 10 de ${esc(p.n)}" ${q >= mx ? 'disabled' : ''}>+</button></div>`;
// Vuelve a dibujar sin perder lo que la persona está escribiendo.
export function dibujar(el, html, top) {
  const a = document.activeElement, id = a?.id && el.contains(a) ? a.id : '', v = id && a.tagName === 'INPUT' ? a.value : null;
  let s = null; try { s = id ? a.selectionStart : null } catch { }
  el.innerHTML = html; const n = id && !top && document.getElementById(id);
  if (n) { if (v !== null) n.value = v; n.focus({ preventScroll: true }); if (s != null) try { n.setSelectionRange(s, s) } catch { } }
  if (top) scrollTo(0, 0);
}
