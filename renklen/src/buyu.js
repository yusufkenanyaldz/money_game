// Büyüme: her hayvan yavruyken boyanır, tarladaki çiçeklerin yemiyle büyür, yediğine göre dönüşür, sonra kıyafetleri ve ailesi gelir. Çizim yok, testte koşar.
// Görünüş üç katmandır: yaş (1 yavru, 2 genç, 3 yetişkin), dönüşüm ve kıyafet. Yavru ve genç, yetişkinin küplerinden düzlem çıkarılarak türer; boyanacak olan her zaman yalnız yeni çıkan küplerdir.
import { HAYVAN, hazirla, detayli } from './modeller.js'; import { DET, detayla, detRenk } from './detay.js'; import { OZEL } from './cicek.js'; import { KIY, kisim } from './kiyafet.js'; import { aslanYas } from './modeller4.js';
const A = Math.abs, F = Math.floor, NH = HAYVAN.length, h3 = (a, b, c) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - F(v); };
export const YAS = [null, 'Yavru', 'Genç', 'Yetişkin'];
// çıkarılan kaba düzlemler: [yavru, genç]. Gencinki yavrununkinin içinde kalmalı. x iki yandan birden
const CIK = [
  [{ y: [1, 2, 7, 15], z: [-12, -1, 0, 1, 7, 8, 11, 12] }, { y: [2], z: [0, 8, 12] }],
  [{ y: [3], z: [0, 2, 3] }, { z: [2] }],
  [{ x: [3], y: [7], z: [-3, -1, 2, 4] }, { z: [-1, 2] }],
  [{ y: [3, 13, 14, 15], z: [0, 1, 3] }, { y: [14], z: [1] }],
  [{ y: [1, 2, 6, 12, 21, 22, 23, 24, 25, 26, 27], z: [-2, -1, 1, 2] }, { y: [2, 23, 24, 25], z: [-1] }],
  [{ y: [4, 6, 7], z: [1] }, { y: [6] }],
  [{ y: [1, 3, 6], z: [-3, -1, 1, 3, 8, 9, 12, 13, 14] }, { y: [1], z: [-1, 8, 13] }],
  [{ x: [3], y: [2, 3, 6], z: [-2, -1, 1, 3] }, { y: [2], z: [-1, 1] }],
  [{ x: [5, 6, 7, 9], y: [1, 3, 7], z: [-1, 1, 2, 8, 10, 13, 15, 16, 18] }, { x: [6, 9], y: [1], z: [1, 8, 15] }],
  [{ y: [1, 2, 8], z: [-13, -4, -2, 0, 2, 8, 11, 13] }, { y: [2], z: [0, 11] }],
  [{ x: [3, 6], y: [2, 4, 7], z: [-1, 1, 3] }, { y: [4], z: [1] }],
  [{ y: [3, 5, 6, 8, 10] }, { y: [6, 8] }],
  [{ y: [1, 3, 6], z: [-3, -1, 1, 3, 8, 10, 12, 15] }, { y: [1], z: [-1, 8, 12] }]].map(L => L.map(q => ({ x: q.x || [], y: q.y || [], z: q.z || [] }))), HIC = { x: [], y: [], z: [] };
const YAS_PAR = { Aslan: aslanYas }; // düzlemle anlatılamayan: aslanın yelesi yavruyken yoktur, büyüdükçe çıkar. (yaş, parça, x, y, z) -> bu yaşta var mı
const cik = (i, y) => y > 2 ? HIC : CIK[i][y - 1], EK = i => [...KIY[i][0].renk, ...KIY[i][1].renk];
// renkler: hayvanın kendi renkleri, iki kıyafetinki, en sonda dönüşümün iki rengi
export const oN = i => detRenk(HAYVAN[i]).renk.length + EK(i).length, tamR = i => { const m = detRenk(HAYVAN[i]), e = EK(i); return { ...m, renk: [...m.renk, ...e, OZEL[0].hex, OZEL[1].hex], tonB: [...(m.tonB || m.renk.map(() => 0)), ...e.map(() => 0), 0, 0] }; };
// ---- dönüşüm: o = birinci * 5 + ikinci (1 altın, 2 kor, 3 buz, 4 gece; ikinci 0 ise katışıksız)
export const DON = { 5: 'Altın', 10: 'Kor', 15: 'Buz', 20: 'Gece', 7: 'Güneş', 8: 'Şafak', 9: 'Yıldız', 13: 'Buğu', 14: 'Şimşek', 19: 'Ayışığı' }, donAd = o => { const a = F(o / 5), b = o % 5; return DON[b ? Math.min(a, b) * 5 + Math.max(a, b) : o]; }, donK = o => { const a = F(o / 5), b = o % 5; return b ? Math.min(a, b) * 5 + Math.max(a, b) : o; };
export const oKod = ye => { const L = ye.map((n, k) => [n, k + 1]).sort((a, b) => b[0] - a[0] || a[1] - b[1]), t = ye.reduce((a, b) => a + b, 0); return !t ? 0 : L[0][1] * 5 + (L[1][0] / t >= .34 ? L[1][1] : 0); }, ozler = o => [F(o / 5), o % 5].filter(Boolean);
// hangi küp dönüşür: elementin huyuna göre. u: gövdede yükseklik 0-1, s: baştan kuyruğa 0-1
function tutar(e, a, x, y, z, u, s, ust) { const n = h3(F(x / 1.5), F(y / 1.5), F(z / 1.5)), kuy = /^kuy/.test(a), bac = /^(on|ark)/.test(a), kul = /^kulak/.test(a);
  if (e === 1) return kul && u > .5 || bac && u > .25 && u < .5 || a === 'govde' && s < .25 && u < .55 || a === 'govde' && u > .82 && A(x) < 1.2 || kuy && s > .7; // altın: göğüs, sırt çizgisi, bilezikler
  if (e === 2) return kuy && s > .35 || bac && u < .3 || (a === 'govde' || /^(kanat|hort)/.test(a)) && n > .74 || kul && u > .55; // kor: kuyruk ucu, ayaklar, çatlaklar
  if (e === 3) return a === 'govde' && u > .62 + n * .2 || a === 'kafa' && u > .72 + n * .1 || /^(kanat|hort)/.test(a) && n > .5 || kuy && n > .45 || kul && u > .35; // buz: sırtı ve tepesi donar
  return a === 'govde' && u + (1 - s) * .1 > .4 + n * .16 || /^kanat/.test(a) && u > .3 || kuy && s < .75 || bac && u > .6; } // gece: karanlık sırttan aşağı iner
const cikinti = (e, i, D, zo, on) => { const L = [], m = HAYVAN[i], b = m.parca.govde.vox; const top = z => { let y = -99; for (const q of b) if (q[2] === z && q[0] === 0) y = Math.max(y, q[1]); return y; }; if (e !== 2 && e !== 3) return L; const z0 = Math.min(...b.map(q => q[2])), z1 = Math.max(...b.map(q => q[2])); for (let z = z0 + 1; z <= z1; z++) { if (on === 0 && z >= zo || on === 1 && z < zo || (z - z0) % 2) continue; const y = top(z); if (y < 0) continue; const h = e === 2 ? 1 + (z - z0) % 4 / 2 : 1 + ((z - z0) % 4 ? 0 : 1); for (let j = 1; j <= h; j++) if (!D.has([0, y + j, z].join())) L.push([0, y + j, z]); if (e === 3 && !D.has([1, y + 1, z].join())) L.push([(z - z0) % 4 ? 1 : -1, y + 1, z]); } return L; };
// ---- modeller. bk: { y: yaş, o: dönüşüm, k: kıyafet }, yn: boyanacak katman ('y' yaş, 'o', 'k', 'd' doğum), kb: kaba (köy ve yol arkadaşı)
const tamL = new Map(), taban = (i, kb, ic) => { const n = i + (kb ? 'k' : '') + (ic ? 'i' : ''); if (tamL.has(n)) return tamL.get(n); const m = HAYVAN[i], D = !kb && DET[m.ad]; let L; if (!D) { const ad = Object.keys(m.parca); L = ad.flatMap((a, p) => m.parca[a].vox.map(([x, y, z, c]) => ({ x, y, z, c, p, k: [x, y, z] }))); } else L = ic ? detayla(m, 1).kup : detayli(i).kup.map(({ x, y, z, c, p, es, k }) => ({ x, y, z, c, p, es, k })); const v = { L, bol: D ? D.k : 1 }; if (tamL.size > 3) tamL.delete(tamL.keys().next().value); tamL.set(n, v); return v; };
function kur(i, bk, yn, kb) {
  const m = HAYVAN[i], C = cik(i, bk.y), O = yn === 'y' ? cik(i, bk.y - 1) : null, T = taban(i, kb, bk.y < 3), k = T.bol, of = (k - 1) / 2, R = tamR(i), N = detRenk(m).renk.length, D = kisim(m), ad = Object.keys(m.parca), gz = new Set(m.goz.map(g => g.join())), rd = Math.round, L = [], oz = ozler(bk.o);
  const kb0 = {}; for (const a in m.parca) { const v = m.parca[a].vox; kb0[a] = [Math.min(...v.map(q => q[1])), Math.max(...v.map(q => q[1])), Math.min(...v.map(q => q[2])), Math.max(...v.map(q => q[2]))]; } const kz = ad.filter(a => /^kuy/.test(a)), KZ = kz.length ? [Math.min(...kz.map(a => kb0[a][2])), Math.max(...kz.map(a => kb0[a][3]))] : 0, BY = Math.max(...ad.filter(a => /^(on|ark)/.test(a)).map(a => kb0[a][1])) + 1, zo = (kb0.govde[2] + kb0.govde[3]) / 2;
  for (const q of T.L) { const a = ad[q.p], cx = [q.x, q.y, q.z].map(rd); let c = q.c, yeni = 0; if (oz.length && !gz.has(cx.join())) { const b = kb0[a], sf = /^kuy/.test(a), bc = /^(on|ark)/.test(a), u = bc ? (q.y + .5) / BY : (q.y - b[0] + .5) / (b[1] - b[0] + 1), s = sf ? (q.z - KZ[0] + .5) / (KZ[1] - KZ[0] + 1) : (q.z - b[2] + .5) / (b[3] - b[2] + 1), w = oz.length > 1 ? (q.z >= zo ? 0 : 1) : 0; if (tutar(oz[w], a, q.x, q.y, q.z, u, s)) { c = N + EK(i).length + 1 + w; yeni = 'o'; } } L.push({ ...q, c, kc: cx, yeni }); }
  const dolu = new Set(T.L.map(q => q.k.join())), ac = (V, p, yeni) => { for (const [x, y, z, c] of V) for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) for (let d = 0; d < k; d++) { const K = [x * k + a, y * k + b, z * k + d], n = K.join(); if (dolu.has(n)) continue; dolu.add(n); L.push({ x: (K[0] - of) / k, y: (K[1] - of) / k, z: (K[2] - of) / k, c, p, k: K, kc: [x, y, z], yeni }); } };
  if (bk.k) { const w = KIY[i][bk.k - 1], b = N + (bk.k > 1 ? KIY[i][0].renk.length : 0); const V = w.f(D).map(([x, y, z, c]) => [x, y, z, b + c]); ac(V, ad.indexOf(w.p), 'k'); for (const q of V) D.set(q.slice(0, 3).join(), 'kiy'); }
  oz.forEach((e, w) => ac(cikinti(e, i, D, zo, oz.length > 1 ? 1 - w : -1).map(q => [...q, N + EK(i).length + 1 + w]), ad.indexOf('govde'), 'o'));
  // düzlemler çıkınca kalanlar kapanır
  const f = (v, P) => v < 0 ? v + P.filter(p => p > v && p < 0).length : v - P.filter(p => p >= 0 && p < v).length, X = [...C.x, ...C.x.map(v => -v)], g = ([x, y, z]) => [f(x, X), f(y, C.y), f(z, C.z)], var1 = q => !X.includes(q[0]) && !C.y.includes(q[1]) && !C.z.includes(q[2]), Z = [], ye = new Set(), yer = new Map(), XO = O && [...O.x, ...O.x.map(v => -v)];
  const yp = YAS_PAR[m.ad]; for (const q of L) { const c0 = q.k.map(v => F(v / k)); if (!var1(c0) || yp && !yp(bk.y, ad[q.p], ...c0)) continue; const c1 = g(c0), K = q.k.map((v, a) => v + (c1[a] - c0[a]) * k), n = K.join(); if (yer.has(n)) continue; yer.set(n, q.p); Z.push({ x: (K[0] - of) / k, y: (K[1] - of) / k, z: (K[2] - of) / k, c: q.c, p: q.p, es: q.es, k: K }); if (yn === 'd' || q.yeni && q.yeni === yn || O && (XO.includes(c0[0]) || O.y.includes(c0[1]) || O.z.includes(c0[2]) || yp && !yp(bk.y - 1, ad[q.p], ...c0))) ye.add(n); }
  if (bk.y < 3) { // düzlem çıkınca içte kalan kapalı boşluk dolar: oraya bakan küp boyanacak sayılıp ulaşılmaz kalmasın
    const lo = [0, 1, 2].map(a => Math.min(...Z.map(q => q.k[a])) - 1), hi = [0, 1, 2].map(a => Math.max(...Z.map(q => q.k[a])) + 1), ds = new Set([lo.join()]), sr = [lo]; while (sr.length) { const q = sr.pop(); for (const d of YN) { const w = q.map((v, a) => v + d[a]); if (w.some((v, a) => v < lo[a] || v > hi[a])) continue; const n = w.join(); if (!yer.has(n) && !ds.has(n)) { ds.add(n); sr.push(w); } } }
    for (const q of [...Z]) for (const d of YN) { let w = q.k.map((v, a) => v + d[a]), n = w.join(); while (!yer.has(n) && !ds.has(n)) { yer.set(n, q.p); Z.push({ x: (w[0] - of) / k, y: (w[1] - of) / k, z: (w[2] - of) / k, c: q.c, p: q.p, es: q.es, k: w }); if (yn === 'd') ye.add(n); w = w.map((v, a) => v + d[a]); n = w.join(); } } }
  const son = k > 1 && (bk.y < 3 || bk.k || oz.length) ? Z.filter(q => !YN.every(([a, b, d]) => yer.get([q.k[0] + a, q.k[1] + b, q.k[2] + d].join()) === q.p)) : Z;
  const parca = {}; ad.forEach(a => { parca[a] = { ...m.parca[a], pivot: g2(m.parca[a].pivot, f, X, C) }; }); const ham = { ...m, parca, goz: m.goz.map(g), renk: R.renk, tonB: R.tonB, sev: bk.y }; for (const n of ['adlar', 'kup', 'dolu', 'kenar', 'kg', 'say', 'et', 'gom', 'bol', 'ol', 'of', 'gorur', 'yuzu', 'no']) delete ham[n];
  if (k === 1) { ad.forEach((a, p) => { parca[a].vox = son.filter(q => q.p === p).map(q => [...q.k, q.c]); }); }
  const M = hazirla(ham, yn && yn !== 'd' ? q => ye.has(q.k.join()) : null, k > 1 ? { kup: son, bol: k, renk: R.renk, tonB: R.tonB } : null); M.gor = bk; if (yn) { if (yn !== 'd') M.yeniK = ye; let n = 0; M.et = [0, ...M.say.map(v => v ? ++n : 0)]; } return M; }
const YN = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], g2 = (p, f, X, C) => { const a = (v, P) => { const t = F(v); return v + f(t, P) - t; }; return [a(p[0], X), a(p[1], C.y), a(p[2], C.z)]; };
const dB = new Map(), al = (n, fn) => { let v = dB.get(n); if (v) dB.delete(n); else v = fn(); dB.set(n, v); while (dB.size > 22) dB.delete(dB.keys().next().value); return v; };
export const gorunus = (i, g, kb = 0) => g.y > 2 && !g.o && !g.k ? kb ? HAYVAN[i] : detayli(i) : al([i, g.y, g.o, g.k, kb].join(), () => kur(i, g, '', kb));
// ---- kayıt, hayvan başına { y: yaş, o: dönüşüm, kb: kaç kıyafeti var, g: görünen {y, o, k}, n: bu adımda yediği, ye: ömründe yediği (türe göre), b: yeni yerleri boyanmayı bekliyor, bo: beklenen dönüşüm, ad: adı, yv: kurduğu yuva }
const tam = (v, en = 9999) => Number.isFinite(+v) ? Math.min(en, Math.max(0, F(+v))) : 0; export const dort = L => [0, 1, 2, 3].map(k => tam(Array.isArray(L) ? L[k] : 0));
const oGec = o => { o = tam(o, 24); const a = F(o / 5), b = o % 5; return a >= 1 && a <= 4 && a !== b ? o : 0; };
export const yeniBy = (y = 1, e = {}) => ({ y, o: 0, kb: 0, g: { y, o: 0, k: 0 }, n: 0, ye: [0, 0, 0, 0], b: 0, bo: 0, ad: '', yv: 0, ...e });
export function byOku(u, eski) { if (!u || typeof u !== 'object' || !(u.y >= 1)) return yeniBy(eski ? 3 : 1); const y = Math.max(1, tam(u.y, 3)), o = y > 2 ? oGec(u.o) : 0, kb = y > 2 ? tam(u.kb, 2) : 0, g = u.g && typeof u.g === 'object' ? u.g : { y, o, k: 0 }, B = { y, o, kb, g: { y: Math.min(y, Math.max(1, tam(g.y, 3) || y)), o: tam(g.o) ? o : 0, k: Math.min(kb, tam(g.k, 2)) }, n: tam(u.n, 9), ye: dort(u.ye), b: u.b ? 1 : 0, bo: oGec(u.bo), ad: typeof u.ad === 'string' ? u.ad.slice(0, 14) : '', yv: tam(u.yv, 99) }; if (B.b && adim(B).t === 'o' && !B.bo) B.bo = oKod(B.ye) || 5; if (B.b && adim(B).t === 'a') B.b = 0; return B; }
// 2.3'teki tilki kaydı: { s: 1..5, g, y, st, b }
export const eskiBy = u => { const s = tam(u.s, 5), g = Math.min(s, tam(u.g, 5) || s), kb = Math.max(0, s - 3), y = Math.min(3, s); return byOku({ y, o: 0, kb, g: { y: Math.min(3, g), o: 0, k: Math.max(0, g - 3) }, n: 0 }, 1); };
export const yemOku = (u, B0, acan) => Array.isArray(u) ? dort(u) : (n => [0, 1, 2, 3].map(k => F((n + 3 - k) / 4)))(B0 && B0.s >= 1 ? tam(B0.st, 99) + 6 : acan === null ? 0 : 6 + Math.min(10, tam(acan)));
// sıradaki adım: t 'y' büyür, 'o' dönüşür, 'k' giyinir, 'a' yuva kurar. bed: kaç yem ister
export function adim(B) { return B.y < 3 ? { t: 'y', bed: B.y + 1 } : !B.o ? { t: 'o', bed: 3 } : B.kb < 2 ? { t: 'k', bed: 3 + B.kb } : { t: 'a', bed: 5 }; }
export const gerek = (B, ort) => ort ? Math.min(2, adim(B).bed) : adim(B).bed, yemTop = Y => Y.reduce((a, b) => a + b, 0);
// 0 yediremez, 1 yedi, 2 doydu
export function besle(B, Y, k, ort) { if (B.b || !(Y[k] > 0)) return 0; Y[k]--; B.ye[k]++; B.n++; if (B.n < gerek(B, ort)) return 1; B.n = 0; const a = adim(B).t; if (a === 'a') { B.yv++; return 2; } if (a === 'o') B.bo = oKod(B.ye); B.b = 1; return 2; }
const hedef = B => { const a = adim(B).t; return a === 'y' ? [{ y: B.y + 1, o: 0, k: 0 }, 'y'] : a === 'o' ? [{ y: 3, o: B.bo, k: 0 }, 'o'] : [{ y: 3, o: B.g.o ? B.o : 0, k: B.kb + 1 }, 'k']; };
export const buyume = (i, B) => { const [g, yn] = hedef(B); return al(['b', i, g.y, g.o, g.k, yn].join(), () => kur(i, g, yn)); }, dogum = i => al('d' + i, () => kur(i, { y: 1, o: 0, k: 0 }, 'd'));
export const buyudu = B => { const [g, yn] = hedef(B); B.b = 0; if (yn === 'y') B.y = g.y; else if (yn === 'o') { B.o = B.bo; B.bo = 0; } else B.kb = g.k; B.g = { ...g }; return yn; };
export const guc = B => .02 * (B.y - 1 + (B.o ? 2 : 0) + B.kb), olcek = m => m.sev === 1 ? .8 : m.sev === 2 ? .92 : 1; // guc: her adım topladığı boyayı biraz artırır
export const ozRenk = (i, r, o) => { const L = [...r], n = oN(i), [a, b] = ozler(o); if (a) L[n] = OZEL[a - 1].hex; L[n + 1] = b ? OZEL[b - 1].hex : L[n + 1]; return L; };
