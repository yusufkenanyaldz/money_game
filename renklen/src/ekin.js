// Ekin tarlası: sür, ek, biç, değirmene boşalt. Kurallar burada, çizim yok, testte koşar. Kullanıcı beğenmezse ekin.js, ekinsahne.js ve oyun.js'teki ek* satırları çıkar.
import { EKIN, AVLU } from './koyplan.js';
export const EN = 12, BOY = 20, HX = EKIN[2] * 2 / EN, HZ = EKIN[3] * 2 / BOY, N = EN * BOY;
// hücre: 0 çorak, 1 sürülmüş, 2 ekili, 3 filiz, 4 büyüyor, 5 olgun, 6 biçilmiş. Kayıtta yalnız 0, 1, 2, 6 durur; büyüme ekildiği andan hesaplanır
export const BUYU = [12, 26, 40], KAP = 130, YEMLIK = 80; // BUYU: filiz, boy, olgun (sn). KAP: bir seferde taşınan. YEMLIK: bir yem için buğday
export const AP = [null, { ad: 'Pulluk', bas: [0, 6], son: 1, yer: -1.15, pk: [-3.9, -25.4] }, { ad: 'Ekici', bas: [1], son: 2, yer: -1.15, pk: [-7.4, -22] }, { ad: 'Biçici', bas: [5], son: 6, yer: 1.35, pk: [-3.9, -18.9] }]; // yer: aracın önünde mi arkasında mı, pk: avludaki yeri
export const BOSALT = [6.1, 8.3], SERITLER = [0, 1, 2, 3].map(k => EKIN[0] - EKIN[2] + HX * 3 * (k + .5));
const say = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v) || 0)));
export function ekOku(u) { u = u && typeof u === 'object' ? u : {}; const h = typeof u.h === 'string' && u.h.length === N ? [...u.h].map(c => '0126'.includes(c) ? +c : 0) : Array(N).fill(0); return { h, e: Number(u.e) || 0, ap: say(u.ap, 0, 3), y: say(u.y, 0, KAP), d: say(u.d, 0, YEMLIK - 1), k: say(u.k, 0, 3), n: say(u.n, 0, 1e6) }; } // e: son ekimin anı, d: değirmende yarım kalan, k: sıradaki yem türü, n: kaç hasat
export const ekYaz = E => ({ h: E.h.join(''), e: E.e, ap: E.ap, y: E.y, d: E.d, k: E.k, n: E.n });
export const ekKur = (u, simdi) => { const E = ekOku(u); E.t = E.h.map(v => v === 2 ? Math.min(E.e, simdi) : 0); return E; }; // t: hücrenin ekildiği an (sn)
export const evre = (E, i, simdi) => { const v = E.h[i]; if (v !== 2) return v; const g = simdi - E.t[i]; return g >= BUYU[2] ? 5 : g >= BUYU[1] ? 4 : g >= BUYU[0] ? 3 : 2; };
export const hucre = (x, z) => { const a = Math.floor((x - EKIN[0] + EKIN[2]) / HX), b = Math.floor((z - EKIN[1] + EKIN[3]) / HZ); return a < 0 || b < 0 || a >= EN || b >= BOY ? -1 : b * EN + a; };
export const orta = i => [EKIN[0] - EKIN[2] + (i % EN + .5) * HX, EKIN[1] - EKIN[3] + (Math.floor(i / EN) + .5) * HZ];
export const tarlada = (x, z, p = 0) => Math.abs(x - EKIN[0]) < EKIN[2] + p && Math.abs(z - EKIN[1]) < EKIN[3] + p;
// aparatın altındaki hücreler değişir. Değişenleri döndürür; biçici dolunca durur
export function isle(E, x, z, ya, simdi) {
  const A = AP[E.ap]; if (!A) return []; const s = Math.sin(ya), c = Math.cos(ya), L = [];
  for (const d of [-.22, .1]) for (let u = -.85; u <= .86; u += .34) { const i = hucre(x + s * (A.yer + d) + c * u, z + c * (A.yer + d) - s * u); if (i < 0 || L.includes(i) || !A.bas.includes(evre(E, i, simdi))) continue; if (E.ap === 3) { if (E.y >= KAP) break; E.y++; } E.h[i] = A.son; E.t[i] = E.ap === 2 ? simdi : 0; if (E.ap === 2) E.e = simdi; L.push(i); }
  return L; }
export const sayim = (E, simdi) => { const q = [0, 0, 0, 0, 0, 0, 0]; for (let i = 0; i < N; i++) q[evre(E, i, simdi)]++; return q; };
// sıradaki iş: { is, k (kalan), t (kaç saniye) }. Birkaç hücre kaçırmak ilerlemeyi durdurmaz
const AZ = Math.round(N * .08);
export function siradaki(E, simdi) {
  const q = sayim(E, simdi), c = q[0] + q[6], b = q[2] + q[3] + q[4];
  if (E.y >= KAP) return { is: 'bosalt', k: E.y }; if (q[5] && (q[5] > N / 4 || !b || (E.ap === 3 && E.y)) && !(E.ap === 2 && q[1] > AZ)) return { is: 'bic', ap: 3, k: q[5] };
  if (q[1] > (b ? AZ : 0) && (c <= AZ || b)) return { is: 'ek', ap: 2, k: q[1] };
  if (b) { const L = E.t.filter((_, i) => E.h[i] === 2).sort((x, y) => x - y); return { is: 'bekle', k: b, t: Math.max(1, Math.ceil(BUYU[2] - simdi + L[Math.min(L.length - 1, N / 4)])) }; } // dörtte biri olunca biçmeye değer
  if (E.y) return { is: 'bosalt', k: E.y }; return { is: 'sur', ap: 1, k: c }; }
export function bosalt(E) { const n = E.y; if (!n) return { n: 0, yem: [] }; E.y = 0; E.d += n; E.n++; const yem = []; while (E.d >= YEMLIK) { E.d -= YEMLIK; yem.push(E.k); E.k = (E.k + 1) % 4; } return { n, yem }; }
export const takYeri = (E, x, z) => { for (let k = 1; k < 4; k++) if (k !== E.ap && Math.hypot(x - AP[k].pk[0], z - AP[k].pk[1]) < .95) return k; return 0; };
// tarlada düz giderken araç şeridin ortasını kendi tutar: direksiyona eklenecek pay
const aci = a => Math.atan2(Math.sin(a), Math.cos(a)), enYakin = (x, L = SERITLER) => L.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a);
export function seritPay(a) { const y = Math.cos(a.ya) > 0 ? 1 : -1, f = aci(y > 0 ? a.ya : a.ya - Math.PI); if (Math.abs(f) > .6) return 0; const h = Math.atan2(enYakin(a.x) - a.x, y * 2.2); return Math.max(-1, Math.min(1, aci(h - a.ya) * 2.2)); }
// Dön düğmesi: işi kalan en yakın şeride geri döner. oto: { x, y }
export function donHedef(E, a, simdi) { const A = AP[E.ap], su = enYakin(a.x), y = Math.cos(a.ya) > 0 ? -1 : 1; if (!A) return null; const k = SERITLER.map(x => { let n = 0; for (let i = 0; i < N; i++) if (Math.abs(orta(i)[0] - x) < HX * 1.5 && A.bas.includes(evre(E, i, simdi))) n++; return n; }), L = SERITLER.filter((x, i) => x !== su && k[i] > 3); return { x: L.length ? enYakin(su, L) : su, y }; }
export function otoSur(a, o) { const f = aci(Math.atan2(o.x - a.x, o.y * 1.9) - a.ya), duz = Math.abs(aci((o.y > 0 ? 0 : Math.PI) - a.ya)) < .2 && Math.abs(o.x - a.x) < .2; return { g: Math.max(-1, Math.min(1, f * 2.4)), bas: Math.abs(f) > .7 ? .3 : .6, bitti: duz }; }
