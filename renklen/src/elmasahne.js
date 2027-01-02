// Elma bahçesinin görüntüsü: toprak yerleri, küp küp büyüyen ağaç, olgunlaşan elmalar, toplama oyunundaki sepet. Kurallar elma.js'te
import * as T from 'three'; import { yigin, dunyaMalz, egri, renkU } from './kup.js'; import { agacModel, ELMALAR, SUS, ELK, EL_RENK, TANE, oran } from './elma.js'; import { ELMAY } from './koyplan.js'; import { FIRCA } from './koy.js';
const hs = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }, kis = (v, a, b) => Math.max(a, Math.min(b, v)), A = Math.abs;
export const ELGRI = ['#a39fa3', '#b5b1b5', '#8d898f', '#8a868c', '#77737a', '#c0bcc0'], IZ = -1.55; // IZ: hayvanın koştuğu çizgi, ağacın önünde
const BUY = 4.2, HALKA = [14, 7]; // BUY: büyüme süresi (sn), HALKA: renk yarıçapı ve uYp yeri
export function elmaKur(sc) {
  const kok = new T.Group(); kok.visible = false; sc.add(kok); const mal = dunyaMalz(), malG = egri(new T.MeshStandardMaterial({ vertexColors: true, roughness: .85 })), malI = egri(new T.MeshStandardMaterial({ roughness: .85 })), kutu = new T.BoxGeometry(1, 1, 1);
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), V = new T.Vector3(), E3 = new T.Euler(), C = new T.Color(); let zm = 0, yay = 0, son = '', isaret = null, isNe = '', sep = null, sepEl = null, sepT = 0, renkEl = '';
  const mesh = (L, k, ma) => { const m = new T.Mesh(yigin(L, k), ma); m.castShadow = m.receiveShadow = true; return m; }, at = o => { if (!o) return; o.parent?.remove(o); o.traverse(q => q.geometry !== kutu && q.geometry !== elG && q.geometry?.dispose()); };
  // yuvarlak elma: saplı, yapraklı, parlak yüzlü. Ağaçtakinin boyunda ama ince küpten
  let elG = null; function elGeo(r) { const L = []; for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) { const k = (x % 3 ? 0 : 1) + (y % 3 ? 0 : 1) + (z % 3 ? 0 : 1); if (k < 3) L.push([x - 1.5, y - 1.5, z - 1.5, z === 0 && x === 2 && y === 2 ? '#fff1e6' : r[5]]); } L.push([.5, 2.5, -.5, '#5a3a22'], [1.5, 2.5, -.5, r[1]]); return yigin(L, ELK / 2); }
  // toprak yerleri: taş halka, ortası ekilmiş toprak
  const yerler = ELMAY.map(([x, z], n) => { const L = []; for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) { const r = Math.hypot(a, b) + hs(a + n * 9, b) * .5; if (r > 5.6) continue; if (r > 4.5) L.push([a, 0, b, hs(a, b + n) < .5 ? '#a79c94' : '#8f8580']); else if (r > 4.4 || hs(b, a + n) < .12) L.push([a, 0, b, '#7a5236']); else L.push([a, 0, b, '#6b4630']); } const m = mesh(L, .24, mal); m.position.set(x, .06, z); m.visible = false; kok.add(m); return m; });
  const G = []; // ağaçlar: { g, gov, ap, buy, sal }
  const SIR = agacModel().kup.map((q, i) => i).sort((a, b) => { const K = agacModel().kup, p = K[a], q = K[b]; return (p.y + Math.hypot(p.x, p.z) * .55) - (q.y + Math.hypot(q.x, q.z) * .55); });
  const elma = q => [...ELMALAR, ...SUS].some(([x, y, z]) => q.c === 6 && (q.x === x || q.x === x + 1) && (q.y === y || q.y === y + 1) && (q.z === z || q.z === z + 1));
  function govKur(t, b, r) { at(t.gov); at(t.ins); t.ins = null; const m = agacModel(); t.gov = mesh(m.kup.filter(q => !b || !elma(q)).map(q => [q.x, q.y, q.z, r[q.c - 1]]), ELK, b ? mal : malG); t.gov.position.y = ELK / 2; t.g.add(t.gov); if (!b) return; if (!t.ap) { t.ap = new T.InstancedMesh(elG, mal, TANE + SUS.length); t.ap.frustumCulled = false; t.ap.castShadow = true; t.g.add(t.ap); } t.ap.geometry = elG; }
  const yerEl = i => { const [x, y, z] = i < TANE ? ELMALAR[i] : SUS[i - TANE]; return P.set((x + .5) * ELK, (y + 1) * ELK, (z + .5) * ELK); };
  const koy = (t, i, x, y, z, s, dz = 0, dx = 0) => { M.compose(V.set(x, y, z), Q.setFromEuler(E3.set(dx, 0, dz)), SC.setScalar(Math.max(.001, s))); t.ap.setMatrixAt(i, M); }, SC = new T.Vector3();
  const O = { kok, get agaclar() { return G; }, kutu: i => new T.Box3(new T.Vector3(ELMAY[i][0] - 1.5, 0, ELMAY[i][1] - 1.3), new T.Vector3(ELMAY[i][0] + 1.5, 4.6, ELMAY[i][1] + 1.3)), buyuyor: () => G.some(t => t && t.buy < BUY),
    ac(v) { kok.visible = !!v; if (!v) { renkU.uYp.value[HALKA[1]].z = 0; yay = 0; O.sepet(0); for (const t of G) if (t && t.buy < BUY) { t.buy = BUY; t.son = ''; } son = ''; } },
    // E: elma kaydı
    kur(E) { const r = E.b ? EL_RENK.map((c, i) => E.r[i] || c) : ELGRI, k = JSON.stringify([E.ac, E.a, E.b, r]); if (k === son) return; son = k; if (E.b && renkEl !== r.join()) { renkEl = r.join(); elG?.dispose(); elG = elGeo(r); }
      yerler.forEach((m, i) => { m.visible = !!E.ac && (i <= (E.b ? E.a : 0) || i < E.a); });
      ELMAY.forEach(([x, z], i) => { let t = G[i]; if (i >= E.a) { if (t) { at(t.g); G[i] = null; } return; } if (!t) { t = G[i] = { g: new T.Group(), gov: null, ap: null, ins: null, buy: BUY, sal: 0, son: '' }; t.g.position.set(x, .12, z); t.g.rotation.y = [0, .35, -.3][i]; kok.add(t.g); } if (t.son !== k) { t.son = k; govKur(t, E.b, r); } }); },
    buyut(i) { const t = G[i]; if (!t) return; t.buy = 0; const m = agacModel(); t.ins = new T.InstancedMesh(kutu, malI, m.kup.length); t.ins.frustumCulled = false; t.ins.castShadow = true; const r = O.renk; SIR.forEach((j, n) => t.ins.setColorAt(n, C.set(r[m.kup[j].c - 1]).multiplyScalar(.95 + hs(n, 3) * .1))); t.ins.count = 0; t.g.add(t.ins); t.gov.visible = false; if (t.ap) t.ap.visible = false; },
    renk: ELGRI,
    // sepet: sy ağzının yüksekliği, 0 ise kaldırılır
    sepet(sy) { if (!sy) { at(sep); sep = sepEl = null; return; } if (!sep) { sep = new T.Group(); const L = []; for (let x = -5; x <= 5; x++) for (let z = -4; z <= 4; z++) for (let y = 0; y < 5; y++) { const d = A(x) === 5 || A(z) === 4; if (A(x) === 5 && A(z) === 4 || y && !d) continue; L.push([x, y, z, y === 4 ? '#8a5a2e' : (x + y + z + 40) % 2 ? '#d9a75c' : '#c48d45']); } const m = mesh(L, .1, malG); m.position.y = -.45; sep.add(m); sepEl = new T.InstancedMesh(elG, mal, TANE); sepEl.frustumCulled = false; sepEl.count = 0; sepEl.castShadow = true; sep.add(sepEl); kok.add(sep); } sep.userData.sy = sy; sepEl.count = 0; sepT = 0; },
    al(a) { const n = sepEl.count, k = n % 7, kt = Math.floor(n / 7); M.compose(V.set(kis(a.sx || 0, -.3, .3) * .5 + ((k % 3) - 1) * .22, -.26 + kt * .2 + (k % 2) * .07, (k < 3 ? -.18 : k < 6 ? .16 : 0)), Q.setFromEuler(E3.set(n, n * 2, n * .7)), SC.setScalar(.8)); sepEl.setMatrixAt(n, M); sepEl.count = n + 1; sepEl.instanceMatrix.needsUpdate = true; sepT = .22; }, get sepG() { return sep; },
    // oy: süren toplama { i: ağaç, O: oyun } ya da null
    kare(dt, E, simdi, oy) { if (!kok.visible) return; zm += dt; { const v = renkU.uYp.value[HALKA[1]], r = E.b ? HALKA[0] : 0; v.x = ELMAY[0][0]; v.y = ELMAY[0][1]; yay = r ? Math.min(r, yay + Math.max(.5, (r - yay) * 1.3) * dt * 1.4) : 0; v.z = yay; }
      G.forEach((t, i) => { if (!t) return; if (t.buy < BUY) { t.buy += dt; const m = agacModel(), u = kis(t.buy / BUY, 0, 1), n = Math.ceil(SIR.length * (u * u * .55 + u * .45)); t.ins.count = n; for (let j = Math.max(0, (t.n0 || 0) - 24); j < n; j++) { const q = m.kup[SIR[j]], b = t.buy - j / SIR.length * 1.2, e = kis((n - j) / 24, .12, 1); M.makeScale(ELK * e, ELK * e, ELK * e).setPosition(q.x * ELK, (q.y + .5) * ELK, q.z * ELK); t.ins.setMatrixAt(j, M); } t.n0 = n; t.ins.instanceMatrix.needsUpdate = true; if (t.buy >= BUY) { t.n0 = 0; at(t.ins); t.ins = null; t.gov.visible = true; if (t.ap) t.ap.visible = true; t.sal = 1; } }
        t.sal = Math.max(0, t.sal - dt * 1.6); const w = Math.sin(zm * 1.3 + i * 2) * .008 + Math.sin(zm * 26) * t.sal * .03; t.g.rotation.z = w; if (!t.ap?.visible) return;
        const op = oy && oy.i === i, o = oran(E, i, simdi), k = o < 1 ? kis((o - .12) / .88, 0, 1) : 1, kz = op || k < 1 || t.kk !== k; if (!kz) return; t.kk = op ? -1 : k;
        for (let j = 0; j < TANE + SUS.length; j++) { yerEl(j); if (j >= TANE) { koy(t, j, P.x, P.y, P.z, 1); continue; } if (!op) { koy(t, j, P.x, P.y, P.z, k * (k < 1 ? .85 : 1)); continue; }
          const a = oy.O.L.find(q => q.i === j), zk = P.z; if (a.d === 3) { koy(t, j, 0, -9, 0, 0); continue; } if (!a.d) { koy(t, j, a.x, a.y, zk, 1); continue; }
          if (a.d === 1) { const s = Math.sin(zm * 42) * .05; koy(t, j, a.x + s, a.y - .02, zk, 1.06, s * 7); continue; } // düşmeden titrer
          a.zt = (a.zt || 0) + dt; const u = kis(a.zt / .35, 0, 1); koy(t, j, a.x, a.d === 4 ? .17 + Math.abs(Math.sin(Math.min(3.14, a.zt * 5) * 2)) * .16 * Math.max(0, 1 - a.zt) : a.y, zk + (IZ - zk) * u, 1, a.d === 4 ? a.i : a.zt * 3 * (a.i % 2 ? 1 : -1)); }
        t.ap.instanceMatrix.needsUpdate = true; });
      if (sep) { sepT = Math.max(0, sepT - dt); const s = 1 + Math.sin(sepT / .22 * Math.PI) * .12; sep.scale.set(s, 2 - s, s); }
      // işaret: ekilecek çekirdek ya da boyanacak ağaç
      const ne = !E.ac || oy ? '' : !E.a ? 'cek' : !E.b && !O.buyuyor() ? 'fir' : ''; if (ne !== isNe) { at(isaret); isaret = null; isNe = ne; if (ne) { isaret = ne === 'fir' ? mesh(FIRCA, .3, malG) : mesh([[0, 0, 0, '#6b3d22'], [-1, 1, 0, '#8a5230'], [0, 1, 0, '#8a5230'], [1, 1, 0, '#6b3d22'], [-1, 2, 0, '#a5673d'], [0, 2, 0, '#8a5230'], [1, 2, 0, '#6b3d22'], [0, 3, 0, '#8a5230'], [0, 4, 0, '#6b3d22']], .2, malG); isaret.position.set(ELMAY[0][0], 0, ELMAY[0][1]); kok.add(isaret); } }
      if (isaret) { isaret.position.y = (ne === 'fir' ? 5 : 1.1) + Math.sin(zm * 2.6) * .16; isaret.rotation.y = zm * .9; } },
    salla(i, g = .5) { if (G[i]) G[i].sal = Math.max(G[i].sal, g); },
    sepYer(x, y, z, a) { if (!sep) return; sep.position.set(x, y, z); sep.rotation.z = a; } };
  return O;
}
