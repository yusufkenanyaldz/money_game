// Ekin tarlası: sür, ek, biç, değirmene boşalt. Kurallar burada, çizim yok, testte koşar. Kullanıcı beğenmezse ekin.js, ekinsahne.js ve oyun.js'teki ek* satırları çıkar.
import { EKIN, SOKAK, SAMANY, FIRINY, APRY } from './koyplan.js';
export const sapYeri = E => [SAMANY, SAMANY, FIRINY, APRY][E.sap | 0]; // E.sap: saman isteyen bina, 1 tilkinin evi, 2 fırın, 3 apartman
export const EN = 12, BOY = 20, HX = EKIN[2] * 2 / EN, HZ = EKIN[3] * 2 / BOY, N = EN * BOY;
// hücre: 0 çorak, 1 sürülmüş, 2 ekili, 3 filiz, 4 büyüyor, 5 olgun, 6 biçilmiş. Kayıtta yalnız 0, 1, 2, 6 durur; büyüme ekildiği andan hesaplanır
export const BUYU = [40, 80, 120], TEZ = .35, KAP = 360, SKAP = 130, YEMLIK = 80; // BUYU: filiz, boy, olgun (sn); sulamaya yetecek kadar uzun (kullanıcı: "ben sulayana kadar buğday çıkıyor"). TEZ: ilk hasattan önce ekilen çabuk büyür, yeni oyuncu boş beklemez. KAP: römorkun aldığı buğday (sulanmış bütün tarla). SKAP: bir seferde taşınan saman. YEMLIK: bir yem için buğday
export const AP = [null, { ad: 'Pulluk', bas: [0, 6], son: 1, yer: -1.7, pk: [-3.9, -31.2] }, { ad: 'Ekici', bas: [1], son: 2, yer: -1.65, pk: [-7.5, -28.1] }, { ad: 'Biçici', bas: [5], son: 6, yer: 1.85, pk: [-3.9, -25] }, { ad: 'Sulayıcı', bas: [2, 3, 4, 5], son: 2, yer: -2.35, pk: [-7.5, -31.6] }]; // yer: aracın önünde mi arkasında mı, pk: avludaki yeri
export const RMPK = [-7.5, -24.4]; // römorkun avludaki yeri; biçiciyle birlikte takılır
export const BOSALT = [6.1, 8.3], SERITLER = [0, 1, 2, 3].map(k => EKIN[0] - EKIN[2] + HX * 3 * (k + .5));
const say = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v) || 0)));
export function ekOku(u) { u = u && typeof u === 'object' ? u : {}; const h = typeof u.h === 'string' && u.h.length === N ? [...u.h].map(c => '0126'.includes(c) ? +c : '789'.includes(c) ? 2 : 0) : Array(N).fill(0), su = h.map((v, i) => v === 2 && '79'.includes(u.h[i]) ? 1 : 0), tz = h.map((v, i) => v === 2 && '89'.includes(u.h[i]) ? 1 : 0); return { h, su, tz, e: Number(u.e) || 0, ap: say(u.ap, 0, 4), y: say(u.y, 0, KAP), s: say(u.s, 0, SKAP), d: say(u.d, 0, YEMLIK - 1), k: say(u.k, 0, 3), n: say(u.n, 0, 1e6) }; } // su: sulandı mı (kayıtta 7), tz: çabuk mu büyür (8, sulanmışsa 9). e: son ekimin anı, d: değirmende yarım kalan, k: sıradaki yem türü, s: kasadaki saman (biçilen sapı; yalnız saman isteyen bir ev varken birikir, E.sap), n: kaç hasat
export const ekYaz = E => ({ h: E.h.map((v, i) => v !== 2 ? v : E.tz[i] ? 8 + E.su[i] : E.su[i] ? 7 : 2).join(''), e: E.e, ap: E.ap, y: E.y, s: E.s, d: E.d, k: E.k, n: E.n });
export const ekKur = (u, simdi) => { const E = ekOku(u); E.t = E.h.map(v => v === 2 ? Math.min(E.e, simdi) : 0); return E; }; // t: hücrenin ekildiği an (sn)
export const evre = (E, i, simdi) => { const v = E.h[i]; if (v !== 2) return v; const g = (simdi - E.t[i]) / (E.tz[i] ? TEZ : 1); return g >= BUYU[2] ? 5 : g >= BUYU[1] ? 4 : g >= BUYU[0] ? 3 : 2; };
export const hucre = (x, z) => { const a = Math.floor((x - EKIN[0] + EKIN[2]) / HX), b = Math.floor((z - EKIN[1] + EKIN[3]) / HZ); return a < 0 || b < 0 || a >= EN || b >= BOY ? -1 : b * EN + a; };
export const orta = i => [EKIN[0] - EKIN[2] + (i % EN + .5) * HX, EKIN[1] - EKIN[3] + (Math.floor(i / EN) + .5) * HZ];
export const tarlada = (x, z, p = 0) => Math.abs(x - EKIN[0]) < EKIN[2] + p && Math.abs(z - EKIN[1]) < EKIN[3] + p;
// aparatın altındaki hücreler değişir. Değişenleri döndürür; biçici dolunca durur
export function isle(E, x, z, ya, simdi) {
  const A = AP[E.ap]; if (!A) return []; const s = Math.sin(ya), c = Math.cos(ya), L = [];
  for (const d of [-.22, .1]) for (let u = -.85; u <= .86; u += .34) { const i = hucre(x + s * (A.yer + d) + c * u, z + c * (A.yer + d) - s * u); if (i < 0 || L.includes(i) || !A.bas.includes(evre(E, i, simdi))) continue; if (E.ap === 4) { if (!E.su[i]) { E.su[i] = 1; L.push(i); } continue; } if (E.ap === 3) { if (E.y >= KAP) break; E.y = Math.min(KAP, E.y + 1 + (E.su[i] && i % 2)); /* sulanan buğday yarı yarıya fazla verir */ if (E.sap && E.s < SKAP) E.s++; } E.su[i] = 0; E.h[i] = A.son; E.t[i] = E.ap === 2 ? simdi : 0; if (E.ap === 2) { E.e = simdi; E.tz[i] = E.n ? 0 : 1; } L.push(i); }
  return L; }
export const sayim = (E, simdi) => { const q = [0, 0, 0, 0, 0, 0, 0]; for (let i = 0; i < N; i++) q[evre(E, i, simdi)]++; return q; };
// sıradaki iş: { is, k (kalan), t (kaç saniye) }. Birkaç hücre kaçırmak ilerlemeyi durdurmaz
const AZ = Math.round(N * .08);
export const susuz = E => { let n = 0; for (let i = 0; i < N; i++) if (E.h[i] === 2 && !E.su[i]) n++; return n; }; // ekili ama sulanmamış
export function siradaki(E, simdi) {
  const q = sayim(E, simdi), c = q[0] + q[6], b = q[2] + q[3] + q[4];
  const yuk = () => E.s && E.sap ? { is: 'ev', k: E.s } : { is: 'bosalt', k: E.y }; // önce eve saman, sonra değirmene tane
  if (E.y >= KAP || E.sap && E.s >= SKAP) return yuk(); { const u = susuz(E); if (E.n && u > AZ && q[1] <= AZ && E.ap !== 3 && (E.ap === 4 || q[5] < N * .6)) return { is: 'sula', ap: 4, k: u }; } if (q[5] && (q[5] > N / 4 || !b || (E.ap === 3 && E.y)) && !(E.ap === 2 && q[1] > AZ)) return { is: 'bic', ap: 3, k: q[5] };
  if (q[1] > (b ? AZ : 0) && (c <= AZ || b)) return { is: 'ek', ap: 2, k: q[1] };
  if (b) { const L = []; for (let i = 0; i < N; i++) if (E.h[i] === 2) L.push(E.t[i] + BUYU[2] * (E.tz[i] ? TEZ : 1)); L.sort((x, y) => x - y); return { is: 'bekle', k: b, t: Math.max(1, Math.ceil(L[Math.min(L.length - 1, N / 4)] - simdi)) }; } // dörtte biri olunca biçmeye değer
  if (E.y || E.s && E.sap) return yuk(); return { is: 'sur', ap: 1, k: c }; }
// yem: kepek ve yere düşen elma aynı yere birikir, dolunca bir yem çıkar
export function yemKat(E, n) { E.d += n; const yem = []; while (E.d >= YEMLIK) { E.d -= YEMLIK; yem.push(E.k); E.k = (E.k + 1) % 4; } return yem; }
export function bosalt(E) { const n = E.y; if (!n) return { n: 0, yem: [] }; E.y = 0; E.n++; return { n, yem: yemKat(E, n) }; }
export const takYeri = (E, x, z) => { for (let k = 1; k < AP.length; k++) if (k !== E.ap && Math.hypot(x - AP[k].pk[0], z - AP[k].pk[1]) < 1.12) return k; return 0; };
// yol oku: köyden çiftliğe cadde üstünden gidilir, yapıların arasından değil. Gidilecek ilk noktayı verir
export const hedefYer = (E, s, x, z) => s.is === 'bosalt' ? BOSALT : s.is === 'ev' ? sapYeri(E) : s.is === 'bekle' ? null : s.ap && E.ap !== s.ap ? AP[s.ap].pk : tarlada(x, z, 1.5) ? null : [EKIN[0], EKIN[1] + 3];
export function yolNokta(x, z, h) { const ov = z < -14.5, ho = h[1] < -14.5; if (ov && ho) return h; if (ov) return Math.abs(x) > 1.6 && z > -16.5 ? [0, -17] : [0, z < -15 ? -13 : 8.2];
  const sk = SOKAK.reduce((a, s) => Math.abs(z - s) < Math.abs(z - a) ? s : a); if (Math.abs(x) < 1.7) return ho ? [0, -17] : Math.abs(z - h[1]) < 1.2 ? h : [0, h[1]]; if (!ho && Math.abs(z - h[1]) < 1.2 && x * h[0] > 0) return h; return Math.abs(z - sk) < 1.2 ? [0, sk] : [x, sk]; }
// tarlada düz giderken araç şeridin ortasını kendi tutar: direksiyona eklenecek pay
const aci = a => Math.atan2(Math.sin(a), Math.cos(a)), enYakin = (x, L = SERITLER) => L.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a);
export function seritPay(a) { const y = Math.cos(a.ya) > 0 ? 1 : -1, f = aci(y > 0 ? a.ya : a.ya - Math.PI); if (Math.abs(f) > .6) return 0; const h = Math.atan2(enYakin(a.x) - a.x, y * 2.2); return Math.max(-1, Math.min(1, aci(h - a.ya) * 2.2)); }
// Dön düğmesi: işi kalan en yakın şeride geri döner. oto: { x, y }
export function donHedef(E, a, simdi) { const A = AP[E.ap], su = enYakin(a.x), y = Math.cos(a.ya) > 0 ? -1 : 1; if (!A) return null; const k = SERITLER.map(x => { let n = 0; for (let i = 0; i < N; i++) if (Math.abs(orta(i)[0] - x) < HX * 1.5 && A.bas.includes(evre(E, i, simdi)) && !(E.ap === 4 && E.su[i])) n++; return n; }), L = SERITLER.filter((x, i) => x !== su && k[i] > 3); return { x: L.length ? enYakin(su, L) : su, y }; }
export function otoSur(a, o) { const f = aci(Math.atan2(o.x - a.x, o.y * 1.9) - a.ya), duz = Math.abs(aci((o.y > 0 ? 0 : Math.PI) - a.ya)) < .2 && Math.abs(o.x - a.x) < .2; return { g: Math.max(-1, Math.min(1, f * 2.4)), bas: Math.abs(f) > .7 ? .3 : .6, bitti: duz }; }
