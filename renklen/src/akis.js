// Akış: boyarken zincir, yolda "az kalmıştı" ve üst üste yenilene destek. Çizim yok, testte koşar.
// Üst üste yenilgide dostlar kalkan verir, yol da biraz yavaşlar. Hedef hiç değişmez, yolu geçince sıfırlanır.
const YRD = [[10, 2, .45], [7, 2, .65], [5, 1, .65], [3, 1, .85]]; // [yenilgi, kalkan, hız payı]
export const yardim = n => { const q = YRD.find(q => n >= q[0]); return q ? { kal: q[1], zor: q[2] } : null; };
export const yenOku = k => k && Number.isInteger(k.i) && k.i >= 0 && Number.isInteger(k.n) && k.n > 0 ? { i: k.i, n: Math.min(99, k.n) } : null;
export const yenSay = (k, i) => k && k.i === i ? k.n : 0;
export function yardimVer(K, n) { const y = K.g && yardim(n); if (!y) return 0; K.kalkan = y.kal; K.zd = K.g.zor * y.zor; return y.kal; }
// koşunun sonunda gerçekte ne kadar kaldığı. Uydurma yakınlık yok: yakın değilse yalnız çubuk görünür
export function yakinlik(K) {
  const g = K.g; if (!g || K.kazandi) return null;
  if (K.uy) { const k = Math.max(1, 3 - K.uy.n); return { p: K.uy.n / 3 * .9 + .05, yazi: k === 1 ? 'Dev son mühürde uyanacaktı.' : `Devin uyanmasına ${k} mühür kalmıştı.` }; }
  if (K.dev) { const k = Math.max(1, K.dev.can), p = 1 - k / K.dev.en; return { p, yazi: k === 1 ? 'Devi bir kez daha boyasan gidecekti.' : `Devi ${k} kez daha boyaman gerekiyordu.` }; }
  if (K.d >= K.bit) { const e = Math.max(1, g.boya - K.boya); return { p: Math.min(.99, K.boya / g.boya), yazi: `${e} boya eksik kaldı.` }; }
  const kl = Math.max(1, Math.ceil(g.hedef - K.d)), p = Math.min(.99, Math.max(0, K.d / g.hedef)); return { p, yazi: p >= .7 ? `Kapıya yalnız ${kl} metre kalmıştı.` : `Kapıya ${kl} metre vardı.` };
}
export const rekorYakin = (m, rekor) => rekor >= 100 && m < rekor && m >= rekor * .75 ? rekor - m : 0;
// zincir: hatasız boyadıkça birikir, dolunca boya komşu aynı renk küplere sıçrar
export const ESIK = m => Math.max(18, Math.round(m * .05)), SICRA = m => Math.max(5, Math.round(m * .01));
// no: konumdan küp numarası (detaylı modelde küpler 1/bol aralıkla durur)
export function sicra(m, i, c, en) { const kup = m.kup, w1 = 1 / (m.bol || 1);
  const L = [], gor = new Set([i]); let S = [i];
  while (S.length && L.length < en) { const Y = []; for (const j of S) { const q = kup[j]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let d = -1; d < 2; d++) { const k = m.no(q.x + a * w1, q.y + b * w1, q.z + d * w1); if (k === undefined || gor.has(k)) continue; gor.add(k); const w = kup[k]; if (w.c !== c || w.goz || !w.acik) continue; Y.push(k); if (!w.boya && L.length < en) L.push(k); } } S = Y; if (gor.size > 4000) break; }
  return L;
}
