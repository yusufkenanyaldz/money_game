// Parmak izi hamleye doğru çevriliyor mu: tek kaydırma tek hamle kalır, kaldırmadan yapılan art arda hamleler işler
import { parmak, ilerle } from '../src/kaydir.js'; let k = 0; const T = (a, v, e = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', a, e); };
const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// yol: [[x, y, süre ms]...] köşe noktaları; yumuşak hızla gidilir, parmak titrer
const oyna = (yol, hz, r, kv = 0) => { let t = 1000, [x, y] = yol[0]; const p = parmak(x, y, t), L = []; for (let i = 1; i < yol.length; i++) { const [a, b, sn] = yol[i], x0 = x, y0 = y, n = Math.max(1, Math.round(sn / (1000 / hz))), L0 = Math.hypot(a - x0, b - y0) || 1; for (let j = 1; j <= n; j++) { t += 1000 / hz; const u = j / n, e = u * u * (3 - 2 * u), c = kv * Math.sin(u * Math.PI / 2) ** 2; x = x0 + (a - x0) * e - (b - y0) / L0 * c; y = y0 + (b - y0) * e + (a - x0) / L0 * c; if (sn > 0 && L0 < 2 && j < n && r() < .7) continue; const h = ilerle(p, x + (r() - .5) * 1.6, y + (r() - .5) * 1.6, t); if (h) L.push(h); } } return L.join(' '); };
const r = mul(5), say = (ad, f, bek, en = 0) => { let n = 0, y = ''; const N = 600; for (let i = 0; i < N; i++) { const s = f(); if (s !== bek) { n++; y = s; } } T(`${ad} → ${bek}`, n / N <= en, `${n}/${N} yanlış ${y && `(${y})`}`); };
const R = (a, b) => a + r() * (b - a), H = () => [60, 90, 120][Math.floor(r() * 3)];
say('sağa kısa ya da uzun tek kaydırma', () => oyna([[100, 400], [100 + R(40, 220), 400 + R(-15, 15), R(60, 260)]], H(), r), 'sag');
say('kavisli tek kaydırma', () => oyna([[100, 400], [100 + R(90, 200), 400 + R(-20, 20), R(90, 260)]], H(), r, R(-45, 45)), 'sag', .01);
say('geniş baş parmak yayı', () => { const s = r() < .5 ? -1 : 1, a = R(90, 170); return oyna([[195, 500], [195 + a, 500 + s * R(20, 45), R(120, 280)]], H(), r, -s * R(55, 80)); }, 'sag', .02);
// baş parmak bileğinden döner: iz bir çember parçasıdır, ucu 45 dereceyi geçse de tek hamledir
const cember = (a0, donus, R0, sn, hz) => { let t = 1000, x = 195, y = 500; const p = parmak(x, y, t), n = Math.max(4, Math.round(sn / (1000 / hz))), L = []; for (let j = 1; j <= n; j++) { t += 1000 / hz; const u = (j - .5) / n, a = a0 + donus * u, d = R0 * Math.abs(donus) / n * 1.5 * (1 - (2 * u - 1) ** 2); x += Math.cos(a) * d; y -= Math.sin(a) * d; const h = ilerle(p, x + (r() - .5) * 1.6, y + (r() - .5) * 1.6, t); if (h) L.push(h); } return L.join(' '); };
say('bilekten dönen yay, ucu kıvrık', () => cember(R(.05, .3), R(.6, .8), R(160, 260), R(110, 260), H()), 'sag', .02);
say('yukarı, sonunda küçük kanca', () => { const x = 200 + R(-20, 20), y = 500 - R(60, 200); return oyna([[200, 500], [x, y, R(70, 220)], [x + R(-12, 12), y + R(8, 26), R(20, 60)]], H(), r); }, 'yukari', .01);
say('sağa, kaldırmadan yukarı', () => { const a = R(60, 130), b = R(60, 140); return oyna([[100, 500], [100 + a, 500, R(80, 200)], [100 + a + R(-8, 8), 500 - b, R(90, 220)]], H(), r); }, 'sag yukari', .01);
say('yukarı, kaldırmadan sola', () => { const a = R(60, 130), b = R(60, 140); return oyna([[250, 500], [250, 500 - a, R(80, 200)], [250 - b, 500 - a + R(-8, 8), R(90, 220)]], H(), r); }, 'yukari sol', .01);
say('sağa, kaldırmadan geri sola', () => { const a = R(70, 130); return oyna([[150, 500], [150 + a, 500, R(80, 180)], [150 + a - R(80, 140), 500, R(90, 200)]], H(), r); }, 'sag sol', .02);
say('sağa, durup yine sağa', () => { const a = R(60, 100); return oyna([[60, 500], [60 + a, 500, R(80, 180)], [60 + a, 500, R(130, 260)], [60 + a + R(60, 110), 500, R(80, 180)]], H(), r); }, 'sag sag', .02);
say('sağa kaydırıp parmağı ekranda dinlendirme', () => { const a = R(50, 150), x = 100 + a; return oyna([[100, 500], [x, 500, R(80, 200)], [x + R(-3, 3), 500 + R(-3, 3), 500], [x + R(-5, 5), 500 + R(-6, 6), 700]], H(), r); }, 'sag', .01);
console.log('kötü:', k); process.exitCode = k ? 1 : 0;
