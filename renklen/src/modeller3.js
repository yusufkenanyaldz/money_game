// Karlı dağın ve su kıyısının son hayvanları. Biçim modeller.js ile aynı: [x, y, z, renk no], ön -z.
import { kutu, ikiz, yan } from './modeller.js';
const A = Math.abs, LR = s => s < 0 ? 'L' : 'R', r = (x, y, z) => ((x * 73 + y * 179 + z * 283) % 17 + 17) % 17;

// 1 gri post, 2 koyu sırt, 3 beyaz, 4 siyah, 5 göz, 6 açık yele, 7 kahve pas, 8 kulak içi
export const kurt = () => ({
  ad: 'Kurt', guc: 'Kayadan son anda kaçınca hızlanır, boya kazanır', fiyat: 31000, fiyatE: 4600, can: 3, zip: 9.2, ozel: 'suru', yuru: 'dort', renk: ['#7b8494', '#474d5c', '#dae6ec', '#23242c', '#e0b23c', '#aab1be', '#8f7a68', '#c79a92'],
  parca: {
    govde: { pivot: [0, 8, 1], vox: [...kutu(-2, 2, 6, 10, -4, 6, (x, y, z) => { const a = A(x); if (a === 2 && (y === 6 || y === 10)) return 0; return y === 6 ? 3 : y === 10 || (y === 9 && a < 2) ? 2 : y === 7 && z > 1 ? 7 : 1; }),
      ...kutu(-3, 3, 6, 12, -7, -4, (x, y, z) => { const a = A(x); if (a === 3 && (y < 8 || y === 12 || z === -7) || (a > 1 && y === 12) || (y === 6 && a > 1)) return 0; return y > 10 ? 2 : z === -7 && y < 10 ? 3 : r(x, y, z) < 6 ? 6 : 1; })] },
    kafa: { ust: 'govde', pivot: [0, 11, -7], vox: [...kutu(-2, 2, 10, 14, -11, -8, (x, y, z) => { const a = A(x); if (a === 2 && y === 14) return 0; if (z === -11 && a === 2 && y === 12) return 5; return y === 10 || (a === 2 && y === 11) ? 3 : y === 14 || (!x && y > 12) ? 2 : a === 2 && y > 11 && z > -10 ? 6 : 1; }), ...kutu(-1, 1, 10, 12, -14, -12, (x, y, z) => y === 12 ? (z === -14 ? (x ? 0 : 4) : x ? 0 : 2) : y === 10 ? 3 : x ? 6 : 1)] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 1.5, 14, -9], vox: [...kutu(...yan(s, 1, 2), 14, 16, -9, -8, (x, y, z) => y === 14 && A(x) === 1 ? 1 : y === 16 && A(x) === 1 ? 0 : z === -9 && y === 15 ? 8 : 2)] })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 1.5, 6.5, -4.5], vox: kutu(...yan(s, 1, 2), 4, 5, -6, -4, (x, y, z) => y === 4 && z === -4 ? 0 : 1) })),
    ...ikiz('onA', s => ({ ust: 'on' + LR(s), pivot: [s * 1.5, 3.5, -5], vox: [...kutu(...yan(s, 1, 2), 0, 3, -6, -5, (x, y) => y ? (y === 3 ? 1 : 6) : 3), ...kutu(...yan(s, 1, 2), 0, 0, -7, -7, 4)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 1.5, 7, 4.5], vox: kutu(...yan(s, 1, 2), 4, 6, 3, 6, (x, y, z) => y === 4 && z === 3 || y === 6 && z === 6 ? 0 : y === 4 ? 7 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + LR(s), pivot: [s * 1.5, 3.5, 5], vox: [...kutu(...yan(s, 1, 2), 0, 3, 5, 6, (x, y) => y ? (y === 3 ? 1 : 6) : 3), ...kutu(...yan(s, 1, 2), 0, 0, 4, 4, 4)] })),
    kuy1: { ust: 'govde', pivot: [0, 9, 6.5], vox: kutu(-1, 1, 7, 9, 7, 9, (x, y, z) => A(x) === 1 && y === 7 ? 0 : y === 9 ? 2 : 1) },
    kuy2: { ust: 'kuy1', pivot: [0, 8, 9.5], vox: kutu(-1, 1, 6, 9, 10, 14, (x, y, z) => A(x) === 1 && (z === 14 || y === 9) ? 0 : z > 12 ? 4 : y > 8 ? 2 : r(x, y, z) < 6 ? 6 : 1) },
  }, goz: [[-2, 12, -11], [2, 12, -11]],
});

// 1 gri, 2 koyu, 3 açık karın, 4 siyah, 5 fildişi, 6 kulak içi, 7 tozlu sırt, 8 tırnak
export const fil = () => ({
  ad: 'Fil', guc: 'Kütükleri ezip geçer, kutudan iki kat boya çıkarır', fiyat: 7000, fiyatE: 1800, can: 4, zip: 8.5, ozel: 'ez', yuru: 'dort', renk: ['#8c91cc', '#595f9a', '#b8b5be', '#25242c', '#f5edd3', '#d19e9b', '#a08f84', '#dcc9a6'],
  parca: {
    govde: { pivot: [0, 9, 1], vox: kutu(-4, 4, 5, 14, -5, 7, (x, y, z) => (x / 4.7) ** 2 + ((y - 9) / 5.4) ** 2 + ((z - 1) / 7) ** 4 > 1.02 ? 0 : y > 12 ? 7 : y < 7 ? 3 : r(x, y, z) < 3 ? 2 : 1) },
    kafa: { ust: 'govde', pivot: [0, 12, -5], vox: [...kutu(-3, 3, 9, 15, -10, -6, (x, y, z) => { const a = A(x); if (a === 3 && (y === 9 || y === 15 || z === -10) || (y === 15 && z === -10)) return 0; return z === -10 && a === 2 && y === 12 ? 4 : y > 13 ? 7 : r(x, y, z) < 3 ? 2 : 1; }), ...[-1, 1].flatMap(s => [[2 * s, 9, -11, 5], [2 * s, 8, -11, 5], [2 * s, 8, -12, 5], [2 * s, 8, -13, 5], [2 * s, 9, -14, 5]])] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 3, 13, -7], vox: kutu(...yan(s, 4, 8), 8, 15, -7, -6, (x, y, z) => { const a = A(x) - 4; if (((a - 1.4) / 3.1) ** 2 + ((y - 11.7) / 3.9) ** 2 > 1.05) return 0; return z === -7 ? (a > 2.4 || y > 13.4 || y < 9.4 ? 1 : 6) : 2; }) })),
    hort1: { ust: 'kafa', pivot: [0, 11, -10], vox: kutu(-1, 1, 6, 11, -12, -11, (x, y, z) => z === -12 && y === 11 ? 0 : y % 2 ? 1 : 2) },
    hort2: { ust: 'hort1', pivot: [0, 6, -11.5], vox: [...kutu(-1, 1, 2, 5, -12, -11, (x, y) => y === 2 ? 6 : y % 2 ? 1 : 2), ...kutu(-1, 1, 2, 2, -13, -13, 6)] },
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 3, 6, -3], vox: [...kutu(...yan(s, 2, 4), 0, 6, -5, -2, (x, y, z) => A(x) === 4 && z === -2 ? 0 : y < 2 ? 2 : 1), ...kutu(...yan(s, 2, 4), 0, 0, -6, -6, 8)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 3, 6, 5], vox: [...kutu(...yan(s, 2, 4), 0, 6, 3, 6, (x, y, z) => A(x) === 4 && z === 6 ? 0 : y < 2 ? 2 : 1), ...kutu(...yan(s, 2, 4), 0, 0, 2, 2, 8)] })),
    kuy1: { ust: 'govde', pivot: [0, 11, 7.5], vox: [...kutu(0, 0, 7, 11, 8, 8, 1), ...kutu(0, 0, 5, 6, 8, 8, 4)] },
  }, goz: [[-2, 12, -10], [2, 12, -10]],
});

// 1 sırt, 2 kanat ucu, 3 karın, 4 göz, 5 gaga ve ayak, 6 sarı boyun, 7 mavi parıltı, 8 krem göğüs
export const penguen = () => ({
  ad: 'Penguen', guc: 'Karnında uzun kayar, kayarken boya iki sayılır, buzda savrulmaz', fiyat: 42000, fiyatE: 5500, can: 3, zip: 8.8, ozel: 'kaygan', yuru: 'iki', renk: ['#2f3240', '#132038', '#f4f2e2', '#101116', '#e58a2c', '#f2be46', '#4a6a90', '#e9dbbe'],
  parca: {
    govde: { pivot: [0, 5, 0], vox: kutu(-3, 3, 2, 11, -3, 3, (x, y, z) => { const q = y < 4 ? 3.1 : y > 9 ? 2.9 : 3.55; if (Math.hypot(x, z) > q) return 0; return z < 0 && A(x) < 3 && z <= -A(x) + 1 - (A(x) === 2 ? 0 : 1) + 1 ? (y > 9 ? 6 : y > 7 ? 8 : 3) : (y + z) % 5 === 0 && A(x) > 1 ? 7 : 1; }) },
    kafa: { ust: 'govde', pivot: [0, 12, 0], vox: [...kutu(-2, 2, 12, 16, -2, 2, (x, y, z) => { const a = A(x); if (a === 2 && (y === 16 || A(z) === 2 && y !== 14 && z > 0)) return 0; if (z === -2 && a === 1 && y === 14) return 4; if (a === 2 && z < 1 && y < 15) return 6; return z === -2 && y < 14 ? 3 : z === 2 && y > 13 ? 7 : 1; }), ...kutu(0, 0, 13, 13, -5, -3, 5), ...kutu(-1, 1, 13, 13, -3, -3, 5)] },
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 3.5, 10, 0], vox: kutu(...yan(s, 4, 4), 3, 10, -1, 2, (x, y, z) => y < 5 && z < 0 || y === 3 && z < 1 || y === 10 && z === 2 ? 0 : y < 5 ? 2 : z === -1 ? 7 : 1) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 1.5, 2.5, 0], vox: [...kutu(...yan(s, 1, 2), 1, 1, -1, 1, 1), ...kutu(...yan(s, 1, 3), 0, 0, -4, 1, (x, y, z) => A(x) === 3 && z > -2 || z === -4 && A(x) === 2 ? 0 : 5)] })),
    kuy1: { ust: 'govde', pivot: [0, 3, 3], vox: kutu(-1, 1, 2, 3, 4, 5, (x, y, z) => x && z === 5 ? 0 : 2) },
  }, goz: [[-1, 14, -2], [1, 14, -2]],
});
