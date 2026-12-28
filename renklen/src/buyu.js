// Büyüme: hayvan yavruyken boyanır, tarladan gelen yemle büyür, her seviyede yalnız yeni çıkan yerleri gri gelir. Şimdilik yalnız tilki.
// Yavru ve genç, yetişkinin küplerinden bazı düzlemler çıkarılarak elde edilir; büyümek o düzlemlerin geri gelmesidir. Çizim yok, testte koşar.
import { HAYVAN, hazirla } from './modeller.js'; import { detRenk } from './detay.js';
const A = Math.abs, ICI = { tilki: 0 }, T0 = HAYVAN[ICI.tilki], N0 = T0.renk.length;
// seviye: 1 yavru, 2 genç, 3 yetişkin, 4 atkı, 5 pelerin. bed: o seviyeye geçmek için kaç yem
export const SEV = [null, { ad: 'Yavru', bed: 0 }, { ad: 'Genç', bed: 2 }, { ad: 'Yetişkin', bed: 3 }, { ad: 'Atkılı', kis: 'Atkı', bed: 3, ne: 'atkı' }, { ad: 'Pelerinli', kis: 'Pelerin', bed: 4, ne: 'pelerin' }], EN = SEV.length - 1;
// çıkarılan düzlemler; gencinki yavrununkinin içinde kalmalı
const CIK = { 1: { y: [1, 2, 7, 15], z: [-12, -1, 0, 1, 7, 8, 11, 12] }, 2: { y: [2], z: [0, 8, 12] } }, bosC = { y: [], z: [] };
export const KR = ['#2f6fb0', '#a9d3ee', '#6b3fa0', '#ffd45e', '#a98add']; // atkı iki, pelerin üç renk
const dol = new Set(T0.kup.map(q => q.k.join())), kos = { 4: [], 5: [] }; {
  const ko = (s, x, y, z, c) => { if (!dol.has([x, y, z].join())) kos[s].push([x, y, z, N0 + c]); };
  for (const z of [-5, -6]) for (let x = -2; x <= 2; x++) for (let y = 6; y <= 9; y++) if (A(x) === 2 || y === 6) ko(4, x, y, z, y === 8 ? 2 : 1); // boynu saran halka
  for (let x = -1; x <= 1; x++) for (const y of [7, 8, 9]) ko(4, x, y, -7, y === 8 ? 2 : 1); for (const [y, z] of [[9, -5], [8, -5], [7, -4], [6, -4], [5, -3], [8, -4], [7, -3], [6, -3], [5, -2], [4, -2]]) ko(4, 3, y, z, y % 3 === 2 ? 2 : 1); // yanda sallanan uç
  for (let z = -4; z <= 5; z++) { for (let x = -2; x <= 2; x++) ko(5, x, 10, z, z === -4 || z === 5 ? 4 : A(x) === 2 ? 5 : 3); for (const x of [-3, 3]) for (let y = z > 1 ? 4 : z > -2 ? 5 : 6; y <= 9; y++) ko(5, x, y, z, y === (z > 1 ? 4 : z > -2 ? 5 : 6) || z === -4 ? 4 : (z + y) % 5 === 0 ? 5 : 3); } }
export const tamR = i => { const m = detRenk(HAYVAN[i]); return i === 0 ? { ...m, renk: [...m.renk, ...KR], tonB: [...m.tonB, ...KR.map(() => 0)] } : m; };
// düzlemler çıkınca kalanlar ortaya doğru kapanır
const kaydir = C => { const f = (v, L) => v < 0 ? v + L.filter(p => p > v && p < 0).length : v - L.filter(p => p >= 0 && p < v).length; return ([x, y, z]) => [x, f(y, C.y), f(z, C.z)]; };
function kur(s, onceki) { const C = CIK[s] || bosC, O = onceki ? CIK[onceki] || bosC : null, g = kaydir(C), yeniK = new Set(), parca = {};
  for (const a in T0.parca) { const p = T0.parca[a], vox = [...p.vox, ...(a === 'govde' && kos[s] || [])].filter(([, y, z]) => !C.y.includes(y) && !C.z.includes(z)).map(([x, y, z, c]) => { const n = g([x, y, z]); if (O && (c > N0 || O.y.includes(y) || O.z.includes(z))) yeniK.add(n.join()); return [...n, c]; }); parca[a] = { ...p, pivot: g(p.pivot), vox }; }
  const R = tamR(0), ham = { ...T0, parca, goz: T0.goz.map(g), renk: R.renk, tonB: R.tonB, sev: s }; for (const k of ['adlar', 'kup', 'dolu', 'kenar', 'kg', 'say', 'et', 'gom']) delete ham[k]; const m = hazirla(ham, O ? q => yeniK.has(q.k.join()) : null); if (O) { m.yeniK = yeniK; m.et = m.renk.map(() => 0); m.et.unshift(0); let n = 0; m.say.forEach((v, i) => { if (v) m.et[i + 1] = ++n; }); } return m; }
const dB = new Map(), al = (k, f) => { if (!dB.has(k)) dB.set(k, f()); return dB.get(k); };
export const gorunus = s => al('g' + s, () => kur(s)), buyume = s => al('b' + s, () => kur(s, s > 3 ? 3 : s - 1)); // buyume: s'ye geçerken boyanacak hâl
// kayıt { s: seviye, g: görünen, y: bu seviyede yediği, st: elindeki yem, b: büyüdü, yeni yerleri boyanmayı bekliyor }
const tam = v => Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0;
export function byOku(u, eski, acan) { if (!u || typeof u !== 'object' || !(u.s >= 1)) return eski ? { s: 3, g: 3, y: 0, st: Math.min(8, 3 + tam(acan)), b: 0 } : { s: 1, g: 1, y: 0, st: 0, b: 0 }; const s = Math.min(EN, tam(u.s)); return { s, g: Math.min(s, Math.max(1, tam(u.g) || s)), y: Math.min(9, tam(u.y)), st: Math.min(999, tam(u.st)), b: s < EN && u.b ? 1 : 0 }; }
export const gerek = (B, ort) => B.s >= EN ? 0 : ort ? 1 : SEV[B.s + 1].bed;
// bir yem yedirir. 0: yediremez, 1: yedi, 2: yedi ve büyüdü
export function besle(B, ort) { if (B.b || B.s >= EN || B.st < 1) return 0; B.st--; B.y++; if (B.y >= gerek(B, ort)) { B.y = 0; B.b = 1; return 2; } return 1; }
export const buyudu = B => { B.b = 0; B.s = Math.min(EN, B.s + 1); B.g = B.s; };
export const olcek = m => m.sev === 1 ? .8 : m.sev === 2 ? .92 : 1; // koşuda ve köyde yavru daha minik
export const guc = B => .02 * (B.s - 1); // her seviye topladığı boyayı biraz artırır
