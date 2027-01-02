// Traktörün saf kuralları: kasa, sürüş, çarpma. Çizim yok.
import { kolCoz, kolSur, kamIzle, traktor, TRAKTOR_RENK, KASA, kasaOku, dolu, yukle, surAdim, SUR, aracOku, TR_UYAN, TR_HURDA } from '../src/arac.js';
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

// ---- canlanma
const sahte = () => { const y = () => ({ position: { x: 0, y: 0, z: 0, set(a, b, c) { this.x = a; this.y = b; this.z = c; } }, rotation: { x: 0, y: 0, z: 0 } }); return { govde: y(), arka: y(), on: y() }; };
const an = TR_UYAN.an.map(q => q[0]);
T('canlanma anları sırayla gelir ve 4,1 saniyeye sığar', an.every((t, i) => t >= 0 && t <= 4.1 && (!i || t >= an[i - 1])), an);
T('iki tekleme ve bir tutma var', TR_UYAN.an.filter(q => q[1] === 'kayis').length === 2 && TR_UYAN.an.some(q => q[1] === 'renk'), TR_UYAN.an.map(q => q[1]));
{ const P = sahte(); TR_UYAN.f(P, 0);
  T('başta hurda: tekerlek düşmüş, gövde yatık', Math.abs(P.on.position.x - TR_HURDA.x) < 1e-9 && Math.abs(P.govde.rotation.z - TR_HURDA.egim) < 1e-9, [P.on.position.x, P.govde.rotation.z]); }
{ const P = sahte(); TR_UYAN.f(P, 1.1);
  T('tekerlek yerine oturur, gövde doğrulur', Math.abs(P.on.position.x) < 1e-9 && Math.abs(P.govde.rotation.z) < 1e-9, [P.on.position.x, P.govde.rotation.z]); }
{ const P = sahte(), o = []; for (let t = 0; t <= 4.1; t += 1 / 60) { TR_UYAN.f(P, t); o.push(TR_UYAN.f(P, t)); }
  T('hiçbir anda sayı bozulmaz', o.every(Number.isFinite), o.filter(v => !Number.isFinite(v)).length);
  T('yerden yükseklik küçük kalır', Math.max(...o) < .4 && Math.min(...o) >= 0, [+Math.max(...o).toFixed(3), +Math.min(...o).toFixed(3)]); }
{ const P = sahte(); TR_UYAN.f(P, 4); T('tuttuktan sonra tekerlekler döner', P.arka.rotation.x < -.5 && P.on.rotation.x < -1, [+P.arka.rotation.x.toFixed(2), +P.on.rotation.x.toFixed(2)]); }
{ const P = sahte(); TR_UYAN.f(P, 2.9); T('teklerken gövde sarsılır ama devrilmez', Math.abs(P.govde.rotation.x) > 0 && Math.abs(P.govde.rotation.x) < .1, +P.govde.rotation.x.toFixed(3)); }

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
// çarpma: ceza yok, kenarından sıyrılır, sınırın dışına geçmez
const duvar = (x, z) => z < 3;
a = il(yer(), 0, 1, 3, duvar);
T('duvarı geçmez, canı gitmez', a.z < 3 && a.carp > 0 && !('can' in a) && !('ceza' in a), [+a.z.toFixed(2), a.carp]);
T('çarpınca sıkışıp kalmaz', (() => { const b = { x: 0, z: 2.9, ya: Math.PI, v: 0 }; il(b, 0, 1, 2, duvar); return b.z < 1; })());
// uzun sürüş: hiçbir değer bozulmaz
a = yer(); for (let i = 0; i < 4000; i++) surAdim(a, i % 97 < 40 ? 1 : i % 97 < 60 ? -1 : 0, i % 13 !== 0, 1 / 60, (x, z) => Math.hypot(x, z) < 40);
T('uzun sürüşte sayılar bozulmaz', [a.x, a.z, a.ya, a.v].every(Number.isFinite) && Math.hypot(a.x, a.z) < 40, [a.x, a.z, a.ya, a.v].map(v => +v.toFixed(2)));
T('büyük dt sıçratmaz', (() => { const b = yer(); surAdim(b, 0, 1, 99, hep); return b.z < 1 && b.v <= SUR.hiz; })());

// ---- kayıt
T('bozuk kayıt okunur', JSON.stringify(aracOku(null)) === JSON.stringify({ b: 0, y: 0, r: [] }) && aracOku({ b: 1, y: 999, r: 5 }).y === KASA && aracOku({ b: 1, y: 3 }).b === 1);
// sürerken kamera: aracın gidebildiği her yerde ve her yönde, arkadaki yapının üstünden bakar
{ const { kamEgim: KE, surulur: SU, YER: YR, RC: RR } = await import('../src/koyplan.js'); let n = 0, kotu = 0, dar = 0; const boy = [7.6, 8.2, 0, 5.4, 3.6];
  for (let x = -9; x <= 9; x += .75) for (let z = -14; z <= 14; z += .75) { if (!SU(x, z)) continue; for (let y = 0; y < 16; y++) { const a = y * Math.PI / 8, d = 14, e = KE(x, z, a, d); n++; if (!(e >= .7 && e <= 1.37)) dar++;
    for (let u = .5; u < 19 * Math.cos(e); u += .25) { const h = .9 + u * Math.tan(e); if (YR.some(([p, q], i) => RR[i] && h < boy[i] - 1.6 && Math.hypot(x + Math.sin(a) * u - p, z + Math.cos(a) * u - q) < RR[i])) { kotu++; break; } } } }
  T('sürerken yapı kameranın önüne girmez', n > 5000 && !dar && kotu / n < .03, `${kotu}/${n}`); }
{ const P = await import('../src/koyplan.js'); let yet = 0; const g = new Set(), q = [[0, 0 - 4]]; g.add('0,-4'); while (q.length) { const [x, z] = q.pop(); yet++; for (const [a, b] of [[.5, 0], [-.5, 0], [0, .5], [0, -.5]]) { const u = x + a, v = z + b, k = u + ',' + v; if (!g.has(k) && P.surulur(u, v)) { g.add(k); q.push([u, v]); } } }
  const var2 = (x, z) => g.has(x + ',' + z); T('traktör köyden tarlaya ve avluya gider', var2(6, -25) && var2(-6, -28) && var2(Math.round(P.EKIN[0]), P.EKIN[1] - 7) && var2(-2, 5.5), yet); T('çiftliğin dışına çıkmaz', !P.surulur(0, P.OVA[1]) && !P.surulur(11, -20)); }
{ const b = il(yer(), 0, -1, 1.5); T('kolu kendine çekince geri gider, ileriden yavaş', b.z < -1 && Math.abs(b.v) < SUR.hiz * .7 && b.v < 0, [b.z, b.v]);
  const q = il(yer(), 1, 0, 1); T('dururken de gözle görülür döner', Math.abs(q.ya) > 1, q.ya);
  const w = il(yer(), 0, 1, 4, (x, z) => Math.hypot(x, z - 4) > 1.5); T('önüne direk çıkınca ileri itmek yeter, yanından geçer', w.z > 6, [w.x, w.z]); }
{ const P = (a, m = 1, geri) => kolCoz(Math.sin(a * Math.PI / 180) * 52 * m, -Math.cos(a * Math.PI / 180) * 52 * m, 52, geri), ac = f => Math.atan2(Math.sin(f), Math.cos(f)), D = (a, geri) => kolSur({ ya: 0 }, P(a, 1, geri), 0);
  T('sağ itince ekranda sağa döner, gaz kesilmez', D(90).g < -.9 && D(-90).g > .9 && D(90).bas > .5, [D(90), D(-90)]); T('ileri iterken parmak titremesi döndürmez', D(5).g === 0 && D(-5).g === 0);
  T('parmak biraz aşağı kayınca geri vitese geçmez', D(120).bas > 0 && D(140).bas > 0 && D(175).bas < -.8, [D(120).bas, D(175).bas]); T('geri giderken titreyip ileri atlamaz', D(125, true).bas < 0); T('kolun ortası boşluk', P(60, .15).guc === 0);
  // insan eli gibi: gideceği yeri gösterir ama geç ve titrek. Arabadaki gibi direksiyonlu eski kol 120 hedefin 112'sini kaçırıyordu
  const dene = (gec, tit) => { let sd = 5, kac = 0, top = 0, bak = 0, geri = false, gk = 0; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647, b = yer(), G = []; for (let k = 0; k < 120; k++) { const r = 4 + rn() * 5, y = rn() * 6.28, hx = b.x + Math.sin(y) * r, hz = b.z + Math.cos(y) * r; let t = 0; for (; t < 9 && Math.hypot(hx - b.x, hz - b.z) > .9; t += 1 / 60) { G.push(Math.max(-2.3, Math.min(2.3, -ac(Math.atan2(hx - b.x, hz - b.z) - bak)))); const u = (G[G.length - 1 - gec] || 0) + (rn() - .5) * tit, q = kolCoz(Math.sin(u) * 50, -Math.cos(u) * 50, 52, geri); geri = q.geri; const w = kolSur(b, q, bak); gk += (w.g - gk) * 14 / 60; surAdim(b, gk, w.bas, 1 / 60, hep); bak = kamIzle(bak, b.ya, 1 / 60); } top += t; if (t >= 9) kac++; } return [kac, +(top / 120).toFixed(2)]; };
  const a1 = dene(11, .25), a2 = dene(18, .5); T('geç ve titrek el de hedefi bulur', a1[0] === 0 && a1[1] < 3, a1); T('çok titrek el de bulur', a2[0] < 8, a2); }
{ // kenarından sıyrılırken burun sağa sola titremez (kullanıcı: "bir dengesizlik var"); ısrar edince öbür yana da dönülür
  const b = yer(), g0 = (x, z) => Math.hypot(x, z - 5) > 3; let bak = 0, gk = 0, oy = 0, cev = 0, ob = 0; for (let t = 0; t < 6; t += 1 / 60) { const w = kolSur(b, { ac: 0, guc: 1, geri: false }, bak * 0); gk += (w.g - gk) * 14 / 60; surAdim(b, gk, w.bas, 1 / 60, g0); const d = b.ya - oy; if (Math.abs(d) > .004 && d * ob < 0) cev++; if (Math.abs(d) > .004) ob = d; oy = b.ya; } T('sıyrılırken burun titremez', cev <= 3 && b.z > 8, [cev, +b.z.toFixed(1)]);
  const c = { ...yer(), x: -2.9, z: 0, ya: Math.PI / 2 * .2 }; for (let t = 0; t < 5; t += 1 / 60) surAdim(c, c.yan ? -c.yan : 0, 1, 1 / 60, (x, z) => x < -1); T('duvara sürtünürken ısrar eden geri dönebilir', Math.abs(c.ya) > 1.2, +c.ya.toFixed(2)); }
console.log(k ? k + ' HATA' : 'hepsi geçti'); process.exit(k ? 1 : 0);
