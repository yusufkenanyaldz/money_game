// Traktör: küp modeli ve saf kuralları (çizim yok, node'da da çalışır).
// Kullanıcı kuralı: traktör hiçbir şeyi kısaltmaz, iş yapar. Hurda ve gri bulunur, oyuncu boyayınca çalışır.
// İleri yön +z. Ölçüler kaba küp birimindedir, köy yapılarıyla aynı.
import { hazirla } from './modeller.js';
const A = Math.abs;
const kutu = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) L.push([x, y, z, c]); } return L; };
// teker: x ekseni çevresinde disk, yere oturur (alt ucu y=0, merkezi y=r). g: içeri doğru kalınlık. Dış yüzde göbek, sarı jant, kırmızı çember
const teker = (x, zm, r, g) => kutu(Math.min(x, x + g), Math.max(x, x + g), 0, 2 * r, zm - r, zm + r, (px, y, z) => { const h = Math.hypot(y - r, z - zm); if (h > r + .45) return 0; if (px !== x) return h > r - 1.7 ? 2 : 0; /* içi boş, jant arkadan da görünür */ return h < .6 ? 7 : h < r * .45 ? 3 : h < r * .68 ? 1 : 2; });
export const TR_K = .1; // bir küpün köydeki boyu; arkaya takılanlar da aynı ölçüde (aparat.js)

// ---- canlanma: çıkmış ön tekerlek yerine oturur, motor iki kez tekler, üçüncüde tutar.
// Ölçü "ona ben can verdim": düğmeye basılıp çalışmaz, zorlanarak canlanır
const kis = (v, a, b) => v < a ? a : v > b ? b : v, yum = (a, b, t) => { const j = kis((t - a) / (b - a), 0, 1); return j * j * (3 - 2 * j); };
const zp = (t, a, s, h) => { const j = kis((t - a) / s, 0, 1); return 4 * j * (1 - j) * h; };
export const TR_HURDA = { x: 13, y: 6.6, z: 4, yat: 1.47, egim: .14 }; // çıkmış tekerleğin yattığı yer (küp birimi) ve gövdenin yana yatışı
export const TR_UYAN = {
  an: [[.3, 'kir'], [.95, 'in', .3], [1.65, 'kayis'], [2.2, 'kayis'], [2.75, 'carp'], [3.1, 'renk'], [3.1, 'baca']],
  f: (P, t) => {
    const d = 1 - yum(.5, .95, t); // 1: hurda duruşu, 0: toparlanmış
    if (P.govde) P.govde.rotation.z = d * TR_HURDA.egim;
    if (P.on) { P.on.position.set(d * TR_HURDA.x, -d * TR_HURDA.y, d * TR_HURDA.z); P.on.rotation.z = d * TR_HURDA.yat; }
    const tek = zp(t, 1.65, .2, 1) + zp(t, 2.2, .2, 1) + zp(t, 2.75, .26, 1.3); // teklemeler
    if (P.govde) { P.govde.rotation.x = tek * .045; P.govde.position.y += tek * .12; }
    const c = Math.max(0, t - 3.1); // tutunca tekerlekler dönmeye başlar
    if (P.arka) P.arka.rotation.x = c * c * 1.6;
    if (P.on) P.on.rotation.x = c * c * 2.5;
    return zp(t, .95, .34, .1) + tek * .07;
  },
};

export const TRAKTOR_RENK = ['#d0402a', '#2e2a2b', '#f0b62c', '#a33222', '#bfe3ee', '#5b4030', '#6f6b72', '#3f9436', '#f28a22'];
// 1 gövde, 2 lastik, 3 sarı (jant, kasa kenarı), 4 koyu kırmızı (tavanın içi, çamurluk üstü, kaput yanı), 5 far, 6 koltuk, 7 demir, 8 yeşil kutu ve ağırlık, 9 lambalar
// Kullanıcının görseline göre (2 Ocak): dört direkli tavan, iki tepe lambası, egzoz, ızgara, koca arka teker, yeşil sarı arka kutu, çeki kolları
export const traktor = () => ({
  ad: 'Traktör', yapi: 1, ya: 'Traktörü', guc: 'Köyde iş görür: sürer, eker, taşır', renk: TRAKTOR_RENK, goz: [], uyan: TR_UYAN,
  parca: {
    govde: { pivot: [0, 0, 0], vox: [
      // şasi ve ön dingil
      ...kutu(-1, 1, 4, 4, -9, 10, 7), ...kutu(-3, 3, 3, 3, 7, 7, 7), ...kutu(-3, 3, 5, 5, -4, -4, 7),
      // kaput: üstü açık, yanı ızgaralı, önü farlı
      ...kutu(-3, 3, 5, 10, 2, 10, (x, y, z) => { if (A(x) === 3 && y === 10) return 0; if (z === 10) return A(x) === 3 ? (y > 7 ? 5 : 1) : A(x) < 3 && y > 5 && y < 9 ? 7 : 1; if (A(x) === 3) return y === 9 ? 1 : z > 3 && z < 8 && y > 5 && y < 9 ? (z % 2 ? 7 : 4) : 4; return y === 10 && A(x) < 2 && z > 3 && z < 9 ? 4 : 1; }),
      // egzoz
      ...kutu(2, 2, 11, 12, 6, 7, 7), ...kutu(2, 2, 13, 15, 6, 6, 7), [2, 16, 6, 7], [2, 16, 5, 7],
      // öndeki yeşil ağırlık
      ...kutu(-2, 2, 4, 6, 11, 12, (x, y, z) => y === 6 && z === 11 ? 3 : 8),
      // kabin tabanı, gösterge, direksiyon
      ...kutu(-2, 2, 5, 5, -8, 1, 7), ...[-3, 3].flatMap(x => [[x, 5, -7, 7], [x, 5, 1, 7]]), ...kutu(-2, 2, 6, 9, 1, 1, 4), [0, 9, 0, 7], ...kutu(-1, 1, 10, 10, -1, -1, 7), [-1, 10, 0, 7], [1, 10, 0, 7],
      // koltuk
      ...kutu(-1, 1, 6, 6, -5, -3, 6), ...kutu(-1, 1, 7, 9, -6, -6, 6),
      // dört direk, tavan, tepe lambaları
      ...[[-3, -7], [3, -7], [-3, 1], [3, 1]].flatMap(([x, z]) => kutu(x, x, 6, 16, z, z, 7)),
      ...kutu(-4, 4, 17, 17, -8, 2, (x, y, z) => A(x) > 2 || z < -6 || z > 0 ? 1 : 4),
      ...kutu(-3, -2, 18, 18, 1, 1, 9), ...kutu(2, 3, 18, 18, 1, 1, 9),
      // çamurluklar arka tekerin üstünü kavis kavis örter, arkasında stop lambaları
      ...[-1, 1].flatMap(k => kutu(3, 5, 6, 12, -12, 2, (x, y, z) => { const h = Math.hypot(y - 5, z + 5); if (h < 5.5 || h > 6.5 || y < 8 || z < -10) return 0; return y > 10 ? 4 : 1; }).map(([x, y, z, c]) => [x * k, y, z, c])),
      ...[-1, 1].flatMap(k => [[5 * k, 8, -11, 9], [4 * k, 8, -11, 9], [3 * k, 8, -11, 1]]),
      // yeşil kutu: kabinin arkası, üstü sarı; yanda basamak kutusu
      ...kutu(-2, 2, 5, 8, -9, -9, (x, y) => y === 8 ? 3 : 8), ...[-4, 4].flatMap(x => kutu(x, x, 4, 5, 1, 2, 8)),
      // çeki: iki kırmızı kol, ortada demir
      ...[-2, 2].flatMap(x => [...kutu(x, x, 3, 3, -11, -9, 1), [x, 4, -9, 1]]), ...kutu(-1, 1, 5, 5, -10, -10, 7), [0, 4, -10, 7],
    ] },
    arka: { pivot: [0, 5, -5], vox: [...teker(-5, -5, 5, 1), ...teker(5, -5, 5, -1)] },
    on: { pivot: [0, 3, 7], vox: [...teker(-5, 7, 3, 1), ...teker(5, 7, 3, -1)] },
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
  a.w = g * SUR.don * (t < 0 ? -1 : 1) * donKat(a.v); if (g) a.ya += a.w * h; // w: o anki dönüş hızı; geri giderken direksiyon arabadaki gibi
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
export const KOL_YOL = 52, KOL_OLU = .2, KAM_HIZ = 3, KAM_EN = 1.9;
const acR = f => Math.atan2(Math.sin(f), Math.cos(f));
export const DUZ = .2, DIR_KAZ = 3.3, SOKAK = .1; // düz bölge (yaklaşık 11 derece), direksiyonun sertliği, sokağa oturma payı (radyan)
// dönüş (kullanıcı: "sağa dönerken yalpalıyor"): en hızlı dönüş (radyan/sn), bu hıza çıkış ve iniş ivmesi, keskin dönüşte yavaşlama, parmak süzgeci
export const DON_EN = 2, DON_IV = 9, YAVAS = .6, SUZGEC = 9; const donKat = v => Math.max(.6, Math.min(1, Math.abs(v || 0) / SUR.hiz + .25));
export function kolCoz(dx, dy, R = KOL_YOL, geri = false) { const m = Math.min(1, Math.hypot(dx, dy) / R); if (m < KOL_OLU) return { ac: 0, guc: 0, geri: false }; const a = Math.atan2(dx, -dy); return { ac: a, guc: kis((m - KOL_OLU) / .6, 0, 1), geri: Math.abs(a) > (geri ? 2 : 2.55) }; }
// Yalpalamayan direksiyon (kullanıcı: "düz gitsin, sağa sola dönmeye çok meyilli"). Başparmak tam dik duramaz: kol ileri bakarken araç tuttuğu yönü bırakmaz, sokağa neredeyse paralelse sokağa oturur.
// Düz bölgeden çıkınca sıçramadan, yumuşakça döner. Kolun tersine hiç dönmez: dönüşten sonra kol düzelince geriden gelen kameraya savrulmaz, baktığı yönde kalır
// a: araç, q: kolCoz, bak: kameranın baktığı yön (radyan), kil: parmak basılıyken tutulan yön { y }. surAdim'in istediği { g, bas }, duz: düz bölgede mi
export function kolSur(a, q, bak, kil = {}, dt = 1 / 60) { if (!q || !q.guc) { kil.y = null; kil.ilk = 1; return { g: 0, bas: 0, duz: false }; } if (kil.g !== q.geri) { kil.g = q.geri; kil.y = null; }
  const ac = q.geri ? acR(q.ac - Math.PI) : q.ac, s = Math.abs(ac), et = s < DUZ ? 0 : Math.sign(ac) * (s - DUZ); let w; // w: istenen dönüş hızı
  if (et) { kil.y = null; kil.ilk = 0; let f = acR(bak - et - a.ya); if (s < 2 && f * ac > 0) f = 0; w = f * DIR_KAZ; }
  else if (kil.y == null && !kil.ilk && Math.abs(a.w || 0) > .12) w = 0; // kol düzelince dönüş önce söner, tutulacak yön sonra alınır: burun geri savrulmaz
  else { if (kil.y == null) { kil.y = kil.ilk && Math.abs(acR(bak - a.ya)) > .5 ? bak : a.ya; /* kamerayı çevirip ileri iten, ekranda gördüğü yöne gider */ kil.ilk = 0; } const y = Math.round(kil.y / (Math.PI / 2)) * Math.PI / 2; if (Math.abs(acR(y - kil.y)) < SOKAK) kil.y = y;
    kil.dk = a.day > 0 ? (kil.dk || 0) + dt : Math.max(0, (kil.dk || 0) - dt * .3); if (kil.dk > .5) kil.y = a.ya; /* duvar boyunca giderken duvara geri kırmaz, tek direği sıyırınca yoluna döner */ w = a.day > 0 ? 0 : acR(kil.y - a.ya) * 3; }
  w = kis(w, -DON_EN, DON_EN); return { g: kis(w / SUR.don / donKat(a.v), -1, 1) * (q.geri ? -1 : 1), bas: (q.geri ? -1 : 1) * q.guc * (1 - YAVAS * Math.abs(w) / DON_EN * Math.min(1, s / 1.2)), duz: !et }; }
// direksiyon birden kırılmaz: dönüş hızı sabit bir ivmeyle artar ve azalır
export const direk = (gk, g, dt) => { const d = g - gk, e = DON_IV / SUR.don * dt; return gk + kis(d * Math.min(1, dt * 14), -e, e); };
// parmağın titremesi süzülür
export const kolSuz = (qs, q, dt) => !q?.guc ? null : !qs || q.geri !== qs.geri ? { ...q } : { ...q, ac: qs.ac + acR(q.ac - qs.ac) * (1 - Math.exp(-dt * SUZGEC)) };
// kameranın baktığı yön aracın arkasına yumuşakça gelir
export const kamIzle = (bak, ya, dt) => bak + kis(acR(ya - bak) * (1 - Math.exp(-dt * KAM_HIZ)), -KAM_EN * dt, KAM_EN * dt); // dünya bir anda savrulmaz
export const aracOku = u => { u = u && typeof u === 'object' ? u : {}; const yr = Number.isFinite(u.x) && Number.isFinite(u.z) && Number.isFinite(u.ya) ? { x: u.x, z: u.z, ya: u.ya } : {}; /* bırakıldığı yer */ return { ...yr, ...(u.kz >= .5 && u.kz <= 2.1 ? { kz: u.kz } : {}) /* kameranın uzaklığı */, b: u.b ? 1 : 0, y: kasaOku(u.y), r: Array.isArray(u.r) ? u.r.slice(0, TRAKTOR_RENK.length) : [] }; }; // b: boyandı mı, y: kasadaki yük, r: renkleri
