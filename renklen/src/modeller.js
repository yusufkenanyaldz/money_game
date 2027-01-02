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
  ad: 'Kurbağa', guc: 'Kayaların üstünden atlar, çamura batmaz', fiyat: 2000, fiyatE: 800, can: 3, zip: 11.4, ozel: 'zipla', yuru: 'hop',
  renk: ['#3e9a3d', '#23582f', '#e6dfa6', '#211d18', '#e2912a'],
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
  ad: 'Kaplumbağa', guc: 'Kabuğuna girince kütükleri kırar', fiyat: 4000, fiyatE: 1200, can: 4, zip: 8.6, ozel: 'kabuk', yuru: 'dort',
  renk: ['#7c8f36', '#4c5b2c', '#5d3b26', '#b98549', '#1f1a16'],
  parca: {
    govde: { pivot: [0, 4, 0], vox: kutu(-5, 5, 2, 8, -6, 6, (x, y, z) => { const e = (x / 5.4) ** 2 + (z / 6.4) ** 2; if (y === 2) return e < .8 ? 4 : 0; if (y === 3) return e < 1.05 ? 2 : 0; if (e + ((y - 3) / 5.6) ** 2 > 1.02) return 0; const c = (((z + 9) % 4) === 0) || (((x + 10 + (Math.floor((z + 9) / 4) % 2 ? 2 : 0)) % 4) === 0); return c ? 3 : 4; }) },
    kafa: { ust: 'govde', pivot: [0, 4, -5], vox: [...kutu(-1, 1, 3, 4, -7, -6, 1), ...kutu(-1, 1, 3, 6, -10, -8, (x, y, z) => z === -10 && y === 5 && x ? 5 : z === -10 && y === 3 ? 0 : y === 6 && !x ? 2 : 1)] },
    ...ikiz('on', s => ({ ust: 'govde', pivot: [s * 4, 2.5, -4], vox: kutu(...yan(s, 4, 6), 0, 2, -5, -3, (x, y) => Math.abs(x) === 6 && y === 2 ? 0 : y ? 1 : 2) })),
    ...ikiz('ark', s => ({ ust: 'govde', pivot: [s * 4, 2.5, 4], vox: kutu(...yan(s, 4, 6), 0, 2, 3, 5, (x, y) => Math.abs(x) === 6 && y === 2 ? 0 : y ? 1 : 2) })),
    kuy1: { ust: 'govde', pivot: [0, 3, 6], vox: kutu(0, 0, 3, 3, 7, 8, 1) },
  },
  goz: [[-1, 5, -10], [1, 5, -10]],
});

// küpleri düz listeye çevirir, aynı yere iki küp koymaz, görünen (boyanacak) olanları işaretler. k: ızgaradaki yeri, goz: 1 sol 2 sağ göz (en son boyanır)
export function hazirla(m, yeni = null, hz = null) { // yeni: boyanacak küpleri seçer, ötekiler boyalı sayılır. hz: hazır küp listesi (detaylı model)
  const dolu = new Map(), kup = [], ad = Object.keys(m.parca), bol = hz?.bol || 1, of = (bol - 1) / 2, gz = new Map((m.goz || []).map(g => [g.join(), g[0] > 0 ? 2 : 1])), pr = [0, 0, 0];
  const ek = q => { const n = q.k.join(); if (dolu.has(n)) return; dolu.set(n, kup.length); kup.push(Object.assign(q, { boya: false, acik: false, goz: gz.get([q.x, q.y, q.z].map(Math.round).join()) || 0 })); };
  if (hz) hz.kup.forEach(ek); else ad.forEach((a, p) => { for (const [x, y, z, c] of m.parca[a].vox) ek({ x, y, z, c, p, k: [x, y, z] }); });
  const gzU = [0, 1, 2].map(g => { const L = kup.filter(w => w.goz === g && g); return [Math.max(...L.map(w => w.k[1])), Math.min(...L.map(w => w.k[2]))]; });
  if (hz) for (const q of kup) if (q.goz && !pr[q.goz] && q.k[1] === gzU[q.goz][0] && q.k[2] === gzU[q.goz][1]) { pr[q.goz] = 1; q.hr = '#fbf6ee'; } // gözdeki ışık
  const kg = [99999, 99999, 99999, -99999, -99999, -99999]; for (const q of kup) for (let a = 0; a < 3; a++) { kg[a] = Math.min(kg[a], q.k[a]); kg[a + 3] = Math.max(kg[a + 3], q.k[a]); }
  const [ax, ay, az] = kg, bx = kg[3] - ax + 1, by = kg[4] - ay + 1, bz = kg[5] - az + 1, G = new Uint8Array(bx * by * bz); for (const q of kup) G[((q.k[0] - ax) * by + q.k[1] - ay) * bz + q.k[2] - az] = 1;
  const ic = (x, y, z) => x >= ax && x <= kg[3] && y >= ay && y <= kg[4] && z >= az && z <= kg[5], bos = (x, y, z) => !ic(x, y, z) || !G[((x - ax) * by + y - ay) * bz + z - az];
  // bakış yönleri: kameranın gidebildiği yerler. Hiçbirinden görünmeyen küp boyatılmaz, sonunda kendisi boyanır
  const yon = []; for (let a = 0; a < 16; a++) for (const e of [-1.3, -.75, -.12, .25, .7, 1.2]) yon.push([Math.sin(a * Math.PI / 8) * Math.cos(e), Math.sin(e), Math.cos(a * Math.PI / 8) * Math.cos(e)]);
  const son = 34 * bol, R = Math.round, EY = [7, 7, 9, 8][bol] || 7; // küçük küpte eşik biraz yüksek: hemen hiçbir yerden seçilemeyen küpe sayı yazılmaz. Yükseltilince görünen küpler de numarasız kalıyor (test/sayi.cjs)
  const gorur = (q, d) => { const [X, Y, Z] = q.k; let x = X, y = Y, z = Z; for (let t = .55; t < son; t += .3) { const a = R(X + d[0] * t), b = R(Y + d[1] * t), c = R(Z + d[2] * t); if ((a !== x || b !== y || c !== z) && !(a === X && b === Y && c === Z)) { if (!ic(a, b, c)) return true; x = a; y = b; z = c; if (!bos(a, b, c)) return false; } } return true; };
  // parmakla dokunulabilir mi: bakana dönük açık bir yüzü var mı ve o yüzün önü boş mu
  const yuzu = (q, d) => { for (let a = 0; a < 3; a++) { if (Math.abs(d[a]) < .22) continue; const s = Math.sign(d[a]), n = [...q.k]; n[a] += s; if (!bos(n[0], n[1], n[2])) continue; const o = [...q.k]; o[a] += s * .52; let ok = true; for (let t = .1; t < son && ok; t += .3) { const u = R(o[0] + d[0] * t), v = R(o[1] + d[1] * t), w = R(o[2] + d[2] * t); if (!ic(u, v, w)) break; ok = bos(u, v, w); } if (ok) return true; } return false; };
  // aynı soru 96 yön için: adımlar yön başına bir kez hesaplanır, çevresi sınırla (2) kaplı ızgarada tam sayıyla yürünür (gorur ile birebir aynı sonuç)
  const sx = bx + 2, sy = by + 2, sz = bz + 2, Gk = new Uint8Array(sx * sy * sz).fill(2); for (let x = 0; x < bx; x++) for (let y = 0; y < by; y++) for (let z = 0; z < bz; z++) Gk[((x + 1) * sy + y + 1) * sz + z + 1] = G[(x * by + y) * bz + z];
  const adimL = yon.map(d => { const L = []; let x = 0, y = 0, z = 0; for (let t = .55; t < son; t += .3) { const a = R(d[0] * t), b = R(d[1] * t), c = R(d[2] * t); if ((a !== x || b !== y || c !== z) && (a || b || c)) { x = a; y = b; z = c; L.push((a * sy + b) * sz + c); } } return Int32Array.from(L); });
  for (const q of kup) { if (yeni && !yeni(q)) continue; const o = ((q.k[0] - ax + 1) * sy + q.k[1] - ay + 1) * sz + q.k[2] - az + 1; let n = 0; for (const L of adimL) { let g = 1; for (let i = 0; i < L.length; i++) { const v = Gk[o + L[i]]; if (v) { g = v === 2 ? 1 : 0; break; } } if (g && ++n > 10) break; } q.acik = (n > 1 || !!m.ufak) && [sy * sz, -sy * sz, sz, -sz, 1, -1].some(v => Gk[o + v] !== 1); if (q.acik && n < 11) { /* az yerden görünen küp: parmağın basacağı yüzü birkaç yönden açıksa elle boyanır, değilse numarasız durur ve çevresiyle dolar */ { let y = 0; for (const d of yon) if (yuzu(q, d) && ++y >= EY) break; q.acik = y >= EY; } } } // çaprazdan sızan bakış yetmez: parmağın basacağı açık bir yüzü de olmalı
  const ol = 1 / bol, kay = (bol - 1) / 2 * ol, e = [0, 1, 2].map(a => kg[a] * ol - of * ol + kay).concat([3, 4, 5].map(a => kg[a] * ol - of * ol - kay)); // kenar: kaba küp birimiyle
  const M = { ...m, adlar: ad, kup, dolu, kenar: e, kg, bol, ol, of, gorur, yuzu, no: (x, y, z) => dolu.get([x, y, z].map(v => R(v * bol + of)).join()) }; if (hz) { M.renk = hz.renk; M.tonB = hz.tonB; }
  M.say = M.renk.map((_, i) => kup.reduce((t, q) => t + (q.acik && !q.goz && q.c === i + 1), 0)); let n = 0; M.et = [0, ...M.renk.map((_, i) => M.say[i] || !(m.goz || []).length ? ++n : 0)]; // et: oyuncunun gördüğü numara, yalnız gözde olan renk numara almaz
  return M;
}
const dB = new Map(); export const detayli = i => { if (!DET[HAYVAN[i].ad]) return HAYVAN[i]; if (!dB.has(i)) dB.set(i, hazirla(HAYVAN[i], null, detayla(HAYVAN[i]))); return dB.get(i); }; // ilk görüldüğünde kurulur
// sıra kayıtta kullanılır: yeni hayvan yalnız sona eklenir
import { kurt, fil, penguen } from './modeller3.js'; import { aslan } from './modeller4.js'; import { tonla } from './tonlar.js'; import { DET, detayla } from './detay.js';
export const HAYVAN = [tilki, kurbaga, kaplumbaga, tavsan, geyik, baykus, kaplan, ayi, ejder, kurt, fil, penguen, aslan].map(f => hazirla(tonla(f())));
export const YAPI = [degirmen, kule, kapi, kulube].map(f => hazirla(tonla(f()))), TUM = [...HAYVAN, ...YAPI], DEV = hazirla(dev());
