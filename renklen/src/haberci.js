// Karga bazen köyde bir çitin üstünde durur, yalnız bakar; dokununca uçar. Yazı, işaret, ünlem yok; neden geldiği hiçbir yerde söylenmez (kullanıcı kuralı).
import { kargaKur, kargaPoz } from './karga.js'; import { TARLA } from './koyplan.js'; import * as T from 'three';
const kis = (v, a, b) => Math.max(a, Math.min(b, v)), yum = u => { u = kis(u, 0, 1); return u * u * (3 - 2 * u); };
export const OLASI = .2, DIREK = [[TARLA[0], -2.66, 2.28], [TARLA[0], 0, 2.28], [TARLA[0], 2.66, 2.28]].map(([x, a, b]) => [x + a, TARLA[1] + b]), BOY = 1.03, OLCEK = .085; // OLASI: köye girişlerin bu kadarında
export function haberciKur(sc, { ses, tozAt }) {
  let H = null, t = 0, hal = 0, kal = 0, yer = null, don = 0, hed = 0, bek = 0; const v = new T.Vector3();
  const X = { get var() { return !!H; }, get hal() { return hal; }, get H() { return H; }, kapat() { H?.yokEt(); H = null; hal = 0; },
    ac(i) { X.kapat(); yer = DIREK[i % DIREK.length]; H = kargaKur(sc); t = 0; hal = 1; kal = 25 + Math.random() * 20; don = hed = 0; bek = 1; },
    dokun(ray) { if (hal !== 1) return false; v.copy(H.kok.position); v.y += .5; if (ray.distanceToPoint(v) > .75) return false; X.uc(); return true; },
    uc() { if (hal !== 1) return; hal = 2; t = 0; ses.gak(); for (let i = 0; i < 6; i++) tozAt(yer[0], BOY + .3, yer[1], i % 2 ? '#56535f' : '#7d7a86', 1, 1.6, .1); },
    kare(dt, cam) { if (!H) return; t += dt; const P = H.kok.position, L = H.par; H.kok.scale.setScalar(OLCEK);
      if (hal === 1) { /* durur, başını sana çevirir; arada tüyünü silker */ if ((bek -= dt) < 0) { bek = 1.6 + Math.random() * 3; hed = Math.random() < .7 ? 9 : (Math.random() - .5) * 1.8; } kargaPoz(H, 0, 1, 0); P.set(yer[0], BOY - 3 * OLCEK, yer[1]); H.kok.rotation.set(0, 0, 0); /* köyün kamerası -z'de durur */ const bk = kis(Math.atan2(P.x - cam.position.x, P.z - cam.position.z), -1.1, 1.1); don += ((hed === 9 ? bk : hed) - don) * Math.min(1, dt * 9); L.kafa.rotation.y = don; const s = Math.max(0, Math.sin(t * .9) - .93) * 9, tt = Math.sin(t * 34) * .16 * s; L.onL.rotation.z = 1.32 + tt; L.onR.rotation.z = -1.32 + tt; L.govde.rotation.x = .28; L.kafa.rotation.x = .3; L.kuy1.rotation.x = -.15; H.goz = t % 4.3 < .12 ? 0 : 1; if (t > kal) X.uc(); }
      else { const u = t / 2.6, a = yum(u / .25); kargaPoz(H, t, 1.7, 0); L.govde.rotation.x = .28 * (1 - a); P.set(yer[0] + Math.sin(u * 1.6) * 3 + u * u * 9, BOY - 3 * OLCEK + u * 2.4 + u * u * 9, yer[1] + u * u * 16); H.kok.rotation.set(0, (Math.PI + .5) * a, .3 * a); H.goz = 1; if (u >= 1) { X.kapat(); return; } }
      H.gizle(0); H.kapak.visible = true; H.ciz(dt); } };
  return X; }
