// sür, ek, biç, boşalt: bir tur ne sürer, ne verir, takılır mı
import * as K from '../src/ekin.js'; import { surAdim, SUR } from '../src/arac.js'; import { surulur } from '../src/koyplan.js';
let k = 0; const T = (ad, v, x = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', ad, JSON.stringify(x)); };
const dt = 1 / 30; let E = K.ekKur(null, 0), a = { x: 0, z: -14, ya: Math.PI, v: 0 }, t = 0; const aci = f => Math.atan2(Math.sin(f), Math.cos(f)), log = [];
const adim = (g, bas) => { t += dt; const is = E.ap && K.tarlada(a.x, a.z, .6); if (is && Math.abs(g) < .15 && bas > 0) g = K.seritPay(a); surAdim(a, g, bas * (is ? .75 : 1), dt, surulur); K.isle(E, a.x, a.z, a.ya, t); };
const git = (x, z, r = .7, en = 60) => { const t0 = t; while (Math.hypot(x - a.x, z - a.z) > r && t - t0 < en) { const f = aci(Math.atan2(x - a.x, z - a.z) - a.ya); adim(Math.max(-1, Math.min(1, f * 2)), Math.abs(f) > 1 ? .25 : 1); } return t - t0 < en; };
const tak = n => { const p = K.AP[n].pk; const o = git(p[0], p[1]); E.ap = K.takYeri(E, a.x, a.z) || E.ap; return o && E.ap === n; };
// oyuncu gibi: ilk şeride gir, sonuna kadar git, Dön'e bas
const tarla = () => { const bas = K.SERITLER.at(-1); git(0, -17, 1); git(bas * .5, -17.2, 1.2); let o = { x: K.SERITLER[0], y: -1 }, son = t; for (let n = 0; n < 9 && K.sayim(E, t).some((v, i) => v > 12 && K.AP[E.ap].bas.includes(i)); n++) { let s = t; while (t - s < 9) { const q = K.otoSur(a, o); if (q.bitti) break; adim(q.g, q.bas); } s = t; while (t - s < 8 && !(Math.sign(a.z - -25) === o.y && Math.abs(a.z + 25) > 7.3)) adim(0, 1); if (E.y >= K.KAP) return; o = K.donHedef(E, a, t); } };
T('pulluk takılır', tak(1)); tarla(); let q = K.sayim(E, t); log.push(['sür', t | 0]); T('tarla sürülür', q[1] > K.N * .85, q);
T('ekici takılır', tak(2)); tarla(); q = K.sayim(E, t); log.push(['ek', t | 0]); T('tarla ekilir', q[2] + q[3] + q[4] + q[5] > K.N * .8, q);
T('biçici takılır', tak(3)); let bk = 0; while (K.siradaki(E, t).is === 'bekle' && bk < 90) { t += dt; bk += dt; } T('bekleme kısa', bk < 25, bk | 0);
let yem = [], sefer = 0; while (sefer < 3 && (K.sayim(E, t).slice(2, 6).some(v => v > 12) || E.y)) { tarla(); git(0, -15, 1); git(0, 7, 1.2); git(...K.BOSALT, 1); const r = K.bosalt(E); yem.push(...r.yem); sefer++; git(0, 8, 1); git(0, -15, 1); } log.push(['biç ve taşı', t | 0]);
T('bir tur 2-5 dakika', t > 110 && t < 300, log); T('tur yem verir', yem.length >= 2, [yem, sefer]); T('sonra yeniden sürülür', K.siradaki(E, t).is === 'sur' || K.siradaki(E, t).is === 'bic', K.siradaki(E, t));
{ let ol = []; const hd = [K.BOSALT, ...K.AP.slice(1).map(q => q.pk), [5.3, -22]]; let sd = 7; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647; // yol okunu izleyen her yerden hedefe varır
  for (let n = 0; n < 200; n++) { const x = rn() * 18 - 9, z = rn() * 46 - 32, h = hd[n % hd.length]; if (!surulur(x, z)) continue; const b = { x, z, ya: rn() * 6.28, v: 0 }; let s = 0; for (; s < 50 && Math.hypot(b.x - h[0], b.z - h[1]) > 1.3; s += dt) { const q = K.yolNokta(b.x, b.z, h), f = aci(Math.atan2(q[0] - b.x, q[1] - b.z) - b.ya); surAdim(b, Math.max(-1, Math.min(1, f * 2)), Math.abs(f) > 1 ? .2 : .8, dt, surulur); } if (s >= 50) ol.push([x, z, ...h, b.x, b.z].map(v => +v.toFixed(1))); } T('ok her yerden hedefe götürür', ol.length < 3, [ol.length, ol.slice(0, 5)]); }
// kayıt: çıkınca ürün ölmez, bekler
E = K.ekKur(null, 0); E.h.fill(2); E.e = 100; const Y = JSON.parse(JSON.stringify(K.ekYaz(E))); T('dönünce olgun bekler', K.sayim(K.ekKur(Y, 9e5), 9e5)[5] === K.N); T('kayıt küçük', JSON.stringify(Y).length < 400, JSON.stringify(Y).length);
T('bozuk kayıt oyunu bozmaz', [5, 'x', { h: 'zz' }, { h: '9'.repeat(K.N), ap: 77, y: -4, d: 1e9 }, null].every(u => { const e = K.ekKur(u, 1); return e.h.length === K.N && e.h.every(v => [0, 1, 2, 6].includes(v)) && e.ap < 4 && e.y >= 0 && e.d < K.YEMLIK; }));
console.log(k ? k + ' HATA' : 'hepsi geçti'); process.exitCode = k ? 1 : 0;
