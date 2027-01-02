// Şehre taşınan hayvan: gri topraklardan yürüyerek gelir, kapıda boyanmayı bekler. Ne zaman geleceği oyun.js'te (kg*), mektupları posta.js'te
import * as T from 'three'; import { yigin, egri } from './kup.js'; import { hayvanKur, kosPoz, durPoz } from './hayvan.js'; import { FIRCA, KOYBOY } from './koy.js'; import { KONUK } from './koyplan.js';
const HB = .088, YOLU = [[.3, -36], [.3, -22.2], KONUK], HIZ = 3.3, kis = (v, a, b) => Math.max(a, Math.min(b, v)); // HB: köydeki hayvan küpünün boyu (koy.js ile aynı)
export function konukKur(sahne) {
  let H = null, x = 0, z = 0, ya = 0, j = 0, f = 0, t = 0, v = 0, fir = null, var_ = 0; const kok = new T.Group(); sahne.add(kok); const mal = egri(new T.MeshStandardMaterial({ vertexColors: true, roughness: .8 }));
  const O = { get var() { return !!H; }, get yolda() { return !!H && j < YOLU.length; }, get yer() { return [x, z]; }, get H() { return H; },
    get kutu() { return new T.Box3(new T.Vector3(x - .8, 0, z - .8), new T.Vector3(x + .8, 2.9, z + .8)); },
    sil() { if (H) { H.yokEt(); H = null; } if (fir) { fir.geometry.dispose(); kok.remove(fir); fir = null; } },
    // gel: yürüyerek gelsin mi, yoksa kapıda mı dursun. renk: küp gri çizilir, renk yalnız göz kapağı içindir. an: kapıya varınca
    koy(m, renk, gel, an) { O.sil(); H = hayvanKur(sahne, m, renk, HB * (KOYBOY[m.ad] || 1) * (m.sev === 1 ? .8 : m.sev === 2 ? .92 : 1), 1); m.kup.forEach((_, i) => H.boya(i, 0)); H.uS.uSay.value = 0; H.durum(); H.kapRenk('#8d8a90'); var_ = an || null; j = gel ? 1 : YOLU.length; [x, z] = gel ? YOLU[0] : KONUK; ya = gel ? Math.PI : 0; v = 0; t = 0; fir = new T.Mesh(yigin(FIRCA, .2), mal); fir.castShadow = true; kok.add(fir); O.kare(1e-3); },
    kare(dt) { if (!H) return; t += dt; const yur = j < YOLU.length; let hy = 0; // önü -z: köye bakarken sırtı kameraya gelir, varınca kameraya döner
      if (yur) { const [hx, hz] = YOLU[j], d = Math.hypot(hx - x, hz - z); hy = Math.atan2(x - hx, z - hz); v += (kis(d * 2.4, .9, HIZ) - v) * Math.min(1, dt * 4); const s = Math.min(d, v * dt); if (d > 1e-4) { x += (hx - x) / d * s; z += (hz - z) / d * s; } if (d - s < .06) { j++; if (j >= YOLU.length) { t = 0; var_?.(); var_ = null; } } }
      ya += Math.atan2(Math.sin(hy - ya), Math.cos(hy - ya)) * Math.min(1, dt * 5); f += dt * (yur ? 3 + v * 2.4 : 0);
      if (yur) kosPoz(H, f, .5, {}); else { durPoz(H, t, 1); H.par.kafa.rotation.x -= .16 + Math.sin(t * .9) * .05; /* yorgun, başı önde; arada sana bakar */ if (t % 7 > 5) H.par.kafa.rotation.x += .3; } H.goz = (t + 1.3) % 3.9 < .14 ? 0 : 1; H.kok.position.set(x, HB / 2, z); H.kok.rotation.set(0, ya, 0); H.ciz(dt);
      fir.visible = !yur; fir.position.set(x, 2.55 + Math.sin(t * 2.6) * .12, z); fir.rotation.y = t * .9; } };
  return O;
}
