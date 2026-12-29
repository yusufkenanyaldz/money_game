// Boya yayı: hayvan iki ayağı üstüne kalkar, ön ayağıyla yayı tutar, ötekiyle kirişi çeker. Duruş kosPoz'un üstüne biner.
import * as T from 'three'; import { egri } from './kup.js';
export const yayBoy = m => 3.4 + m.kenar[4] * .2; // küp cinsinden yayın yarı boyu
const kar = (a, b, k) => a + (b - a) * k;
// a: ayağa kalkma 0-1, ger: kirişin çekilmesi 0-1
export function okPoz(H, a, ger, nis = 0) {
  if (a <= .001) return; const m = H.m, P = H.par, L = m.parca, pg = L.govde.pivot, on = P.onL ? 'on' : 'kanat', iki = m.yuru === 'iki';
  // dört ayaklı doğrulur: bacaklar yerde kalsın diye gövde kalçadan döner. Okçu gibi yan durur: sol omuz hedefe bakar
  const th = iki ? 0 : (m.ozel === 'kabuk' || m.yuru === 'hop' ? 1.32 : 1.5) * a, ps = -(iki ? .5 : .62) * a - nis, c = Math.cos(th), s = Math.sin(th);
  if (!iki) { const h = L.arkL.pivot, oy = h[1] - pg[1], oz = h[2] - pg[2]; P.govde.position.y = kar(P.govde.position.y, h[1] - (oy * c - oz * s), a); P.govde.position.z = kar(P.govde.position.z, h[2] - (oy * s + oz * c), a); for (const y of 'LR') P['ark' + y].rotation.x -= th; if (P.kuy1) P.kuy1.rotation.x -= th * .8; }
  q1.setFromEuler(P.govde.rotation); q2.setFromAxisAngle(YU, ps).multiply(q3.setFromAxisAngle(XU, th)); P.govde.rotation.setFromQuaternion(q1.slerp(q2, a)); /* önce doğrulur, sonra dikey eksende yan döner */ P.kafa.rotation.x = kar(P.kafa.rotation.x, -th, a); P.kafa.rotation.y = kar(P.kafa.rotation.y, -ps * .9, a);
  // kollar hedefe göre yönelir: sol ön ayak yayı ileri uzatır, sağ ön ayak kirişteki yeri tutar
  const k0 = P.govde.parent; k0.updateMatrixWorld(true); IK.copy(k0.matrixWorld).invert(); const yer = (n, v) => v.setFromMatrixPosition(P[n].matrixWorld).applyMatrix4(IK);
  const cev = (ad, yon) => { const p = P[ad]; p.parent.getWorldQuaternion(q1); k0.getWorldQuaternion(q2); q1.premultiply(q2.invert()).invert(); D.copy(yon).normalize().applyQuaternion(q1); q2.setFromUnitVectors(AS, D); q1.setFromEuler(p.rotation); p.rotation.setFromQuaternion(q1.slerp(q2, a)); p.updateMatrixWorld(true); };
  cev(on + 'L', D1.set(-.1, .08, -1)); if (P[on + 'AL']) cev(on + 'AL', D1.set(-.1, .1, -1));
  const uz = kolBoy(H, on + 'L'), bl = yayBoy(m), nk = yer(on + 'L', new T.Vector3()).add(D1.set(-.1, .08, -1).normalize().multiplyScalar(uz)); nk.z += bl * (.3 + ger * .77) + .6;
  const om = yer(on + 'R', new T.Vector3()); if (P[on + 'AR']) { D1.subVectors(nk, om).normalize().lerp(D2.set(.75, .05, .75).normalize(), .25 + ger * .5); cev(on + 'R', D1); cev(on + 'AR', D1.subVectors(nk, yer(on + 'AR', om))); } else cev(on + 'R', D1.subVectors(nk, om));
}
const YU = new T.Vector3(0, 1, 0), XU = new T.Vector3(1, 0, 0), q3 = new T.Quaternion(), IK = new T.Matrix4(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), D = new T.Vector3(), D1 = new T.Vector3(), D2 = new T.Vector3(), AS = new T.Vector3(0, -1, 0);
const kolBoy = (H, ad) => { H.klB ||= {}; return H.klB[ad] ||= (() => { const m = H.m, al = ad.replace(/([LR])$/, 'A$1'), L = [ad, al].filter(n => H.par[n]).map(n => m.adlar.indexOf(n)); let en = 1; for (const q of m.kup) if (L.includes(q.p)) en = Math.max(en, m.parca[ad].pivot[1] - q.y); return en - .2; })(); };
const elV = new T.Vector3();
// ön ayağın ucu, dünyadaki yeri (H.ciz'den sonra)
export function el(H, y, v = elV) { const on = H.par.onL ? 'on' : 'kanat', ad = H.par[on + 'A' + y] ? on + 'A' + y : on + y, i = H.m.adlar.indexOf(ad), pv = H.m.parca[ad].pivot, k = H.m.kup; H.elB ||= {}; const b = H.elB[ad] ||= (() => { let en = 0; for (const q of k) if (q.p === i) en = Math.max(en, pv[1] - q.y); return Math.max(.5, en - .2); })(); return v.set(0, -b, 0).applyMatrix4(H.par[ad].matrixWorld); }
const EN = 260, M = new T.Matrix4(), Q = new T.Quaternion(), S = new T.Vector3(), A = new T.Vector3(), B = new T.Vector3(), C = new T.Color(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(), Z = new T.Vector3(), R = new T.Matrix4();
export function yayKur(sc) {
  const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), egri(new T.MeshStandardMaterial({ roughness: .55 })), EN); im.frustumCulled = false; im.castShadow = true; im.count = 0; for (let i = 0; i < EN; i++) im.setColorAt(i, C.set('#fff')); sc.add(im); let n = 0;
  const G = { im, bas() { n = 0; }, son() { im.count = n; im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = true; im.visible = n > 0; },
    kup(p, b, r, q = Q.identity()) { if (n >= EN) return; im.setMatrixAt(n, M.compose(p, q, S.setScalar(b))); im.setColorAt(n++, C.set(r)); },
    cubuk(a, b, k, r) { if (n >= EN) return; A.subVectors(b, a); const u = A.length(); if (u < 1e-4) return; Q.setFromUnitVectors(X, A.divideScalar(u)); im.setMatrixAt(n, M.compose(B.addVectors(a, b).multiplyScalar(.5), Q, S.set(u, k, k))); im.setColorAt(n++, C.set(r)); },
    ok(uc, yon, u, r, b = 1) { const s = uc.clone().addScaledVector(yon, -u); G.cubuk(s, uc, .055 * b, '#8a5a34'); for (let i = 0; i < 3; i++) G.cubuk(uc.clone().addScaledVector(yon, -.12 * i * b), uc.clone().addScaledVector(yon, (-.12 * i + .13) * b), (.2 - Math.abs(i - 1) * .06) * b, r); for (const d of [0, .1]) G.cubuk(s.clone().addScaledVector(yon, d), s.clone().addScaledVector(yon, d + .08), .15 * b, '#f4efe4'); },
    // e: yayı tutan el, yon: okun yönü, yat: yayın yatıklığı, by: boy, dolu: okun ucunda boya var
    yay(e, yon, ger, by, r, yat = .95, dolu = 1) {
      Z.copy(yon).normalize(); Y.set(0, 1, 0).applyAxisAngle(Z, yat); Y.addScaledVector(Z, -Y.dot(Z)).normalize(); const yn = Z.clone(), us = Y.clone(), h = by * (1 - ger * .1), eg = by * (.3 + ger * .2), N = 6, P = t => e.clone().addScaledVector(us, t * h).addScaledVector(yn, (1 - Math.pow(Math.abs(t), 1.7)) * eg * .5 - eg * .5 * Math.abs(t));
      R.makeBasis(new T.Vector3().crossVectors(us, yn), us, yn); const q = new T.Quaternion().setFromRotationMatrix(R); for (let i = -N; i <= N; i++) { const t = i / N; if (n < EN) G.kup(P(t), by * (.17 - Math.abs(t) * .05), Math.abs(i) === N ? '#ffd070' : Math.abs(i) < 2 ? '#5a3424' : i % 2 ? '#a8683a' : '#8f5530', q); }
      const nk = e.clone().addScaledVector(yn, -by * (.24 + ger * .62)); G.cubuk(P(1), nk, by * .035, '#f4efe4'); G.cubuk(P(-1), nk, by * .035, '#f4efe4'); if (dolu) G.ok(nk.clone().addScaledVector(yn, by * 1.28), yn, by * 1.28, r, by / .8); return nk; } };
  return G;
}
