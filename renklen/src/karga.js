// Gri devin yaveri. Yay doluyken üstünden dalar, hayvanın arka yarısının rengini kapar ve önünde kaçar; okla vurulursa rengi düşürür. Hiç boyanmaz, dost olmaz (kullanıcı kuralı).
// Kaçırılırsa renk o koşuda geri gelmez, eve dönünce yerindedir: kayda hiçbir şey yazılmaz. Kuralları kosu.js kargaAdim'da.
import { hazirla, kutu } from './modeller.js'; import { hayvanKur } from './hayvan.js'; import { KRG } from './kosu.js';
const A = Math.abs, kis = (v, a, b) => Math.max(a, Math.min(b, v)), yum = u => { u = kis(u, 0, 1); return u * u * (3 - 2 * u); }, kar = (a, b, u) => a + (b - a) * u;
export const RENK = ['#7d7a86', '#56535f', '#b9b4bd', '#918d9a', '#fff3cf'], BB = .15, TASI = .45; // TASI: hayvanın bu kadarının rengi gider
const kanat = s => ({ ust: 'govde', pivot: [s * 3, 6, 0], vox: kutu(s < 0 ? -13 : 4, s < 0 ? -4 : 13, 6, 6, -4, 5, (x, y, z) => { const k = A(x) - 4, uc = k > 5 && (A(x) + 1) % 2; if (z < -4 + k * .35 || z > 4 - (k > 6 ? 2 : 0) || uc && z > 1) return 0; return z > 1 ? 2 : k % 3 ? 1 : 4; }) });
export const karga = () => ({ ad: 'Karga', yuru: 'yuz', renk: RENK, parca: {
  govde: { pivot: [0, 6, 0], vox: kutu(-3, 3, 3, 8, -5, 5, (x, y, z) => { const w = z < -3 ? 2 : z > 3 ? 1 : 3; if (A(x) > w || A(x) === 3 && (y < 5 || y > 7) || z > 3 && y < 5) return 0; return y < 5 ? 4 : (x * 7 + y * 13 + z * 5 + 99) % 6 ? 1 : 2; }) },
  kafa: { ust: 'govde', pivot: [0, 8, -4], vox: [...kutu(-2, 2, 7, 12, -9, -4, (x, y, z) => { if (A(x) === 2 && (y === 7 || y === 12 || z === -4)) return 0; if (A(x) === 2 && y === 10 && z < -7) return 5; return y > 10 ? 2 : 1; }), ...kutu(-1, 1, 8, 9, -14, -10, (x, y, z) => A(x) === 1 && z < -12 || y === 9 && z < -13 ? 0 : 3), ...kutu(0, 0, 13, 13, -7, -5, () => 2)] },
  onL: kanat(-1), onR: kanat(1),
  kuy1: { ust: 'govde', pivot: [0, 6, 5.5], vox: kutu(-3, 3, 5, 6, 6, 11, (x, y, z) => A(x) > (z - 4) * .6 || y === 6 && z > 8 || z > 10 && A(x) % 2 ? 0 : z > 8 ? 2 : 1) },
}, goz: [[-2, 10, -9], [2, 10, -9]] });
let md; export const kargaModel = () => md ||= hazirla(karga());
export function kargaPoz(H, t, hiz = 1, don = 0) { const P = H.par, k = Math.sin(t * 9 * hiz); H.poz(); P.onL.rotation.z = -k * .8 - .1; P.onR.rotation.z = -P.onL.rotation.z; P.govde.position.y -= k * .7; P.kafa.rotation.y = don; P.kuy1.rotation.x = Math.sin(t * 9 * hiz - 1) * .15; }
export function kargaKur(sc) { const m = kargaModel(), H = hayvanKur(sc, m, RENK, BB, 1); m.kup.forEach((_, i) => H.boya(i, 1)); H.uS.uSay.value = 0; H.durum(); H.kok.rotation.order = 'YXZ'; H.gizle(1); H.kapak.visible = false; return H; }
// koşudaki hırsız. x: avci.js'in hedef saydığı şey
export function hirsizKur(sc, { ses, tozAt, titre }) {
  let x = null, tm = 0, Hv = null, sira = [], n = 0, ist = 0, renk = ['#ef7d2d'], hal = -1, vt = 0, top = null, gak = 0;
  const bitir = () => { if (Hv) { for (const i of sira) Hv.cal.delete(i); Hv.renkle(); } sira = []; n = ist = 0; Hv = null; top = null; };
  const X = { get x() { return x; }, get calinan() { return n; }, get renk() { return renk; },
    sil() { bitir(); if (x) x.H.yokEt(); x = null; hal = -1; }, gizle() { if (x) { x.H.gizle(1); x.H.kapak.visible = false; } },
    // hayvanın arka yarısı griye döner; aynı koşuda rengi zaten çalınmışsa yenisini almaz
    kap(H) { if (!sira.length) { Hv = H; const K = H.m.kup, L = [...K.keys()].sort((a, b) => K[b].z - K[a].z + (a * 37 % 11 - b * 37 % 11) * .12); sira = L.slice(0, Math.round(L.length * TASI)); const say = new Map(); for (const i of sira) { const r = H.renkOf(i); say.set(r, (say.get(r) || 0) + 1); } renk = [...say].sort((a, b) => b[1] - a[1]).slice(0, 4).map(q => q[0]); n = 0; } ist = 1; },
    vuruldu() { vt = 0; ist = 0; top = x.H.kok.position.clone(); for (let i = 0; i < 16; i++) tozAt(top.x, top.y, top.z, RENK[i % 3], 1, 4, .2); },
    kare(K, H, dt, g, nis, Y) { const k = K.krg; tm += g; vt += dt;
      // renk dalgası: çalınırken arkadan öne söner, dönerken önden arkaya yayılır
      if (Hv && sira.length) { const h = ist ? sira.length : 0, ad = Math.max(1, Math.ceil(sira.length * dt / .55)); let dg = 0; if (ist && n < h) { for (let j = 0; j < ad && n < h; j++) { const i = sira[n++]; Hv.cal.add(i); Hv.renk(i); } dg = 1; } else if (!ist && n > 0 && !top) { for (let j = 0; j < ad && n > 0; j++) { const i = sira[--n]; Hv.cal.delete(i); Hv.renk(i); } dg = 1; } if (dg) Hv.renkYenile(); if (!ist && !n && !top) bitir(); }
      // düşen renk hayvana döner
      if (top) { const u = kis((vt - .95) / .75, 0, 1), P = H?.kok.position; if (P) for (let i = 0; i < 9; i++) { const w = tm * 6 + vt * 5 + i * .7, b = yum(u); Y.kup(top.clone().lerp(P, b).add({ x: Math.cos(w) * .5, y: Math.sin(w * 1.3) * .4 + Math.sin(b * 3.14) * 1.2 - (1 - b) * Math.min(1, vt) * .5, z: Math.sin(w) * .5 }), .3, renk[i % renk.length]); } if (u >= 1) { top = null; ses.silkin(); titre(25); } }
      if (!k) { X.gizle(); hal = -1; return; } x ||= { krg: 1, q: { krg: 1, d: 1e9, cnv: { t: 4, hal: 1, d0: 0, x: 0, s: 0, y: 1 } }, H: kargaKur(sc), U: { vr: 1.15 }, sw: 0, st: 0 }; const B = x.H, P = B.kok.position, t = k.t; if (hal !== k.hal) { hal = k.hal; if (hal === 0) { ses.gak(); gak = tm; } }
      x.sw += ((nis ? 1 : 0) - x.sw) * Math.min(1, dt * 3); if (nis) x.st += dt; let ry = 0, rz = 0, rx = 0, hz = 1, don = 0; const onx = q => Math.sin(q * 1.25 + k.no) * 2.5, ony = q => 3.3 + Math.sin(q * 2.1) * .7;
      if (k.hal === 0) { const u = t / KRG.IN, a = yum(u); P.set(kar(K.x + k.y * 7, K.x, a), kar(9, K.y + 1.5, u * u), -(K.d + kar(26, .3, u))); ry = Math.PI - k.y * .3 * (1 - u); rx = .5 * (1 - a); hz = .6; }
      else if (k.hal === 1) { const u = yum(t / 1.1), s = x.sw; P.set(kar(K.x, onx(t), u) + Math.sin(x.st * 2.3) * 1.2 * s, kar(K.y + 1.5, ony(t), u) + Math.cos(x.st * 1.7) * .6 * s, -(K.d + kar(.3, 13.5, u))); rz = -Math.cos(t * 1.25 + k.no) * .35; if (tm - gak > 2.6) { gak = tm; ses.gak(); } /* arada dönüp güler */ don = 2.5 * Math.sin(kis((tm - gak) / .9, 0, 1) * Math.PI); }
      else if (k.hal === 2) { const u = kis(t / KRG.KAC, 0, 1); P.set(top0.x + k.y * u * u * 16, top0.y + (u < .12 ? -u * 3 : -.36 + (u - .12) ** 2 * 20), -(K.d + top0.z + u * 14)); rz = vt < 1.3 ? Math.sin(vt * 15) * .8 * (1 - vt / 1.3) : -k.y * .5 * yum((vt - 1.3) / .4); /* vurulunca bize döner, sersemler, sonra arkasını dönüp kaçar */ const yz = yum(vt / .22) * (1 - yum((vt - 1.7) / .45)); ry = kar(-k.y * .7 * u, Math.PI, yz); rx = -.12 * yz; hz = 1.8; if (Math.random() < .35) tozAt(P.x, P.y, P.z, RENK[(Math.random() * 3) | 0], 1, 1.4, .16); }
      else { const u = kis(t / KRG.KAC, 0, 1); P.set(onx(KRG.SURE) + k.y * u * 5, ony(KRG.SURE) + u * u * 15, -(K.d + 13.5 + u * 26)); rx = .4 * u; hz = 1.4; }
      if (k.hal === 1) top0 = { x: P.x, y: P.y, z: -P.z - K.d }; kargaPoz(B, tm + (nis ? x.st * .25 : 0), hz, don); B.kok.rotation.set(rx, ry, rz); B.kok.scale.setScalar(BB); B.goz = k.hal === 2 && vt < .5 ? 0 : k.hal === 2 && vt < 1.25 ? .4 : 1; B.gizle(0); B.kapak.visible = true; B.ciz(g);
      // çaldığı renk pençesinde parlar
      if (k.hal === 1 || k.hal === 3) for (let i = 0; i < 9; i++) { const w = tm * 3 + i * .7; Y.kup(P.clone().add({ x: Math.cos(w) * .34, y: -.95 + Math.sin(w * 1.7) * .26, z: Math.sin(w) * .34 }), .27, renk[i % renk.length]); } if (k.hal === 1 && g && Math.random() < .3) tozAt(P.x, P.y - .9, P.z, renk[0], 1, .6, .15); } };
  let top0 = { x: 0, y: 3, z: 13 }; return X; }
