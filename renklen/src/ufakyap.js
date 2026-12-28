// Defterdeki küçük şeyleri kurarken kullanılan ortak araçlar (ufak.js, ufakkiyi.js, ufakkor.js, ufakkar.js)
import { kutu, ikiz } from './modeller.js';
export { kutu, ikiz };
export const A = Math.abs, H = Math.hypot, hs = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 269.5 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export const ob = (x, y, z) => hs(Math.floor(x / 2), Math.floor(y / 2), Math.floor(z / 2)); // öbek öbek leke
export const cizim = (L, z, f = c => +c) => (s, y0 = 0) => L.flatMap((sat, j) => [...sat].map((c, i) => c === '.' ? 0 : [s * (i + 1), y0 + L.length - 1 - j, z, f(c)]).filter(Boolean));
export const tekil = L => { const M = new Set(); return L.filter(q => { const n = q[0] + ',' + q[1] + ',' + q[2]; if (M.has(n)) return false; M.add(n); return true; }); };
export const yum = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, ar = (t, a, b, c, d) => yum(a, b, t) * (1 - yum(c, d, t)), zp = (t, a, s, h) => { const j = Math.max(0, Math.min(1, (t - a) / s)); return 4 * j * (1 - j) * h; }, L2 = ['L', 'R'], yn = q => q === 'L' ? -1 : 1;
// yumru: merkezi ve yarıçaplarıyla elips; us büyüdükçe köşelenir
export const yumru = (cx, cy, cz, rx, ry, rz, us = 2) => (x, y, z) => A((x - cx) / rx) ** us + A((y - cy) / ry) ** us + A((z - cz) / rz) ** us < 1;
// yandan çizilen biçim: satırlar yukarıdan aşağı, sütunlar önden (z0) arkaya. kal(z, y, harf): x yönünde yarı kalınlık
export const yandan = (L, z0, y0, kal, f = c => +c) => L.flatMap((sat, j) => [...sat].flatMap((c, i) => { if (c === '.') return []; const z = z0 + i, y = y0 + L.length - 1 - j, k = kal(z, y, c), o = []; for (let x = -k; x <= k; x++) { const r = f(c, x, y, z); if (r) o.push([x, y, z, r]); } return o; }));
// aynadaki eşi: s < 0 ise x ters çevrilir
export const es = (s, L) => s < 0 ? L.map(q => [-q[0], ...q.slice(1)]) : L;
// dört ayaklı yürüyüş
export const yuru4 = (P, t, y, h = 9, g = .7) => { const f = t * h; for (const q of L2) { P['on' + q].rotation.x = Math.sin(f + yn(q) * 1.57) * g * y; P['ark' + q].rotation.x = -Math.sin(f + yn(q) * 1.57) * g * y; } };
// işaret yerleri: iki yanda, önde, üstte
export const damY = (p, x, y, z, s = .66) => [-1, 1].map(q => ({ p, o: [q * (x + .53), y, z], u: [0, 0, -q], v: [0, 1, 0], s })), damO = (p, x, y, z, s = .6) => [{ p, o: [x, y, z - .53], u: [-1, 0, 0], v: [0, 1, 0], s }], damU = (p, x, y, z, s = .6) => [{ p, o: [x, y + .53, z], u: [1, 0, 0], v: [0, 0, -1], s }];
