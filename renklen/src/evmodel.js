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
// 1 kerpiç, 2 ahşap, 3 kiremit, 4 koyu kiremit, 5 ocak ışığı, 6 taş, 7 tuğla, 8 krem, 9 ekmek, 10 ekmek kabuğu
export const FR_RENK = ['#f0d6a8', '#6b4530', '#c9583a', '#9a3f2c', '#ffc964', '#8f887c', '#d98b4f', '#fff1dc', '#e6a440', '#a8622c'];
export const firinEvi = () => ({ ad: 'Fırın', yapi: 1, ya: 'Fırını', guc: 'Un burada ekmek olur', renk: FR_RENK, goz: [], uyan: EV_UYAN, parca: {
  govde: { pivot: [0, 0, 0], vox: [
    ...kutu(-6, 6, 0, 0, -4, 4, 6), ...kutu(-5, -2, 0, 0, -6, -5, 6),
    // duvarlar: solda kapı, sağda geniş tezgâh penceresi
    ...kutu(-6, 6, 1, 5, -4, 4, (x, y, z) => { const k = A(x) === 6, o = A(z) === 4; if (!k && !o) return 0; if (k && o) return 2;
      if (z === -4) { if (x > -5 && x < -2) return y < 4 ? 0 : 2; if (x > -1 && x < 6) return y === 1 ? 7 : y === 2 ? 2 : 5; if (x === -1 || x === -5) return 2; }
      if (k && A(z) < 2 && y > 1 && y < 5) return 5; return 1; }),
    ...kutu(0, 5, 2, 2, -6, -5, 2), ...[0, 5].flatMap(x => kutu(x, x, 0, 1, -6, -6, 2)), // tezgâh
    ...kutu(-6, 6, 6, 6, -4, 4, (x, y, z) => A(x) === 6 || A(z) === 4 ? 2 : 0),
    // tezgâhın üstünde çizgili saçak
    ...kutu(-1, 6, 6, 6, -5, -5, x => x & 1 ? 8 : 3), // tek sıra: altındaki ekmekler yukarıdan görünsün
    // kiremit çatı öne ve arkaya iner, iki ucunda üçgen duvar
    ...kutu(-7, 7, 7, 12, -5, 5, (x, y, z) => { const k = y - 7, w = 5 - k; return A(z) === w ? (w < 1 || A(x) === 7 || (x + 20 + k * 2) % 4 === 0 ? 4 : 3) : A(x) === 6 && A(z) < w ? 1 : 0; }),
    // çatıda kocaman bir ekmek: uzaktan belli olsun
    ...kutu(-5, 0, 9, 11, -5, -3, (x, y, z) => { const u = (x + 2.5) / 3.1, v = (y - 9.6) / 1.9, w = (z + 4) / 1.5; return u * u + v * v * .8 + w * w * .55 > 1.25 ? 0 : y > 9 && (x === -4 || x === -2 || x === 0) && z < -3 ? 10 : 9; }),
    // tuğla baca
    ...kutu(3, 5, 8, 15, 1, 3, (x, y, z) => x === 4 && z === 2 ? 0 : y === 15 ? 6 : y === 12 ? 8 : 7),
    // un çuvalları
    ...kutu(-7, -6, 0, 1, -6, -5, 8), [-7, 2, -6, 8], [-6, 2, -5, 2],
    ...kutu(-4, -3, 1, 3, -2, -2, 5)] },
  kapi: { pivot: [-4.5, 2, -4], ust: 'govde', vox: kutu(-4, -3, 1, 3, -4, -4, (x, y) => x === -3 && y === 2 ? 8 : 2) } } });
// no: 0 tilkinin evi, 1 fırın. sap: istediği saman, baca ve kapi: duman ve ışığın yeri (küp), r: renk kaç birim yayılır
export const EVLER = [{ ad: 'Tilkinin evi', sap: EVSAP, renk: EV_RENK, yap: tilkiEvi, alt: q => !(q.y === 0 && A(q.x) < 5 && A(q.z) < 4), baca: [3.5, 13.6, 1.5], kapi: 0, r: 11.5 },
  { ad: 'Fırın', sap: EVSAP, renk: FR_RENK, yap: firinEvi, alt: q => !(q.y === 0 && A(q.x) < 6 && A(q.z) < 4), baca: [4, 15.8, 2], kapi: -3.5, r: 11 }];
const M = []; export const evModel = (no = 0) => M[no] ||= hazirla(EVLER[no].yap(), EVLER[no].alt); // evin altındaki taşlar boyatılmaz, kendi renginde gelir
// kayıt: n dökülen saman, b boyandı mı, r renkleri
export const evOku = (u, no = 0) => { u = u && typeof u === 'object' ? u : {}; const b = u.b ? 1 : 0; return { n: b ? EVSAP : kis(Math.floor(+u.n) || 0, 0, EVSAP), b, r: Array.isArray(u.r) ? u.r.slice(0, EVLER[no].renk.length) : [] }; };
export const evHazir = E => E.n >= EVSAP, evIster = E => !E.b && E.n < EVSAP;
export function evDok(E, n) { const k = Math.min(EVSAP - E.n, Math.max(0, Math.floor(n) || 0)); E.n += k; return k; } // kaçı kullanıldı
// inşaatta küplerin geliş sırası: alttan üste, her katta çevreden dolaşarak
export const evSira = m => m.kup.map((q, i) => i).sort((a, b) => { const p = m.kup[a], q = m.kup[b]; return p.y - q.y || Math.atan2(p.z, p.x) - Math.atan2(q.z, q.x); });
