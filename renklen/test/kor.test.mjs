// Kor bölgesinin yolları: kor yağmuru, buhar, çöken yer, kızgın zemin. node test/kor.test.mjs
import { yol } from '../src/macera.js'; import { yeniKosu, adim, bot, KZG } from '../src/kosu.js'; import { HAYVAN } from '../src/modeller.js';
let k = 0; const T = (a, v, e = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', a, JSON.stringify(e)); };
const kos = (g, m, hz = 60) => { const K = yeniKosu(m, g.tohum, g, {}), s = {}, c = []; for (let j = 0; j < 200 * hz && !K.bitti; j++) { bot(K, { hata: 0, titrek: 0 }, () => .5); for (const o of K.olay) { s[o[0]] = (s[o[0]] || 0) + 1; if (o[0] === 'carp') c.push(o[1]); } K.olay.length = 0; adim(K, 1 / hz); } return [K, s, c]; };
T('on kor yolunun adı ayrı', new Set([10, 11, 12, 13, 14, 30, 31, 32, 33, 34].map(i => yol(i).ad)).size === 10);
for (const i of [10, 11, 12, 13, 30, 31, 32, 33, 51, 53]) { let w = 0, c = []; const n = {}; for (const m of HAYVAN) { const [K, s, L] = kos(yol(i), m); w += K.kazandi; c.push(...L); for (const a of ['koryag', 'tram', 'kopru', 'isindi']) n[a] = (n[a] || 0) + (s[a] || 0) / HAYVAN.length; } const g = yol(i); T(`${i + 1}. ${g.ad}: kusursuz oyuncu geçer`, w === HAYVAN.length && c.length < 4 && (!g.kyg || n.koryag >= 2) && (!g.buh || n.tram >= 2) && (!g.cok || n.kopru >= 2), { w, c: c.join(), ...n }); }
{ const g = yol(13), K = yeniKosu({ zip: 9, can: 3, renk: [1, 2, 3] }, 1, g, {}); K.sira = []; let t = 0; K.son = 1e9; while (!K.vurS && t < 9) { adim(K, 1 / 60); t += 1 / 60; } T('yerinde durunca ayak yanar', Math.abs(t - KZG) < .1, +t.toFixed(2)); }
{ const L = [30, 60, 100].map(hz => kos(yol(11), HAYVAN[5], hz)[2].length + kos(yol(12), HAYVAN[5], hz)[2].length); T('yavaş telefonda da adil', L.every(v => v < 2), L); }
console.log('kötü:', k); process.exitCode = k ? 1 : 0;
