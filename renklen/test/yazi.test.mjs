// Küpün altı yüzünde de sayı düz okunur, aynalı değil (kullanıcının bildirdiği hata: alttan bakınca ters 5). node test/yazi.test.mjs
import * as T from 'three'; import { pahli } from '../src/kup.js'; let k = 0;
for (const [ad, g0] of [['pahlı küp', pahli(.085)], ['düz küp', new T.BoxGeometry(1, 1, 1)]]) { const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position, U = g.attributes.uv, V = i => new T.Vector3().fromBufferAttribute(P, i), yuz = new Set();
  for (let i = 0; i < P.count; i += 3) { if (U.getX(i) < -.5) continue; const a = V(i), n = V(i + 1).sub(a).cross(V(i + 2).sub(a)), N = new T.Vector3().fromBufferAttribute(g.attributes.normal, i), u = [1, 2].map(j => [U.getX(i + j) - U.getX(i), U.getY(i + j) - U.getY(i)]), d = (u[0][0] * u[1][1] - u[0][1] * u[1][0]) * n.dot(N), y = N.toArray().map(Math.round).join(); yuz.add(y); if (!(d > 0)) { k++; console.log(' ✗ HATA', ad, 'aynalı yüz', y); } }
  if (yuz.size !== 6) { k++; console.log(' ✗ HATA', ad, 'yüz sayısı', yuz.size); } else console.log(' ✓', ad, 'altı yüz bakıldı'); }
console.log('kötü:', k); process.exitCode = k ? 1 : 0;
