// Dört karo kapısı: sıra, yanlış vurma, ödül, süre; kapılı yollar yine kazanılır ve yıldızları alınır
import { yeniKosu, adim, bot, kapVur, KAP } from '../src/kosu.js'; import { yol, yildiz } from '../src/macera.js';
let k = 0; const T = (a, v, e = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', a, JSON.stringify(e)); }, M = { zip: 9, can: 3, renk: [1, 2, 3] };
const Y = [...Array(60)].map((_, i) => yol(i)), P = Y.filter(g => g.kapi); T('her beş yolda bir kapı, kargayla aynı yolda değil', P.length === 11 && P.every(g => g.i > 5 && !g.krg && (g.tip === 'var' || g.tip === 'boya')), P.map(g => g.no));
const git = (g, cz = 0) => { const K = yeniKosu(M, g.tohum, g), O = []; while (!K.bitti && K.t < 200 && !(cz && K.kap.hal === 1)) { bot(K, { hata: 0, titrek: 0 }, () => .5); K.olay.length = 0; adim(K, 1 / 60); O.push(...K.olay.map(o => o[0])); } return [K, O]; };
T('hepsi açılıp kazanılır, üç yıldız alınır', P.every(g => { const [K] = git(g); return K.kazandi && K.kap.hata === 0 && K.ekB === KAP.ODUL[0] && yildiz(K) === 7; }), P.map(g => yildiz(git(g)[0])));
T('dört taş da kapıdan önce geçilir, renkler ayrı', P.every(g => { const [K, O] = git(g, 1); return O.filter(o => o === 'kapTas').length === 4 && new Set(K.kap.renk).size === 4 && new Set(K.kap.yer).size === 4 && K.kap.tas.every((t, i) => t.r === K.kap.renk[i] && t.d < g.hedef - 60); }));
T('sıralar yoldan yola değişir', new Set(P.map(g => git(g, 1)[0].kap.renk.join())).size > 5);
const g = P[0], d = (K, n) => K.kap.yer.indexOf(K.kap.renk[n]);
{ const [K] = git(g, 1), t = K.t, c = K.can; for (let i = 0; i < 1200; i++) adim(K, 1 / 60); T('kapıda beklemek süre, can, yol yemez', K.t === t && K.can === c && K.kap.hal === 1 && !K.bitti && Math.abs(K.bit - K.d - (KAP.DUR - 3)) < .1 && K.y === 0, { d: K.bit - K.d }); }
{ const [K] = git(g, 1); kapVur(K, d(K, 0)); kapVur(K, d(K, 2)); const a = [K.kap.n, K.kap.hata, K.kap.hal]; for (let i = 0; i < 4; i++) kapVur(K, d(K, i)); T('bir yanlış başa döndürür, ödül küçülür', a.join() === '0,1,1' && K.kap.hal === 2 && K.ekB === KAP.ODUL[1], a); }
{ const [K] = git(g, 1); kapVur(K, d(K, 1)); kapVur(K, d(K, 1)); const h = K.kap.hal; for (let i = 0; i < 300 && !K.bitti; i++) adim(K, 1 / 60); T('ikinci yanlışta kapı ödülsüz açılır, yol yine biter', h === 2 && K.ekB === 0 && K.kazandi === 1 && !kapVur(K, 0), h); }
{ const K = yeniKosu(M, 5, null, { cnv: 1 }); T('normal koşuda kapı yok', K.kap === null && K.ekB === 0); }
console.log('kötü:', k); process.exitCode = k ? 1 : 0;
