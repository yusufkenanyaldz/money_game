// Şehrin evleri: modeller ve saf kurallar (çizimsiz, testte koşar). İlk ev tilkinin. Ev samandan yapılır: biçilen buğdayın sapı
import { hazirla } from './modeller.js';
const A = Math.abs, kis = (v, a, b) => Math.max(a, Math.min(b, v));
const kutu = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) L.push([x, y, z, c]); } return L; };
export const EVSAP = 200, EVK = .33; // EVSAP: evin istediği saman. Bir tarla 240 verir, bir tur yeter. EVK: köyde küpün boyu
// 1 kerpiç, 2 ahşap, 3 saman çatı, 4 koyu saman, 5 pencere ışığı, 6 taş, 7 tilki turuncusu, 8 krem
export const EV_RENK = ['#e6cb9c', '#6b4530', '#e2b23f', '#b47f2c', '#ffd772', '#8f887c', '#d9622b', '#fff1dc'];
const yum = (a, b, t) => { const u = kis((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
// canlanma: ev yerine oturur, kapısı açılır, içinin ışığı görünür, kapı kapanır
export const EV_UYAN = { an: [[.05, 'in', .2], [.95, 'tik'], [1.1, 'renk'], [3.3, 'tik']], f: (par, t) => {
  const u = kis(t / .9, 0, 1), k = Math.exp(-u * 4.2) * Math.sin(u * 15) * .16 * (1 - u); if (par.govde) par.govde.scale.set(1 - k * .6, 1 + k, 1 - k * .6);
  if (par.kapi) par.kapi.rotation.y = (yum(.95, 1.6, t) - yum(2.7, 3.35, t)) * 1.75; return 0; } };
export const tilkiEvi = () => ({ ad: 'Tilkinin evi', yapi: 1, ya: 'Tilkinin evini', guc: 'Şehrin ilk ışığı', renk: EV_RENK, goz: [], uyan: EV_UYAN, parca: {
  govde: { pivot: [0, 0, 0], vox: [
    // taş temel ve eşik
    ...kutu(-5, 5, 0, 0, -4, 4, 6), ...kutu(-1, 1, 0, 0, -6, -5, 6),
    // duvarlar: köşeler ve kapı çerçevesi ahşap, iki yanda ve önde pencere
    ...kutu(-5, 5, 1, 4, -4, 4, (x, y, z) => { const k = A(x) === 5, o = A(z) === 4; if (!k && !o) return 0; if (k && o) return 2;
      if (z === -4) { if (A(x) < 2 && y < 4) return 0; if (A(x) < 2) return 2; if (A(x) === 3 && y > 1 && y < 4) return 5; }
      if (k && A(z) === 1 && y > 1 && y < 4) return 5; return 1; }),
    ...kutu(-5, 5, 5, 5, -4, 4, (x, y, z) => A(x) === 5 || A(z) === 4 ? 2 : 0),
    // pencere önü çiçekleri
    ...[-1, 1].flatMap(s => [2, 3, 4].map(x => [s * x, 1, -5, x & 1 ? 8 : 7])),
    // alınlık: önde ve arkada üçgen duvar, önde küçük yuvarlak pencere
    ...[-4, 4].flatMap(z => kutu(-4, 4, 6, 10, z, z, (x, y) => A(x) > 10 - y ? 0 : z < 0 && !x && y > 6 && y < 9 ? 5 : 1)),
    // saman çatı, iki yana iner; önde iki ucu kulak gibi kalkar
    ...kutu(-6, 6, 6, 12, -5, 5, (x, y, z) => { const k = y - 6, w = 6 - k; return A(x) === w ? (w < 1 || A(z) === 5 || (z + 20 + k) % 4 === 0 ? 4 : 3) : 0; }),
    ...[-1, 1].flatMap(s => [[2, 11, 7], [3, 11, 8], [4, 11, 7], [4, 10, 7], [3, 12, 7], [4, 12, 7], [4, 13, 2]].map(([x, y, c]) => [s * x, y, -5, c])),
    // baca
    ...kutu(3, 4, 9, 13, 1, 2, (x, y) => y === 13 ? 2 : 6),
    // kapı açılınca görünen ışık
    ...kutu(-1, 1, 1, 3, -2, -2, 5)] },
  kapi: { pivot: [-1.5, 2, -4], ust: 'govde', vox: kutu(-1, 1, 1, 3, -4, -4, (x, y) => x === 1 && y === 2 ? 8 : 7) } } });
let M = null; export const evModel = () => M ||= hazirla(tilkiEvi(), q => !(q.y === 0 && A(q.x) < 5 && A(q.z) < 4)); // evin altındaki taşlar boyatılmaz, kendi renginde gelir
// kayıt: n dökülen saman, b boyandı mı, r renkleri
export const evOku = u => { u = u && typeof u === 'object' ? u : {}; const b = u.b ? 1 : 0; return { n: b ? EVSAP : kis(Math.floor(+u.n) || 0, 0, EVSAP), b, r: Array.isArray(u.r) ? u.r.slice(0, EV_RENK.length) : [] }; };
export const evHazir = E => E.n >= EVSAP, evIster = E => !E.b && E.n < EVSAP;
export function evDok(E, n) { const k = Math.min(EVSAP - E.n, Math.max(0, Math.floor(n) || 0)); E.n += k; return k; } // kaçı kullanıldı
// inşaatta küplerin geliş sırası: alttan üste, her katta çevreden dolaşarak
export const evSira = m => m.kup.map((q, i) => i).sort((a, b) => { const p = m.kup[a], q = m.kup[b]; return p.y - q.y || Math.atan2(p.z, p.x) - Math.atan2(q.z, q.x); });
