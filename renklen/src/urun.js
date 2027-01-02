// Fırından çıkanlar. Bir ürün ilk kez pişince gri çıkar, örneğini oyuncu boyar; sonra hep o renkte çıkar (kullanıcı: aynı şeyi tekrar boyamak sıkıyor)
import { hazirla } from './modeller.js';
const A = Math.abs, kis = (v, a, b) => Math.max(a, Math.min(b, v));
const kutu = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) L.push([x, y, z, c]); } return L; };
// canlanma: kabarır, yerine oturur
const uyan = { an: [[.05, 'in', .2], [.7, 'zip'], [1, 'renk'], [1.05, 'esya']], f: (P, t) => { const u = kis(t / .8, 0, 1), s = Math.exp(-u * 4) * Math.sin(u * 14) * .18 * (1 - u), h = kis((t - .7) / .5, 0, 1), y = Math.sin(h * Math.PI) * 1.6; P.govde.scale.set(1 - s * .6, 1 + s, 1 - s * .6); return y; } };
export const URUN_MODEL = [
  // 1 kabuk, 2 koyu kabuk, 3 içi
  () => ({ ad: 'Ekmek', yapi: 1, ya: 'Ekmeği', guc: 'Fırından ilk çıkan', renk: ['#dc9440', '#a55c28', '#fbe8c4'], goz: [], uyan, parca: { govde: { pivot: [0, 0, 0], vox: [
    ...kutu(-6, 6, 1, 5, -3, 3, (x, y, z) => { const u = x / 6.5, v = (y - 1.6) / 3.9, w = z / 3.7; if (u * u + v * v + w * w > 1) return 0; const k = ((x + z) % 4 + 4) % 4; return y === 1 ? 2 : y > 2 && k === 0 && A(x) < 5 ? 3 : y > 2 && k === 1 && A(x) < 6 ? 2 : 1; })] } } }),
  // 1 hamur, 2 kızarmış kenar, 3 koyu pati, 4 krema
  () => ({ ad: 'Kurabiye', yapi: 1, ya: 'Kurabiyeyi', guc: 'Ortasında bir pati izi', renk: ['#ecb96c', '#b8743a', '#5f3626', '#fff0d8'], goz: [], uyan, parca: { govde: { pivot: [0, 0, 0], vox: [
    ...kutu(-5, 5, 1, 11, 0, 1, (x, y, z) => { const r = Math.hypot(x, y - 6); if (r > 5.4) return 0; if (r > 4.4) return 2; if (z) return 1;
      const Y = y - 6; if (A(x) < 2 && Y > -4 && Y < 0 || !x && !Y) return 3; if (A(x) === 1 && Y === 2 || A(x) === 3 && (Y === 0 || Y === 1)) return 3; if (A(x) === 1 && Y === 3) return 3; return (x * 5 + Y * 3 + 40) % 11 === 0 ? 4 : 1; })] } } }),
  // 1 hamur kafes, 2 kızarmış kenar, 3 elma, 4 koyu elma, 5 yaprak
  () => ({ ad: 'Elmalı tart', yapi: 1, ya: 'Elmalı tartı', guc: 'Elması kendi ağacından', renk: ['#f0bd6e', '#b56f35', '#e5533a', '#a8291f', '#7fb548'], goz: [], uyan, parca: { govde: { pivot: [0, 0, 0], vox: [
    ...kutu(-6, 6, 0, 2, -6, 6, (x, y, z) => { const r = Math.hypot(x, z); if (r > (y ? 6.4 : 5.2)) return 0; if (!y) return 2; if (r > 5.3) return y === 2 ? ((x + z + 40) % 3 ? 2 : 1) : 2; const k = A(x + z) % 4 === 2 || A(x - z) % 4 === 2; return y === 2 ? k ? 1 : 0 : k ? 1 : (x * x + z * 3 + 72) % 3 === 0 ? 4 : 3; }),
    [1, 2, 0, 4], [0, 2, 1, 4], [0, 3, 0, 5], [1, 3, 0, 5], [0, 3, -1, 5], [-1, 3, 0, 5]].filter(([x, y, z]) => x || z || y !== 2) } } })];
const M = []; export const urunModel = i => M[i] ||= hazirla(URUN_MODEL[i]());
export const URGRI = ['#aaa6aa', '#85818a', '#c2bec2', '#8f8b92', '#7a767e'];
export const urOku = u => URUN_MODEL.map((_, i) => { const q = Array.isArray(u) ? u[i] : null, b = q?.b ? 1 : 0; return { b, r: Array.isArray(q?.r) ? q.r.slice(0, 5) : [] }; });
// tezgâhta ve leyleğin gagasında duran küçük hâlleri: kalıptan değil, sade küpten
export const UFAKUR = [kutu(-3, 3, 0, 2, -1, 1, (x, y, z) => A(x) === 3 && (y === 2 || z) ? 0 : y === 2 && z ? 0 : y && (x + 9) % 2 === 0 && A(x) < 3 ? 3 : y ? 1 : 2), kutu(-2, 2, 0, 4, 0, 0, (x, y) => A(x) === 2 && (y === 0 || y === 4) ? 0 : A(x) === 2 || y === 0 || y === 4 ? 2 : !x && y < 3 || A(x) === 1 && y === 3 ? 3 : 1), kutu(-3, 3, 0, 1, -2, 2, (x, y, z) => { const r = Math.hypot(x, z * 1.3); return r > 3.4 ? 0 : r > 2.5 || !y ? 2 : (x + z + 8) % 2 ? 1 : 3; })];
