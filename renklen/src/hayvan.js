// Küplerden hayvan: tek InstancedMesh, eklemli parçalar, boya durumu, düşen küpler
import * as T from 'three'; import { pahli, egri } from './kup.js';
export const V = .13;
let atlas; const numara = () => { if (atlas) return atlas; const c = document.createElement('canvas'); c.width = 64 * 9; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 576, 64); x.fillStyle = '#fff'; x.font = '700 46px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < 9; i++) x.fillText(i + 1, i * 64 + 32, 35); atlas = new T.CanvasTexture(c); atlas.anisotropy = 4; return atlas; };
const kis = (v, a, b) => Math.max(a, Math.min(b, v)), yum = (a, b, v) => { v = kis((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export function hayvanKur(sahne, m, renkler, boyut = V) {
  const n = m.kup.length, geo = pahli(.085).clone(), YED = 60, dur = new Float32Array((n + YED) * 4), rn = new Float32Array((n + YED) * 3);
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
    sac(i, hiz) { H.yaz(i, M1); const p = new T.Vector3().setFromMatrixPosition(M1); uc.push({ i, p, v: hiz, r: new T.Vector3(Math.random() * 6, Math.random() * 6, 0), t: 0, k: boyut * boy[i] }); },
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
// canlanma: 0-0,5 göz kapanır · 0,5-1,3 silkinir · 1,5 göz açılır · 1,9 sıçrar · 2,6 iner · 3,2 biter
export function uyan(H, t) {
  const P = H.par; if (!m0(H)) return { y: yapiUyan(H, t) }; durPoz(H, t, yum(2.6, 3.4, t)); H.goz = t < 1.45 ? 1 - yum(0, .12, t) : t < 1.9 ? yum(1.45, 1.62, t) - (t > 1.72 && t < 1.82 ? 1 : 0) : 1; H.goz = kis(H.goz, 0, 1);
  const ke = H.m.kenar, by = Math.min(1, (30 / Math.max(ke[5] - ke[2], (ke[4] - ke[1]) * 1.35, (ke[3] - ke[0]) * 1.3)) ** 2), s = Math.sin(kis((t - .45) / 1, 0, 1) * Math.PI) * by, w = Math.sin(t * 27) * s; P.kafa.rotation.z += w * .42; P.govde.rotation.z = Math.sin(t * 27 - .9) * s * .15; if (P.kuy1) P.kuy1.rotation.y += Math.sin(t * 27 - 1.8) * s * .4; if (P.kuy2) P.kuy2.rotation.y += Math.sin(t * 27 - 2.6) * s * .5; if (P.kulakL) { P.kulakL.rotation.z = w * .4; P.kulakR.rotation.z = w * .4; }
  const c = yum(1.8, 2, t) * (1 - yum(2, 2.08, t)) + yum(2.55, 2.62, t) * (1 - yum(2.65, 2.95, t)); P.govde.position.y -= c * 1.6; P.govde.scale.y *= 1 - c * .08; const j = kis((t - 2.04) / .55, 0, 1), h = 4 * j * (1 - j); P.govde.rotation.x += h * (.25 - .35 * yum(.2, .8, j)); return { y: h * 1.15 };
}
