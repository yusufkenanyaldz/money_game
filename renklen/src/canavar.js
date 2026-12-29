// Macerada yola çıkan gri canlılar: vurulmazsa üstüne iner (sıradan bir engel gibi kaçılır), boya okuyla vurulursa canlanır ve dost olur.
import { hazirla, kutu } from './modeller.js';
const A = Math.abs, r = (x, y, z) => A(x * 7 + y * 13 + z * 5) % 17;
export const balik = () => ({
  ad: 'Balık', yuru: 'yuz', renk: ['#ef7d2d', '#2b8fb8', '#f6ead2', '#ffc94d', '#1d4f6e', '#20242c'],
  parca: {
    govde: { pivot: [0, 6, 0], vox: [...kutu(-3, 3, 1, 11, -3, 6, (x, y, z) => { const h = z < 3 ? 5 : 5 - (z - 2), w = z < 4 ? 3 : 2; if (A(y - 6) > h || A(x) > w || A(x) === 3 && A(y - 6) > 3) return 0; if (y < 4) return 3; if ((z + 9) % 5 === 0) return 5; return y > 8 ? 2 : r(x, y, z) < 3 ? 4 : 1; }), ...kutu(0, 0, 11, 14, -2, 5, (x, y, z) => y - 11 > (z + 3) * .6 || z > 2 && y - 11 > 5 - z + 2 ? 0 : y % 2 ? 4 : 1)] },
    kafa: { ust: 'govde', pivot: [0, 6, -3], vox: kutu(-3, 3, 2, 10, -8, -4, (x, y, z) => { const h = z + 9, dy = A(y - 6); if (dy > Math.min(4, h) || A(x) > (z < -6 ? 2 : 3) || A(x) === 3 && dy > 2) return 0; if (A(x) === 3 && y === 7 && z === -6) return 6; if (z === -8) return 4; return y < 5 ? 3 : y > 8 ? 2 : 1; }) },
    onL: { ust: 'govde', pivot: [-3.5, 5, -1], vox: kutu(-7, -4, 4, 5, -1, 2, (x, y, z) => y === 5 && x > -6 || y === 4 && x < -4 ? z > 1 + (x + 4) * -.1 && x < -6 ? 0 : 4 : 0) },
    onR: { ust: 'govde', pivot: [3.5, 5, -1], vox: kutu(4, 7, 4, 5, -1, 2, (x, y, z) => y === 5 && x < 6 || y === 4 && x > 4 ? 4 : 0) },
    kuy1: { ust: 'govde', pivot: [0, 6, 6.5], vox: kutu(-1, 1, 4, 8, 7, 9, (x, y, z) => A(x) + A(y - 6) > 2 ? 0 : y > 6 ? 2 : 1) },
    kuy2: { ust: 'kuy1', pivot: [0, 6, 9.5], vox: kutu(0, 0, 0, 12, 10, 15, (x, y, z) => { const e = A(y - 6), u = z - 9; return e > u + .5 || e < u - 3 ? 0 : (y + z) % 3 ? 4 : 1; }) },
  }, goz: [[-3, 7, -6], [3, 7, -6]],
});
const cift = (ad, f) => ({ [ad + 'L']: f(-1), [ad + 'R']: f(1) }), yn = (s, a, b) => s < 0 ? [-b, -a] : [a, b];
export const sincap = () => ({
  ad: 'Uçan sincap', yuru: 'yuz', renk: ['#a8663a', '#f3dfbd', '#7a4426', '#d98f55', '#e8b98a', '#20242c'],
  parca: {
    govde: { pivot: [0, 4, 0], vox: [...kutu(-3, 3, 2, 5, -4, 5, (x, y, z) => A(x) === 3 && (y === 2 || y === 5 || z < -3 || z > 4) ? 0 : y < 3 ? 2 : r(x, y, z) < 4 ? 3 : 1)] },
    kafa: { ust: 'govde', pivot: [0, 4, -4], vox: [...kutu(-3, 3, 3, 8, -9, -5, (x, y, z) => { if (A(x) === 3 && (y === 3 || y === 8 || z === -9)) return 0; if (y === 6 && A(x) === 2 && z === -9) return 6; if (z === -9 && x === 0 && y === 5) return 6; if (z === -9 && y > 7) return 0; return y < 6 && A(x) < 3 && z < -7 ? 2 : r(x, y, z) < 3 ? 4 : 1; }), ...kutu(-3, 3, 9, 10, -7, -6, (x, y) => A(x) === 2 || A(x) === 3 && y === 9 ? 3 : 0)] },
    ...cift('on', s => ({ ust: 'govde', pivot: [s * 3.5, 4, 0], vox: kutu(...yn(s, 4, 9), 4, 4, -5, 5, (x, y, z) => { const k = A(x) - 4; if (A(z) > 5 - (k > 3 ? 0 : 1) && k < 4) return 0; if (k === 5 && A(z) < 4) return 0; return k === 5 || A(z) > 4 ? 3 : (k + A(z)) % 3 ? 5 : 4; }) })),
    kuy1: { ust: 'govde', pivot: [0, 4, 5.5], vox: kutu(-1, 1, 3, 5, 6, 9, (x, y) => A(x) === 1 && y !== 4 ? 0 : 1) },
    kuy2: { ust: 'kuy1', pivot: [0, 4, 9.5], vox: kutu(-2, 2, 2, 6, 10, 16, (x, y, z) => A(x) + A(y - 4) > (z > 14 ? 2 : 3) ? 0 : z > 14 ? 2 : (z + y) % 3 ? 1 : 3) },
  }, goz: [[-2, 6, -9], [2, 6, -9]],
});
export const yarasa = () => ({
  ad: 'Yarasa', yuru: 'yuz', renk: ['#7a3f8c', '#4b2860', '#ff8f4a', '#b765b0', '#f0c9e0', '#20242c'],
  parca: {
    govde: { pivot: [0, 6, 0], vox: kutu(-3, 3, 3, 9, -3, 3, (x, y, z) => A(x) + A(z) > 4 || A(x) === 3 && (y < 5 || y > 8) || A(z) === 3 && (y < 5 || y > 8) ? 0 : z < -1 && A(x) < 2 && y < 8 ? 5 : r(x, y, z) < 4 ? 4 : 1) },
    kafa: { ust: 'govde', pivot: [0, 9, 0], vox: [...kutu(-3, 3, 10, 14, -4, 2, (x, y, z) => { if (A(x) === 3 && (y === 14 || z === -4 || z === 2)) return 0; if (z === -4 && A(x) === 2 && y === 12) return 6; if (z === -4 && y === 10 && A(x) === 1) return 5; return r(x, y, z) < 3 ? 4 : 1; }), ...kutu(-3, 3, 15, 18, -1, 0, (x, y, z) => A(x) < 2 || y > 16 && A(x) !== 2 ? 0 : z < 0 && A(x) === 2 && y < 17 ? 3 : 2)] },
    ...cift('on', s => ({ ust: 'govde', pivot: [s * 3.5, 8, 0], vox: kutu(...yn(s, 4, 12), 1, 9, 0, 0, (x, y) => { const k = A(x) - 4, al = 3 + (k % 4 < 2 ? k % 4 : 4 - k % 4) * 1.3 + k * .25; if (y > 9 - (k > 6 ? k - 6 : 0) || y < al) return 0; return y > 7 || k % 4 === 0 ? 2 : (k + y) % 3 ? 3 : 4; }) })),
  }, goz: [[-2, 12, -4], [2, 12, -4]],
});
export const fok = () => ({
  ad: 'Fok yavrusu', yuru: 'yuz', renk: ['#e9eef4', '#9fb8cc', '#c6d6e4', '#f2a7a0', '#5f7f9c', '#20242c'],
  parca: {
    govde: { pivot: [0, 3, 0], vox: kutu(-4, 4, 0, 6, -4, 8, (x, y, z) => { const w = z < 4 ? 4 : 4 - (z - 3) * .7, h = z < 4 ? 6 : 6 - (z - 3) * .8; if (A(x) > w || y > h || A(x) > w - 1 && (y === 0 || y > h - 1)) return 0; return y < 2 ? 1 : r(x, y, z) < 4 ? 2 : y > 4 ? 3 : 1; }) },
    kafa: { ust: 'govde', pivot: [0, 4, -4], vox: kutu(-4, 4, 2, 9, -10, -5, (x, y, z) => { const e = (A(x) > 3) + (y < 3 || y > 8) + (z < -9 || z > -6); if (e > 1) return 0; if (A(x) === 3 && y === 6 && z === -10) return 6; if (z === -10 && x === 0 && y === 5) return 6; if (z === -10 && A(x) < 2 && y < 5) return 3; if (z === -10 && A(x) === 3 && y === 4) return 4; return y > 7 && r(x, y, z) < 6 ? 2 : 1; }) },
    ...cift('on', s => ({ ust: 'govde', pivot: [s * 4.5, 2, -1], vox: kutu(...yn(s, 5, 8), 1, 2, -2, 1, (x, y, z) => A(x) === 8 && (z < -1 || y === 2) ? 0 : A(x) > 6 ? 5 : 2) })),
    kuy1: { ust: 'govde', pivot: [0, 2, 8.5], vox: kutu(-4, 4, 1, 2, 9, 12, (x, y, z) => A(x) > z - 8 || z > 10 && A(x) < 1 || y === 2 && z > 10 ? 0 : z > 11 ? 5 : 2) },
  }, goz: [[-3, 6, -10], [3, 6, -10]],
});
// Sarmaşıkta sallanır, ayağının altına muz kabuğu atar (kosu.js muzAdim). Sağ eli hep sarmaşıkta
export const maymun = () => ({
  ad: 'Maymun', yuru: 'yuz', renk: ['#8a5230', '#f0cfa0', '#5d3420', '#a86a3e', '#e39a86', '#20242c'],
  parca: {
    govde: { pivot: [0, 6, 0], vox: kutu(-3, 3, 3, 9, -2, 3, (x, y, z) => (A(x) === 3) + (y === 3 || y === 9) + (z === -2 || z === 3) > 1 ? 0 : z < -1 && A(x) < 3 ? 2 : r(x, y, z) < 4 ? 4 : z > 2 ? 3 : 1) },
    kafa: { ust: 'govde', pivot: [0, 10, 0], vox: [...kutu(-4, 4, 10, 17, -5, 2, (x, y, z) => { if ((A(x) === 4) + (y === 10 || y === 17) + (z === -5 || z === 2) > 1) return 0; if (z === -5 && A(x) === 2 && y === 14) return 6; if (z === -5 && y < 16 && A(x) < 4 && !(x === 0 && y > 14)) return 2; return y > 15 ? 3 : r(x, y, z) < 3 ? 4 : 1; }), ...kutu(-2, 2, 11, 12, -6, -6, (x, y) => y === 11 && A(x) < 2 ? 3 : 2), ...kutu(-6, 6, 12, 15, -2, -1, (x, y, z) => A(x) < 5 || A(x) === 6 && (y === 12 || y === 15) ? 0 : z < -1 && A(x) === 5 && y > 12 && y < 15 ? 5 : 1), ...kutu(-1, 1, 18, 18, -2, 0, (x, y, z) => A(x) + A(z + 1) > 1 ? 0 : 3)] },
    ...cift('on', s => ({ ust: 'govde', pivot: [s * 4.5, 9, .5], vox: kutu(...yn(s, 4, 5), 1, 9, 0, 1, (x, y) => y < 3 ? 2 : y === 5 ? 3 : 1) })),
    ...cift('ar', s => ({ ust: 'govde', pivot: [s * 2, 3, 0], vox: kutu(...yn(s, 1, 3), -3, 2, -1, 1, (x, y, z) => y < -1 ? z > 0 && y === -2 ? 0 : 2 : A(x) === 3 && z ? 0 : 1) })),
    kuy1: { ust: 'govde', pivot: [0, 4, 3.5], vox: kutu(0, 0, 3, 4, 4, 9, (x, y, z) => y === (z > 7 ? 4 : 3) || z > 6 && z < 9 ? 3 : 0) },
    kuy2: { ust: 'kuy1', pivot: [0, 5, 9.5], vox: kutu(0, 0, 4, 11, 7, 11, (x, y, z) => y < 10 ? z === 10 || y === 4 && z === 9 ? 3 : 0 : y === 10 ? z === 10 || z === 7 ? 3 : 0 : z < 10 && z > 6 ? 4 : 0) },
  }, goz: [[-2, 14, -5], [2, 14, -5]],
});
const bel = {}, gri = h => { const n = parseInt(h.slice(1), 16), v = (n >> 16) * .3 + (n >> 8 & 255) * .55 + (n & 255) * .15, k = v < 50 ? v : 105 + v * .4, t = (a, b) => Math.round(Math.min(255, a * b)).toString(16).padStart(2, '0'); return '#' + t(k, .97) + t(k, .95) + t(k, 1); };
const yum = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
// Diyar sırasıyla: orman, su kıyısı, kor, karlı dağ. bb: küp boyu, vr: okun en çok ne kadar uzağından geçince vurduğu, ko: anahtar, uc: havada mı yaşar
// yol(u, y): sahne yeri; y hangi yandan geldiği. x hedef şeride göre, y yerden yükseklik
export const TUR = [
  { ko: 'sincap', f: sincap, bb: .125, vr: 1.05, ses: 'kanat', uc: 1, yol: (u, y) => [y * (8 * (1 - u) ** 1.9 + Math.sin(u * 8) * 1.3 * (1 - u)), 7.2 - 6.2 * yum(u) + Math.sin(u * 11) * .35 * (1 - u), -.25] },
  { ko: 'balik', f: balik, bb: .14, vr: 1.1, ses: 'su', yol: (u, y) => [y * 9 * (1 - u) ** 2.2, -1.5 + 24.4 * u - 22 * u * u, 1.05 * (1 - 2 * u)] },
  { ko: 'yarasa', f: yarasa, bb: .125, vr: 1, ses: 'kanat', uc: 1, yol: (u, y) => [y * (7 * (1 - u) ** 1.6 + Math.sin(u * 14) * 2.2 * (1 - u)), 5 - 4 * yum(u) + Math.sin(u * 17) * .9 * (1 - u), .1] },
  { ko: 'fok', f: fok, bb: .135, vr: 1.05, ses: 'kayis', yol: (u, y) => [y * (7.5 * (1 - u) ** 1.9 + Math.sin(u * 10) * 1.8 * (1 - u)), .15 + Math.abs(Math.sin(u * 9.42)) * 2.1 * (1 - u * .8), Math.cos(u * 9.42) * .35 * (1 - u)] },
  { ko: 'maymun', f: maymun, bb: .14, vr: 1.2, ses: 'maymun', uc: 1, yol: (u, y) => { const s = Math.cos(u * 9.42), k = 1 - u ** 4; return [y * 5.6 * s * k, (3.1 + s * s * 1.7) * (1 - yum((u - .72) / .28)) + .5 * yum((u - .72) / .28), 0]; } },
];
export const turModel = t => bel[t] ||= Object.assign(hazirla(TUR[t].f()), {}), turGri = t => turModel(t).renk.map(gri);
// yola çıkışından inişine: u 0'da görünür, 1'de hedef şeride iner, sonra geçip gider
export function cnvYer(q, d) { const c = q.cnv, u = Math.max(0, Math.min(1.3, (d - c.d0) / (q.d - c.d0))), e = Math.min(1, u), T = TUR[c.t], [x, y, tl] = T.yol(e, c.y), s = Math.max(0, u - 1); return { u, x: c.x + x, y: T.uc ? y + s * 14 : c.t === 1 ? -1.5 + 24.4 * u - 22 * u * u : y - s * 2, d: q.d - (1 - e) * 8, tl }; }
export function turPoz(H, tur, t, hiz = 1, tl = 0) { const P = H.par, w = t * 7 * hiz, s = Math.sin(w); H.poz(); H.kok.rotation.x = tl;
  if (tur === 1) { P.kuy1.rotation.y = s * .42; P.kuy2.rotation.y = Math.sin(w - .9) * .55; P.govde.rotation.y = -s * .1; P.onL.rotation.z = .35 + Math.sin(t * 5) * .3; P.onR.rotation.z = -P.onL.rotation.z; }
  else if (tur === 0) { P.onL.rotation.z = -.12 + Math.sin(t * 9 * hiz) * .22; P.onR.rotation.z = -P.onL.rotation.z; P.kuy1.rotation.y = s * .22; P.kuy2.rotation.y = Math.sin(w - .8) * .3; P.kuy1.rotation.x = -.15; P.kafa.rotation.x = .12; }
  else if (tur === 2) { const k = Math.sin(t * 15 * hiz); P.onL.rotation.z = k * .75 - .1; P.onR.rotation.z = -P.onL.rotation.z; P.govde.position.y -= k * .9; P.kafa.rotation.z = Math.sin(t * 4) * .1; }
  else if (tur === 4) { const at = H.at > 0 ? Math.sin(Math.min(1, H.at / .4) * 3.14) : 0; if (H.yerde) { P.onL.rotation.z = -.35 - Math.max(0, s) * 1.9; P.onR.rotation.z = .35 + Math.max(0, s) * 1.9; } else { P.onR.rotation.z = 2.85; P.onL.rotation.z = -.5 - Math.sin(t * 3) * .25 - at * 1.6; P.onL.rotation.x = at * 1.4; } P.arL.rotation.x = Math.sin(w * .6) * .55 + .35; P.arR.rotation.x = -Math.sin(w * .6) * .55 + .35; if (H.yerde) P.arL.rotation.x = P.arR.rotation.x = 0; P.kuy1.rotation.y = s * .35; P.kuy2.rotation.y = Math.sin(w - .8) * .4; P.kafa.rotation.z = Math.sin(t * 3.4) * .16; P.kafa.rotation.x = -at * .3; }
  else { P.onL.rotation.z = Math.max(0, s) * .5; P.onR.rotation.z = -P.onL.rotation.z; P.onL.rotation.y = s * .5; P.onR.rotation.y = -s * .5; P.govde.rotation.z = Math.sin(w * .5) * .1; P.kuy1.rotation.x = Math.sin(w) * .35; P.kafa.rotation.x = -.1 + Math.sin(w * .5) * .08; } }
