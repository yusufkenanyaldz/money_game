import { tavsan, geyik, baykus, kaplan, ayi, ejder, degirmen, kule, kapi, kulube, dev } from './modeller2.js';
// Hayvanlar: her küp [x, y, z, renk no]. Ön taraf -z, ayak tabanı y = 0. Parçalar eklemlidir (ust = bağlı olduğu parça).
export const kutu = (x0, x1, y0, y1, z0, z1, r) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof r === 'function' ? r(x, y, z) : r; if (c) L.push([x, y, z, c]); } return L; };
export const ikiz = (ad, f) => ({ [ad + 'L']: f(-1), [ad + 'R']: f(1) });
export const yan = (s, a, b) => s < 0 ? [-b, -a] : [a, b];

const tilki = () => ({
  ad: 'Tilki', guc: 'Kuyruğu boyaları kendine çeker', fiyat: 0, can: 3, zip: 8.8, ozel: 'cek', yuru: 'dort',
  renk: ['#e0702a', '#a4522a', '#f3e6d0', '#35261f', '#e8b23c'],
  parca: {
    govde: { pivot: [0, 6.5, 1], vox: [
      ...kutu(-2, 2, 5, 9, -4, 5, (x, y, z) => (Math.abs(x) === 2 && (y === 9 || y === 5)) ? 0 : y === 9 || (y === 8 && Math.abs(x) < 2) ? 2 : y === 5 ? 3 : 1),
      ...kutu(-1, 1, 6, 10, -5, -5, (x, y) => y < 8 ? 3 : y > 9 ? 2 : 1), ...kutu(-1, 1, 8, 11, -6, -6, (x, y) => y < 9 ? 3 : 1)] },
    kafa: { ust: 'govde', pivot: [0, 10, -6], vox: [
      ...kutu(-2, 2, 10, 13, -10, -7, (x, y, z) => y === 13 && Math.abs(x) === 2 ? 0 : z === -10 && y === 12 && Math.abs(x) === 2 ? 5 : y === 10 || (Math.abs(x) === 2 && y === 11) ? 3 : 1),
      ...kutu(-1, 1, 10, 11, -13, -11, (x, y, z) => z === -13 ? (x ? 0 : y === 11 ? 4 : 3) : y === 10 ? 3 : 1)] },
    ...ikiz('kulak', s => ({ ust: 'kafa', pivot: [s * 1.5, 13, -8], vox: [...kutu(...yan(s, 1, 2), 13, 14, -8, -7, (x, y, z) => y === 13 && Math.abs(x) === 1 ? 1 : z === -8 && y === 14 && Math.abs(x) === 1 ? 3 : 1), ...kutu(s * 2, s * 2, 15, 15, -8, -7, 4), ...kutu(s * 2, s * 2, 16, 16, -7, -7, 4)] })),
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 1.5, 5.5, -2.5], vox: kutu(...yan(s, 1, 2), 3, 4, -3, -2, 1) })),
    ...ikiz('onA', s => ({ ust: 'on' + (s < 0 ? 'L' : 'R'), pivot: [s * 1.5, 2.5, -2.5], vox: [...kutu(...yan(s, 1, 2), 0, 2, -3, -2, 4), ...kutu(...yan(s, 1, 2), 0, 0, -4, -4, 4)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 1.5, 6, 3.5], vox: kutu(...yan(s, 1, 2), 3, 4, 2, 4, (x, y, z) => y === 3 && z === 2 ? 0 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + (s < 0 ? 'L' : 'R'), pivot: [s * 1.5, 2.5, 3.5], vox: [...kutu(...yan(s, 1, 2), 0, 2, 3, 4, 4), ...kutu(...yan(s, 1, 2), 0, 0, 2, 2, 4)] })),
    kuy1: { ust: 'govde', pivot: [0, 8, 5.5], vox: kutu(-1, 1, 7, 9, 6, 8, (x, y, z) => z === 6 && Math.abs(x) === 1 && y !== 8 ? 0 : y === 9 ? 2 : 1) },
    kuy2: { ust: 'kuy1', pivot: [0, 8.5, 8.5], vox: [...kutu(-2, 2, 7, 11, 9, 12, (x, y) => Math.abs(x) === 2 && (y === 7 || y === 11) ? 0 : y === 11 ? 2 : 1), ...kutu(-1, 1, 8, 11, 13, 14, 3), ...kutu(0, 0, 9, 10, 15, 15, 3)] },
  },
  goz: [[-2, 12, -10], [2, 12, -10]],
});

const kurbaga = () => ({
  ad: 'Kurbağa', guc: 'Kayaların bile üstünden atlar', fiyat: 800, can: 3, zip: 11.4, ozel: 'zipla', yuru: 'hop',
  renk: ['#4f9a3d', '#23582f', '#e6dfa8', '#211d18', '#e2912a'],
  parca: {
    govde: { pivot: [0, 3, 2], vox: kutu(-3, 3, 1, 5, -3, 5, (x, y, z) => { const a = Math.abs(x); if (y === 1 && (a === 3 || z > 4)) return 0; if (y === 5 && (a === 3 || z > 2)) return 0; if (z === 5 && (a > 1 || y > 3)) return 0; if (y === 1) return 3; if (a === 3 && y < 3) return 3; return (a === 2 && y > 3) || (y > 3 && !a && z % 3 === 0) ? 2 : 1; }) },
    kafa: { ust: 'govde', pivot: [0, 3, -3], vox: [...kutu(-3, 3, 2, 5, -7, -4, (x, y, z) => { const a = Math.abs(x); if (z === -7 && (a === 3 || y === 5)) return 0; return y === 2 ? 3 : y === 3 && (z === -7 || (a === 3 && z < -4)) ? 2 : 1; }),
      ...[-1, 1].flatMap(s => kutu(...yan(s, 2, 3), 6, 7, -6, -4, (x, y, z) => Math.abs(x) === 3 && y === 6 && z === -5 ? 4 : z === -6 && y === 6 ? 5 : y === 7 && (z === -6 || Math.abs(x) === 3) ? 0 : 1))] },
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 3.5, 3, -2.5], vox: [...kutu(...yan(s, 3, 4), 1, 2, -3, -2, (x, y) => y === 2 && Math.abs(x) === 3 ? 0 : 1), ...kutu(...yan(s, 3, 5), 0, 0, -4, -2, 5)] })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 4, 3, 4], vox: kutu(...yan(s, 4, 5), 1, 4, 0, 5, (x, y, z) => (y === 4 && (z < 2 || Math.abs(x) === 5)) || (y === 1 && z < 1) ? 0 : (z + y) % 4 === 0 ? 2 : 1) })),
    ...ikiz('arkA', s => ({ ust: 'ark' + (s < 0 ? 'L' : 'R'), pivot: [s * 4.5, 1, 4.5], vox: [...kutu(...yan(s, 4, 5), 0, 0, -1, 5, 1), ...kutu(...yan(s, 4, 6), 0, 0, -3, -2, 5)] })),
  },
  goz: [[-3, 6, -6], [-2, 6, -6], [2, 6, -6], [3, 6, -6]],
});

const kaplumbaga = () => ({
  ad: 'Kaplumbağa', guc: 'Kabuğuna girince kütükleri kırar', fiyat: 1200, can: 4, zip: 8.6, ozel: 'kabuk', yuru: 'dort',
  renk: ['#7d8f3f', '#4c5b2c', '#5d3b26', '#b98549', '#1f1a16'],
  parca: {
    govde: { pivot: [0, 4, 0], vox: kutu(-5, 5, 2, 8, -6, 6, (x, y, z) => { const e = (x / 5.4) ** 2 + (z / 6.4) ** 2; if (y === 2) return e < .8 ? 4 : 0; if (y === 3) return e < 1.05 ? 2 : 0; if (e + ((y - 3) / 5.6) ** 2 > 1.02) return 0; const c = (((z + 9) % 4) === 0) || (((x + 10 + (Math.floor((z + 9) / 4) % 2 ? 2 : 0)) % 4) === 0); return c ? 3 : 4; }) },
    kafa: { ust: 'govde', pivot: [0, 4, -5], vox: [...kutu(-1, 1, 3, 4, -7, -6, 1), ...kutu(-1, 1, 3, 6, -10, -8, (x, y, z) => z === -10 && y === 5 && x ? 5 : z === -10 && y === 3 ? 0 : y === 6 && !x ? 2 : 1)] },
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 4, 2.5, -4], vox: kutu(...yan(s, 4, 6), 0, 2, -5, -3, (x, y) => Math.abs(x) === 6 && y === 2 ? 0 : y ? 1 : 2) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 4, 2.5, 4], vox: kutu(...yan(s, 4, 6), 0, 2, 3, 5, (x, y) => Math.abs(x) === 6 && y === 2 ? 0 : y ? 1 : 2) })),
    kuy1: { ust: 'govde', pivot: [0, 3, 6], vox: kutu(0, 0, 3, 3, 7, 8, 1) },
  },
  goz: [[-1, 5, -10], [1, 5, -10]],
});

// küpleri düz listeye çevirir, aynı yere iki küp koymaz, görünen (boyanacak) olanları işaretler
export function hazirla(m, yeni = null) { // yeni: boyanacak küpleri seçer, ötekiler boyalı sayılır
  const dolu = new Map(), kup = [], ad = Object.keys(m.parca);
  ad.forEach((a, p) => { for (const [x, y, z, c] of m.parca[a].vox) { const k = x + ',' + y + ',' + z; if (dolu.has(k)) continue; dolu.set(k, kup.length); kup.push({ x, y, z, c, p, boya: false, acik: false }); } });
  const bos = (x, y, z) => !dolu.has(x + ',' + y + ',' + z);
  // bakış yönleri: kameranın gidebildiği yerler. Hiçbirinden görünmeyen küp boyatılmaz, sonunda kendisi boyanır
  const yon = []; for (let a = 0; a < 16; a++) for (const e of [-1.3, -.75, -.12, .25, .7, 1.2]) yon.push([Math.sin(a * Math.PI / 8) * Math.cos(e), Math.sin(e), Math.cos(a * Math.PI / 8) * Math.cos(e)]);
  const gorur = (q, d) => { let x = q.x, y = q.y, z = q.z; for (let t = .55; t < 30; t += .3) { const a = Math.round(q.x + d[0] * t), b = Math.round(q.y + d[1] * t), c = Math.round(q.z + d[2] * t); if ((a !== x || b !== y || c !== z) && !(a === q.x && b === q.y && c === q.z)) { x = a; y = b; z = c; if (!bos(a, b, c)) return false; } } return true; };
  // parmakla dokunulabilir mi: bakana dönük açık bir yüzü var mı ve o yüzün önü boş mu
  const yuzu = (q, d) => { for (let a = 0; a < 3; a++) { if (Math.abs(d[a]) < .22) continue; const s = Math.sign(d[a]), n = [q.x, q.y, q.z]; n[a] += s; if (!bos(...n)) continue; const o = [q.x, q.y, q.z]; o[a] += s * .52; let ok = true; for (let t = .1; t < 34 && ok; t += .3) ok = bos(...o.map((v, k) => Math.round(v + d[k] * t))); if (ok) return true; } return false; };
  for (const q of kup) { if (yeni && !yeni(q)) continue; let n = 0; for (const d of yon) if (gorur(q, d) && ++n > 10) break; q.acik = n > 10; }
  let e = [99, 99, 99, -99, -99, -99]; for (const q of kup) e = [Math.min(e[0], q.x), Math.min(e[1], q.y), Math.min(e[2], q.z), Math.max(e[3], q.x), Math.max(e[4], q.y), Math.max(e[5], q.z)];
  return { ...m, adlar: ad, kup, dolu, kenar: e, gorur, yuzu, say: m.renk.map((_, i) => kup.filter(q => q.acik && q.c === i + 1).length) };
}
// sıra kayıtta kullanılır: yeni hayvan yalnız sona eklenir
import { kurt, fil, penguen } from './modeller3.js'; import { tonla } from './tonlar.js';
export const HAYVAN = [tilki, kurbaga, kaplumbaga, tavsan, geyik, baykus, kaplan, ayi, ejder, kurt, fil, penguen].map(f => hazirla(tonla(f())));
export const YAPI = [degirmen, kule, kapi, kulube].map(f => hazirla(tonla(f()))), TUM = [...HAYVAN, ...YAPI], DEV = hazirla(dev());
