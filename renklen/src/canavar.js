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
let B; export const BALIK = () => B ||= hazirla(balik());
export const CGRI = ['#aaa5ae', '#8b8692', '#c9c4c8', '#b3aeb5', '#77727e', '#2a282e'];
// sıçrayışın yolu: u 0'da yandan çıkar, 1'de hedef şeride iner, sonra dalar
export function balikYer(q, d) { const c = q.cnv, u = Math.max(0, Math.min(1.3, (d - c.d0) / (q.d - c.d0))), e = Math.min(1, u); return { u, x: c.y * 9.5 + (c.x - c.y * 9.5) * e * (2 - e), y: -1.5 + 24.4 * u - 22 * u * u, d: q.d - (1 - e) * 8, tl: 1.05 * (1 - 2 * u) }; }
export function balikPoz(H, t, hiz = 1, tl = 0) { const P = H.par, s = Math.sin(t * 7 * hiz); H.poz(); P.kuy1.rotation.y = s * .42; P.kuy2.rotation.y = Math.sin(t * 7 * hiz - .9) * .55; P.govde.rotation.y = -s * .1; P.onL.rotation.z = .35 + Math.sin(t * 5) * .3; P.onR.rotation.z = -P.onL.rotation.z; H.kok.rotation.x = tl; }
