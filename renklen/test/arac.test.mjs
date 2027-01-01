// Traktörün saf kuralları: kasa, sürüş, çarpma. Çizim yok.
import { traktor, TRAKTOR_RENK, KASA, kasaOku, dolu, yukle, surAdim, SUR, aracOku } from '../src/arac.js';
import { hazirla } from '../src/modeller.js';
let k = 0; const T = (a, v, e = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', a, typeof e === 'string' ? e : JSON.stringify(e)); };

// ---- model
const m = hazirla(traktor()), acik = m.kup.filter(q => q.acik && !q.goz);
T('traktörün küpleri var, hepsi renk listesinde', m.kup.length > 300 && m.kup.every(q => q.c >= 1 && q.c <= TRAKTOR_RENK.length), [m.kup.length, TRAKTOR_RENK.length]);
T('boyanacak küp sayısı bir hayvan kadar', acik.length > 250 && acik.length < 600, acik.length);
T('her renk boyanacak küplerde geçer', TRAKTOR_RENK.every((_, c) => acik.some(q => q.c === c + 1)), TRAKTOR_RENK.map((_, c) => acik.filter(q => q.c === c + 1).length));
T('yere oturur, hiçbir küp yerin altında değil', m.kup.every(q => q.k[1] >= 0), Math.min(...m.kup.map(q => q.k[1])));
const tk = Object.keys(traktor().parca);
T('gövde ve iki teker ayrı parça', tk.join() === 'govde,arka,on', tk);
// tekerler yere değer, gövde değmez
const P = traktor().parca, alt = p => Math.min(...P[p].vox.map(q => q[1]));
T('tekerlerin altı yerde, gövde havada', alt('arka') === 0 && alt('on') === 0 && alt('govde') > 0, [alt('arka'), alt('on'), alt('govde')]);

// ---- kasa
T('kasa sınırı aşılmaz', kasaOku(99) === KASA && kasaOku(-3) === 0 && kasaOku('x') === 0);
T('dolu kasaya yük girmez', yukle(KASA, 5) === 0 && yukle(KASA - 2, 5) === 2 && yukle(0, 3) === 3);
T('dolu doğru söyler', dolu(KASA) && !dolu(KASA - 1) && !dolu(0));

// ---- sürüş
const yer = () => ({ x: 0, z: 0, ya: 0, v: 0 });
const hep = () => true, il = (a, g, ileri, sn, gec = hep) => { for (let t = 0; t < sn; t += 1 / 60) surAdim(a, g, ileri, 1 / 60, gec); return a; };
let a = il(yer(), 0, 1, 2);
T('parmak ekrandayken ileri gider ve hızlanır', a.z > 4 && a.v > SUR.hiz * .9, [+a.z.toFixed(2), +a.v.toFixed(2)]);
const z0 = a.z; il(a, 0, 0, 2);
T('parmak kalkınca yumuşakça durur, geri gitmez', a.v === 0 && a.z > z0 && a.z - z0 < 3, [+a.v.toFixed(2), +(a.z - z0).toFixed(2)]);
a = il(yer(), 1, 1, 1.5);
T('parmak yön verince döner', Math.abs(a.ya) > .5 && Math.abs(a.x) > .3, [+a.ya.toFixed(2), +a.x.toFixed(2)]);
T('dururken de biraz döner ama yavaş', (() => { const b = yer(); il(b, 1, 0, 1); return b.ya > .1 && b.ya < SUR.don; })());
// çarpma: ceza yok, hafifçe seker, sınırın dışına geçmez
const duvar = (x, z) => z < 3;
a = il(yer(), 0, 1, 3, duvar);
T('duvarı geçmez, hafifçe seker, canı gitmez', a.z < 3 && a.carp > 0 && !('can' in a) && !('ceza' in a), [+a.z.toFixed(2), a.carp]);
T('çarpınca sıkışıp kalmaz', (() => { const b = { x: 0, z: 2.9, ya: Math.PI, v: 0 }; il(b, 0, 1, 2, duvar); return b.z < 1; })());
// uzun sürüş: hiçbir değer bozulmaz
a = yer(); for (let i = 0; i < 4000; i++) surAdim(a, i % 97 < 40 ? 1 : i % 97 < 60 ? -1 : 0, i % 13 !== 0, 1 / 60, (x, z) => Math.hypot(x, z) < 40);
T('uzun sürüşte sayılar bozulmaz', [a.x, a.z, a.ya, a.v].every(Number.isFinite) && Math.hypot(a.x, a.z) < 40, [a.x, a.z, a.ya, a.v].map(v => +v.toFixed(2)));
T('büyük dt sıçratmaz', (() => { const b = yer(); surAdim(b, 0, 1, 99, hep); return b.z < 1 && b.v <= SUR.hiz; })());

// ---- kayıt
T('bozuk kayıt okunur', JSON.stringify(aracOku(null)) === JSON.stringify({ b: 0, y: 0, r: [] }) && aracOku({ b: 1, y: 999, r: 5 }).y === KASA && aracOku({ b: 1, y: 3 }).b === 1);
console.log(k ? k + ' HATA' : 'hepsi geçti'); process.exit(k ? 1 : 0);
