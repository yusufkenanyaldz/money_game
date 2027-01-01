// Koşunun kuralları (çizimsiz, node'da da çalışır). İleri yön -z; d = gidilen metre.
// GEN: yolun genişliği. Yanlamasına bütün ölçüler bununla çarpılır, böylece yol büyürken zorluk aynı kalır
export const GEN = 1.22, SERIT = 2.7 * GEN, G = 27, PAT = 40;
// hız hiç durulmaz, engellerin arası da mesafeyle kısalır: koşu eninde sonunda biter
export const hizi = d => 13 + 14 * (1 - Math.exp(-d / 550)) + d / 450, aralik = d => 1.32 - .6 * Math.min(1, d / 850) - .18 * Math.min(1, Math.max(0, d - 850) / 2200) - .08 * Math.min(1, Math.max(0, d - 3050) / 5000);
const mulb = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// engeller: 1 kütük (zıpla), 2 kaya (yana kaç), 3 dal (altından geç), dere: bütün yol (zıpla)
export const BOY = { 1: [0, .75], 2: [0, 2.05], 3: [1.15, 3.2] }, DERIN = { 1: .5, 2: .85, 3: .4 };
// tilkinin çekimi yan şeride yetişsin, yol genişlerse o da genişler
const CEK = SERIT / GEN * 1.06;
// kurbağanın kayaya göre payı: bu yükseklikten yukarıda değerse çarpmaz, üstüne basıp bir daha sıçrar
const KAYA_BAS = 1.5;
export const BULA = [330, 240], TOHA = [700, 600]; // yolda donmuş duran küçük şeyler: arası bu kadar metre + rastgele
export const KALP = 330; // iki kalp arası en az bu kadar metre
// g: macera görevi (yoksa sonsuz koşu), f: bölge yapılarının faydaları { can, cubuk, patlama }
// sonsuz koşunun başlangıç zorluğu oyuncuya göre: hedef, koşunun bir dakika kadar sürmesi
export const zorAyar = (z, sn) => Math.max(0, Math.min(8500, z + Math.max(-300, Math.min(500, (sn - 55) * 14))));
// sonsuz koşuda ilk 420 metre orman, gerisinin sırası her koşuda başka (yeni oyuncuda sırayla)
export const diyarSira = t => { if (!t) return [0, 1, 2, 3]; const r = mulb(t * 7 + 1), L = [1, 2, 3]; return [0, ...[3, 2, 1].map(n => L.splice(Math.floor(r() * n), 1)[0])]; };
export const diyarNo = (K, d) => K.g ? K.g.bolge : K.sr[Math.floor(Math.max(0, d) / 420) % 4];
export function yeniKosu(m, tohum = 1, g = null, f = {}, zk = 0) {
  const sy = (v, d) => v === true ? d : +v || 0, en = g?.sus || g?.kova || g?.kzg || g?.usu ? 3 : g?.tip === 'tek' ? 1 : (m.can || 3) + sy(f.can, 1), dv = g?.tip === 'dev';
  return { m, g, zd: g ? g.zor : zk, bit: g && !dv ? g.hedef : 1e9, koru: f.koru || 1, pat0: dv ? g.pat || 26 + Math.min(40, g.i * 2) : (m.ozel === 'av' ? PAT / 2 : PAT), patE: m.ozel === 'av' ? 55 : 110, patSn: 5 + sy(f.patlama, 2) + (m.ozel === 'ejder' ? 3 : 0), gucT: 0, vurS: 0, gri: g?.tip === 'kac' ? -19 : null, dev: dv ? { can: g.canD || 3, en: g.canD || 3, d: 34, x: 0, hx: 0, vur: 0 } : null, kazandi: 0, r: mulb(tohum), d: 0, x: 0, s: 0, y: 0, vy: 0, kay: 0, bek: null, v: 9, can: en, enCan: en, boya: 0, dol: f.cubuk && !dv ? Math.floor((m.ozel === 'av' ? PAT / 2 : PAT) * sy(f.cubuk, .5)) : 0, pat: 0, dok: 0, sira: [], damla: [], kalp: [], kalpD: g?.sus ? 1e9 : g ? 130 : 500, boc: [], bocD: 26, isik: .7, su: 1, nl: 0, isi: 0, sic: 1, ocak: [], ocD: 60, rz: null, rzD: 0, bul: [], toh: [], r3: ((tohum * 2654435761) >>> 0) / 4294967296, bulD: 0, r2: mulb((tohum ^ 0x2f6b1d) >>> 0), f, uz: f.dyr?.[0] ? 1.5 : 1, tram: [], esya: [], esyD: 210, cat: [], yer: [], sr: diyarSira(g || zk < 700 ? 0 : tohum), bat: 0, batT: 0, ozN: 3, ozS: '', mik: 0, kan: 0, kalkan: f.dyr?.[3] && !dv ? 1 : 0, dost: 0, dostD: g ? 260 : 620, korD: g ? 0 : 500, yay: 0, kap: g?.kapi ? kapKur(g) : null, ekB: 0, seritT: -9, seritE: 0, son: 34, onceki: 1, ip: 0, t: 0, bitti: 0, kirik: 0, olay: [] };
}
// ---- yolun özel yerleri. Her biri kusursuz oynayınca geçilir; ek boyalar p.ek ile işaretlidir, yol hedeflerine sayılmaz
export const YAYB = 16, CNVY = { 1: [.4], 2: [.26, .6], 3: [.18, .44, .68] }, CNVA = [340, 600, 360], KRG = { IN: 1.15, SURE: 9, KAC: 1.7, ILK: 800, ARA: [1500, 900] }; // yay bu kadar boyayla dolar; gri canlılar yolun neresinde, sonsuz koşuda kaç metrede bir çıkar
export const TRV = 15.5, KOPY = 6; // trambolin hızı, köprünün yarı boyu
const bo = (K, d, s, y, r, ek = 1) => K.damla.push({ d, s, x: s * SERIT, y, renk: Math.floor(r() * K.m.renk.length), al: 0, ek });
const kavis = (K, d, s, v, r, tip, ek = 1) => { for (let i = 0; i < 5; i++) { const q = (i - 2) * 1.6, t = q / v + K.m.zip / G; bo(K, d + q, s, tip === 1 ? Math.max(.55, .55 + K.m.zip * t - G / 2 * t * t) : tip === 3 ? .4 : .55, r, ek); } };
// diyarların kendi yerleri. K.yer: { tip, d0, d1 }. Açılış uzaklığı ACIL, hangi diyarda çıktığı YERLI
export const yerde = (K, tip, d = K.d) => K.yer.find(z => z.tip === tip && d > z.d0 && d < z.d1);
const YERLI = [['bat', 'mgr'], ['nhr', 'bat'], ['dik', 'mgr'], ['buz', 'mgr']], ACIL = { bat: 230, nhr: 440, mgr: 800, dik: 820, buz: 1190 }, sirN = v => v > 24 ? 3 : 4; // hızlıyken bölüm kısalır
const SURE = { bat: () => 2.2, nhr: (v, a) => 2.2 + (sirN(v) - 1) * Math.max(.9, a * 1.25), mgr: (v, a) => 2.2 + (sirN(v) - 1) * Math.max(.84, a * 1.2), dik: () => 2, buz: (v, a) => 1.5 + (sirN(v) - 1) * Math.max(.9, a * 1.2) };
export const MUZ = { AT: [.2, .85], IN: 1.05, KAY: .75, DOK: 6 }; // maymun ne zaman atar (sn), kabuk kaç saniye öteye düşer, kayma süresi, yaydan dökülen boya
// ormanda sincapla sırayla maymun çıkar; sonsuz koşuda su kıyısında da görünür
const turSec = (K, b) => K.g ? !b && (K.g.no % 5 !== 2) !== (K.cnvK > 1) ? 4 : b : b < 2 && (K.mayN = (K.mayN || 0) + 1) % 2 ? 4 : b;
function muzAdim(K, dt) { const L = K.muz ||= []; K.kyd = Math.max(0, (K.kyd || 0) - dt);
  for (const q of K.sira) { const c = q.cnv; if (!c || c.t !== 4 || c.hal || q.gecti || K.d < c.d0) continue; const v = (q.d - c.d0) / 2.35, n = c.mz || 0; if (n < 2 && K.d > c.d0 + v * MUZ.AT[n]) { c.mz = n + 1; const p = { d: K.d + v * MUZ.IN, s: K.s, x: K.s * SERIT, t0: K.t, al: 0, q }; L.push(p); K.olay.push(['muzAt', p]); } }
  for (const p of L) if (!p.al && Math.abs(K.d - p.d) < .9 && K.t - p.t0 > .5 && K.y < .7 && Math.abs(K.x - p.x) < 1.1 * GEN && !(K.kan > 0 || K.pat > 0 || K.mik > 0)) { p.al = 1; K.kyd = MUZ.KAY; const e = K.yay; K.yay = Math.max(0, K.yay - MUZ.DOK); K.olay.push(['muzKay', p, e - K.yay]); }
  while (L.length && L[0].d < K.d - 8) L.shift();
  // canlanan maymun yola arada bir avuç boya atar: yalnız boş şeride, dört kez
  if (K.mayD && K.d > K.mayD && !K.dev && !K.uy && K.d + 70 < K.bit) { const a = K.d + 40, b = a + 8, s = [K.s, 0, -1, 1].find(s => !K.sira.some(q => q.d > a - 4 && q.d < b + 4 && (q.L[s + 1] || q.cnv)) && !K.yer.some(z => z.d1 > a - 4 && z.d0 < b + 4)); if (s !== undefined) { for (let i = 0; i < 5; i++) bo(K, a + i * 1.6, s, .55, () => (i * .37 + .1) % 1); K.damla.sort((x, y) => x.d - y.d); K.mayD = --K.mayK > 0 ? K.d + 150 : 0; K.olay.push(['mayAt']); } } }
const bosYer = (K, a, b) => { const o = K.g ? 130 : 210, h = K.g ? 360 : 420, n = Math.max(0, Math.ceil((a - 18 - o) / h)); return o + n * h - 18 > b; }; // yol boyundaki yapının üstüne nehir ya da mağara gelmesin
const sat = (d, L, ek = {}) => ({ d, L, dere: 0, yuv: null, gecti: 0, ...ek });
const rs = (r, n) => Math.floor(r() * n), yan3 = (s, r) => s === 1 ? (r() < .5 ? 0 : 2) : r() < .7 ? 1 : 2 - s;
const OZEL = {
  // gri canlı: yandan sıçrar, bir şeride iner. Önünde yayı dolduracak boya, ardında soluk vardır
  cnv(K, d, v, a, r) { const o = d + v * 3.1, s = K.onceki, h = rs(r, 3), g = h === 1 ? 2 * rs(r, 2) : 1; for (let i = 0; i < 9; i++) bo(K, d + v * .1 + i * 1.6, s - 1, .55, r); const L = [0, 0, 0]; L[h] = 2; K.sira.push(sat(o, L, { cnv: { t: turSec(K, diyarNo(K, o)), s: h - 1, x: (h - 1) * SERIT, y: h === 1 ? (r() < .5 ? -1 : 1) : h - 1, d0: o - v * 2.35, hal: 0 } })); for (let i = 0; i < 5; i++) bo(K, o + (i - 2) * 1.6, g - 1, .55, r); K.onceki = g; K.son = o + v * Math.max(a, .9); },
  // çamur: iki şerit batak, kuru şerit ortada yer değiştirir
  bat(K, d, v, a, r) { const s = rs(r, 3), q = s === 1 ? 2 * rs(r, 2) : 1, h = v * .85, m = d + h, pay = v * .3; K.yer.push({ tip: 'bat', d0: d, d1: d + 1.72 * h, m, pay, s: [s - 1, q - 1] }); K.sira.push(sat(d, [0, 0, 0], { git: s - 1 }), sat(m, [0, 0, 0], { git: q - 1, er: 1 })); for (let i = 0; i < 5; i++) { bo(K, d + 1 + i * 1.6, s - 1, .55, r, 0); bo(K, m + pay + i * 1.6, q - 1, .55, r, 0); } K.onceki = q; K.son = d + 2 * h + v * Math.max(a, .74); },
  // dikenli çalı: yaklaşınca dikenlenir, kapalı kalan şeritten geçilir
  dik(K, d, v, a, r) { let o = d; for (let i = K.g && K.g.no < 14 || d + K.zd < 1500 ? 1 : 2; i; i--) { const s = rs(r, 3), ac = [1, 1, 1]; ac[s] = 0; if (r() < .4) ac[(s + 1 + rs(r, 2)) % 3] = 0; K.sira.push(sat(o, [0, 0, 0], { dik: { ac, f: r() * 6 } })); for (let j = 0; j < 5; j++) bo(K, o + 2.4 + j * 1.6, s - 1, .55, r, 0); K.onceki = s; o += v * Math.max(a, .66); } K.son = o; },
  // nehir: sal taşır, dönüşler ağırdır. Zor yerden sonra boyası bol bir soluk
  nhr(K, d, v, a, r) { const ar = v * Math.max(.9, a * 1.25); let o = d + v * 1.2, s = K.onceki; for (let i = 0; i < sirN(v); i++) { let L; if (i && r() < .28) L = [1, 1, 1]; else { s = i ? yan3(s, r) : s; L = [2, 2, 2]; L[s] = 0; if (r() < .35) L[(s + 1 + rs(r, 2)) % 3] = 0; } K.sira.push(sat(o, L, { su: 1 })); kavis(K, o, s - 1, v, r, L[s], 0); for (let j = 0; j < 3; j++) bo(K, o + ar * .5 + (j - 1) * 1.5, s - 1, .55, r); o += ar; } const d1 = o - ar + v * .9; K.yer.push({ tip: 'nhr', d0: d + v * .25, d1 }); K.onceki = s; K.son = d1 + v * Math.max(a, .7); },
  // mağara: karanlık, tavandan sarkıt düşer
  mgr(K, d, v, a, r) { const ar = v * Math.max(.84, a * 1.2); let o = d + v * 1.25, s = K.onceki; const sr = r() < .5 ? 1 : 0; for (let i = 0; i < sirN(v); i++) { s = yan3(s, r); if (i % 2 === sr) { const L = [1, 1, 1]; L[s] = 0; K.sira.push(sat(o, [0, 0, 0], { sark: L, mg: 1 })); for (let j = 0; j < 5; j++) bo(K, o + (j - 2) * 1.6, s - 1, .55, r, 0); } else { const L = r() < .3 ? [3, 3, 3] : [2, 2, 2]; if (L[0] === 2) { L[s] = r() < .4 ? 3 : 0; if (r() < .35) L[(s + 1) % 3] = 1; } K.sira.push(sat(o, L, { mg: 1 })); kavis(K, o, s - 1, v, r, L[s], 0); } o += ar; } const d1 = o - ar + v * .9; K.yer.push({ tip: 'mgr', d0: d, d1 }); K.onceki = s; K.son = d1 + v * a * .6; },
  // buz: yana bir kaydın mı kenara kadar gidersin
  buz(K, d, v, a, r) { const ar = v * Math.max(.9, a * 1.2); let o = d + v * .95, e = r() < .5 ? 0 : 2; for (let i = 0; i < sirN(v); i++) { if (i && r() < .7) e = 2 - e; let L; if (i && r() < .2) L = [1, 1, 1]; else { L = [2, 2, 2]; L[e] = i > 1 && r() < .3 ? 3 : 0; if (r() < .3) L[1] = 0; } K.sira.push(sat(o, L, { bz: 1 })); kavis(K, o, e - 1, v, r, L[e], 0); o += ar; } const d1 = o - ar + v * .5; K.yer.push({ tip: 'buz', d0: d, d1 }); K.onceki = e; K.son = d1 + v * Math.max(a, .85); },
  // devrilen ağaç (orman): kenardan yola düşer. t 1 yerde yatar, üstünden atlanır; t 3 iki kayaya dayanır, altından geçilir
  agc(K, d, v, a, r) { const o = d + v * .25, t = r() < .6 ? 1 : 3, s = K.onceki; K.sira.push(sat(o, [0, 0, 0], { agc: { t, y: r() < .5 ? -1 : 1 } })); kavis(K, o, s - 1, v, r, t, 0); K.son = o + v * Math.max(a, .72); },
  // kuru dallar (uyuyan karga): basılan dal çıtırdar. Boş şeritten ya da üstünden atlayarak geçilir
  kdl(K, d, v, a, r) { let o = d, s = K.onceki; for (let i = 0; i < 2; i++) { s = yan3(s, r); const L = [1, 1, 1]; L[s] = 0; if (r() < .25) L[(s + 1 + rs(r, 2)) % 3] = 0; K.sira.push(sat(o, [0, 0, 0], { dal: L })); for (let j = 0; j < 5; j++) bo(K, o + (j - 2) * 1.5, s - 1, .55, r, 0); o += v * Math.max(a * .9, .66); } K.onceki = s; K.son = o; },
  // nilüferler (su kıyısı): hayvan yapraktan yaprağa kendi sıçrar, oyuncu nereye konacağını seçer. Sıradaki yaprak hep komşu şerittedir
  nil(K, d, v, a, r) { const T = .78, n = sirN(v) + 1; let o = d + v * .25, s = K.onceki; K.yer.push({ tip: 'nil', d0: d, d1: o + n * v * T - 1 }); for (let i = 0; i < n; i++) { if (i) s = s === 1 ? r() < .2 ? 1 : 2 * rs(r, 2) : r() < .2 ? s : 1; const L = [0, 0, 0]; L[s] = 1; if (r() < (i ? .25 : 1)) L[(s + 1 + rs(r, 2)) % 3] = 1; if (!i) L.fill(1); K.sira.push(sat(o, [0, 0, 0], { nil: L, son: i === n - 1 ? o + v * T : 0 })); for (let j = 0; j < 4; j++) bo(K, o + (j - 1.5) * 1.3, s - 1, .6, r, i % 2); o += v * T; } K.onceki = s; K.son = o + v * Math.max(a, .8); },
  // kor yağmuru: taşın düşeceği yer önce parlar. 1 küçük, üstünden atlanır; 2 büyük, yanından geçilir
  kyg(K, d, v, a, r) { let o = d + v * .25, s = K.onceki; for (let i = 0; i < 2; i++) { s = yan3(s, r); let L = [2, 2, 2]; if (r() < .25) L = [1, 1, 1]; else { L[s] = r() < .3 ? 1 : 0; if (r() < .45) L[(s + 1 + rs(r, 2)) % 3] = r() < .5 ? 1 : 0; } K.sira.push(sat(o, [0, 0, 0], { kyg: L })); kavis(K, o, s - 1, v, r, L[s], 0); o += v * Math.max(a, .8); } K.onceki = s; K.son = o; },
  // buhar deliği: duvarı ancak buharın üstüne basan aşar, yukarısı boya dolu
  buh(K, d, v, a, r) { const s = yan3(K.onceki, r), b = (s + 1 + rs(r, 2)) % 3, o = d + v * .45, D = r() < .55 ? [s, b] : [s]; K.sira.push(sat(o - 1.3, [0, 0, 0], { git: s - 1 })); for (const q of D) { K.tram.push({ d: o, s: q - 1, al: 0, bh: 1 }); for (let i = 0; i < 10; i++) { const t = .1 + i * .1; bo(K, o + v * t, q - 1, .55 + TRV * t - G / 2 * t * t, r, q !== s); } } for (let i = 3; i; i--) bo(K, o - i * 1.7, s - 1, .55, r, 0); K.sira.push(sat(o + v * .56, [2, 2, 2], { uc: 1 })); K.onceki = s; K.son = o + v * (1.25 + a * .6); },
  // çöken yer: art arda iki kez kabuk çatlar, tek şerit sağlam kalır
  cok(K, d, v, a, r) { let s = K.onceki, o = d + v * .2; for (let i = 0; i < 2; i++) { s = yan3(s, r); const c = o + KOPY + 1; K.sira.push(sat(c, [0, 0, 0], { kop: { s: s - 1, kor: 1 } })); for (let j = 0; j < 7; j++) bo(K, c - KOPY + 1 + j * 1.9, s - 1, .55, r, 0); o = c + KOPY + v * .62; } K.onceki = s; K.son = o + v * a * .5; },
  // kartopu: tepeden yuvarlanır, şerit değiştirip durur. Art arda iki tane
  ktp(K, d, v, a, r) { let o = d + v * .35; for (let i = 0; i < 2; i++) { const b = rs(r, 3), c = yan3(b, r), L = [2, 2, 2]; L[b] = 0; if (r() < .5) L[3 - b - c] = 1; K.sira.push(sat(o, L, { yuv: [c, b], ktp: 1 })); for (let j = 0; j < 4; j++) bo(K, o + (j - 1.5) * 1.5, c - 1, .55, r, 0); K.onceki = c; o += v * Math.max(a, .8); } K.son = o; },
  // trambolin: kayanın üstünden aşırır, yukarıda boya yolu vardır
  tr(K, d, v, a, r) { const s = K.onceki, L = [0, 0, 0], b = (s + 1 + Math.floor(r() * 2)) % 3; L[s] = 2; L[3 - s - b] = r() < .5 ? 1 : 3; K.tram.push({ d, s: s - 1, al: 0 }); for (let i = 3; i; i--) bo(K, d - i * 1.7, s - 1, .55, r, 0); for (let i = 0; i < 10; i++) { const t = .1 + i * .1; bo(K, d + v * t, s - 1, .55 + TRV * t - G / 2 * t * t, r); } K.sira.push({ d: d + v * .56, L, dere: 0, yuv: null, gecti: 0 }); K.son = d + v * (1.2 + a * .6); },
  // sallanan kütük: şeritler arasında gider gelir
  sal(K, d, v, a, r) { const s = Math.floor(r() * 3) - 1; K.sira.push({ d, L: [0, 0, 0], dere: 0, yuv: null, gecti: 0, sal: { w: 2.2 + r() * .7, f: r() * 6.28 } }); for (let i = 0; i < 5; i++) bo(K, d + 4 + i * 1.6, s, .55, r, 0); K.onceki = s + 1; K.son = d + v * a + 4; },
  // çöken köprü: yaklaşınca iki şeridin tahtaları düşer
  kop(K, d, v, a, r) { const s = Math.floor(r() * 3) - 1, o = d + KOPY + 1; K.sira.push({ d: o, L: [0, 0, 0], dere: 0, yuv: null, gecti: 0, kop: { s } }); for (let i = 0; i < 6; i++) bo(K, o + KOPY + 1.5 + i * 1.6, s, .55, r, 0); K.onceki = s + 1; K.son = o + KOPY + v * a + 3; },
  // çatal: orta çitle ayrılır. Bir yanı boş, öteki yanı engelli ama bol boyalı
  cat(K, d, v, a, r) { const h = r() < .5 ? -1 : 1, ar = v * Math.max(.66, a), L = [[0, 2, 0]]; for (let i = 0; i < 3; i++) { const q = [0, 0, 0]; q[h + 1] = r() < .55 ? 1 : 3; L.push(q); } let o = d; L.forEach((q, i) => { o = i ? d + v * .8 + (i - 1) * ar : d; K.sira.push({ d: o, L: q, dere: 0, yuv: null, gecti: 0, orta: 1 }); if (i) { kavis(K, o, h, v, r, q[h + 1]); for (let j = 0; j < 3; j++) bo(K, o + ar * .5 + (j - 1) * 1.5, h, .55, r); } }); for (let i = 0; i < 5; i++) bo(K, d + v * .6 + i * 5, -h, .55, r, 0); const d1 = o + ar * .5 + 2; K.cat.push({ d0: d, d1, e: -h }); K.onceki = 1 - h; K.son = d1 + v * a * .8; } };
const catta = K => K.y < 2.2 && K.cat.find(c => K.d > c.d0 - 1.5 && K.d < c.d1);
export const salX = (q, t) => Math.sin(t * q.sal.w + q.sal.f) * SERIT;
// sallanan kütüğün yarı eni ile hayvanınki: gözle değen gerçekten değsin
const SALY = 1.55 * GEN;
export const ESY = { mik: 8, kan: 4.5 };
const korunur = K => K.kalkan > 0 || K.dost > 0 || K.kan > 0;
function esyaAl(K, p, tip) { const v = Math.max(K.v, 14);
  if (tip === 'kut') { if (K.r() < .5) { const t = ['mik', 'kal', 'kan'][Math.floor(K.r() * 3)]; if (t === 'mik' || !korunur(K) && (K.g || K.d > 500)) return esyaAl(K, p, t); } const n = K.m.ozel === 'ez' ? 24 : 12; K.boya += n; if (!K.pat) K.dol = Math.min(Math.round(K.pat0) - 1, K.dol + n); K.olay.push(['esya', p, 'boya', n]); return; }
  if (tip === 'mik') K.mik = ESY.mik * K.uz; else if (tip === 'kal') { K.kalkan = Math.max(1, K.kalkan || 0); K.dost = 0; } else { const sn = ESY.kan * K.uz; K.kan = sn; K.kay = 0; K.bek = null; let s = K.s, n = 0; for (let q = v * .55; q < v * sn - 3; q += 1.7) { if (++n % 7 === 0) s = Math.max(-1, Math.min(1, s + (s ? -s : K.r() < .5 ? -1 : 1))); bo(K, K.d + q, s, 4, K.r); } K.damla.sort((a, b) => a.d - b.d); }
  K.olay.push(['esya', p, tip]); if (tip === 'kan' && K.f.ucy && (K.g ? K.g.cnv : K.f.cnv)) K.ucB = 1; }
// uçarken av (baykuş canlanınca açılır): uçuş başına bir gri canlı, yay dolunca gelir, oyuncunun yüksekliğinde süzülür. Yere inmez, çarpmaz
function havaAvi(K, v) { const d = K.d + v * 2.5; if (cnvYakin(K, v * 5) || K.krg || d + v * 2 > K.bit) return; const h = Math.floor(K.r2() * 3), q = sat(d, [0, 0, 0], { cnv: { t: (K.ucN = (K.ucN || 0) + 1) % 2 ? 2 : 0, s: h - 1, x: (h - 1) * SERIT, y: h === 1 ? (K.r2() < .5 ? -1 : 1) : h - 1, d0: d - v * 2.35, hal: 0, hv: 1 } }), i = K.sira.findIndex(w => w.d > d); K.sira.splice(i < 0 ? K.sira.length : i, 0, q); K.olay.push(['havaAvi', q]); }
export function planla(K, ufuk) {
  while (K.son < Math.min(ufuk, K.bit - 20)) {
    if (K.uy?.m && K.son > K.uy.m.a && K.son < K.uy.m.b) { K.son = K.uy.m.b; continue; } /* mührün önüne ve hemen ardına engel konmaz */
    { const cd = K.son, cv = hizi(cd + K.zd), o = K.cnvK || 0, si = K.g ? o < (K.g.cnv || 0) && cd > K.bit * CNVY[K.g.cnv][o] && cd + cv * 4.4 < K.bit - 20 : K.f.cnv && cd > (K.cnvD ||= CNVA[0]) && bosYer(K, cd, cd + cv * 3.6); if (si) { K.cnvK = o + 1; if (!K.g) K.cnvD = cd + CNVA[1] + K.r2() * CNVA[2]; OZEL.cnv(K, cd, cv, aralik(cd + K.zd), K.r); continue; } }
    const d = K.son, dz = d + K.zd, r = K.r, n = K.ip++; let L, dere = 0, yuv = null; const yn = K.g ? K.g.no * 75 : dz;
    // yolun kendi olayı: her üç engelde bir o çıkar (macera.js)
    { const g = K.g, v = hizi(dz), su = (g?.nil || g?.sal) && n > 2 && n - (K.suN ?? 0) > 2 && (!g.nil || g.sal && (K.suK || 0) % 2 ? 'nhr' : 'nil'), u = su && v * (su === 'nil' ? (sirN(v) + 1) * .78 + .3 : SURE.nhr(v, aralik(dz))); if (su && d + u < K.bit - 20 && bosYer(K, d, d + u)) { K.ozN = K.suN = n; K.suK = (K.suK || 0) + 1; OZEL[su](K, d, v, aralik(dz), r); continue; } }
    { const g = K.g, v = hizi(dz), L = ['kyg', 'buh', 'cok', 'buz', 'ktp'].filter(k => g?.[k]); if (L.length && n > 3 && n % 2 && d + v * 4.2 < K.bit - 20) { K.ozN = n; OZEL[L[(n >> 1) % L.length]](K, d, v, aralik(dz), r); continue; } }
    { const o = K.g?.agc && 'agc' || K.g?.sus && 'kdl'; if (o && n > (K.g.sus ? 1 : 3) && (K.g.agc && K.g.no > 20 ? n % 3 === 1 : n % 2) && d + hizi(dz) * (K.g.sus ? 1.9 : 2.6) < K.bit - 20) { K.ozN = n; OZEL[o](K, d, hizi(dz), aralik(dz), r); continue; } }
    const ilkY = K.g?.cnv === 1 && K.ozY !== 1 && n > 4 && d > K.bit * .28; /* tek canlılı kısa yolda diyarın yeri canlıdan önce gelir, yoksa ikisi sığmaz */ if (!K.dev && yn > 140 && (ilkY || n - K.ozN > 3) && d + 95 < K.bit && (ilkY || r() < (yn > 3000 ? .24 : .36))) { const v = hizi(dz), av = aralik(dz), pn = K.g ? 1 : 1 + Math.floor(d / 420), OY = YERLI[diyarNo(K, d)], Y = [...OY, ...(yn > 1600 && r() < .35 && !OY.includes('dik') ? ['dik'] : [])].filter(t => yn > ACIL[t] && t !== K.ozS && d + v * SURE[t](v, av) < K.bit - 20 && (t !== 'nhr' && t !== 'mgr' || bosYer(K, d, d + v * SURE[t](v, av)))), U = ['tr', yn > 330 && 'sal', yn > 480 && 'kop', yn > 600 && 'cat'].filter(t => t && (yn < 330 || t !== K.ozS)), tanit = K.ozY !== pn && Y[0] === OY[0], L = tanit ? [Y[0]] : Y.length && r() < .56 ? Y : U; /* her diyar önce kendi yerini gösterir */ if (tanit) K.ozY = pn; K.ozN = n; OZEL[K.ozS = L[rs(r, L.length)]](K, d, v, av, r); continue; }
    if ((K.g ? K.g.no > 1 : K.zd > 250) && n < 4) L = [[0, 2, 0], [2, 0, 1], [3, 1, 2], [0, 2, 2]][n]; else if (n === 0) L = [0, 2, 0]; else if (n === 1) L = [1, 1, 1]; else if (n === 2) L = [3, 3, 3]; else if (n === 3) L = [2, 0, 2];
    else {
      const z = r(), zor = Math.min(1, dz / 700);
      // yuvarlanan kaya: açık duran şeridi son anda kapatır, kendi yerini boşaltır
      if (dz > 320 && !K.dev && r() < .1 + zor * .16) { const b = Math.floor(r() * 3), a = b === 1 ? (r() < .5 ? 0 : 2) : 1; L = [2, 2, 2]; L[b] = 0; if (r() < .4) L[3 - a - b] = 1; yuv = [a, b]; }
      else if (z < .13) L = [1, 1, 1]; else if (z < .24) { if (K.uy) L = [1, 1, 1]; else { L = [0, 0, 0]; dere = 1; } } else if (z < .36) L = [3, 3, 3];
      else if (z < .68) { const b = Math.floor(r() * 3); L = [2, 2, 2]; L[b] = 0; if (r() > .35 + zor * .5) L[(b + 1) % 3] = r() < .5 ? 0 : 1; }
      else { L = [0, 1, 2].map(() => [0, 1, 2, 3][Math.floor(r() * 4)]); if (L.every(q => q === 2)) L[Math.floor(r() * 3)] = 1; if (!L.some(q => q)) L[Math.floor(r() * 3)] = 2; }
    }
    // güvenli şerit: öncekine en yakın geçilebilir olan; boyalar yolu gösterir
    const LS = yuv ? L.map((t, i) => i === yuv[0] ? 0 : i === yuv[1] ? 2 : t) : L, uy = [0, 1, 2].filter(i => LS[i] !== 2).sort((a, b) => (LS[a] ? .6 : 0) + Math.abs(a - K.onceki) + r() * .8 - ((LS[b] ? .6 : 0) + Math.abs(b - K.onceki)))[0];
    K.sira.push({ d, L, dere, yuv, gecti: 0 });
    const v = hizi(dz), atla = dere || LS[uy] === 1, egil = LS[uy] === 3, ad = 6, ara = 1.55;
    for (let i = 0; i < ad; i++) { const q = (i - (ad - 1) / 2) * ara, tu = q / v, T = K.m.zip / G; const y = atla ? Math.max(.55, .55 + K.m.zip * (tu + T) - G / 2 * (tu + T) ** 2) : egil ? .4 : .55; K.damla.push({ d: d + q, s: uy - 1, x: (uy - 1) * SERIT, y, renk: Math.floor(r() * K.m.renk.length), al: 0 }); }
    if (r() < .4 && n > 3) { const s = Math.floor(r() * 3) - 1, o = d + v * .52; for (let i = 0; i < 3; i++) K.damla.push({ d: o + i * 1.4, s, x: s * SERIT, y: .55, renk: Math.floor(r() * K.m.renk.length), al: 0 }); }
    // piksel kalp: çarpmaya bağlı değildir, rastgele bir şeritte çıkar. Denk gelen alır
    if (K.enCan > 1 && !K.dev && d > K.kalpD && r() < .3) { const s = Math.floor(r() * 3) - 1, kf = KALP * (K.g ? 1 : 1.6) * (K.f.dyr?.[1] ? .75 : 1); K.kalp.push({ d: d + v * aralik(dz) * .5, s, x: s * SERIT, al: 0 }); K.kalpD = d + (kf + r() * kf) * (yn > 5000 ? 1.8 : 1); }
    else if (!K.dev && yn > 100 && n > 5 && d > K.esyD && r() < .4) { const s = Math.floor(r() * 3) - 1; let tip = ['kut', 'mik', 'kut', 'kal', 'kan'][Math.floor(r() * 5)]; /* koruyan şeyler seyrek: aynı anda tek koruyucu, sonsuz koşunun başında hiç */ if (tip === 'kal' || tip === 'kan') { if (d < K.korD) tip = 'kut'; else K.korD = d + (K.g ? 300 : 700); } K.esya.push({ d: d + v * aralik(dz) * .5, s, x: s * SERIT, tip, al: 0 }); K.esyD = d + (230 + r() * 230) * (yn > 3000 ? 2 : 1); }
    // donmuş küçük şey: yolun kenarında durur, o yandaki şeritten geçen alır. Kendi rastgelesi vardır, yolun geri kalanını değiştirmez
    if (K.f.bul && !K.dev && n > 4 && d > (K.bulD ||= 150 + K.r2() * 190)) { const o = d + v * aralik(dz) * .5; if (K.kalp.at(-1)?.d !== o && K.esya.at(-1)?.d !== o) { K.bul.push({ d: o, y: K.r2() < .5 ? -1 : 1, al: 0 }); K.bulD = d + BULA[0] + K.r2() * BULA[1]; } }
    if (K.f.toh && !K.dev && n > 4 && d > (K.tohD ||= 330 + K.r2() * 260)) { const o = d + v * aralik(dz) * .5; if (K.kalp.at(-1)?.d !== o && K.esya.at(-1)?.d !== o && K.bul.at(-1)?.d !== o) { K.toh.push({ d: o, y: Math.floor(K.r2() * 3) - 1, al: 0 }); K.tohD = d + TOHA[0] + K.r2() * TOHA[1]; } } // tarla tohumu
    if (K.g?.usu && d > K.ocD) { const v = hizi(dz), s = (K.r2() < .4 ? uy : uy === 1 ? 2 * Math.floor(K.r2() * 2) : 1) - 1, o = d + v * aralik(dz) * .5; K.ocak.push({ d: o, s, al: 0 }); K.ocD = d + v * 4.2; }
    // ateşböceği: iki engelin arasında, kendi rastgelesiyle; yolun geri kalanını değiştirmez
    if (K.g?.gece && d > K.bocD) { K.boc.push({ d: d + v * aralik(dz) * .5, s: Math.floor(K.r2() * 3) - 1, al: 0 }); K.bocD = d + 34 + K.r2() * 18; }
    K.onceki = uy; K.son += v * aralik(dz) + (n < 4 && !(K.g ? K.g.no > 1 : K.zd > 250) ? 9 : 0) + r() * 3;
  }
}
export function yap(K, is) { // 'sol' 'sag' 'yukari' 'asagi'
  if (K.bitti) return;
  if (is === 'sol' || is === 'sag') { const kg = K.y <= .02 && !K.kan && K.m.ozel !== 'kaygan' && yerde(K, 'buz') ? 2 : 1, n = Math.max(-1, Math.min(1, K.s + (is === 'sol' ? -kg : kg))); if (kg > 1 && Math.abs(n - K.s) > 1) K.olay.push(['kayis']); if (n === 0 && K.s && catta(K)) K.olay.push(['duvar']); else if (n !== K.s) { K.seritE = K.s; K.seritT = K.t; K.s = n; K.isi = 0; K.olay.push(['serit']); dok(K, .035); } }
  else if (K.kan > 0 || K.nl) return;
  else if (is === 'yukari') { if (K.y <= .02) { K.vy = K.m.zip; K.y = .03; K.kay = 0; K.bek = null; K.cz = 0; K.olay.push(['zip']); dok(K, .055); K.isi = Math.max(0, K.isi - .35); } else if (K.m.ozel === 'cift' && !K.cz) { K.cz = 1; K.vy = K.m.zip * .95; K.olay.push(['zip', 2]); } else K.bek = ['yukari', .22]; }
  else if (is === 'asagi') { if (K.y > .02) { K.vy = -17; K.bek = ['asagi', .5]; } else { K.kay = K.m.ozel === 'kabuk' ? .85 : K.m.ozel === 'kaygan' ? 1.25 : .62; K.olay.push(['kay']); } }
}
// gri canlı boyayla vurulunca canlanır: yolu açılır, dost olur ve önüne boya saçar
export function canlandir(K, q, bed = 1, tam = 0) { if (!q.cnv || q.cnv.hal) return false; q.cnv.hal = 1; q.L = [0, 0, 0]; q.plan = null; K.dostC = q; if (q.cnv.t === 4) { K.mayD = K.d + 60; K.mayK = 4; } if (bed) K.yay = 0; boyaSac(K, tam); K.olay.push(['canlandi', q, tam]); return true; }
function boyaSac(K, tam) { const v = K.v; let s = K.s; for (let k = 0, d = K.d + v * 1.1; k < (tam ? 7 : 4); k++) { for (let i = 0; i < 4; i++) { const o = d + i * 1.7; if (o < K.bit - 6) bo(K, o, s, K.kan > 0 && o < K.d + v * (K.kan - .3) ? 4 : .55, K.r); } d += v * .9; const n = s ? 0 : K.r() < .5 ? -1 : 1; s = n; } K.damla.sort((a, b) => a.d - b.d); }
// Gri devin kargası (görüntüsü karga.js). hal 0 dalıyor, 1 rengi kaptı önde kaçıyor, 2 vuruldu, 3 kaçırıldı. Yalnız yay doluyken ve başka gri canlı yokken gelir
export function kargaVur(K, tam = 0) { const k = K.krg; if (!k || k.hal !== 1 && k.hal !== 3) return false; k.hal = 2; k.t = 0; K.krgR = 0; K.yay = 0; boyaSac(K, tam); K.olay.push(['kargaVur', tam]); return true; }
const cnvYakin = (K, on) => K.sira.some(q => q.cnv && !q.cnv.hal && q.d > K.d && q.cnv.d0 < K.d + on);
function kargaAdim(K, dt) { const k = K.krg; if (!k) { K.krgD ??= K.g ? K.g.krg ? K.bit * .3 : 1e9 : K.f.cnv ? KRG.ILK + Math.floor(K.r3 * 400) : 1e9; if (K.d < K.krgD || K.yay < YAYB || K.kan > 0 || K.pat > 0 || K.d + K.v * 9 > K.bit || cnvYakin(K, K.v * 6)) return; K.krgN = (K.krgN || 0) + 1; K.krg = { t: 0, hal: 0, no: K.krgN, y: K.krgN % 2 ? 1 : -1 }; K.olay.push(['kargaGel']); return; }
  if (k.hal === 1 && cnvYakin(K, 0)) return; /* yolda başka canlı varken bekler, oyuncu ikisi arasında kalmaz */ k.t += dt; if (!k.hal && k.t >= KRG.IN) { k.hal = 1; k.t = 0; K.olay.push(['kargaKap', K.krgR]); K.krgR = 1; } else if (k.hal === 1 && k.t >= KRG.SURE) { k.hal = 3; k.t = 0; K.olay.push(['kargaKac']); } else if (k.hal > 1 && k.t >= KRG.KAC) { K.krg = null; K.krgD = K.g ? 1e9 : K.d + KRG.ARA[0] + (K.krgN * 137 % 100) / 100 * KRG.ARA[1]; } }
// kova: her şerit, zıplama ve çarpma biraz su döker (yol uzadıkça pay küçülür). Biterse yol biter
const dok = (K, n) => { if (!K.g?.kova || K.bitti) return; K.su = Math.max(0, K.su - n * 440 / K.g.hedef); K.olay.push(['dokul', n]); if (K.su <= 0) { K.bitti = 1; K.olay.push(['bitti']); } };
// kuru dala basınca: kalkan ya da dost varsa onlar susturur. Üçüncüde karga uyanır
function citla(K, q) { if (K.kalkan) { K.kalkan--; K.olay.push(['kalkanKir']); return; } if (K.dost > 0) { K.dost = 0; K.olay.push(['dostKir']); return; } K.can--; K.vurS++; K.olay.push(['cit', K.can, q]); if (K.can <= 0) { K.bitti = 1; K.olay.push(['bitti']); } }
// tipi: rüzgâr önce uğuldar, sonra hayvanı bir şerit iter. Engel yakınken itmez, oyuncunun kaydırması hep işler
export const RUZ = { UYAR: 1, ARA: [2.6, 1.8] };
const rzBos = (K, a, b) => !K.sira.some(q => q.d > K.d + K.v * a && q.d < K.d + K.v * b && !q.gecti && (q.dere || q.yuv || q.L.some(t => t) || q.cnv || q.sal || q.kop || q.dik)) && !K.yer.some(z => z.d1 > K.d + K.v * a && z.d0 < K.d + K.v * b);
function ruzgar(K, dt) { const z = K.rz; if (!z) { K.rzD ||= K.t + 3; if (K.t < K.rzD || K.kan > 0 || K.pat > 0 || K.d + K.v * 3 > K.bit || !rzBos(K, .9, 1.5)) return; K.rz = { t: 0, y: K.s ? -K.s : K.r2() < .5 ? -1 : 1 }; K.olay.push(['ruzgar', K.rz.y]); return; }
  if (!z.it && z.t >= RUZ.UYAR) { if (K.y > .1 || !rzBos(K, -.05, .5)) { if ((z.bk = (z.bk || 0) + dt) > .8) z.it = 1; return; } z.it = 1; const n = Math.max(-1, Math.min(1, K.s + z.y)); if (n !== K.s && !(K.kan > 0)) { K.seritE = K.s; K.seritT = K.t; K.s = n; K.olay.push(['itti', z.y]); } } z.t += dt; if (z.t > RUZ.UYAR + .8) { K.rz = null; K.rzD = K.t + RUZ.ARA[0] + K.r2() * RUZ.ARA[1]; } }
// soğuk: içindeki sıcaklık azalır, yoldaki ocağa basan ısınır. Donarsa canı gider, biraz ısınır
export const SOG = 13;
function soguk(K, dt) { const e = K.sic; if (K.pat <= 0) K.sic -= dt / SOG; if (e >= .35 && K.sic < .35) K.olay.push(['usudu']); for (const p of K.ocak) if (!p.al && Math.abs(p.d - K.d) < 1.1 && Math.abs(p.s * SERIT - K.x) < 1.35 * GEN && K.y < 1.6) { p.al = 1; K.sic = Math.min(1, K.sic + .6); K.olay.push(['ocak', p]); } if (K.ocak.length && K.ocak[0].d < K.d - 12) K.ocak.shift(); if (K.sic <= 0) { K.sic = .5; carp(K, 'don'); } }
// kızgın zemin: aynı şeritte durdukça ayak ısınır, şerit değişince serinler, havada yavaş soğur
export const KZG = 2.6;
function isin(K, dt) { const e = K.isi; if (K.y > .05 || K.kan > 0 || K.pat > 0 || K.dok > 0) { K.isi = Math.max(0, e - dt * .5); return; } K.isi = e + dt / KZG; if (e < .55 && K.isi >= .55) K.olay.push(['isindi']); if (K.isi >= 1) { K.isi = 0; carp(K, 'koz'); } }
function carp(K, ne) {
  if (K.uy?.guv > 0) return;
  if (K.kalkan) { K.kalkan--; K.dok = K.koru; K.olay.push(['kalkanKir']); return; } if (K.dost > 0) { K.dost = 0; K.dok = K.koru; K.olay.push(['dostKir']); return; }
  dok(K, .4); if (K.bitti) return; K.can--; K.vurS++; K.dok = K.koru; K.v *= .62; K.dol = Math.max(0, K.dol - 8); K.olay.push(['carp', ne]);
  if (K.gri !== null) K.gri += 4.5;
  if (K.can <= 0) { K.bitti = 1; K.olay.push(['bitti']); return; }
}
// Dört karo kapısı (görüntüsü kapi.js). hal 0 yolda, 1 kapıda bekler, 2 kapı açılıyor, 3 açıldı. Beklerken süre işlemez, çarpma olmaz
export const KAP = { DUR: 14, AC: 1.1, GOR: [.14, .3, .46, .62], ODUL: [40, 15, 0] };
const karis = r => { const L = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export function kapKur(g) { const r = mulb((g.tohum ^ 0x51ed27) >>> 0), renk = karis(r), yer = karis(r); return { renk, yer, n: 0, hata: 0, hal: 0, t: 0, tas: KAP.GOR.map((u, i) => ({ d: Math.round(g.hedef * u), s: i % 2 ? 1 : -1, r: renk[i], al: 0 })) }; }
export function kapVur(K, p) { const k = K.kap; if (!k || k.hal !== 1) return false; const r = k.yer[p]; if (r === k.renk[k.n]) { k.n++; K.olay.push(['kapDogru', p, r, k.n]); if (k.n > 3) k.hal = 2; } else { k.hata++; k.n = 0; K.olay.push(['kapYanlis', p]); if (k.hata > 1) k.hal = 2; } if (k.hal === 2) { k.t = 0; K.ekB = KAP.ODUL[k.hata]; K.olay.push(['kapAcildi', k.hata]); } return true; }
function kapAdim(K, dt) { const k = K.kap; for (let i = 0; i < 4; i++) { const t = k.tas[i]; if (!t.al && K.d >= t.d - 3) { t.al = 1; K.olay.push(['kapTas', i, t.r]); } }
  if (!k.hal && K.d >= K.bit - KAP.DUR) { k.hal = 1; K.s = K.v = K.kay = K.kan = K.pat = K.vy = 0; K.bek = null; K.olay.push(['kapida']); } if (!k.hal || k.hal > 2) return false;
  K.d += (K.bit - KAP.DUR + 3 - K.d) * Math.min(1, dt * 5); K.x -= K.x * Math.min(1, dt * 7); K.y = Math.max(0, K.y - dt * 9); if (k.hal === 2 && (k.t += dt) >= KAP.AC) { k.hal = 3; K.v = 7; } return true; }
// Uyuyan dev (görüntüsü uyuyan.js): gri dev renklenince uyanır. hal 0 yer sarsılıyor, 1 sırtında koşu, 2 mühre nişan, 3 gözünü açıyor. guv: bu sürede çarpma sayılmaz
export const UY = { WAKE: 5.4, SON: 5, MES: 27, MUH: 3, ODUL: 60 };
const uyTemiz = (K, a, b) => { const L = []; for (const q of K.sira) if (q.d > a && q.d < b && !q.dere && !q.gecti) { L.push([q.d, q.L]); q.gecti = 1; q.L = [0, 0, 0]; q.yuv = null; q.plan = null; } if (L.length) K.olay.push(['uyTemiz', L]); };
const muhurKoy = (K, ile) => { const hz = Math.max(16, hizi(K.d + K.zd)), d = K.d + hz * ile, a = d - UY.MES - 5 - hz * .7, b = d + hz * 1.15; K.uy.m = { d, a, b }; uyTemiz(K, a, b); };
function uyBas(K) { K.devT = K.t; K.uy = { hal: 0, t: 0, n: 0, iska: 0, m: null, guv: 1 }; K.can = Math.min(K.enCan, K.can + 1); K.dol = 0; uyTemiz(K, K.d - 2, K.d + K.v * (UY.WAKE + 1)); K.olay.push(['devUyan']); }
export function muhurVur(K, i, tam = 0) { const u = K.uy; if (!u || u.hal !== 2) return false; u.t = 0; u.guv = 1.1; if (i) { u.n++; K.olay.push(['muhurVur', u.n, tam]); if (u.n >= UY.MUH) { u.hal = 3; u.m = null; u.guv = 99; K.ekB = UY.ODUL; uyTemiz(K, K.d - 2, 1e12); K.son = 1e12; K.s = 0; K.damla = K.damla.filter(p => p.d < K.d + 16); K.olay.push(['devGoz']); return true; } } else { u.iska++; K.olay.push(['muhurIska']); } u.hal = 1; muhurKoy(K, i ? 4.6 : 3.4); return true; }
function uyAdim(K, dt) { const u = K.uy; u.t += dt; if (u.t > 1.2 || u.hal) K.dev.d = K.dev.d < 46 ? Math.min(46, K.dev.d + dt * 30) : 46; K.dol = K.pat0 * u.n / UY.MUH; if (u.hal === 1) u.guv = Math.max(0, u.guv - dt); else if (u.hal < 3) u.guv = 1;
  if (u.hal === 1 && K.d > u.m.d - UY.MES - K.v * .55 && K.d < u.m.d) K.s = 0; /* mühre ortadan nişan alınır */
  if (!u.hal && u.t >= UY.WAKE) { u.hal = 1; u.guv = .4; muhurKoy(K, 4); } else if (u.hal === 1 && K.d >= u.m.d - UY.MES && K.y <= .02) { u.hal = 2; u.t = 0; K.kay = K.s = 0; K.bek = null; K.damla = K.damla.filter(p => p.d < K.d + 1 || p.d > u.m.d + 3); K.olay.push(['muhur', u.n]); } else if (u.hal === 2 && K.d >= u.m.d - 4 || u.hal === 1 && K.d > u.m.d) { u.hal = 2; muhurVur(K, 0); }
  if (u.hal === 3 && u.t >= UY.SON) { K.bitti = K.kazandi = 1; K.olay.push(['kazandi'], ['bitti']); return true; } return false; }
export function adim(K, dt) {
  if (K.bitti || K.kap && kapAdim(K, dt)) return; K.t += dt;
  const bz = yerde(K, 'bat'), sx = Math.round(K.x / SERIT), bt = bz && K.y < .05 && !K.kan && !K.pat && K.m.ozel !== 'zipla' && !(sx === bz.s[0] && K.d < bz.m + bz.pay || sx === bz.s[1] && K.d > bz.m - bz.pay) ? 1 : 0; if (bt && !K.bat && !bz.g) { bz.g = 1; K.olay.push(['batak']); } K.bat = bt; if (bt && (K.batT += dt) > .22) { K.batT = 0; K.dol = Math.max(0, K.dol - 1); }
  const hv = (K.uy ? K.uy.hal === 3 ? .35 : K.uy.hal ? 1 : .4 : 1) * hizi(K.d + K.zd) * (K.pat > 0 ? 1.35 : 1) * (bt ? .55 : 1); K.v += (hv - K.v) * Math.min(1, dt * (bt ? 6 : 1.8)); const once = K.d; K.d += K.v * dt; planla(K, K.d + 130);
  const hx = K.s * SERIT, dx = hx - K.x, ag = K.kan ? 1 : yerde(K, 'nhr') ? .6 : yerde(K, 'buz') ? .8 : 1, en = dt * (13 + K.v * .35) * 1.125 * ag * GEN; K.x += Math.max(-en, Math.min(en, dx * Math.min(1, dt * 16 * ag)));
  if (Math.abs(dx) < .01 * GEN) K.x = hx;
  K.mik = Math.max(0, K.mik - dt); if (K.kan > 0) { K.kan -= dt; K.y += (3.5 - K.y) * Math.min(1, dt * 7); K.vy = 0; K.kay = 0; if (K.kan <= 0) { K.kan = 0; K.dok = Math.max(K.dok, 1.3); } }
  if (K.g?.tipi) ruzgar(K, dt); if (K.g?.usu) { soguk(K, dt); if (K.bitti) return; } if (K.g?.kzg) { isin(K, dt); if (K.bitti) return; } K.nl = yerde(K, 'nil') && !K.kan ? 1 : 0; const ct = catta(K); if (ct && !K.s && K.d > ct.d0 - .5) { K.s = ct.e; }
  for (const p of K.tram) if (!p.al && !K.kan && K.d > p.d - 1.2 && once < p.d + 1.2 && K.y < .9 && Math.abs(K.x - p.s * SERIT) < 1.35 * GEN) { p.al = 1; K.vy = TRV; K.y = Math.max(K.y, .05); K.kay = 0; K.bek = null; K.tr = 1; K.olay.push(['tram', p]); }
  if (K.f.dost && !K.kan && (!K.dev || K.g.buyuk) && !(K.kalkan > 0) && K.d > K.dostD) { K.dostD = K.d + (K.g ? 420 : 700) + K.r() * 260; K.dost = 7; K.olay.push(['dost']); } if (K.dost > 0 && (K.dost -= dt) <= 0) K.dost = 0;
  if (K.y > 0 && !K.kan) { K.vy -= G * ((K.m.ozel === 'suz' || K.m.ozel === 'ejder') && !K.tr && !K.nl && K.vy < 1 && K.vy > -12 && !(K.bek && K.bek[0] === 'asagi') ? K.m.ozel === 'suz' ? .2 : .36 : 1) * dt; K.y += K.vy * dt; if (K.y <= 0) { K.y = 0; K.vy = 0; K.tr = 0; K.olay.push(['in']); if (K.bek) { const b = K.bek[0]; K.bek = null; yap(K, b); } } }
  if (K.bek && (K.bek[1] -= dt) <= 0) K.bek = null;
  K.kay = Math.max(0, K.kay - dt); K.dok = Math.max(0, K.dok - dt); if (K.pat > 0 && (K.pat -= dt) <= 0) { K.pat = 0; K.dok = Math.max(K.dok, .9); }
  if (K.ucB && K.kan > 0 && K.yay >= YAYB) { K.ucB = 0; if (K.kan > 2) havaAvi(K, K.v); } else if (!(K.kan > 0)) K.ucB = 0;
  K.gucT = Math.max(0, K.gucT - dt); kargaAdim(K, dt); muzAdim(K, dt);
  if (K.gri !== null) { K.gri = Math.max(K.gri + hizi(K.d + K.zd) * (K.t < 2 ? .75 : 1.045) * dt, K.d - 21); if (K.gri > K.d - .8) { K.bitti = 1; K.olay.push(['yuttu'], ['bitti']); return; } }
  if (K.dev) { const D = K.dev; D.vur = Math.max(0, D.vur - dt); const q = K.sira.find(q => q.d > K.d + D.d - 2); if (q) { const i = q.L.indexOf(2) >= 0 ? q.L.indexOf(2) : q.L.findIndex(t => t); D.hx = i >= 0 ? (i - 1) * SERIT : 0; } D.x += (D.hx - D.x) * Math.min(1, dt * 3.5); }
  if (K.uy && uyAdim(K, dt)) return;
  if (K.d >= K.bit) { K.bitti = 1; K.kazandi = K.g.tip !== 'boya' || K.boya >= K.g.boya ? 1 : 0; K.olay.push([K.kazandi ? 'kazandi' : 'azboya'], ['bitti']); return; }
  for (const q of K.sira) if (q.yuv && !q.yuvT && q.d - K.d < K.v * 1.15) { const [a, b] = q.yuv; q.yuvT = K.t; if (q.L[a] === 2) { q.L[a] = 0; q.L[b] = 2; q.plan = null; K.olay.push(['yuvar', q.d, a, b]); } }
  for (const q of K.sira) if ((q.dik || q.sark || q.agc || q.kyg) && !q.acT && q.d - K.d < K.v * (q.kyg ? 1.3 : q.agc ? 1.35 : q.dik ? 1 : 1.05)) { q.acT = K.t; q.L = q.kyg ? [...q.kyg] : q.agc ? [q.agc.t, q.agc.t, q.agc.t] : (q.dik ? q.dik.ac : q.sark).map(a => a ? 2 : 0); q.plan = null; K.olay.push([q.kyg ? 'koryag' : q.agc ? 'agac' : q.dik ? 'diken' : 'sarkit', q]); }
  if (K.g?.gece) { K.isik = Math.max(0, K.isik - dt / 13); for (const p of K.boc) if (!p.al && p.d < K.d + 1.1 && p.d > once - 1.1 && Math.abs(p.s * SERIT - K.x) < 1.35 * GEN && K.y < 2.4) { p.al = 1; K.isik = Math.min(1, K.isik + .45); K.olay.push(['bocek', p]); } }
  for (const q of K.sira) if (q.kop && !q.kopT && q.d - KOPY - K.d < K.v * 1.2) { q.kopT = K.t; K.olay.push(['kopru', q]); }
  const ust = K.y + (K.kay > 0 ? .8 : 1.5);
  for (const q of K.sira) { if (q.d > K.d + 9) break; if (q.gecti || q.d - (q.kop ? KOPY : 0) > K.d + 3) continue;
    if (q.kop) { if (Math.abs(K.d - q.d) < KOPY - .3 && K.y < .05 && !K.pat && Math.abs(K.x - q.kop.s * SERIT) > 1.6 * GEN) { if (K.dok <= 0 && !q.dus) carp(K, 'dere'); q.dus = 1; K.vy = 6.5; K.y = .1; if (K.bitti) return; } if (K.d > q.d + KOPY + 1) q.gecti = 1; continue; }
    if (q.sal) { if (Math.abs(K.d - q.d) < .7 && K.y < 1.9 && Math.abs(K.x - salX(q, K.t)) < SALY) { if (K.pat > 0) { q.sal = null; K.kirik++; K.olay.push(['salKir', q.d, K.x]); } else if (K.dok <= 0) { carp(K, 'sal'); if (K.bitti) return; } } if (K.d > q.d + 2) q.gecti = 1; continue; }
    if (q.nil) { if (K.d >= q.d) { q.gecti = 1; if (K.kan > 0) continue; const i = Math.max(0, Math.min(2, Math.round(K.x / SERIT) + 1)), w = q.son || K.sira.find(w => w.nil && w.d > q.d)?.d || q.d + K.v * .78, iyi = q.nil[i] || K.pat > 0; q.bs = i; K.olay.push(['nil', q, iyi ? 1 : 0]); if (!iyi && K.dok <= 0) { carp(K, 'dere'); if (K.bitti) return; } K.vy = G * (w - K.d) / K.v / 2; K.y = .03; K.kay = 0; K.bek = null; } continue; }
    if (q.dal) { if (!q.cit && Math.abs(K.d - q.d) < .7 && K.y < .12 && !K.kan && !K.pat && q.dal[Math.round(K.x / SERIT) + 1]) { q.cit = 1; citla(K, q); if (K.bitti) return; } if (K.d > q.d + 2) q.gecti = 1; continue; }
    if (q.git !== undefined) { if (K.d > q.d) q.gecti = 1; continue; }
    if (q.dere) { if (K.d > q.d - .95 && K.d < q.d + .95 && K.y < .12 && !K.pat) { if (K.dok <= 0) carp(K, 'dere'); K.vy = 7; K.y = .15; q.gecti = 1; } }
    else for (let i = 0; i < 3; i++) { const t = q.L[i]; if (!t || Math.abs(K.x - (i - 1) * SERIT) > 1.4 * GEN) continue; if (K.d < q.d - DERIN[t] || once > q.d + DERIN[t]) continue; const [a, b] = BOY[t]; if (ust <= a || K.y >= b - .12) continue;
      if (t === 2 && K.m.ozel === 'zipla' && !q.cnv && K.y > KAYA_BAS) { K.y = Math.max(K.y, b); if (K.vy < 4) { K.vy = K.m.zip * .62; K.olay.push(['bas', q.d]); } continue; }
      if (q.cnv && K.pat > 0) { canlandir(K, q, 0); break; } /* renk patlaması canlıyı kırmaz, boyar */ const gc = t === 2 && K.m.ozel === 'guc' && !K.gucT && !q.cnv; if (K.pat > 0 || gc || (t === 3 && K.m.ozel === 'boynuz') || (t === 1 && (K.m.ozel === 'ez' || K.kay > 0 && K.m.ozel === 'kabuk'))) { if (gc && !K.pat) K.gucT = 10; q.L[i] = 0; K.kirik++; K.olay.push(['kir', t, i, q.d]); continue; }
      if (K.dok > 0) continue; carp(K, t); q.L[i] = 0; K.olay.push(['kir', t, i, q.d]); if (K.bitti) return; break; }
    if (K.d > q.d + 2) { q.gecti = 1; if (K.m.ozel === 'suru' && K.t - K.seritT < .75 && q.L[K.seritE + 1] === 2 && !K.dok) { K.boya += 3; if (!K.pat) K.dol = Math.min(Math.round(K.pat0) - 1, K.dol + 3); K.v += 1; K.olay.push(['kilpayi']); } } }
  const cek = (K.mik > 0 ? 6.5 : K.pat > 0 || K.dost > 0 ? 3.4 : K.m.ozel === 'cek' ? CEK : 0) * GEN;
  for (const p of K.damla) { if (p.al || p.d > K.d + 5) continue; const dz = p.d - K.d;
    if (cek && dz < 4 && dz > -1 && Math.abs(p.x - K.x) < cek && Math.abs(p.x - K.x) > .05 * GEN) { if (cek < 4 && K.m.ozel === 'cek' && !(K.pat > 0 || K.dost > 0) && Math.abs(p.x - K.x) > 1.05 * GEN) p.yan = 1; /* tilkinin yandan çektiği boya cebe girer, renk çubuğunu doldurmaz: koşu kolaylaşmaz */ p.x += (K.x - p.x) * Math.min(1, dt * 9); }
    if (dz < .9 && dz > -1.2 && Math.abs(p.x - K.x) < 1.05 * GEN && (p.y > K.y - .5 || K.mik > 0) && p.y < K.y + 1.9) { p.al = 1; if ((K.g ? K.g.cnv : K.f.cnv) && K.yay < YAYB) K.yay++; K.boya += K.kay > 0 && K.m.ozel === 'kaygan' ? 2 : 1; if (K.gri !== null) K.gri -= .13; K.olay.push(['damla', p]); if (!K.uy && !K.pat && !p.yan && ++K.dol >= Math.round(K.pat0)) { K.dol = 0; if (K.dev) { K.dev.can--; K.dev.vur = .8; K.olay.push(['devvur']); if (K.dev.can <= 0) { if (!K.g.buyuk) { uyBas(K); continue; } K.bitti = K.kazandi = 1; K.olay.push(['kazandi'], ['bitti']); return; } } else { K.pat = K.patSn; K.pat0 = Math.min(K.patE, K.pat0 * 1.3); K.olay.push(['patla']); } } } }
  for (const p of K.esya) if (!p.al && !K.kan && p.d < K.d + 1.1 && p.d > once - 1.1 && Math.abs(p.x - K.x) < 1.35 * GEN && K.y < 2.2) { p.al = 1; esyaAl(K, p, p.tip); }
  for (const p of K.kalp) if (!p.al && p.d < K.d + 1.1 && p.d > once - 1.1 && Math.abs(p.x - K.x) < 1.35 * GEN && K.y < 2) { p.al = 1; if (K.can < K.enCan) { K.can++; K.olay.push(['kalp', p]); } else K.olay.push(['bosKalp', p]); } // can doluyken alınan kalp boşa gider
  for (const p of K.bul) if (!p.al && p.d < K.d + .7 && p.d > once - .7 && Math.abs(p.y * SERIT - K.x) < 1.35 * GEN) { p.al = 1; K.olay.push(['bul', p]); } for (const p of K.toh) if (!p.al && p.d < K.d + .7 && p.d > once - .7 && Math.abs(p.y * SERIT - K.x) < 1.35 * GEN && K.y < 2.6) { p.al = 1; K.olay.push(['toh', p]); }
  if (K.boc.length && K.boc[0].d < K.d - 10) K.boc.shift(); if (K.sira.length && K.sira[0].d < K.d - 40) K.sira.shift(); if (K.bul.length && K.bul[0].d < K.d - 14) K.bul.shift(); if (K.toh.length && K.toh[0].d < K.d - 14) K.toh.shift(); while (K.damla.length && K.damla[0].d < K.d - 14) K.damla.shift(); if (K.kalp.length && K.kalp[0].d < K.d - 10) K.kalp.shift(); for (const L of [K.tram, K.esya]) if (L.length && L[0].d < K.d - 10) L.shift(); if (K.cat.length && K.cat[0].d1 < K.d - 20) K.cat.shift(); if (K.yer.length && K.yer[0].d1 < K.d - 60) K.yer.shift();
}
// reklam izleyip sürdürme: koşu başına bir kez
export function sur(K) { if (K.devam || !K.bitti || K.kazandi) return false; K.devam = 1; K.bitti = 0; K.can = 1; K.dok = 2.5; K.v = 9; K.y = K.vy = 0; K.olay = []; if (K.gri !== null) K.gri = K.d - 19; return true; }
// deneme oyuncusu: tepki = gecikme (sn), hata = kaçırma olasılığı
export function bot(K, h, rnd) { if (K.kap?.hal === 1) { kapVur(K, K.kap.yer.indexOf(K.kap.renk[K.kap.n])); return; } if (K.uy?.hal === 2) { muhurVur(K, 1); return; }
  if (K.kan > .4 || K.tr && K.vy > -4) return; const v = K.v, q = K.sira.find(q => q.d + (q.kop ? KOPY + .8 : 0) > K.d + .5 && !q.gecti); if (!q || q.gor === 2) return; const t = (q.d - (q.kop ? KOPY : 0) - K.d) / v; if (q.kop && !q.kopT) return; if (q.sal && t > .85) return;
  if (q.uc) return; if (K.g?.usu && K.y <= .02 && !(K.bb > K.t)) { /* ocağa uğrar */ const p = K.ocak.find(p => !p.al && p.d > K.d && p.d - K.d < v * 1.1); if (p && K.sic < .8 && p.s !== K.s && rnd() > h.hata) { const s = K.s + Math.sign(p.s - K.s); if (!K.sira.some(w => w.d > K.d - 1.5 && w.d < K.d + 3.5 && w.L[s + 1])) { yap(K, s < K.s ? 'sol' : 'sag'); K.bb = K.t + .16; q.plan = null; return; } } } if (K.g?.kzg && K.isi > .5 && K.y <= .02 && !(K.bb > K.t)) { /* serinlemek için boş şeride geçer */ const s = [K.s + 1, K.s - 1].find(s => Math.abs(s) < 2 && (t > 1 || q.L[s + 1] === q.L[K.s + 1]) && !K.sira.some(w => Math.abs(w.d - K.d) < 3 && w.L[s + 1])); if (s !== undefined && rnd() > h.hata) { yap(K, s < K.s ? 'sol' : 'sag'); K.bb = K.t + .25; q.plan = null; return; } } if ((q.dik || q.sark || q.agc || q.kyg) && !q.acT) return; if (!q.plan) { q.plan = q.dal || q.nil ? { s: [-1, 0, 1].filter(s => q.nil ? q.nil[s + 1] : !q.dal[s + 1]).sort((a, b) => Math.abs(a - K.s) - Math.abs(b - K.s))[0] } : q.git !== undefined ? { s: q.git } : q.dere ? { s: K.s, i: 'yukari' } : q.kop ? { s: q.kop.s } : q.sal ? (x => ({ s: Math.abs(K.s * SERIT - x) > 1.9 * GEN ? K.s : x > 0 ? (x > 1.6 * GEN && K.s === 1 ? 0 : -1) : x < -1.6 * GEN && K.s === -1 ? 0 : 1 }))(salX(q, K.t + t)) : (() => { const s = [-1, 0, 1].filter(s => q.L[s + 1] !== 2 && !(q.orta && !s) && !(q.bz && !s && K.s && K.m.ozel !== 'kaygan')).sort((a, b) => Math.abs(a - K.s) + (q.L[a + 1] ? .5 : 0) - Math.abs(b - K.s) - (q.L[b + 1] ? .5 : 0))[0]; return { s, i: { 1: 'yukari', 3: 'asagi' }[q.L[s + 1]] }; })(); q.kac = rnd() < h.hata * (v / 20) ** 2 / Math.min(1, aralik(K.d + K.zd)) * (q.yuv || q.acT ? 1.6 : 1); q.ge = .06 * h.titrek * (rnd() - .5) * 2; }
  if (q.kac) return; if (t < (q.er ? .24 : .72) && K.s !== q.plan.s && !(K.bb > K.t) && !K.sira.some(w => w.d > K.d - 1.3 && w.d <= K.d + .5 && w.L[K.s + (q.plan.s < K.s ? 0 : 2)] === 2)) { yap(K, q.plan.s < K.s ? 'sol' : 'sag'); K.bb = K.t + .14; }
  if (K.y > .3 && !q.inis && q.plan.i && !K.sira.some(w => w !== q && w.d > K.d - 1.2 && w.d <= K.d + .6 && w.L.some(l => l)) && t < K.m.zip / G + .4) { q.inis = 1; yap(K, 'asagi'); }
  if (q.plan.i && t < (q.plan.i === 'yukari' ? K.m.zip / G : .28) + q.ge && K.s === q.plan.s) { yap(K, q.plan.i); q.gor = 2; }
}
