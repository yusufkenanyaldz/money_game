// Traktör: küp modeli ve saf kuralları (çizim yok, node'da da çalışır).
// Kullanıcı kuralı: traktör hiçbir şeyi kısaltmaz, iş yapar. Hurda ve gri bulunur, oyuncu boyayınca çalışır.
// İleri yön +z. Ölçüler kaba küp birimindedir, köy yapılarıyla aynı.
import { hazirla } from './modeller.js';
const A = Math.abs;
const kutu = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) L.push([x, y, z, c]); } return L; };
// teker: x ekseni çevresinde halka, yere oturur (alt ucu y=0). cy: merkez yüksekliği = yarıçap. g: içeri doğru kalınlık
const teker = (x, zm, r, g) => kutu(Math.min(x, x + g), Math.max(x, x + g), 0, 2 * r, zm - r, zm + r, (px, y, z) => { const h = Math.hypot(y - r, z - zm); if (h > r + .4) return 0; return h < r - 1.1 ? (px === x ? 0 : h < 1.45 ? 3 : 1) : 2; }); // göbek sarı, gerisi gövde rengi

// ---- canlanma: çıkmış ön tekerlek yerine oturur, motor iki kez tekler, üçüncüde tutar.
// Ölçü "ona ben can verdim": düğmeye basılıp çalışmaz, zorlanarak canlanır
const kis = (v, a, b) => v < a ? a : v > b ? b : v, yum = (a, b, t) => { const j = kis((t - a) / (b - a), 0, 1); return j * j * (3 - 2 * j); };
const zp = (t, a, s, h) => { const j = kis((t - a) / s, 0, 1); return 4 * j * (1 - j) * h; };
export const TR_HURDA = { x: 7.2, y: 1.3, z: 2.4, yat: 1.57, egim: .16 }; // çıkmış tekerleğin yattığı yer (küp birimi) ve gövdenin yana yatışı
export const TR_UYAN = {
  an: [[.3, 'kir'], [.95, 'in', .3], [1.65, 'kayis'], [2.2, 'kayis'], [2.75, 'carp'], [3.1, 'renk'], [3.1, 'baca']],
  f: (P, t) => {
    const d = 1 - yum(.5, .95, t); // 1: hurda duruşu, 0: toparlanmış
    if (P.govde) P.govde.rotation.z = d * TR_HURDA.egim;
    if (P.on) { P.on.position.set(d * TR_HURDA.x, -d * TR_HURDA.y, d * TR_HURDA.z); P.on.rotation.z = d * TR_HURDA.yat; }
    const tek = zp(t, 1.65, .2, 1) + zp(t, 2.2, .2, 1) + zp(t, 2.75, .26, 1.3); // teklemeler
    if (P.govde) { P.govde.rotation.x = tek * .045; P.govde.position.y += tek * .12; }
    const c = Math.max(0, t - 3.1); // tutunca tekerlekler dönmeye başlar
    if (P.arka) P.arka.rotation.x = -c * c * 1.6;
    if (P.on) P.on.rotation.x = -c * c * 3.2;
    return zp(t, .95, .34, .1) + tek * .07;
  },
};

export const TRAKTOR_RENK = ['#c2402f', '#2e2a2b', '#e7b43c', '#8f3326', '#9fc6d8', '#5b4030', '#7f7a80'];
// 1 gövde, 2 lastik, 3 jant, 4 kaput, 5 cam, 6 koltuk, 7 baca ve direkler
// Silüet traktörü anlatır: arkada iri teker, önde küçük, aralarında alçak ve ince kaput, arkada açık koltuk ve tavan
export const traktor = () => ({
  ad: 'Traktör', yapi: 1, ya: 'Traktörü', guc: 'Köyde iş görür: sürer, eker, taşır', renk: TRAKTOR_RENK, goz: [], uyan: TR_UYAN,
  parca: {
    govde: { pivot: [0, 0, 0], vox: [
      // şasi: arka teker göbeğinden ön teker göbeğine uzanan alçak kiriş
      ...kutu(-2, 2, 3, 4, -5, 6, (x, y) => y === 3 ? 4 : 1),
      // kaput: önde, ince ve alçak
      ...kutu(-2, 2, 5, 7, 2, 6, (x, y, z) => { if (y === 7 && A(x) === 2) return 0; if (z === 6) return y === 6 ? 3 : 4; return A(x) === 2 && y < 7 ? 4 : 1; }),
      // egzoz bacası: kaputun yanından yukarı
      ...kutu(2, 2, 8, 12, 3, 3, 7), [2, 13, 3, 2],
      // oturma yeri ve arkalığı, arka teker arasında açıkta
      ...kutu(-1, 1, 5, 5, -3, 0, 6), ...kutu(-1, 1, 6, 8, -3, -3, 6),
      // direksiyon
      [0, 6, 1, 7], [0, 7, 1, 7], ...kutu(-1, 1, 8, 8, 1, 1, 3),
      // ön cam, tavanın altında
      ...kutu(-1, 1, 9, 11, 1, 1, 5),
      // tavan dört direk üstünde
      ...[[-2, -3], [2, -3], [-2, 1], [2, 1]].flatMap(([x, z]) => kutu(x, x, 6, 11, z, z, 7)),
      ...kutu(-3, 3, 12, 12, -4, 2, (x, y, z) => A(x) === 3 || z === -4 || z === 2 ? 1 : 4),
      // çamurluklar arka tekerin üstünü örter
      ...[-4, 4].flatMap(x => kutu(x, x, 8, 9, -7, -1, (p, y, z) => y === 9 || z === -7 || z === -1 ? 4 : 1)),
      ...kutu(-4, 4, 10, 10, -6, -2, (x) => A(x) === 4 ? 4 : 0),
      // farlar
      [-1, 6, 6, 3], [1, 6, 6, 3],
      // arkada bağlantı demiri (ileride pulluk buraya takılır)
      ...kutu(-1, 1, 3, 3, -7, -6, 7),
    ] },
    arka: { pivot: [0, 4, -4], vox: [...teker(-4, -4, 4, 1), ...teker(4, -4, 4, -1)] },
    on: { pivot: [0, 2, 5], vox: [...teker(-3, 5, 2, 1), ...teker(3, 5, 2, -1)] },
  },
});

// boyanacak model (bir kez hazırlanır)
let trB = null; export const traktorModel = () => trB ||= hazirla(traktor());

// ---- kasa: taşınan yük
export const KASA = 12; // en çok bu kadar küp yük taşır; dolunca tur biter (Farming Simulator'dan alınan kural)
export const kasaOku = v => Math.min(KASA, Math.max(0, Math.floor(+v) || 0));
export const dolu = y => kasaOku(y) >= KASA;
export const yukle = (y, n) => { const v = kasaOku(y); return Math.min(KASA - v, Math.max(0, Math.floor(n) || 0)); }; // eklenebilen miktar

// ---- sürüş (saf): parmak yön verir, parmak kalkınca yumuşakça durur. Ceza yok, çarpınca hafifçe seker
export const SUR = { hiz: 4.6, ivme: 5.2, fren: 6.4, don: 3, geri: 2.6 }; // birim/sn
// a: { x, z, ya (yön, radyan), v (hız, eksi: geri) }. g: kolun yanı (-1 sol, 1 sağ); ileri: kolun itildiği kadar (-1 geri, 1 ileri)
// gec(x, z): o noktaya girilebilir mi. Engele dayanınca takılmaz: en yakın açık yöne kayar, burnu da oraya döner. Ceza yok
const SIYIR = [.3, .6, .9, 1.2, 1.5];
export function surAdim(a, g, ileri, dt, gec) {
  const h = Math.min(.05, Math.max(0, dt)), t = kis(+ileri || 0, -1, 1), hedef = t * (t < 0 ? SUR.geri : SUR.hiz), f = (hedef === 0 || a.v * hedef < 0 ? SUR.fren : SUR.ivme) * h;
  a.v = a.v < hedef ? Math.min(hedef, a.v + f) : Math.max(hedef, a.v - f);
  a.zor = Math.max(0, (a.zor || 0) - h); // kenarından sıyrılırken direksiyon engele geri kırılmaz, yoksa burun titrer. Oyuncu bir buçuk saniye ısrar ederse olduğu yerde o yana döner
  if (!a.zor && a.day > 0 && a.v > 0 && g * (a.yan || 0) < 0) { if ((a.isr = (a.isr || 0) + h * Math.abs(g)) > 1.5) { a.zor = .7; a.isr = a.dr = a.day = 0; } else g = 0; } else if (!a.zor) a.isr = Math.max(0, (a.isr || 0) - h * .5);
  if (g) a.ya += g * SUR.don * h * (t < 0 ? -1 : 1) * Math.max(.6, Math.min(1, Math.abs(a.v) / SUR.hiz + .25)); // geri giderken direksiyon arabadaki gibi
  if (a.dr) { a.ya += a.dr * h; a.dr *= Math.exp(-h * 7); if (Math.abs(a.dr) < .01) a.dr = 0; } // sıyrılırken burun yumuşakça döner
  if (!a.v) { a.day = a.dr = 0; return a; }
  const git = (k, o) => { const y = a.ya + k, nx = a.x + Math.sin(y) * a.v * h * o, nz = a.z + Math.cos(y) * a.v * h * o; if (!gec(nx, nz)) return false; a.x = nx; a.z = nz; return true; };
  if (git(0, 1)) { a.day = Math.max(0, (a.day || 0) - h); return a; }
  if (a.zor) { a.v *= Math.exp(-h * 6); return a; }
  if (!a.day) a.carp = (a.carp || 0) + 1; a.day = .3; // ilk değişte bir ses; sürtünürken titreyip durmaz
  const ilk = g ? Math.sign(g) * (a.v < 0 ? -1 : 1) : a.yan || 1;
  for (const k of SIYIR) for (const y of [ilk, -ilk]) if (git(k * y, Math.max(.35, Math.cos(k)))) { a.yan = y; if (a.v > 0) a.dr = (a.dr || 0) + (y * (1 + k * .9) - (a.dr || 0)) * Math.min(1, h * 12); return a; }
  a.v = 0; return a;
}
// kol: dx, dy parmağın kolun ortasından uzaklığı (px, aşağı artı), R topun yolu, geri: az önce geri mi gidiyordu.
// Araba direksiyonu değil: parmak ekranda nereyi gösterirse araç oraya döner ve gider. Dümdüz aşağı çekmek geri vites. ac: gösterilen yön (0 ileri, artı sağ, radyan)
export const KOL_YOL = 52, KOL_OLU = .2, KAM_HIZ = 1.7, KAM_EN = 1.25;
const acR = f => Math.atan2(Math.sin(f), Math.cos(f));
export function kolCoz(dx, dy, R = KOL_YOL, geri = false) { const m = Math.min(1, Math.hypot(dx, dy) / R); if (m < KOL_OLU) return { ac: 0, guc: 0, geri: false }; const a = Math.atan2(dx, -dy); const s = Math.abs(a), d = s < .12 ? 0 : s < .5 ? (s - .12) * 1.316 : s; /* düz çevresi yumuşak boşluk */ return { ac: Math.sign(a) * d, guc: kis((m - KOL_OLU) / .6, 0, 1), geri: Math.abs(a) > (geri ? 2 : 2.55) }; }
// a: araç, q: kolCoz, bak: kameranın baktığı yön (radyan). surAdim'in istediği { g, bas }
export function kolSur(a, q, bak) { if (!q || !q.guc) return { g: 0, bas: 0 }; const f = acR(bak - q.ac + (q.geri ? Math.PI : 0) - a.ya); return { g: kis(f * 3, -1, 1) * (q.geri ? -1 : 1), bas: (q.geri ? -1 : 1) * q.guc * (1 - .4 * Math.min(1, Math.abs(f) / 1.3)) }; }
// kameranın baktığı yön aracın arkasına yumuşakça gelir
export const kamIzle = (bak, ya, dt) => bak + kis(acR(ya - bak) * (1 - Math.exp(-dt * KAM_HIZ)), -KAM_EN * dt, KAM_EN * dt); // dünya bir anda savrulmaz
export const aracOku = u => { u = u && typeof u === 'object' ? u : {}; const yr = Number.isFinite(u.x) && Number.isFinite(u.z) && Number.isFinite(u.ya) ? { x: u.x, z: u.z, ya: u.ya } : {}; /* bırakıldığı yer */ return { ...yr, b: u.b ? 1 : 0, y: kasaOku(u.y), r: Array.isArray(u.r) ? u.r.slice(0, TRAKTOR_RENK.length) : [] }; }; // b: boyandı mı, y: kasadaki yük, r: renkleri
