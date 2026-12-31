// Sonradan gelen hayvanlar, bölge yapıları ve gri dev. Biçim modeller.js ile aynı: [x, y, z, renk no], ön -z.
import { kutu, ikiz, yan } from './modeller.js';
const A = Math.abs, el = (s, a, b) => kutu(...yan(s, 1, 2), 0, 0, a, b, 4), LR = s => s < 0 ? 'L' : 'R', r = (x, y, z) => ((x * 73 + y * 179 + z * 283) % 17 + 17) % 17;

export const tavsan = () => ({
  ad: 'Tavşan', guc: 'Havadayken bir kez daha zıplar', fiyat: 16000, fiyatE: 3000, can: 3, zip: 8.8, ozel: 'cift', yuru: 'hop', renk: ['#9d8469', '#75604c', '#f6e6d8', '#2a2020', '#d09086'],
  parca: {
    govde: { pivot: [0, 4, 2], vox: [...kutu(-2, 2, 2, 7, -3, 4, (x, y, z) => A(x) === 2 && (y === 2 || y === 7 || z === 4) ? 0 : y === 2 || (z === -3 && y < 5) ? 3 : y === 7 ? 2 : 1), ...kutu(-1, 1, 8, 8, 0, 3, 2)] },
    kafa: { ust: 'govde', pivot: [0, 7, -3], vox: [...kutu(-2, 2, 6, 10, -7, -4, (x, y, z) => A(x) === 2 && (y === 6 || y === 10) ? 0 : A(x) === 2 && y === 9 && z === -6 ? 4 : y < 8 && z < -5 ? 3 : y === 10 ? 2 : 1), ...kutu(-1, 1, 6, 8, -8, -8, (x, y) => y === 8 ? (x ? 0 : 5) : 3)] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 1.5, 11, -5], vox: kutu(...yan(s, 1, 2), 11, 17, -5, -4, (x, y, z) => y === 17 && A(x) === 2 ? 0 : z === -5 && y > 11 && y < 16 && A(x) === 1 ? 5 : y > 15 ? 2 : 1) })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 1.5, 3, -2.5], vox: kutu(...yan(s, 1, 2), 0, 1, -4, -3, (x, y, z) => y === 1 && z === -4 ? 0 : y ? 1 : 3) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 3, 4, 3], vox: kutu(...yan(s, 3, 4), 1, 5, 0, 4, (x, y, z) => (y === 5 && (z === 0 || A(x) === 4)) || (y === 1 && z === 0) ? 0 : (y + z) % 4 ? 1 : 2) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + LR(s), pivot: [s * 3.5, 1, 4], vox: kutu(...yan(s, 3, 4), 0, 0, -3, 4, 3) })),
    kuy1: { ust: 'govde', pivot: [0, 5, 4.5], vox: kutu(-1, 1, 4, 6, 5, 6, 3) },
  }, goz: [[-2, 9, -6], [2, 9, -6]],
});

export const geyik = () => ({
  ad: 'Geyik', guc: 'Boynuzuyla dalları kırıp geçer', fiyat: 200, fiyatE: 200, can: 3, zip: 9.4, ozel: 'boynuz', yuru: 'dort', renk: ['#9a6238', '#6b4128', '#ecdcbb', '#241a18', '#cbb084'],
  parca: {
    govde: { pivot: [0, 10, 0], vox: [...kutu(-2, 2, 8, 12, -5, 6, (x, y, z) => A(x) === 2 && (y === 8 || y === 12) ? 0 : y === 8 ? 3 : y === 12 ? 2 : A(x) === 2 && y === 11 && (z + 9) % 3 === 0 ? 3 : 1), ...kutu(-1, 1, 11, 15, -8, -6, (x, y, z) => z > -7 && y > 14 ? 0 : z === -8 && y < 12 ? 0 : z === -8 ? 3 : 1)] },
    kafa: { ust: 'govde', pivot: [0, 15, -7], vox: [...kutu(-1, 1, 16, 19, -10, -7, (x, y, z) => y === 18 && x && z === -10 ? 4 : y === 19 ? 2 : 1), ...kutu(-1, 1, 16, 17, -13, -11, (x, y, z) => z === -13 ? (x ? 0 : y === 17 ? 4 : 3) : y === 16 ? 3 : 1),
      ...[-1, 1].flatMap(s => [[1, 20, -8], [2, 21, -8], [2, 22, -8], [3, 23, -8], [3, 24, -8], [4, 25, -8], [4, 26, -8], [4, 27, -7], [3, 22, -9], [3, 22, -10], [3, 23, -11], [4, 24, -9], [5, 24, -10], [5, 25, -10], [5, 26, -7], [6, 27, -7]].map(([x, y, z]) => [x * s, y, z, 5]))] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s, 18, -7], vox: [...kutu(...yan(s, 2, 3), 18, 18, -7, -7, 1), [s * 4, 18, -7, 2]] })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 1.5, 9, -3.5], vox: kutu(...yan(s, 1, 2), 5, 7, -4, -3, 1) })),
    ...ikiz('onA', s => ({ ust: 'on' + LR(s), pivot: [s * 1.5, 4.5, -3.5], vox: kutu(...yan(s, 1, 2), 0, 4, -4, -3, (x, y, z) => y === 0 ? 4 : z === -3 && y > 1 ? 0 : y < 3 ? 2 : 1) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 1.5, 9.5, 4.5], vox: kutu(...yan(s, 1, 2), 5, 7, 3, 5, (x, y, z) => y === 5 && z === 3 ? 0 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + LR(s), pivot: [s * 1.5, 4.5, 4.5], vox: kutu(...yan(s, 1, 2), 0, 4, 4, 5, (x, y, z) => y === 0 ? 4 : z === 4 && y > 1 ? 0 : y < 3 ? 2 : 1) })),
    kuy1: { ust: 'govde', pivot: [0, 11, 6.5], vox: kutu(-1, 1, 9, 11, 7, 7, (x, y) => y === 11 ? 2 : 3) },
  }, goz: [[-1, 18, -10], [1, 18, -10]],
});

export const baykus = () => ({
  ad: 'Baykuş', guc: 'Zıplayınca süzülür, uzun süre havada kalır', fiyat: 800, fiyatE: 500, can: 3, zip: 9.2, ozel: 'suz', yuru: 'iki', renk: ['#8a6648', '#54392a', '#e8d6b0', '#2b2320', '#e9a531'],
  parca: {
    govde: { pivot: [0, 5, 0], vox: kutu(-3, 3, 2, 9, -2, 3, (x, y, z) => { const a = A(x); if (a === 3 && (z === 3 || z === -2 || y === 2)) return 0; if (y === 2 && (z === 3 || z === -2)) return 0; return z === -2 ? (y % 2 ? 3 : (x + y / 2) % 2 ? 2 : 3) : (y + z) % 3 === 0 ? 2 : 1; }) },
    kafa: { ust: 'govde', pivot: [0, 9.5, 0], vox: [...kutu(-3, 3, 10, 14, -3, 2, (x, y, z) => { const a = A(x); if (a === 3 && (y === 14 || z === 2 || z === -3)) return 0; if (z === -3) return y === 12 && a === 2 ? 5 : y === 12 && a === 1 ? 4 : y === 14 ? 2 : !x ? 2 : 3; return (x + y + z + 20) % 3 ? 1 : 2; }), ...kutu(0, 0, 10, 11, -4, -4, 4), ...[-1, 1].flatMap(s => [[3 * s, 14, -1, 2], [3 * s, 15, -1, 2], [2 * s, 15, -2, 2]])] },
    ...ikiz('kanat', s => ({ ust: 'govde', pivot: [s * 3.5, 9, 0], vox: kutu(...yan(s, 4, 4), 1, 9, -1, 5, (x, y, z) => z > 3 && y > 12 - z * 2 + 2 ? 0 : y < 4 && z < 4 - y ? 0 : y === 9 && (z < 0 || z > 2) ? 0 : (y + 1) % 3 === 0 ? 3 : y < 5 ? 2 : 1) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 1.5, 2.5, 0], vox: [...kutu(...yan(s, 1, 2), 0, 1, 0, 1, (x, y) => y ? 3 : 5), ...kutu(...yan(s, 1, 2), 0, 0, -2, -1, 5)] })),
    kuy1: { ust: 'govde', pivot: [0, 4, 3.5], vox: kutu(-1, 1, 1, 4, 4, 5, (x, y, z) => y - 1 > 5 - z + 2 ? 0 : y % 2 ? 2 : 1) },
  }, goz: [[-2, 12, -3], [2, 12, -3]],
});

export const kaplan = () => ({
  ad: 'Kaplan', guc: 'Renk çubuğu iki kat hızlı dolar', fiyat: 11000, fiyatE: 2400, can: 3, zip: 9, ozel: 'av', yuru: 'dort', renk: ['#d9792a', '#a24f1c', '#f2e6d3', '#221a1a', '#b9c24a'],
  parca: {
    govde: { pivot: [0, 7, 1], vox: kutu(-3, 3, 5, 10, -5, 6, (x, y, z) => { const a = A(x); if (a === 3 && (y === 5 || y === 10)) return 0; return y === 5 ? 3 : (z + 20) % 3 === 0 && y > 6 && (a + y) % 5 ? 4 : y === 10 ? 2 : 1; }) },
    kafa: { ust: 'govde', pivot: [0, 10, -5], vox: [...kutu(-3, 3, 8, 13, -10, -6, (x, y, z) => { const a = A(x); if (a === 3 && (y === 8 || y === 13)) return 0; if (z === -10 && a === 2 && y === 11) return 5; if (y === 8 || (a === 3 && y < 11 && z < -7)) return 3; if (z === -10 && y === 12 && a === 2) return 3; return (y > 11 && (a === 0 || a === 2) && z % 2) || (a === 3 && y > 10 && z % 2) ? 4 : y === 13 ? 2 : 1; }), ...kutu(-1, 1, 8, 10, -12, -11, (x, y, z) => y === 10 ? (z === -12 ? (x ? 0 : 4) : 1) : 3)] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 2.5, 13, -7.5], vox: kutu(...yan(s, 2, 3), 13, 15, -8, -7, (x, y, z) => y === 15 && A(x) === 2 ? 0 : z === -8 && y === 14 ? 3 : 4) })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 2, 6, -3.5], vox: kutu(...yan(s, 1, 3), 3, 4, -5, -3, (x, y) => y === 4 && A(x) === 3 ? 4 : 1) })),
    ...ikiz('onA', s => ({ ust: 'on' + LR(s), pivot: [s * 2, 2.5, -3.5], vox: [...kutu(...yan(s, 1, 3), 0, 2, -5, -3, (x, y) => y === 0 ? 3 : y === 2 ? 4 : 1), ...kutu(...yan(s, 1, 3), 0, 0, -6, -6, 3)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 2, 6.5, 4.5], vox: kutu(...yan(s, 1, 3), 3, 4, 3, 6, (x, y, z) => y === 3 && z === 3 ? 0 : y === 4 && z % 2 ? 4 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + LR(s), pivot: [s * 2, 2.5, 5], vox: [...kutu(...yan(s, 1, 3), 0, 2, 4, 6, (x, y) => y === 0 ? 3 : y === 2 ? 4 : 1), ...kutu(...yan(s, 1, 3), 0, 0, 3, 3, 3)] })),
    kuy1: { ust: 'govde', pivot: [0, 9, 6.5], vox: kutu(0, 1, 8, 9, 7, 10, (x, y, z) => z % 2 ? 1 : 4) },
    kuy2: { ust: 'kuy1', pivot: [0, 9, 10.5], vox: kutu(0, 1, 9, 10, 11, 16, (x, y, z) => z > 14 || z % 2 === 0 ? 4 : 1) },
  }, goz: [[-2, 11, -10], [2, 11, -10]],
});

export const ayi = () => ({
  ad: 'Ayı', guc: 'On saniyede bir kayayı kırıp geçer', fiyat: 23000, fiyatE: 3800, can: 5, zip: 8.5, ozel: 'guc', yuru: 'dort', renk: ['#6d4a34', '#46302a', '#cc9a64', '#1e1716'],
  parca: {
    govde: { pivot: [0, 8, 1], vox: kutu(-4, 4, 4, 12, -6, 6, (x, y, z) => (x / 4.7) ** 2 + ((y - 7.5) / 5.1) ** 2 + (z / 7) ** 4 > 1.02 ? 0 : y > 10 || (z > -2 && z < 2 && y > 9) ? 2 : r(x, y, z) < 2 ? 2 : 1) },
    kafa: { ust: 'govde', pivot: [0, 10, -5], vox: [...kutu(-3, 3, 8, 13, -11, -7, (x, y, z) => { const a = A(x); if (a === 3 && (y === 8 || y === 13 || z === -11)) return 0; return z === -11 && a === 2 && y === 11 ? 4 : y === 13 ? 2 : 1; }), ...kutu(-1, 1, 8, 10, -13, -12, (x, y, z) => y === 10 && z === -13 ? (x ? 0 : 4) : 3)] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 2.5, 13, -8.5], vox: kutu(...yan(s, 2, 4), 13, 14, -9, -8, (x, y, z) => y === 14 && A(x) === 4 ? 0 : z === -9 && A(x) === 3 ? 3 : 2) })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 3, 5, -4], vox: [...kutu(...yan(s, 2, 4), 0, 5, -6, -3, (x, y, z) => y < 2 ? 2 : 1), ...kutu(...yan(s, 2, 4), 0, 0, -7, -7, (x) => A(x) === 3 ? 4 : 3)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 3, 5, 4], vox: [...kutu(...yan(s, 2, 4), 0, 5, 3, 6, (x, y, z) => y < 2 ? 2 : 1), ...kutu(...yan(s, 2, 4), 0, 0, 2, 2, (x) => A(x) === 3 ? 4 : 3)] })),
    kuy1: { ust: 'govde', pivot: [0, 9, 6.5], vox: kutu(-1, 1, 8, 9, 7, 7, 2) },
  }, goz: [[-2, 11, -11], [2, 11, -11]],
});

export const ejder = () => ({
  ad: 'Ejderha', guc: 'Süzülür, renk patlaması uzun sürer', fiyat: 0, macera: 1, can: 4, zip: 9.6, ozel: 'ejder', yuru: 'dort', renk: ['#496f74', '#334650', '#d9c9a3', '#b8452f', '#f0b43a'],
  parca: {
    govde: { pivot: [0, 7, 1], vox: [...kutu(-2, 2, 5, 10, -5, 6, (x, y, z) => { const a = A(x); if (a === 2 && (y === 5 || y === 10)) return 0; return y === 5 ? 3 : y === 10 ? 2 : r(x, y, z) < 3 ? 2 : 1; }), ...kutu(0, 0, 11, 11, -4, 6, (x, y, z) => z % 2 ? 0 : 4), ...kutu(-1, 1, 9, 14, -8, -6, (x, y, z) => y < 11 && z === -8 ? 0 : z === -8 ? 3 : z === -6 && !x && y % 2 ? 4 : 1)] },
    kafa: { ust: 'govde', pivot: [0, 14, -7], vox: [...kutu(-2, 2, 14, 17, -11, -7, (x, y, z) => { const a = A(x); if (a === 2 && y === 17) return 0; return a === 2 && y === 16 && z === -10 ? 5 : y === 14 ? 3 : y === 17 ? 2 : 1; }), ...kutu(-1, 1, 14, 15, -14, -12, (x, y, z) => y === 14 ? 3 : z === -14 && x ? 2 : 1), ...[-1, 1].flatMap(s => [[2 * s, 17, -7, 4], [2 * s, 18, -6, 4], [2 * s, 19, -5, 4], [2 * s, 20, -5, 4], [3 * s, 15, -7, 4], [3 * s, 15, -6, 4]])] },
    ...ikiz('kanat', s => ({ ust: 'govde', pivot: [s * 2, 10, -2], vox: [...kutu(...yan(s, 2, 11), 11, 11, -3, 6, (x, y, z) => { const a = A(x), u = 6 - (a > 8 ? (a - 8) * 2 : 0) - ((a % 3) ? 0 : -1); return z > u || (z === u && a % 3) ? 0 : z === -3 || a === 5 || a === 8 ? 2 : 4; })] })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 1.5, 5.5, -2.5], vox: kutu(...yan(s, 1, 2), 3, 4, -4, -2, 1) })),
    ...ikiz('onA', s => ({ ust: 'on' + LR(s), pivot: [s * 1.5, 2.5, -3], vox: [...kutu(...yan(s, 1, 2), 0, 2, -4, -3, 2), ...kutu(...yan(s, 1, 2), 0, 0, -5, -5, 3)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 1.5, 6, 4], vox: kutu(...yan(s, 1, 2), 3, 5, 2, 5, (x, y, z) => y === 3 && z === 2 ? 0 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + LR(s), pivot: [s * 1.5, 2.5, 4], vox: [...kutu(...yan(s, 1, 2), 0, 2, 3, 4, 2), ...kutu(...yan(s, 1, 2), 0, 0, 2, 2, 3)] })),
    kuy1: { ust: 'govde', pivot: [0, 8, 6.5], vox: [...kutu(-1, 1, 6, 8, 7, 11, (x, y, z) => y === 6 ? 3 : r(x, y, z) < 4 ? 2 : 1), ...kutu(0, 0, 9, 9, 7, 11, (x, y, z) => z % 2 ? 0 : 4)] },
    kuy2: { ust: 'kuy1', pivot: [0, 7, 11.5], vox: [...kutu(0, 0, 6, 7, 12, 17, (x, y) => y === 6 ? 3 : 1), ...kutu(-2, 2, 7, 7, 18, 20, (x, y, z) => A(x) > 20 - z ? 0 : 4)] },
  }, goz: [[-2, 16, -10], [2, 16, -10]],
});

// ---- bölge yapıları: boyanınca dünyada durur ve koşulara kalıcı fayda verir. faz: dünyada küp boyu, dönen: kendi ekseninde dönen parça
export const degirmen = () => ({
  ad: 'Değirmen', yapi: 1, ya: 'Değirmeni', guc: 'Koşularda yüzde 20 fazla boya kazandırır', fayda: 'boya', renk: ['#8f8378', '#7a3a2a', '#deceba', '#5b4030', '#faf4e2'],
  parca: {
    govde: { pivot: [0, 0, 0], vox: [...kutu(-5, 5, 0, 12, -5, 5, (x, y, z) => { const q = 5.4 - y * .16, h = Math.hypot(x, z); if (h > q || (h < q - 1.7 && y && y < 12)) return 0; if (z < -3 && A(x) < 2 && y < 5) return 4; if (y === 8 && !x) return 4; return y < 4 ? 1 : 3; }), ...kutu(-5, 5, 13, 17, -5, 5, (x, y, z) => { const q = 4.6 - (y - 13) * .95, h = Math.hypot(x, z); return h > q ? 0 : 2; }), ...kutu(0, 0, 11, 11, -6, -5, 4)] },
    kafa: { pivot: [0, 11, -7], vox: [[0, 11, -7, 4], ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(k => [[k, 11, 0, 1], [-k, 11, 0, -1], [0, 11 + k, 1, 0], [0, 11 - k, -1, 0]].flatMap(([x, y, a, b]) => [[x, y, -7, 4], ...(k > 2 ? [1, 2].map(e => [x + a * e, y + (b ? b * e : 0), -7, 5]) : [])]))] },
  }, donen: 'kafa', goz: [],
});
export const kule = () => ({
  ad: 'Fener kulesi', yapi: 1, ya: 'Fener kulesini', guc: 'Koşulara yarı dolu renk çubuğuyla başlatır', fayda: 'cubuk', renk: ['#7f7a80', '#5e5a66', '#6b4530', '#8e3a4c', '#ffc65a'],
  parca: {
    govde: { pivot: [0, 0, 0], vox: [...kutu(-3, 3, 0, 13, -3, 3, (x, y, z) => { const m = Math.max(A(x), A(z)); if (y > 2 && m === 3 && A(x) === 3 && A(z) === 3) return 0; if (m < 2 && y) return 0; if (z === -3 && A(x) < 2 && y < 4) return 3; if (z === -3 && !x && (y === 7 || y === 10)) return 5; return r(x, y, z) < 5 ? 2 : 1; }), ...kutu(-4, 4, 14, 14, -4, 4, 3), ...kutu(-4, 4, 15, 15, -4, 4, (x, y, z) => Math.max(A(x), A(z)) === 4 && (x + z) % 2 === 0 ? 3 : 0), ...kutu(-3, 3, 15, 18, -3, 3, (x, y, z) => A(x) === 3 && A(z) === 3 ? 3 : 0), ...kutu(-1, 1, 15, 17, -1, 1, (x, y, z) => y === 17 && (x || z) ? 0 : 5), ...kutu(-4, 4, 19, 23, -4, 4, (x, y, z) => Math.max(A(x), A(z)) > 23 - y ? 0 : 4)] },
  }, goz: [],
});
export const kapi = () => ({
  ad: 'Taş kapı', yapi: 1, ya: 'Taş kapıyı', guc: 'Renk patlamasını iki saniye uzatır', fayda: 'patlama', renk: ['#9f9383', '#6f6a60', '#5f8a3c', '#c9b98f', '#d8a63a'],
  parca: {
    govde: { pivot: [0, 0, 0], vox: [...kutu(-12, 12, 0, 15, -1, 1, (x, y, z) => { const a = A(x); if (a < 9 && (y < 7 || Math.hypot(a / 9, (y - 7) / 5.2) < 1)) return 0; if (y > 13 && (a > 10 || (y === 15 && a % 2))) return y === 15 ? 0 : 3; if (!x && y > 11 && y < 14 && z) return 5; if (y === 12 && a > 9) return 4; const q = r(x, y, z); return q < 2 && y > 8 ? 3 : q < 6 ? 2 : 1; }), ...[-1, 1].flatMap(s => kutu(...yan(s, 8, 13), 0, 1, -2, 2, (x, y, z) => A(x) < 9 && y ? 0 : 2))] },
  }, goz: [],
});
export const kulube = () => ({
  ad: 'Dağ kulübesi', yapi: 1, ya: 'Dağ kulübesini', guc: 'Her koşuya bir can fazla başlatır', fayda: 'can', renk: ['#7b5236', '#4e3427', '#eeeef4', '#8a8684', '#ffc65a'],
  parca: {
    govde: { pivot: [0, 0, 0], vox: [...kutu(-6, 6, 0, 1, -5, 5, (x, y, z) => y && Math.max(A(x) - 1, A(z)) < 4 ? 0 : 4), ...kutu(-5, 5, 2, 6, -4, 4, (x, y, z) => { if (A(x) < 4 && A(z) < 3) return 0; if (z === -4 && A(x) < 2 && y < 6) return 2; if (z === -4 && A(x) === 3 && (y === 4 || y === 5)) return 5; if (A(x) === 5 && A(z) < 2 && y > 3 && y < 6) return 5; return y % 2 ? 2 : 1; }), ...kutu(-6, 6, 7, 12, -6, 6, (x, y, z) => { const u = 6 - (y - 7) - A(z); return u < 0 ? 0 : u < 1.5 ? 3 : A(x) === 5 ? 1 : A(x) === 6 ? 0 : 0; }), ...kutu(3, 4, 9, 14, 2, 3, 4)] },
  }, goz: [],
});
// ---- gri dev: macerada her bölgenin sonunda önünde koşar
export const dev = () => ({
  ad: 'Gri dev', guc: '', yuru: 'iki', renk: ['#8c6a48', '#5e7a38', '#6d5038', '#b98a4c', '#ffd070'],
  parca: {
    govde: { pivot: [0, 8, 0], vox: [...kutu(-4, 4, 7, 15, -2, 2, (x, y, z) => { if (A(x) === 4 && (y < 10 || z === -2) || (y === 7 && A(z) === 2)) return 0; const q = r(x, y, z); return y > 13 && q < 9 ? 2 : q < 5 ? 3 : 1; }), ...kutu(-5, 5, 16, 16, -1, 2, (x, y, z) => r(x, y, z) < 11 ? 2 : 0)] },
    kafa: { ust: 'govde', pivot: [0, 16, -1], vox: kutu(-2, 2, 16, 20, -5, -1, (x, y, z) => { if (A(x) === 2 && (y === 20 || (y === 16 && z === -5))) return 0; if (z === -5 && A(x) === 1 && y === 18) return 5; if (z === -5 && y === 19) return 3; return y === 20 ? 2 : r(x, y, z) < 5 ? 3 : 1; }) },
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 5.5, 14, 0], vox: kutu(...yan(s, 5, 7), 3, 15, -2, 1, (x, y, z) => { if (A(x) === 7 && (y === 15 || y === 9)) return 0; if (y > 5 && y < 9 && (z === -2 || A(x) === 7)) return 0; return y < 6 ? 3 : y > 13 ? 2 : r(x, y, z) < 5 ? 4 : 1; }) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 2.5, 7, 0], vox: kutu(...yan(s, 1, 4), 0, 6, -2, 1, (x, y, z) => A(x) === 4 && y > 4 ? 0 : y < 2 ? 3 : r(x, y, z) < 5 ? 2 : 1) })),
  }, goz: [[-1, 18, -5], [1, 18, -5]],
});
