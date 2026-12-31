// Çarpınca hangi küpler dökülür. Kalan küpler hep gövdeye bağlı kalır: her küp gövdeden dışa bir ağaçta durur, yalnız ucundakiler düşer.
// Kafa ve onu tutan boyun en sona kalır, yoksa kafa havada koşar. Çizim yok, testte koşar.
const YON = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], AG = new WeakMap(), BOYUN = 2.6;
export function agac(m) { let a = AG.get(m); if (a) return a; const K = m.kup, n = K.length, ust = new Int32Array(n).fill(-2), kaf = m.adlar.indexOf('kafa'), kafa = [];
  const kom = i => { const k = K[i].k, o = []; for (const [x, y, z] of YON) { const j = m.dolu.get([k[0] + x, k[1] + y, k[2] + z].join()); if (j !== undefined) o.push(j); } return o; };
  let kok = 0, en = 1e9; const c = [0, 0, 0], G = []; K.forEach((q, i) => { if (q.p === kaf) kafa.push(i); else { G.push(i); c[0] += q.x; c[1] += q.y; c[2] += q.z; } }); for (const i of G.length ? G : K.keys()) { const q = K[i], u = Math.hypot(q.x - c[0] / G.length, q.y - c[1] / G.length, q.z - c[2] / G.length); if (u < en) { en = u; kok = i; } }
  const yay = r => { ust[r] = -1; for (let L = [r]; L.length;) { const Y = []; for (const i of L) for (const j of kom(i)) if (ust[j] === -2) { ust[j] = i; Y.push(j); } L = Y; } }; yay(kok); for (let i = 0; i < n; i++) if (ust[i] === -2) yay(i);
  // kafanın ağaçta gövdeye uzanan yolu ve çevresi: boyun
  const giris = kafa.filter(i => ust[i] >= 0 && K[ust[i]].p !== kaf).map(i => K[ust[i]]), boy = new Uint8Array(n); for (const i of G) { const q = K[i]; if (giris.some(g => Math.hypot(g.x - q.x, g.y - q.y, g.z - q.z) < BOYUN)) boy[i] = 1; }
  AG.set(m, a = { ust, boy, kaf }); return a; }
// yok: düşmüş küpler, ek: daha kaç küp düşecek. Düşecek küplerin sırası döner; gz: gözler, düşmez
export function dokulecek(m, yok, ek, rnd = Math.random, gz = new Set()) { const K = m.kup, n = K.length, { ust, boy, kaf } = agac(m), say = new Int32Array(n), L = [], o = []; for (let i = 0; i < n; i++) if (!yok[i]) { L.push(i); if (ust[i] >= 0) say[ust[i]]++; } if (!L.length) return o;
  const t = K[L[rnd() * L.length | 0]], puan = new Float64Array(n); for (const i of L) { const w = K[i]; puan[i] = Math.hypot(w.x - t.x, w.y - t.y, w.z - t.z) + (w.p === kaf ? 18 : boy[i] ? 12 : 0) + (i * 37 % 11) * .5; } L.sort((a, b) => puan[a] - puan[b]);
  const git = new Uint8Array(n); for (let d = 1; d && o.length < ek;) { d = 0; for (const i of L) { if (o.length >= ek) break; if (git[i] || say[i] || gz.has(i) || ust[i] < 0) continue; git[i] = 1; o.push(i); say[ust[i]]--; d = 1; } } return o; }
