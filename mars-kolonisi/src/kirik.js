// Kırılma sesleri: her madde kendi titreşimiyle örnek örnek hesaplanır, dosya yok. Saf hesap; Node testinde de çalışır.
// s: süre · v: gürlük · g: vuruş gürültüsü [düzey, sönüm, alt kesim, üst kesim] · b: gövde [başı, sonu, sönüm, düzey]
// m: çınlama [frekans, sönüm, düzey] · t: dökülen tane [adet, yayılma, frekans, frekans aralığı, sönüm, düzey, tür(0 taş, 1 çınlak, 2 kabarcık, 3 kum: notasız, süzülmüş hışırtı)]
export const SES = {
  toprak0: { s: .5, v: .6, g: [1, .06, 60, 700], b: [95, 48, .045, .5], m: [], t: [46, .36, 200, 330, .016, .7, 3] },
  toprak1: { s: .55, v: .58, g: [.8, .05, 250, 2000], b: [120, 60, .03, .3], m: [], t: [60, .42, 480, 760, .011, .7, 3] },
  toprak2: { s: .6, v: .68, g: [1, .1, 35, 380], b: [80, 40, .08, .8], m: [], t: [34, .42, 110, 170, .024, .8, 3] },
  toprak3: { s: .85, v: .62, g: [.7, .035, 120, 1300], b: [100, 50, .05, .5], m: [], t: [22, .62, 330, 420, .034, .85, 3] },
  tas: { s: .85, v: 1, g: [1, .03, 300, 6500], b: [230, 70, .13, 1], m: [[540, .045, .4], [905, .035, .32], [1390, .028, .22]], t: [38, .6, 420, 1500, .013, .5, 0] },
  lav: { s: 1.1, v: .85, g: [.6, .3, 1800, 7000], b: [150, 48, .16, .6], m: [], t: [22, .85, 130, 260, .045, .75, 2] },
  demir: { s: .95, v: .74, g: [.55, .02, 400, 5000], b: [240, 110, .06, .6], m: [[417, .24, .5], [1003, .2, .4], [1594, .15, .3], [2521, .09, .2]], t: [9, .4, 900, 1500, .03, .22, 1] },
  buz: { s: 1.05, v: .7, g: [.9, .012, 2500, 12000], b: [420, 210, .02, .25], m: [[2310, .13, .28], [3180, .17, .3], [4490, .11, .24], [5930, .09, .2], [7340, .06, .14]], t: [46, .8, 3200, 5200, .03, .27, 1] },
  titanyum: { s: 1.5, v: .66, g: [.45, .012, 800, 8000], b: [300, 170, .035, .4], m: [[688, .5, .34], [692.5, .5, .3], [1899, .38, .3], [3715, .24, .22], [6140, .12, .1]], t: [6, .5, 2400, 2600, .06, .16, 1] },
  kristal: { s: 1.9, v: .62, g: [.4, .008, 3000, 12000], b: [500, 300, .015, .15], m: [[1318, .62, .3], [1322, .6, .24], [1976, .55, .26], [2637, .42, .2], [3951, .3, .12]], t: [22, 1.2, 2637, 4000, .09, .13, 1] },
  metan: { s: 1.4, v: .85, g: [1, .4, 700, 6000], b: [200, 45, .2, .7], m: [], t: [26, .8, 140, 500, .03, .35, 2] },
  altin: { s: 1.7, v: .64, g: [.3, .012, 500, 4000], b: [260, 150, .04, .5], m: [[523, .6, .42], [1046, .48, .3], [1568, .36, .2], [2093, .24, .1]], t: [8, .6, 1046, 1050, .1, .14, 1] },
  manyetit: { s: 1.2, v: .74, g: [.4, .03, 200, 2400], b: [130, 118, .4, .6], m: [[196, .42, .4], [203, .42, .4], [588, .2, .22], [1211, .1, .16]], t: [16, .5, 800, 700, .012, .25, 0] },
  jeot: { s: 1.8, v: .78, g: [1, .03, 300, 6000], b: [230, 90, .07, .7], m: [[620, .04, .3], [980, .03, .24]], t: [34, 1.3, 1760, 2600, .1, .42, 1] },
  uranyum: { s: 1.4, v: .7, g: [.35, .02, 900, 5000], b: [240, 180, .05, .25], m: [[554, .4, .3], [587, .4, .3], [1660, .2, .16]], t: [46, 1.2, 3300, 500, .004, .95, 0] },
  kalinti: { s: 1.4, v: .7, g: [.5, .02, 200, 1800], b: [330, 260, .06, .8], m: [[262, .1, .7], [715, .06, .4], [1390, .035, .2]], t: [9, .7, 262, 460, .05, .6, 1] } };
const OZEL = { 7: 'metan', 8: 'altin', 12: 'manyetit', 9: 'jeot', 10: 'uranyum', 11: 'kalinti' }, HAM = ['demir', 'buz', 'titanyum', 'kristal'];
export const madde = (k, m, kat) => k === 2 ? 'tas' : k === 3 ? 'lav' : OZEL[k] || (m ? HAM[m - 1] : 'toprak' + Math.min(3, Math.max(0, kat | 0)));
const zarK = t => () => { t = t + 0x6D2B79F5 | 0; let x = Math.imul(t ^ t >>> 15, 1 | t); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
// ufak: kazarken çıkan kısa ufalanma; kırılmanın yalnız başı ve birkaç tanesi
export function kirikSes(ad, sr = 44100, tohum = 1, ufak = 0) { const q = SES[ad], r = zarK(tohum * 7919 + ad.length * 131 + ad.charCodeAt(ad.length - 1)), n = Math.round((ufak ? Math.min(.16, q.s) : q.s) * sr), o = new Float32Array(n), P = 2 * Math.PI, sap = () => 1 + (r() - .5) * .09;
  { const [a, d, al, ust] = q.g, ka = 1 - Math.exp(-P * Math.min(ust, sr * .45) / sr), kb = 1 - Math.exp(-P * al / sr), D = ufak ? Math.min(d, .03) : d; let x = 0, y = 0; for (let i = 0; i < n; i++) { const t = i / sr; x += ka * (r() * 2 - 1 - x); y += kb * (x - y); o[i] += (x - y) * a * Math.exp(-t / D) * 1.6; } }
  if (!ufak) { const [f0, f1, d, a] = q.b; let f = 0; for (let i = 0; i < n; i++) { const t = i / sr; f += P * (f1 + (f0 - f1) * Math.exp(-t / d * 1.6)) / sr; o[i] += Math.sin(f) * a * Math.exp(-t / d); } }
  for (const [f, d, a] of q.m) { const w = P * f * (f > 1000 ? sap() : 1) / sr, D = ufak ? Math.min(d * .5, .05) : d, g = a * (ufak ? .6 : 1), z = r() * P; for (let i = 0; i < n; i++) o[i] += Math.sin(w * i + z) * g * Math.exp(-i / sr / D); }
  { const [c, y, f, ar, d, a, tur] = q.t, N = ufak ? 3 : c; for (let j = 0; j < N; j++) { const u = r(), b = Math.floor((ufak ? u * .06 : .015 + u * u * y) * sr), F = f + r() * ar, g = a * (.35 + .65 * r()) * (1 - u * .6), L = Math.min(n - b, Math.floor(d * 7 * sr)), D = d * (.6 + r() * .8); let h = 0;
    if (tur === 3) { const ku = 1 - Math.exp(-P * F * 1.5 / sr), ka = 1 - Math.exp(-P * F * .5 / sr); let x = 0, x2 = 0, y = 0; for (let i = 0; i < L; i++) { x += ku * (r() * 2 - 1 - x); x2 += ku * (x - x2); y += ka * (x2 - y); o[b + i] += (x2 - y) * 5 * g * Math.exp(-i / sr / D) * Math.min(1, i / (sr * .002)); } continue; }
    for (let i = 0; i < L; i++) { const t = i / sr, e = Math.exp(-t / D); h += P * (tur === 2 ? F * (1 + t * 9) : F) / sr; o[b + i] += (tur ? Math.sin(h) : Math.sin(h) * .6 + (r() * 2 - 1) * .5) * g * e * Math.min(1, i / (sr * .0008)); } } }
  let u = 0; for (const v of o) u = Math.max(u, Math.abs(v)); const g = q.v / (u || 1), son = Math.round(ufak ? sr * .02 : n * .3); for (let i = 0; i < n; i++) o[i] *= g * Math.min(1, i / (sr * .0006), (n - 1 - i) / son); return o; }
