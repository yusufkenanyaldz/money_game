// Ek tonlar: hayvan ve yapılara 8 renge kadar numara. Her satır: [renk, hangi numaradan ayrılır, (x, y, z, parça) -> bu ton mu]
import { ESKI } from './eskirenk.js';
const A = Math.abs, r = (x, y, z) => ((x * 73 + y * 179 + z * 283) % 17 + 17) % 17;
export const TON = {
  Tilki: [['#f2a05f', 1, (x, y, z, p) => p === 'govde' && y === 6 || /^(on|ark)[LR]$/.test(p) && y === 3], ['#cf5114', 1, (x, y, z, p) => p === 'kuy2' && z > 10 || p === 'kafa' && y === 13], ['#dba08a', 3, (x, y, z, p) => /^kulak/.test(p)]],
  Kurbağa: [['#a1d052', 1, (x, y, z, p) => (p === 'govde' || p === 'kafa') && y > 3 && A(x) < 2 || /^ark[LR]$/.test(p) && y === 4], ['#c9582a', 5, (x, y, z, p) => /^(on|arkA)/.test(p) && (z === -4 || z === -3)], ['#fffae0', 3, (x, y, z, p) => p === 'kafa']],
  Kaplumbağa: [['#f0ca86', 4, (x, y, z, p) => p === 'govde' && y > 6], ['#916733', 4, (x, y, z, p) => p === 'govde' && y > 2 && y < 5], ['#b6c15a', 1, (x, y, z, p) => p === 'kafa' && y > 4 || /^(on|ark)/.test(p) && y === 2]],
  Tavşan: [['#c0aa8b', 1, (x, y, z, p) => p === 'govde' && y < 5 || p === 'kafa' && y < 8], ['#473a30', 2, (x, y, z, p) => /^kulak/.test(p)], ['#ffffff', 3, (x, y, z, p) => p === 'kuy1' || p === 'kafa']],
  Geyik: [['#be8654', 1, (x, y, z, p) => p === 'govde' && y === 9 || /^(on|ark)[LR]$/.test(p)], ['#fffbea', 3, (x, y, z, p) => p === 'govde' && y === 11 && A(x) === 2], ['#a4874f', 5, (x, y) => y > 24]],
  Baykuş: [['#ab8762', 1, (x, y, z, p) => /^kanat/.test(p)], ['#cdb183', 3, (x, y, z, p) => p === 'govde' && y < 6], ['#fff5e2', 3, (x, y, z, p) => p === 'kafa']],
  Kaplan: [['#f3a65b', 1, (x, y, z, p) => p === 'govde' && y < 8 || /A[LR]$/.test(p)], ['#e0a39a', 3, (x, y, z, p) => /^kulak/.test(p)], ['#4a342a', 4, (x, y, z, p) => /^kuy/.test(p) || p === 'kafa' && y > 11]],
  Ayı: [['#876646', 1, (x, y, z, p) => p === 'govde' && y > 8 && z < 0 || p === 'kafa' && y > 10], ['#503118', 1, (x, y, z, p) => /^(on|ark)/.test(p)], ['#ebc58d', 3, (x, y, z, p) => p === 'kafa' && z === -13], ['#c5ad88', 1, (x, y, z, p) => p === 'govde' && z < -3 && y < 8]],
  Ejderha: [['#64a0a5', 1, (x, y, z, p) => (p === 'govde' || p === 'kafa') && y > 7 && A(x) === 2 || /^ark[LR]$/.test(p)], ['#e07a3f', 4, (x, y, z, p) => /^kanat/.test(p) && A(x) > 5], ['#f8edd0', 3, (x, y, z, p) => p === 'kafa' || p === 'govde' && y > 8]],
  Değirmen: [['#aa9e90', 1, (x, y, z) => y === 1 || y === 3], ['#a3523b', 2, (x, y) => y % 2 === 0], ['#c8b78e', 3, (x, y) => y > 9 || y === 6]],
  'Fener kulesi': [['#9b95a0', 1, (x, y) => y > 8], ['#b05469', 4, (x, y) => y % 2 === 0], ['#8a5c40', 3, (x, y) => y > 14]],
  'Taş kapı': [['#87ad55', 3, x => x > 0], ['#b9b1a3', 1, (x, y) => y % 4 === 1], ['#828174', 2, (x, y) => y < 2]],
  'Dağ kulübesi': [['#956a4b', 1, (x, y, z) => A(z) === 4], ['#c3d5e4', 3, (x, y) => y % 2 === 0], ['#a7a29f', 4, (x, y) => y > 1]],
};
// eski kayıtta olmayan ton: ayrıldığı renk oyuncu tarafından değiştirildiyse onu izler
export const renkTam = (m, h0) => { const h = Array.isArray(h0) ? h0.map((q, j) => typeof q === 'string' && ESKI[m.ad]?.[j]?.split('|').includes(q.toLowerCase()) ? m.renk[j] : q) : h0; return m.renk.map((d, j) => { const u = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v); if (u(h?.[j])) return h[j]; const b = m.tonB?.[j]; return b && u(h?.[b - 1]) && h[b - 1].toLowerCase() !== m.renk[b - 1].toLowerCase() ? h[b - 1] : d; }); };
export function tonla(m) { const L = TON[m.ad]; if (!L) return m; const n = m.renk.length, say = L.map(() => 0), p2 = {}; for (const a in m.parca) p2[a] = { ...m.parca[a], vox: m.parca[a].vox.map(([x, y, z, c]) => { const i = L.findIndex(([, b, f]) => b === c && f(x, y, z, a)); if (i >= 0) say[i]++; return [x, y, z, i >= 0 ? n + 1 + i : c]; }) }; return { ...m, parca: p2, renk: [...m.renk, ...L.map(q => q[0])], tonB: [...m.renk.map(() => 0), ...L.map(q => q[1])] }; }
