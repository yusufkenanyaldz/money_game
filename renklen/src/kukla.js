// Hafif eklemli hayvan: hayvan.js'teki pozları (kosPoz, durPoz) kullanır, küçük sahneler için tek örnekli küp ağı çizer
import * as T from 'three'; import { pahli } from './kup.js';
const C = new T.Color(), C2 = new T.Color(), M = new T.Matrix4(), YR = new T.Matrix4(); let KP = null;
export function hafifKur(m, renk, { en, boy }) { const kok = new T.Object3D(), par = {}, k = m.kenar, U = Math.min(boy / (k[4] - k[1] + 1), en / Math.max(k[5] - k[2] + 1, k[3] - k[0] + 1)), n = m.kup.length + m.goz.length * 0, ag = new T.InstancedMesh(KP ||= pahli(.1), new T.MeshStandardMaterial({ roughness: .75 }), n), ic = new T.Object3D(); kok.rotation.order = 'YXZ'; ag.frustumCulled = false; kok.add(ic); ic.position.set(-(k[0] + k[3]) / 2, -k[1] + .5, -(k[2] + k[5]) / 2);
  for (const a of m.adlar) { const p = m.parca[a], g = new T.Object3D(), u = p.ust ? m.parca[p.ust].pivot : [0, 0, 0]; g.position.set(p.pivot[0] - u[0], p.pivot[1] - u[1], p.pivot[2] - u[2]); g.userData.o = g.position.clone(); par[a] = g; (p.ust ? par[p.ust] : ic).add(g); }
  kok.add(ag); const sira = [...m.kup.keys()].sort((a, b) => m.kup[a].y - m.kup[b].y), yer = []; sira.forEach((i, n) => { yer[i] = n / sira.length; }); let ps = 0, L2 = null, kt = 0;
  const H = { kok, par, m, olcek: U, poz() { for (const a of m.adlar) { par[a].rotation.set(0, 0, 0); par[a].position.copy(par[a].userData.o); par[a].scale.set(1, 1, 1); } },
    boya(p, L) { kt = p; L2 = L; renkle(); }, parla(v) { if (Math.abs(v - ps) < .02) return; ps = v; renkle(); },
    ciz() { kok.updateMatrixWorld(true); YR.copy(kok.matrixWorld).invert(); m.kup.forEach((q, i) => { const a = m.adlar[q.p], p = m.parca[a].pivot; M.makeTranslation(q.x - p[0], q.y - p[1], q.z - p[2]).premultiply(par[a].matrixWorld).premultiply(YR); ag.setMatrixAt(i, M); }); ag.instanceMatrix.needsUpdate = true; },
    sil(g) { g.remove(kok); ag.dispose(); ag.material.dispose(); } };
  function renkle() { m.kup.forEach((q, i) => { C.set(q.hr || (L2 && yer[i] < kt ? L2 : renk)[q.c - 1] || '#888'); if (ps) C.lerp(C2.set('#fff4dc'), ps); ag.setColorAt(i, C); }); ag.instanceColor.needsUpdate = true; } renkle(); return H; }
