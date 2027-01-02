// Posta kutusu, fırının tezgâhındaki ürünler ve mektubu getirip paketi götüren leylek. Kurallar posta.js'te. Leylek dünyanın her yerine uçtuğu için rengini yitirmemiş
import * as T from 'three'; import { yigin, egri } from './kup.js'; import { hazirla, kutu } from './modeller.js'; import { hayvanKur } from './hayvan.js'; import { POSTAY, FRY } from './koyplan.js'; import { UFAKUR, URGRI } from './urun.js';
const A = Math.abs, kis = (v, a, b) => Math.max(a, Math.min(b, v)), yum = u => { u = kis(u, 0, 1); return u * u * (3 - 2 * u); }, kar = (a, b, u) => a + (b - a) * u;
const RENK = ['#f7f3ea', '#2d2933', '#e4572e', '#dcd6ce', '#2d2933'], KK = .15, KUTUY = 1.72, OLCEK = .078; // KUTUY: kutunun damı
const kanat = s => ({ ust: 'govde', pivot: [s * 3, 11, 0], vox: kutu(s < 0 ? -15 : 4, s < 0 ? -4 : 15, 11, 11, -4, 5, (x, y, z) => { const k = A(x) - 4; if (z < -4 + k * .3 || z > 5 - (k > 8 ? 2 : 0) || k > 7 && z > 1 && (A(x) + z) % 2) return 0; return k > 7 || z > 1 ? 2 : k % 4 === 3 ? 4 : 1; }) });
export const leylek = () => ({ ad: 'Leylek', yuru: 'yuz', renk: RENK, parca: {
  govde: { pivot: [0, 10, 0], vox: kutu(-3, 3, 7, 13, -5, 5, (x, y, z) => { const u = x / 3.4, v = (y - 10) / 3.5, w = z / 5.9; return u * u + v * v + w * w > 1 ? 0 : y < 9 ? 4 : 1; }) },
  boy: { ust: 'govde', pivot: [0, 12, -5], vox: kutu(-1, 1, 11, 16, -7, -5, 1) },
  kafa: { ust: 'boy', pivot: [0, 17, -7], vox: [...kutu(-2, 2, 17, 20, -10, -6, (x, y, z) => A(x) === 2 && (y === 17 || y === 20 || z === -6) ? 0 : A(x) === 2 && y === 19 && z === -9 ? 5 : 1), ...kutu(0, 0, 18, 18, -19, -11, 3), ...kutu(-1, 1, 18, 18, -13, -11, 3), ...kutu(0, 0, 19, 19, -13, -11, 3)] },
  onL: kanat(-1), onR: kanat(1),
  kuy1: { ust: 'govde', pivot: [0, 10, 5], vox: kutu(-2, 2, 9, 10, 6, 9, (x, y, z) => z > 8 && A(x) === 2 ? 0 : 1) },
  bacL: { ust: 'govde', pivot: [-1.5, 7, 1], vox: [...kutu(-2, -2, 0, 6, 1, 1, 3), [-2, 0, 0, 3], [-2, 0, -1, 3], [-1, 0, -1, 3], [-3, 0, -1, 3]] }, bacR: { ust: 'govde', pivot: [1.5, 7, 1], vox: [...kutu(2, 2, 0, 6, 1, 1, 3), [2, 0, 0, 3], [2, 0, -1, 3], [1, 0, -1, 3], [3, 0, -1, 3]] },
}, goz: [[-2, 19, -9], [2, 19, -9]] });
let md; const leylekM = () => md ||= hazirla(leylek());
function poz(H, t, cirp, kon) { const P = H.par, k = Math.sin(t * 7.5); H.poz(); P.onL.rotation.z = kar(-k * .62 - .12, 1.36, kon) * (cirp ? 1 : 1); P.onR.rotation.z = -P.onL.rotation.z; P.govde.position.y -= k * .5 * (1 - kon); P.govde.rotation.x = kar(-.05, .14, kon); P.boy.rotation.x = kar(-1.05, 0, kon); P.kafa.rotation.x = kar(.95, 0, kon); const b = kar(-1.35, -.14, kon); P.bacL.rotation.x = b; P.bacR.rotation.x = b; P.kuy1.rotation.x = Math.sin(t * 7.5 - 1) * .1 * (1 - kon); }
export function postaKur(sc, { ses, tozAt }) {
  const kok = new T.Group(); kok.visible = false; sc.add(kok); const mal = egri(new T.MeshStandardMaterial({ vertexColors: true, roughness: .8 })), ek = (L, k, yer, ata = kok) => { const m = new T.Mesh(yigin(L, k), mal); m.castShadow = m.receiveShadow = true; m.position.set(...yer); ata.add(m); return m; };
  // kutu: direk, yuvarlak gövde, kapak, yandaki kırmızı bayrak
  const [px, pz] = POSTAY, kutuG = new T.Group(); kutuG.position.set(px, 0, pz); kok.add(kutuG);
  ek([...kutu(0, 0, 0, 6, 0, 0, '#7a4f2e'), ...kutu(-1, 1, 0, 0, -1, 1, '#8f887c'), ...kutu(-2, 2, 7, 10, -3, 3, (x, y, z) => A(x) === 2 && y === 10 ? 0 : z === -3 ? (y === 9 && A(x) < 2 ? '#22344a' : '#4f8fb5') : y === 7 ? '#2f6688' : '#3d7ea6')], KK, [0, KK / 2, 0], kutuG);
  const bay = new T.Group(); bay.position.set(-2.9 * KK, 8.5 * KK, -.5 * KK); kutuG.add(bay); ek([...kutu(0, 0, 0, 3, 0, 0, '#e8e0d4'), ...kutu(0, 0, 3, 4, -2, 0, '#e4572e')], KK, [0, 0, 0], bay);
  // üstünde süzülen işaret: mektup ya da pişmiş ürün
  const zarf = ek(kutu(-4, 4, 0, 5, 0, 0, (x, y) => !x && y === 2 || A(x) < 2 && y === 2 ? '#e4572e' : y === 5 - Math.round((4 - A(x)) * .7) || y > 5 - (4 - A(x)) * .7 && y === 5 ? '#d8c8a8' : '#fff6e2'), .085, [px, 2.6, pz]); zarf.castShadow = false;
  let tez = new T.Group(), isaret = null, L = null, son = '', bayA = 0, bayH = 0, zm = 0, zrfV = 0; kok.add(tez);
  const at = g => { g.traverse(q => q.geometry?.dispose()); g.parent?.remove(g); }, ufak = (u, r, k, yer, ata) => ek(UFAKUR[u].map(([x, y, z, c]) => [x, y, z, (r || URGRI)[c - 1]]), k, yer, ata);
  // leyleğin gelişi: 'mektup' getirir, 'paket' götürür. an: kutuya varınca, son: gözden kaybolunca
  const YOL = { gel: 2.5, dur: 1.5, git: 2.7 }, geldigi = [8, 9.5, 24], v = new T.Vector3();
  const O = { kok, get kus() { return L; }, get kutu() { return new T.Box3(new T.Vector3(px - .7, 0, pz - .8), new T.Vector3(px + .7, 3.3, pz + .8)); },
    ac(a) { kok.visible = !!a; if (!a && L) { L.H.yokEt(); if (L.pk) at(L.pk); L = null; } },
    // mektup: bekleyen var mı, hazir: [{ u, r }] tezgâhta duranlar (r yoksa gri)
    kur(mektup, hazir) { const k = JSON.stringify([mektup ? 1 : 0, hazir]); if (k === son) return; son = k; at(tez); tez = new T.Group(); kok.add(tez); zrfV = mektup && !hazir.length; bayH = mektup || hazir.length ? 1 : 0;
      hazir.forEach((h, i) => { for (let j = 0; j < 3; j++) { const m = ufak(h.u, h.r, h.u ? .09 : .1, [FRY[0] + .1 + i * .55 + j * .62 - hazir.length * .1, 1.08, FRY[1] - 1.82], tez); if (h.u) m.rotation.x = -.35; } });
      if (isaret) at(isaret); isaret = null; if (hazir.length) { isaret = new T.Group(); ufak(hazir[0].u, hazir[0].r, .15, [0, 0, 0], isaret); isaret.position.set(px, 2.6, pz); kok.add(isaret); } },
    leylek(is, h, an, bit) { if (L) return false; L = { H: hayvanKur(sc, leylekM(), RENK, KK, 1), t: 0, is, h, an, bit, pk: null }; const H = L.H; H.m.kup.forEach((_, i) => H.boya(i, 1)); H.uS.uSay.value = 0; H.durum(); H.kok.rotation.order = 'YXZ'; H.gizle(0); H.kapak.visible = false; H.kok.position.set(px + geldigi[0], geldigi[1], pz + geldigi[2]); return true; },
    kare(dt) { if (!kok.visible) return; zm += dt; bayA += (bayH - bayA) * Math.min(1, dt * 7); bay.rotation.x = -1.45 * (1 - bayA); zarf.visible = !!zrfV && !L; if (isaret) isaret.visible = !L; for (const q of [zarf, isaret]) if (q) { q.position.y = 2.45 + Math.sin(zm * 2.4) * .1; q.rotation.y = Math.sin(zm * 1.1) * .35; }
      if (!L) return; L.t += dt; const H = L.H, P = H.kok.position, t = L.t, t1 = YOL.gel, t2 = t1 + YOL.dur, zem = KUTUY;
      if (t < t1) { const u = t / t1, e = 1 - (1 - u) ** 2, kon = yum((u - .82) / .18); poz(H, t, 1, kon); P.set(px + geldigi[0] * (1 - e) + Math.sin(u * Math.PI) * 2.2, zem + geldigi[1] * (1 - e) ** 1.25 + Math.sin(yum((u - .7) / .3) * Math.PI) * .25, pz + geldigi[2] * (1 - e)); const ya = Math.atan2(px - P.x, pz - P.z); H.kok.rotation.set(-.1 * (1 - kon) + .25 * yum((u - .7) / .2) * (1 - kon), kar(ya + Math.PI, 0, yum((u - .72) / .28)), 0); }
      else if (t < t2) { const u = (t - t1) / YOL.dur; poz(H, t, 0, 1); P.set(px, zem, pz); H.kok.rotation.set(0, 0, 0); const eg = Math.sin(yum((u - .15) / .6) * Math.PI); H.par.boy.rotation.x = -eg * .75; H.par.kafa.rotation.x = -eg * .5; H.par.govde.rotation.x = .14 - eg * .2; if (!L.v && u > .45) { L.v = 1; if (L.is === 'paket') { ses.zip(); L.pk = new T.Group(); ek([...kutu(-3, 3, 0, 4, -2, 2, (x, y, z) => !x || !z ? '#e4572e' : '#d9b078'), ...kutu(-1, 1, 5, 5, 0, 0, '#e4572e')], .062, [0, -.34, 0], L.pk); sc.add(L.pk); for (let i = 0; i < 8; i++) tozAt(px, zem + .6, pz - .6, i & 1 ? '#fff6ea' : '#ffc24a', 1, 1.8, .1); } else ses.tik(); L.an?.(); } }
      else { const u = (t - t2) / YOL.git, kalk = yum(u / .16); poz(H, t, 1, 1 - kalk); P.set(px - Math.sin(u * 1.5) * 5.5, zem + u * 3.4 + u * u * 8, pz + u * u * 27 + u * 1.5); const ya = Math.PI + .5 * kalk; H.kok.rotation.set(-.18 * kalk * (1 - u), ya * yum(u / .22), .16 * Math.sin(u * 3) * kalk); if (u > .75) { const k = Math.max(.01, 1 - (u - .75) / .25); H.kok.scale.setScalar(OLCEK * k); } if (u >= 1) { const b = L.bit; H.yokEt(); if (L.pk) at(L.pk); L = null; b?.(); return; } }
      if (!(t > t2 && (t - t2) / YOL.git > .75)) H.kok.scale.setScalar(OLCEK); H.goz = t % 3.7 < .12 ? 0 : 1; H.gizle(0); H.kapak.visible = true; H.ciz(dt);
      if (L.pk) { /* paket gaganın ucunda sallanır */ H.kok.updateMatrixWorld(true); H.par.kafa.localToWorld(v.set(0, 18 - 17, -18 + 7)); L.pk.position.copy(v); L.pk.rotation.z = Math.sin(t * 5) * .14; L.pk.scale.setScalar(H.kok.scale.x / OLCEK); } } };
  return O; }
