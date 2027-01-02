// Şehre taşınan hayvanlar: mektuplaşan müşteriler. Koordinatlar ve kurallar modeller.js ile aynı
import { kutu, ikiz, yan } from './modeller.js';
const A = Math.abs, LR = s => s < 0 ? 'L' : 'R', r = (x, y, z) => ((x * 73 + y * 179 + z * 283) % 17 + 17) % 17;
// yelenin yarıçapı: öne ve arkaya doğru daralır, kenarı tutam tutamdır
const YM = [0, 11.5], yeleR = (x, y, z) => { const a = Math.atan2(y - YM[1], x); return [5.5, 6.3, 6.5, 5.8, 4.6][z + 7] + Math.sin(a * 9 + z * 1.9) * .42; }, yeleU = (x, y, z) => Math.hypot(x * .97, y - YM[1]) / yeleR(x, y, z);
// 1 altın tüy, 2 koyu yele, 3 krem, 4 burun ve pençe, 5 kehribar göz, 6 yelenin ortası, 7 açık sırt, 8 yüzün çevresindeki kızıl yele
export const aslan = () => {
  const G = {
    govde: { pivot: [0, 7, 1], vox: kutu(-3, 3, 5, 11, -5, 6, (x, y, z) => { const a = A(x), ust = z < -1 ? 11 : 10, alt = z > 1 && z < 5 ? 6 : 5; if (y > ust || y < alt || a === 3 && (y === alt || y === ust)) return 0; return y === alt ? 3 : y === ust ? 7 : r(x, y, z) < 2 && y > 7 ? 7 : 1; }) },
    kafa: { ust: 'govde', pivot: [0, 11, -5], vox: [...kutu(-3, 3, 9, 14, -10, -6, (x, y, z) => { const a = A(x); if (a === 3 && (y === 9 || y === 14)) return 0; if (z === -10 && a === 2 && y === 12) return 5; if (y === 9) return 3; if (z === -10 && a === 2 && y === 11) return 3; return y === 14 || z === -10 && !a && y > 11 ? 7 : 1; }),
      ...kutu(-1, 1, 9, 11, -12, -11, (x, y, z) => y === 11 ? (z === -12 ? (x ? 7 : 4) : 7) : y === 9 && x && z === -12 ? 0 : 3), ...kutu(-2, 2, 10, 10, -11, -11, x => A(x) === 2 ? 3 : 0), ...kutu(-1, 1, 8, 8, -11, -10, (x, y, z) => x && z === -11 ? 0 : 3)] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 3, 14.5, -7.5], vox: kutu(...yan(s, 2, 4), 15, 16, -8, -7, (x, y, z) => y === 16 && A(x) !== 3 ? 0 : z === -8 && A(x) === 3 && y === 15 ? 3 : 1) })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 2, 6, -3.5], vox: kutu(...yan(s, 1, 3), 3, 4, -5, -3, 1) })),
    ...ikiz('onA', s => ({ ust: 'on' + LR(s), pivot: [s * 2, 2.5, -3.5], vox: [...kutu(...yan(s, 1, 3), 0, 2, -5, -3, (x, y) => y === 0 ? 3 : 1), ...kutu(...yan(s, 1, 3), 0, 1, -6, -6, (x, y) => y ? (A(x) === 2 ? 1 : 0) : A(x) === 2 ? 4 : 3)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 2, 6.5, 4.5], vox: kutu(...yan(s, 1, 3), 3, 5, 3, 6, (x, y, z) => y === 3 && z === 3 || y === 5 && (z < 5 || A(x) < 3) ? 0 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + LR(s), pivot: [s * 2, 2.5, 5], vox: [...kutu(...yan(s, 1, 3), 0, 2, 4, 6, (x, y) => y === 0 ? 3 : 1), ...kutu(...yan(s, 1, 3), 0, 0, 3, 3, x => A(x) === 2 ? 3 : 7)] })),
    kuy1: { ust: 'govde', pivot: [0, 9, 6.5], vox: kutu(0, 0, 9, 9, 7, 11, (x, y, z) => z % 3 ? 1 : 7) },
    kuy2: { ust: 'kuy1', pivot: [0, 9, 11.5], vox: [...kutu(0, 0, 9, 9, 12, 13, 1), ...kutu(-1, 1, 8, 10, 14, 17, (x, y, z) => A(x) + A(y - 9) > (z === 14 || z === 17 ? 0 : z === 15 ? 2 : 1) ? 0 : z > 15 ? 2 : 6)] },
  };
  const dolu = new Set(Object.values(G).flatMap(p => p.vox.map(q => q.slice(0, 3).join())));
  G.yele = { ust: 'kafa', pivot: [0, 11.5, -6], vox: kutu(-7, 7, 5, 18, -7, -3, (x, y, z) => { if (dolu.has([x, y, z].join())) return 0; const u = yeleU(x, y, z); if (u > 1 || y < 6 && A(x) > 2) return 0; /* içi boş kalmasın ama yüzün önünü kapatmasın */ return u > .87 ? 2 : u > .72 || z > -5 && u > .6 ? 6 : 8; }) };
  return { ad: 'Aslan', guc: 'Çarpınca kükrer, önündeki engeller devrilir', fiyat: 0, sehir: 1, can: 3, zip: 8.9, ozel: 'kukre', yuru: 'dort', renk: ['#d9a552', '#6a3416', '#f5e4c0', '#2b1a14', '#f4c812', '#a3561f', '#ecc47c', '#d0792a'], parca: G, goz: [[-2, 12, -10], [2, 12, -10]] };
};
// yaşına göre yele: yavruda hiç yok, gençte yalnız yüzün çevresinde kısa bir tutam (buyu.js sorar)
export const aslanYas = (y, a, x, yy, z) => a !== 'yele' || y > 2 || y === 2 && z < -4 && yeleU(x, yy, z) < .78;
