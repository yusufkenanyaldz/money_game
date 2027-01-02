// Elma bahçesi: çekirdek, ağaç, toplama. Kurallar burada, çizim yok, testte koşar. Görüntü elmasahne.js, ekran oyun.js
// Bir şeyden her şey (kullanıcı kuralı): yakalanan elma tart olur, tarttan çekirdek çıkar, çekirdek yeni ağaç olur; yere düşen elma yem olur
import { hazirla } from './modeller.js';
export const TANE = 14, OLGUN = 75, CEKIR = [0, 12, 24], YERYEM = 5, ELK = .2; // TANE: bir ağacın elması, OLGUN: yeniden olması (sn), CEKIR: sıradaki ağacın istediği çekirdek, YERYEM: yerdeki bir elma kaç buğday kepeği sayılır, ELK: küpün boyu
const A = Math.abs, kis = (v, a, b) => Math.max(a, Math.min(b, v)), tam = (v, a, b) => kis(Math.floor(Number(v) || 0), a, b);
// 1 yaprak, 2 açık yaprak, 3 koyu yaprak, 4 gövde, 5 koyu kabuk, 6 elma
export const EL_RENK = ['#6ea53c', '#9cc957', '#4b7d33', '#8f5f3a', '#674429', '#dc3f2c'];
// kayıt. a: kaç ağaç var, b: ilk ağaç boyandı mı, r: renkleri, t: her ağacın olacağı an (ms), ck: çekirdek, el: sepetteki elma, n: kaç toplama
export function elOku(u, simdi = Date.now()) { u = u && typeof u === 'object' ? u : {}; const a = tam(u.a, 0, 3); return { ac: u.ac || a ? 1 : 0, a, b: a && u.b ? 1 : 0, r: Array.isArray(u.r) ? u.r.slice(0, 6) : [], t: [0, 1, 2].map(i => Math.min(Number(u.t?.[i]) || 0, simdi + OLGUN * 1000)), ck: tam(u.ck, 0, 9999), el: tam(u.el, 0, 9999), n: tam(u.n, 0, 1e6) }; }
export const olgun = (E, i, simdi) => i < (E.b ? E.a : 0) && simdi >= E.t[i], oran = (E, i, simdi) => kis(1 - (E.t[i] - simdi) / (OLGUN * 1000), 0, 1); // ac: çekirdek geldi, arsa açıldı
export const olgunlar = (E, simdi) => [0, 1, 2].filter(i => olgun(E, i, simdi)), dikilir = E => E.ac && E.a < 3 && (!E.a || E.b) && E.ck >= CEKIR[E.a];
export function dik(E, simdi) { if (!dikilir(E)) return -1; E.ck -= CEKIR[E.a]; E.t[E.a] = simdi; return E.a++; }
// toplama bitti: s sepetteki, hepsi yakalandıysa bir çekirdek fazladan
export function topla(E, i, s, simdi) { const g = s >= TANE ? 1 : 0; E.el += s; if (E.a < 3) E.ck += g; E.t[i] = simdi + OLGUN * 1000; E.n++; return g; }
// ---- ağacın modeli
const TOP = [[0, 15, 0, 5.6, 4.6, 5], [-4, 13.2, .5, 3.7, 3.1, 3.6], [4.2, 13.6, -.5, 3.6, 3.1, 3.5], [.6, 18.3, 0, 3.7, 3.1, 3.5]];
const icte = (x, y, z, p = 0) => TOP.some(([a, b, c, r, s, t]) => ((x - a) / (r + p)) ** 2 + ((y - b) / (s + p)) ** 2 + ((z - c) / (t + p)) ** 2 < 1);
// elmaların yeri: önde ve yanlarda on dört (toplanan), arkada üç (süs, hep durur). [x, y] ön yüzden bakılan yer
const YER = [[-7, 13], [-5, 16], [-5, 11], [-3, 19], [-3, 14], [-1, 17], [0, 12], [1, 20], [3, 11], [3, 15], [3, 18], [6, 16], [7, 13], [5, 13]], ARKA = [[-3, 15], [2, 17], [4, 12]];
const yuzey = (x, y, s) => { for (let z = 7; z >= 0; z--) if (icte(x, y, s * z)) return s * z; return 0; };
export const ELMALAR = YER.map(([x, y]) => [Math.round(x), Math.round(y), Math.round(yuzey(x, y, -1)) - 1]), SUS = ARKA.map(([x, y]) => [x, y, Math.round(yuzey(x, y, 1))]);
export const agac = () => { const M = new Map(), koy = (x, y, z, c) => M.set(x + ',' + y + ',' + z, [x, y, z, c]);
  for (let x = -9; x <= 9; x++) for (let y = 9; y <= 22; y++) for (let z = -7; z <= 7; z++) if (icte(x, y, z) && [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, c]) => !icte(x + a, y + b, z + c))) { const u = Math.sin(x * .9 + z * .7) + Math.sin(y * 1.1 - x * .5) + (y - 15) * .24; koy(x, y, z, u > .75 ? 2 : u < -.75 ? 3 : 1); }
  for (let y = 0; y <= 11; y++) for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) if (!(x && z && y > 2) || y > 9) koy(x, y, z, (x * 3 + y * 5 + z * 7 + 40) % 4 ? 4 : 5);
  for (const [x, z] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) koy(x, 0, z, 5); for (const [x, y, z] of [[-2, 8, 0], [-3, 9, 0], [-4, 10, 0], [2, 7, 0], [3, 8, 0], [4, 9, 0], [4, 10, 0]]) koy(x, y, z, 4);
  for (const [X, Y, Z] of [...ELMALAR, ...SUS]) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) koy(X + a, Y + b, Z + c, 6);
  for (const k of ['6,15,-2', '3,12,-2']) M.delete(k); // elmaların arkasında kalıyor, parmak ulaşmıyordu
  return [...M.values()]; };
const yum = (a, b, t) => { const u = kis((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
// canlanma: silkinir, dallar iki yana esner, durulur
export const EL_UYAN = { an: [[.05, 'in', .2], [.9, 'nefes'], [1.2, 'renk'], [1.3, 'silkin'], [2.9, 'tik']], f: (P, t) => { const u = kis(t / .9, 0, 1), k = Math.exp(-u * 4.2) * Math.sin(u * 15) * .14 * (1 - u), s = Math.sin(t * 13) * .05 * (yum(1.1, 1.4, t) - yum(1.9, 2.8, t)); if (P.govde) { P.govde.scale.set(1 - k * .6, 1 + k, 1 - k * .6); P.govde.rotation.z = s; P.govde.rotation.x = s * .5; } return 0; } };
let md; export const agacModel = () => md ||= hazirla({ ad: 'Elma ağacı', yapi: 1, ya: 'Elma ağacını', guc: 'Her toplayışta yeniden verir', renk: EL_RENK, goz: [], uyan: EL_UYAN, parca: { govde: { pivot: [0, 0, 0], vox: agac() } } });
// ---- toplama oyunu. Ağacın altında iki boyutta geçer: x yana, y yukarı (birim), ağacın ortası 0
export const HIZ = 5.4, YARI = .5, G = 6.4, SALLA = .6, SINIR = 1.6; // HIZ: hayvanın en çok hızı, YARI: sepetin yarı eni, SALLA: düşmeden önce titreme (sn)
// sy: sepetin ağzının yüksekliği. Sıra öyle kurulur ki her elmaya yetişmek mümkündür ama boş durmaya gelmez
export function oyunKur(sy = 1.25, rnd = Math.random) { const L = ELMALAR.map(([x, y], i) => ({ i, x: (x + .5) * ELK, y: (y + 1) * ELK, vx: 0, vy: 0, d: 0, k: 0 })), kl = [...L], S = []; let x = 0, t = 2.7;
  for (let n = 0; kl.length; n++) { const cift = n === 5 || n === 9 || n === 12, ara = n ? cift ? .42 : 1.42 - .5 * n / TANE : 0, en = cift ? 1.1 : 3, az = cift ? 0 : .7; let U = kl.filter(a => A(a.x - x) <= Math.min(en, HIZ * .62 * ara || 9) && A(a.x - x) >= az); if (!U.length) U = [...kl].sort((a, b) => A(a.x - x) - A(b.x - x)).slice(0, 1); const a = U[Math.floor(rnd() * U.length)]; t += Math.max(ara, A(a.x - x) / (HIZ * .62)); a.s = t - Math.sqrt(Math.max(0, 2 * (a.y - sy) / G)); x = a.x; kl.splice(kl.indexOf(a), 1); S.push(a); }
  return { L: S, sy, t: 0, x: 0, v: 0, sepet: 0, yer: 0, olay: [], bitti: 0, son: t }; }
// d: 0 dalda, 1 titriyor, 2 düşüyor, 3 sepette, 4 yerde. olay: ['kop' | 'al' | 'kenar' | 'yer', elma]
export function oyunAdim(O, dt, hx) { O.t += dt; const h = kis(kis(hx, -SINIR, SINIR) - O.x, -9, 9) * 10, hv = kis(h, -HIZ, HIZ); O.v += kis(hv - O.v, -46 * dt, 46 * dt); O.x = kis(O.x + O.v * dt, -SINIR, SINIR);
  for (const a of O.L) { if (!a.d && O.t >= a.s - SALLA) a.d = 1; if (a.d === 1 && O.t >= a.s) { a.d = 2; O.olay.push(['kop', a]); } if (a.d !== 2) continue; const y0 = a.y; a.vy -= G * dt; a.y += a.vy * dt; a.x += a.vx * dt;
    if (y0 > O.sy && a.y <= O.sy) { const dx = a.x - O.x; if (A(dx) < YARI) { a.d = 3; a.sx = dx; O.sepet++; O.olay.push(['al', a]); continue; } if (A(dx) < YARI + .24 && !a.k) { /* sepetin kenarına çarpar, seker: bir şans daha */ a.k = 1; a.y = O.sy; a.vy = 2.7; a.vx = Math.sign(dx) * .55; O.olay.push(['kenar', a]); continue; } }
    if (a.y <= .17) { a.y = .17; a.d = 4; O.yer++; O.olay.push(['yer', a]); } }
  if (!O.bitti && O.sepet + O.yer >= O.L.length && O.t > O.son + .7) O.bitti = 1; return O; }
