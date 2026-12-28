// Küplerden hayvan: tek InstancedMesh, eklemli parçalar, boya durumu, düşen küpler
import * as T from 'three'; import { pahli, egri } from './kup.js';
export const V = .13;
let atlas; const numara = () => { if (atlas) return atlas; const c = document.createElement('canvas'); c.width = 64 * 9; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 576, 64); x.fillStyle = '#fff'; x.font = '700 46px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < 9; i++) x.fillText(i + 1, i * 64 + 32, 35); atlas = new T.CanvasTexture(c); atlas.anisotropy = 4; return atlas; };
const kis = (v, a, b) => Math.max(a, Math.min(b, v)), yum = (a, b, v) => { v = kis((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export function hayvanKur(sahne, m, renkler, boyut = V, sade = 0) {
  const n = m.kup.length, geo = sade ? new T.BoxGeometry(1, 1, 1) : pahli(.085).clone(), YED = 60, dur = new Float32Array((n + YED) * 4), rn = new Float32Array((n + YED) * 3);
  for (let i = 0; i < n + YED; i++) { dur[i * 4] = i < n ? m.kup[i].c : 1; dur[i * 4 + 1] = i < n ? 0 : 1; dur[i * 4 + 3] = (i * 7919 % 97) / 97; }
  geo.setAttribute('aD', new T.InstancedBufferAttribute(dur, 4)); geo.setAttribute('aC', new T.InstancedBufferAttribute(rn, 3)); // aD: numara, boya 0-1, vurgu, tohum
  const uS = { uNo: { value: numara() }, uSay: { value: 1 }, uZ: { value: 0 } }, mal = egri(new T.MeshStandardMaterial({ roughness: .62, metalness: 0 })), eski = mal.onBeforeCompile;
  mal.onBeforeCompile = (s, r) => { eski.call(mal, s, r); Object.assign(s.uniforms, uS); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aD;attribute vec3 aC;varying vec4 vD;varying vec3 vC;varying vec2 vU;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=aD;vC=aC;vU=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNo;uniform float uSay,uZ;varying vec4 vD;varying vec3 vC;varying vec2 vU;').replace('#include <color_fragment>', `
      vec3 alci=vec3(.60,.585,.57)*(.94+.12*vD.w);alci=mix(alci,mix(vec3(.9),vC,.72)*1.15,max(vD.z,0.)*(.8+.2*sin(uZ*5.)));
      if(vU.x>-1.&&uSay>0.){float d=texture2D(uNo,vec2((vD.x-1.+clamp(vU.x*1.12-.06,.02,.98))/9.,clamp(vU.y*1.12-.06,0.,1.))).r;alci=mix(alci,vec3(.10,.09,.09),d*uSay*(.5+.5*max(vD.z,0.)));}
      alci=mix(alci,vec3(.78,.04,.03),max(-vD.z,0.)*.92);
      diffuseColor.rgb=mix(alci,vC*(.95+.1*vD.w),vD.y);`); };
  const mesh = new T.InstancedMesh(geo, mal, n + YED); mesh.count = n; mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; sahne.add(mesh);
  const goz = new T.Mesh(new T.BoxGeometry(1, 1, 1), egri(new T.MeshStandardMaterial({ roughness: .62 }))); // göz kapağı
  const kapak = new T.InstancedMesh(goz.geometry, goz.material, Math.max(1, m.goz.length)); kapak.count = m.goz.length; kapak.frustumCulled = false; sahne.add(kapak);
  const boy = new Float32Array(n).fill(1), yok = new Uint8Array(n), rk = new T.Color(), mod = m.kup, kok = new T.Object3D(), par = {}; kok.rotation.order = 'YXZ';
  for (const a of m.adlar) { const p = m.parca[a], g = new T.Object3D(), u = p.ust ? m.parca[p.ust].pivot : [0, 0, 0]; g.position.set(p.pivot[0] - u[0], p.pivot[1] - u[1], p.pivot[2] - u[2]); g.userData.o = g.position.clone(); par[a] = g; (p.ust ? par[p.ust] : kok).add(g); }
  const pl = m.adlar.map(a => par[a]), uc = []; // havada uçan küpler
  const JN = m.adlar.length * 9, gorS = new Float32Array(JN), hamS = new Float32Array(JN), fark = new Float32Array(JN);
  const H = { m, mesh, kok, par, boy, yok, kapak, uS, goz: 1, V,
    renk(i) { rk.set(renkler[mod[i].c - 1]); rn.set([rk.r, rk.g, rk.b], i * 3); },
    renkle() { for (let i = 0; i < n; i++) H.renk(i); geo.attributes.aC.needsUpdate = true; kapR(); },
    gz: 0, gizle(v) { H.gz = v; mesh.visible = !v; },
    yeniRenk(L) { renkler = L; H.renkle(); },
    durum() { geo.attributes.aD.needsUpdate = true; },
    boya(i, v) { dur[i * 4 + 1] = v; }, vurgu(i, v) { dur[i * 4 + 2] = v; }, dur,
    sac(i, hiz) { H.yaz(i, M1); const p = new T.Vector3().setFromMatrixPosition(M1); uc.push({ i, p, v: hiz, r: new T.Vector3(Math.random() * 6, Math.random() * 6, 0), t: 0, k: kok.scale.x * boy[i] }); },
    yaz(i, M) { const q = mod[i], pv = m.parca[m.adlar[q.p]].pivot; M.copy(pl[q.p].matrixWorld); const e = M.elements, x = q.x - pv[0], y = q.y - pv[1], z = q.z - pv[2], b = yok[i] ? 0 : boy[i]; e[12] += e[0] * x + e[4] * y + e[8] * z; e[13] += e[1] * x + e[5] * y + e[9] * z; e[14] += e[2] * x + e[6] * y + e[10] * z; for (let j = 0; j < 12; j++) e[j] *= b; return M; },
    // yumuşak geçiş: hareket değişince son görünen duruşla yenisi arasındaki fark sönerek kapanır
    gsn: 0, gs: 1, gec(sn = .22) { H.yeniG = sn; },
    yumusat(dt) { let j = 0; for (const a of m.adlar) { const p = par[a], L = [p.position, p.rotation, p.scale]; for (let q = 0; q < 3; q++) for (const e of 'xyz') { const ham = L[q][e]; if (H.yeniG && H.gor) { let f = gorS[j] - ham; if (q === 1) f = Math.atan2(Math.sin(f), Math.cos(f)); fark[j] = f; } hamS[j] = ham; j++; } } if (H.yeniG) { H.gs = H.yeniG; H.gsn = H.gor ? H.yeniG : 0; H.yeniG = 0; } H.gsn = Math.max(0, H.gsn - dt); const u = H.gsn / H.gs, k = u * u * (3 - 2 * u); j = 0; for (const a of m.adlar) { const p = par[a], L = [p.position, p.rotation, p.scale]; for (let q = 0; q < 3; q++) for (const e of 'xyz') { gorS[j] = L[q][e] = hamS[j] + fark[j] * k; j++; } } H.gor = 1; },
    geri() { let j = 0; for (const a of m.adlar) { const p = par[a], L = [p.position, p.rotation, p.scale]; for (let q = 0; q < 3; q++) for (const e of 'xyz') L[q][e] = hamS[j++]; } },
    ciz(dt) { H.yumusat(dt); kok.updateMatrixWorld(true); for (let i = 0; i < n; i++) mesh.setMatrixAt(i, H.yaz(i, M1)); let s = n; for (let j = uc.length - 1; j >= 0; j--) { const u = uc[j]; u.t += dt; u.v.y -= 20 * dt; u.p.addScaledVector(u.v, dt); if (u.p.y < V * .5) { u.p.y = V * .5; u.v.y *= -.42; u.v.x *= .7; u.v.z *= .7; } if (u.t > 2.4) { uc.splice(j, 1); continue; } if (s < n + YED) { E1.set(u.r.x * u.t, u.r.y * u.t, 0); M1.makeRotationFromEuler(E1).scale(V1.setScalar(u.k * Math.min(1, (2.4 - u.t) * 2))).setPosition(u.p); mesh.setMatrixAt(s, M1); for (let k = 0; k < 3; k++) rn[s * 3 + k] = rn[u.i * 3 + k]; s++; } } mesh.count = s; mesh.instanceMatrix.needsUpdate = true; if (uc.length) geo.attributes.aC.needsUpdate = true;
      m.goz.forEach((g, i) => { const pv = m.parca.kafa.pivot; M1.copy(par.kafa.matrixWorld); const k = Math.max(.001, 1 - H.goz); M2.makeScale(1.07, 1.07 * k, 1.07).setPosition(g[0] - pv[0], g[1] - pv[1] + .53 * (1 - k), g[2] - pv[2]); M1.multiply(M2); kapak.setMatrixAt(i, M1); }); kapak.instanceMatrix.needsUpdate = true; kapak.visible = H.goz < .98 && !H.gz; H.geri(); },
    poz() { for (const a of m.adlar) { par[a].rotation.set(0, 0, 0); par[a].position.copy(par[a].userData.o); par[a].scale.set(1, 1, 1); } },
    yokEt() { sahne.remove(mesh, kapak); mesh.dispose(); geo.dispose(); mal.dispose(); kapak.dispose(); } };
  function kapR() { if (!m.goz.length) return; rk.set(renkler[mod[m.dolu.get(m.goz[0][0] + ',' + (m.goz[0][1] + 1) + ',' + (m.goz[0][2] + (m.goz[0][2] < -8 ? 1 : 0)))]?.c - 1] || renkler[0]); goz.material.color.copy(rk); }
  kok.scale.setScalar(boyut); H.renkle(); return H;
}
const M1 = new T.Matrix4(), M2 = new T.Matrix4(), V1 = new T.Vector3(), E1 = new T.Euler();
// ---- hareketler. f = adım evresi (radyan), g = güç 0-1
export function kosPoz(H, f, g, o = {}) {
  const P = H.par, s = Math.sin(f), c = Math.cos(f), iki = H.m.yuru === 'iki', hop = H.m.yuru === 'hop', kab = H.m.ozel === 'kabuk'; H.poz();
  const hv = o.hava || 0, kay = o.kay || 0, k = (1 - hv) * (1 - kay) * g; // havada ve kayarken bacaklar toplanır
  if (hop) {
    const z = Math.max(0, s), it = 1 - z; // sıçra-kon
    P.govde.position.y += (z * 5.2 * k) - kay * 1.2; P.govde.rotation.x = (c * .32) * k + hv * (.06 + .34 * Math.tanh((o.vy || 0) / 3));
    for (const a of ['L', 'R']) { const y = a === 'L' ? -1 : 1; P['ark' + a].rotation.x = (z * 1.0) * k + hv * 1.15; P['arkA' + a].rotation.x = (z * .95) * k + hv * 1.1; P['on' + a].rotation.x = (z * -.75 + it * .15) * k - hv * .8; P['on' + a].rotation.z = y * kay * .5; }
    P.kafa.rotation.x = -P.govde.rotation.x * .6;
  } else if (iki) { // iki ayak: dik gövde, sallanan kollar
    P.govde.position.y += Math.abs(Math.cos(f)) * .9 * k - kay * 2.2; P.govde.rotation.x = .1 * g + hv * .35 + kay * .9; P.govde.rotation.z = s * .07 * k; P.govde.rotation.y = s * .1 * k;
    for (const a of ['L', 'R']) { const y = a === 'L' ? 1 : -1; P['ark' + a].rotation.x = s * y * .85 * k + hv * .7 - kay * .5; if (P['on' + a]) { P['on' + a].rotation.x = -s * y * .75 * k; P['on' + a].rotation.z = -y * .08; } } P.kafa.rotation.x = -P.govde.rotation.x * .85;
  } else {
    const A = kab ? .55 : .92, sv = Math.sin(f + 2.5);
    P.govde.position.y += (Math.abs(Math.sin(f + .4)) * (kab ? .5 : 1.5)) * k - kay * (kab ? 1.8 : 2.6); P.govde.rotation.x = Math.sin(f + 1.1) * (kab ? .05 : .13) * k + hv * (.02 + .22 * Math.tanh((o.vy || 0) / 3));
    for (const a of ['L', 'R']) { const b = a === 'L' ? .28 : -.28, q = kab ? (a === 'L' ? 0 : Math.PI) : b; const on = Math.sin(f + q) * A, ar = Math.sin(f + (kab ? Math.PI - q : 2.5 + b)) * A;
      P['on' + a].rotation.x = on * k + hv * (kab ? .2 : .95) + kay * (kab ? 0 : 1.25); P['ark' + a].rotation.x = ar * k - hv * (kab ? .2 : .75) - kay * (kab ? 0 : 1.05);
      if (P['onA' + a]) { P['onA' + a].rotation.x = -Math.max(0, Math.cos(f + b)) * 1.15 * k - hv * 1.0 - kay * .35; P['arkA' + a].rotation.x = Math.max(0, Math.cos(f + 2.5 + b)) * 1.0 * k + hv * .55 + kay * .9; }
      if (kab) for (const e of ['on', 'ark']) P[e + a].scale.setScalar(1 - kay * .85); }
    if (kab) { P.kafa.position.z += kay * 4; P.kafa.scale.setScalar(1 - kay * .5); P.govde.rotation.y = kay * (o.don || 0); }
    P.kafa.rotation.x = -P.govde.rotation.x * .9 + Math.sin(f + 1.6) * .05 * k + kay * (kab ? 0 : .3); if (!kab) P.kafa.position.y -= kay * 1.6;
  }
  if (P.kanatL) kanat(P, o.kan ?? hv, f, iki, o.zaman || 0, kay);
  if (P.kuy1) { P.kuy1.rotation.x = -.05 + Math.sin(f - .7) * .2 * k + hv * .35 + kay * .2; P.kuy1.rotation.y = Math.sin(f * .5) * .18 * k - (o.yan || 0) * .5; } if (P.kuy2) { P.kuy2.rotation.x = .1 + Math.sin(f - 1.6) * .28 * k + hv * .25; P.kuy2.rotation.y = Math.sin(f * .5 - .8) * .22 * k - (o.yan || 0) * .6; }
  if (P.kulakL) for (const a of ['L', 'R']) P['kulak' + a].rotation.x = .45 * g + Math.sin(f + 1) * .1 * k;
}
// kanat: yerde toplu, havada açılır ve çırpar. Baykuşun kanadı yanda aşağı, ejderinki yatay modellenmiştir
function kanat(P, ac, f, dik, t, kay = 0) { const c = Math.sin(t * 13) * .32 * ac; for (const a of ['L', 'R']) { const y = a === 'L' ? -1 : 1, q = P['kanat' + a]; if (dik) { q.rotation.z = y * (.06 + ac * 1.45 + c) + y * Math.abs(Math.sin(f)) * .1 * (1 - ac); q.rotation.x = kay * .3; } else { q.rotation.z = y * ((1 - ac) * .98 + .12 + c - kay * .5); q.rotation.y = y * (1 - ac) * .12; } } }
// dururken nefes, kuyruk, kulak
export function durPoz(H, t, g = 1) { const P = H.par; H.poz(); if (!m0(H)) { if (H.m.donen) P[H.m.donen].rotation.z = t * .7; return; } const n = Math.sin(t * 1.7); P.govde.scale.set(1 + n * .012 * g, 1 + n * .016 * g, 1); P.kafa.rotation.x = Math.sin(t * .8) * .05 * g; P.kafa.rotation.y = (Math.sin(t * .43) * .3 + Math.sin(t * 1.13) * .08) * g; P.kafa.rotation.z = Math.sin(t * .31) * .07 * g; if (P.kuy1) P.kuy1.rotation.y = Math.sin(t * 1.3) * .28 * g; if (P.kuy2) { P.kuy2.rotation.y = Math.sin(t * 1.3 - .8) * .34 * g; P.kuy2.rotation.x = .08 * g; } if (P.kanatL) kanat(P, 0, 0, H.m.yuru === 'iki', 0); if (P.kulakL) { const k = Math.max(0, Math.sin(t * 2.1)) ** 14; P.kulakL.rotation.x = k * .4 * g; P.kulakR.rotation.z = -(Math.max(0, Math.sin(t * 1.37 + 2)) ** 18) * .3 * g; } }
const m0 = H => H.m.goz.length;
// yapı canlanması: sarsılır, yükselip oturur, dönen parçası dönmeye başlar
function yapiUyan(H, t) { const P = H.par; H.poz(); H.goz = 1; const s = Math.sin(kis((t - .45) / 1.2, 0, 1) * Math.PI); P.govde.rotation.z = Math.sin(t * 31) * s * .025; const c = yum(1.8, 2, t) * (1 - yum(2, 2.12, t)) + yum(2.55, 2.62, t) * (1 - yum(2.65, 2.95, t)); P.govde.scale.y = 1 - c * .07; const j = kis((t - 2.04) / .55, 0, 1); if (H.m.donen) P[H.m.donen].rotation.z = Math.max(0, t - 2) ** 1.6 * .5; return 4 * j * (1 - j) * .5; }
// ---- canlanma: her hayvan kendi huyuyla uyanır. an: [saniye, olay], gz: gözün açıldığı an, f(P, t, H) -> yerden yükseklik
const ar = (t, a, b, c, d) => yum(a, b, t) * (1 - yum(c, d, t)), zp = (t, a, s, h) => { const j = kis((t - a) / s, 0, 1); return 4 * j * (1 - j) * h; }, L2 = ['L', 'R'];
// arka ayaklar yerde, gövde a kadar şahlanır
function sah(P, a) { const h = P.arkL.userData.o, g = P.govde; g.rotation.x += a; g.position.y += h.y - (h.y * Math.cos(a) - h.z * Math.sin(a)); g.position.z += h.z - (h.y * Math.sin(a) + h.z * Math.cos(a)); for (const q of L2) P['ark' + q].rotation.x -= a; }
// yere çöker, k = 0-1
function cok(P, k) { P.govde.position.y -= k * 2.6; for (const q of L2) { P['on' + q].rotation.x += k * 1.25; P['ark' + q].rotation.x -= k * 1.05; if (P['onA' + q]) { P['onA' + q].rotation.x -= k * .35; P['arkA' + q].rotation.x += k * .9; } } }
function silk(P, t, a, s, g) { const e = Math.sin(kis((t - a) / s, 0, 1) * Math.PI) * g, w = Math.sin(t * 27) * e; P.kafa.rotation.z += w * .42; P.govde.rotation.z += Math.sin(t * 27 - .9) * e * .15; if (P.kuy1) P.kuy1.rotation.y += Math.sin(t * 27 - 1.8) * e * .4; if (P.kuy2) P.kuy2.rotation.y += Math.sin(t * 27 - 2.6) * e * .5; if (P.kulakL) for (const q of L2) P['kulak' + q].rotation.z += w * .4; }
const kon = (P, t, a, g = 1) => { const c = yum(a, a + .07, t) * (1 - yum(a + .1, a + .4, t)) * g; P.govde.position.y -= c * 1.5; P.govde.scale.y *= 1 - c * .08; };
const UYAN = {
  // esner: ön ayaklar ileri, sırt aşağı; sonra silkinip fırlar
  Tilki: { gz: 1.35, an: [[.45, 'nefes'], [1.55, 'silkin'], [2.55, 'zip'], [3.05, 'in', .4], [3.05, 'renk']], f(P, t) { const e = ar(t, .35, .95, 1.2, 1.6); sah(P, -e * .42); for (const q of L2) { P['on' + q].rotation.x += e * 1.45; P['onA' + q].rotation.x += e * .1; } P.kafa.rotation.x += e * .75; P.kuy1.rotation.x += e * .7; P.kuy2.rotation.x += e * .4; silk(P, t, 1.5, .85, 1); const c = ar(t, 2.3, 2.52, 2.55, 2.68); P.govde.position.y -= c * 1.4; kon(P, t, 3.05); const h = zp(t, 2.55, .5, 1); P.govde.rotation.x += h * (.3 - .6 * yum(2.7, 3, t)); return h * 1.05; } },
  // şişip iner, kendi çevresinde dönerek yükseğe sıçrar
  Kurbağa: { gz: .75, an: [[.5, 'nefes'], [1.2, 'nefes'], [2, 'zip'], [2.78, 'in', .6], [2.78, 'renk']], f(P, t) { const n = Math.sin(kis((t - .4) / .6, 0, 1) * Math.PI) * .7 + Math.sin(kis((t - 1.1) / .7, 0, 1) * Math.PI), h = zp(t, 2, .78, 1), c = ar(t, 1.7, 1.95, 2, 2.1); P.govde.scale.x *= 1 + n * .16; P.govde.scale.y *= 1 + n * .13 - c * .16; P.govde.scale.z *= 1 + n * .08; P.govde.position.y -= c * .9; P.govde.rotation.y = t < 2.78 ? yum(2, 2.78, t) * Math.PI * 2 : 0; for (const q of L2) { P['ark' + q].rotation.x += h * 1.1; P['arkA' + q].rotation.x += h; P['on' + q].rotation.x -= h * .8; } kon(P, t, 2.78, .8); return h * 2.3; } },
  // kabuğunda uyur; ayakları tek tek, en son başı çıkar, sağa sola bakar
  Kaplumbağa: { gz: 2.35, an: [[.95, 'tik'], [1.2, 'tik'], [1.45, 'tik'], [1.7, 'tik'], [2.05, 'nefes'], [3.05, 'in', .25], [3.05, 'renk']], f(P, t) { const g = yum(0, .4, t), w = ar(t, .45, .6, .8, 1); P.govde.rotation.z += Math.sin(t * 22) * w * .09; const y = [['onL', .95], ['arkR', 1.2], ['onR', 1.45], ['arkL', 1.7]]; for (const [a, b] of y) P[a].scale.setScalar(1 - g * .88 * (1 - yum(b, b + .22, t))); P.govde.position.y -= 1.8 * g * (1 - yum(1.8, 2.6, t)); const k = g * (1 - yum(2, 2.7, t)); P.kafa.scale.setScalar(1 - k * .55); P.kafa.position.z += k * 4.2; P.kafa.rotation.y = (ar(t, 2.55, 2.75, 2.85, 3.05) - ar(t, 2.95, 3.15, 3.3, 3.6)) * .55; return 0; } },
  // kulakları tek tek dikilir, ayağını yere vurur, üç küçük sekişle sevinir
  Tavşan: { gz: .95, an: [[.6, 'tik'], [.85, 'tik'], [1.3, 'ayak'], [1.46, 'ayak'], [1.62, 'ayak'], [1.78, 'ayak'], [2.05, 'zip'], [2.38, 'in'], [2.71, 'in'], [3.12, 'in', .35], [3.12, 'renk']], f(P, t) { const g = yum(0, .35, t); P.kulakL.rotation.x += g * 1.15 * (1 - yum(.6, .78, t)); P.kulakR.rotation.x += g * 1.15 * (1 - yum(.85, 1.03, t)); P.kafa.rotation.x -= g * .35 * (1 - yum(.6, 1, t)); const v = t > 1.22 && t < 1.86 ? Math.max(0, Math.sin((t - 1.22) / .16 * Math.PI * 2 - Math.PI / 2)) * ar(t, 1.22, 1.3, 1.78, 1.86) : 0; P.arkAR.rotation.x += v * .5; P.kafa.rotation.z += ar(t, 1.2, 1.35, 1.75, 1.95) * .22; const h = zp(t, 2.05, .33, 1) + zp(t, 2.38, .33, 1) + zp(t, 2.71, .41, 1.7); P.govde.rotation.y = (ar(t, 2.05, 2.3, 2.38, 2.65) - ar(t, 2.38, 2.65, 2.71, 3.05)) * .5; P.govde.rotation.x += h * .1; for (const q of L2) { P['ark' + q].rotation.x += h * .6; P['on' + q].rotation.x -= h * .45; P['kulak' + q].rotation.x += h * .3; } kon(P, t, 3.12, .7); return h * .62; } },
  // başı yerde uyur, ağır ağır doğrulur, toprağı eşeler, şahlanır
  Geyik: { gz: .85, an: [[.7, 'nefes'], [1.55, 'ayak'], [1.95, 'ayak'], [2.35, 'nefes'], [3.2, 'in', .7], [3.2, 'renk']], f(P, t) { const g = yum(0, .45, t) * (1 - yum(.7, 1.35, t)); P.kafa.rotation.x -= g * .95; P.kafa.rotation.x += ar(t, 1.1, 1.4, 1.6, 2) * .18; const e = Math.sin(kis((t - 1.4) / .4, 0, 1) * Math.PI) + Math.sin(kis((t - 1.8) / .4, 0, 1) * Math.PI); P.onR.rotation.x += e * .75; P.onAR.rotation.x -= e * 1.05; const a = yum(2.25, 2.7, t) * (1 - yum(2.95, 3.2, t)) * .62; sah(P, a); for (const q of L2) { const w = Math.sin(t * 13 + (q === 'L' ? 0 : 2)) * .3; P['on' + q].rotation.x += a * (1.5 + w); P['onA' + q].rotation.x -= a * 2; } P.kafa.rotation.x -= a * .5; kon(P, t, 3.2, .8); return 0; } },
  // başını sağa, sola, neredeyse tam tur çevirir; kanat çırpıp havalanır, süzülerek iner
  Baykuş: { gz: .5, an: [[.75, 'tik'], [1.35, 'tik'], [1.95, 'kanat'], [2.15, 'kanat'], [2.35, 'kanat'], [2.55, 'kanat'], [3.35, 'in', .25], [3.35, 'renk']], f(P, t) { P.kafa.rotation.y = yum(.65, .95, t) * 1.9 - yum(1.2, 1.65, t) * 3.8 + yum(1.7, 1.95, t) * 1.9; P.kafa.rotation.z += ar(t, .9, 1, 1.15, 1.25) * .3; const a = ar(t, 1.75, 2, 3, 3.4), h = yum(1.95, 2.6, t) * (1 - yum(2.75, 3.35, t)); kanat(P, a, 0, true, t * 1.7); P.govde.rotation.x += h * .22; for (const q of L2) P['ark' + q].rotation.x += h * .7; kon(P, t, 3.35, .6); return h * 1.7 + Math.sin(t * 22) * h * .06; } },
  // pusuya yatar, arkasını oynatır, ileri atılıp kükrer
  Kaplan: { gz: .45, an: [[.5, 'nefes'], [1.25, 'ayak'], [1.5, 'ayak'], [1.95, 'zip'], [2.42, 'in', .6], [2.7, 'kukre'], [2.7, 'renk']], f(P, t) { const p = ar(t, .3, .9, 1.88, 2.05); cok(P, p * .72); P.kafa.rotation.x += p * .12; P.govde.rotation.y = Math.sin((t - 1) * 15) * ar(t, 1, 1.2, 1.6, 1.8) * .1; P.kuy1.rotation.x += p * .5; P.kuy2.rotation.y += Math.sin(t * 9) * p * .6; const h = zp(t, 1.95, .47, 1); for (const q of L2) { P['on' + q].rotation.x += h * .95; P['ark' + q].rotation.x -= h * .8; } P.govde.rotation.x += h * (.35 - .6 * yum(2.08, 2.38, t)); kon(P, t, 2.42); const k = ar(t, 2.6, 2.85, 3.3, 3.65); P.kafa.rotation.x += k * .5; P.kafa.rotation.z += Math.sin(t * 34) * k * .05; sah(P, k * .1); return h * 1.15; } },
  // ağır ağır iki ayak üstüne kalkar, kükrer, yere öyle bir iner ki yer sarsılır
  Ayı: { gz: 1.05, an: [[.4, 'nefes'], [1.1, 'nefes'], [1.9, 'kukre'], [3.05, 'in', 1], [3.05, 'renk']], f(P, t) { const g = yum(0, .4, t) * (1 - yum(.9, 1.3, t)); P.kafa.rotation.x -= g * .5; P.govde.position.y -= g * .5; const a = yum(1, 1.85, t) * (1 - yum(2.72, 3.05, t)) * 1.12; sah(P, a); P.kafa.rotation.x -= a * .62; const k = ar(t, 1.8, 2, 2.5, 2.75); P.kafa.rotation.x += k * .45; P.kafa.rotation.z += Math.sin(t * 30) * k * .05; for (const q of L2) { const y = q === 'L' ? -1 : 1; P['on' + q].rotation.x += a * .25 + k * .8; P['on' + q].rotation.z += y * k * .5; } P.govde.rotation.z += Math.sin((t - 1) * 3.4) * a * .06; kon(P, t, 3.05, 1.1); return 0; } },
  // kıvrılıp uyur, kanatlarını gerer, havalanıp kükrer, yere iner
  Ejderha: { gz: .8, an: [[.5, 'nefes'], [1.3, 'kanat'], [1.62, 'kanat'], [1.86, 'kanat'], [2.1, 'kanat'], [2.35, 'kukre'], [2.35, 'renk'], [3.35, 'in', .8]], f(P, t) { const u = yum(0, .5, t) * (1 - yum(.8, 1.35, t)); cok(P, u * .7); P.kafa.rotation.x -= u * .7; P.kafa.rotation.y += u * .5; P.kuy1.rotation.y += u * .7; P.kuy2.rotation.y += u * .7; const a = ar(t, 1, 1.4, 3.05, 3.5), h = yum(1.5, 2.3, t) * (1 - yum(2.8, 3.35, t)); kanat(P, a, 0, false, t * 1.3); P.govde.rotation.x += h * .42; P.kafa.rotation.x -= h * .3; for (const q of L2) { P['on' + q].rotation.x += h * .5; P['ark' + q].rotation.x -= h * .6; } const k = ar(t, 2.25, 2.45, 2.8, 3); P.kafa.rotation.x += k * .5; P.kafa.rotation.z += Math.sin(t * 32) * k * .06; P.kuy1.rotation.x -= h * .3; kon(P, t, 3.35); return h * 2 + Math.sin(t * 17) * h * .1; } } };
const YAPI_AN = [[.5, 'silkin'], [2.04, 'zip'], [2.59, 'in', .5], [2.59, 'renk']];
export const uyanAn = m => UYAN[m.ad]?.an || YAPI_AN;
export function uyan(H, t) {
  if (!m0(H)) return { y: yapiUyan(H, t) }; const u = UYAN[H.m.ad]; durPoz(H, t, yum(3.1, 3.8, t)); H.goz = kis(1 - yum(0, .14, t) + yum(u.gz, u.gz + .2, t) - ar(t, u.gz + .32, u.gz + .38, u.gz + .42, u.gz + .48), 0, 1); return { y: u.f(H.par, t, H) };
}
