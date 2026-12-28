// Macera yolları: hepsi geçilebilir mi, zorluk nasıl artıyor?
import { yol, yildiz, yilSay } from '../src/macera.js'; import { yeniKosu, adim, bot } from '../src/kosu.js'; import { HAYVAN } from '../src/modeller.js'; import { faydalar } from '../src/koykural.js';
let k = 0; const T = (a, v, e = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', a, e); }, r = (t => () => (t = t * 16807 % 2147483647) / 2147483647)(11);
const oyna = (g, m, h, f) => { const K = yeniKosu(m, g.tohum, g, f); while (!K.bitti && K.t < 200) { bot(K, h, r); K.olay = []; adim(K, 1 / 60); } return K; };
const SV = { kusursuz: { hata: 0, titrek: 0 }, iyi: { hata: .04, titrek: 1 }, orta: { hata: .1, titrek: 1.5 }, yeni: { hata: .22, titrek: 2 } }, N = 30, top = {};
for (let i = 0; i < 24; i++) { const g = yol(i), o = {}; for (const s in SV) { let w = 0, y = 0, sn = 0; for (let n = 0; n < N; n++) { const K = oyna(g, HAYVAN[0], SV[s], {}); w += K.kazandi; y += yilSay(yildiz(K)); sn += K.t; } o[s] = Math.round(w / N * 100); if (s === 'iyi') { o.yildiz = +(y / N).toFixed(1); o.sn = Math.round(sn / N); } } console.log(String(g.no).padStart(2), g.ad.padEnd(12), g.hedef + ' m', JSON.stringify(o)); top[i] = o; if (o.kusursuz < 100) T(g.no + '. yol geçilebilir', false, o.kusursuz); }
T('ilk yolu yeni oyuncu çoğunlukla geçer', top[0].yeni >= 60, top[0].yeni); T('ilk dört yol orta oyuncuya açık', [0, 1, 2, 4].every(i => top[i].orta >= 35), [0, 1, 2, 3, 4].map(i => top[i].orta).join());
for (const m of HAYVAN) { let c = 0, w = 0; for (let i = 0; i < 20; i++) { const K = oyna(yol(i), m, SV.kusursuz, faydalar([1, 1, 1, 1, 0])); c += K.vurS; w += K.kazandi; } T(m.ad + ' kusursuz oynayınca 20 yolu geçer', w === 20, `${w}, çarpma ${c}`); }
console.log('kötü:', k); process.exitCode = k ? 1 : 0;
