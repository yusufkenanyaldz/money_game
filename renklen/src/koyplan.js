// Köyün planı: her şeyin yeri bu dosyada. x ekranda sola, z uzağa artar.
// Ortadan cadde geçer, üç sokak onu keser; arsalar iki yanda karşılıklı. Yüksekler geride, alçaklar önde durur ki biri ötekini örtmesin
export const YER = [[6.1, 12.8], [-5.9, 12.8], [0, 16.4], [-5.9, 4.4], [0, 0]], RC = [3.3, 2.6, 0, 3.1, 1.9]; // değirmen, kule, kapı, ev, kuyu
export const SOKAK = [8.25, 0, -8.25], CADDE = 1.5, SX = 9.75, MEYDAN = 3.9, KENAR = [10.4, -15, 15.6]; // KENAR: köyün yarı eni, ön ve arka ucu
export const TARLA = [4.65, -11.9], CICEKLIK = [-4.65, -11.9], SERGI = [-4.75, -4.15], GOLET = [5.2, -4.15], KORU = [[4.3, 2.9], [7.9, 2.9], [6.1, 5.9]]; // KORU: ağaç, kulübe gibi büyükler
// çiftlik: köyün önündeki geniş arazi. Cadde içinden geçer; bir yanı ekin tarlası, öteki yanı makinelerin avlusu
export const OVA = [11.4, -41.4, -15], EKIN = [5.3, -29, 3.9, 6.5], AVLU = [-6, -28.2, 3.9, 4.4]; // OVA: yarı en, uzak uç, köye değdiği yer. EKIN ve AVLU: orta x, orta z, yarı en, yarı boy
// şehrin evleri: köyün önünde, caddenin yanında. SAMANY: samanın boşaltıldığı kare
export const EVY = [-4.6, -18.9], EVR = 2.25, SAMANY = [-2.6, -22.5], EVKAPI = [-4.6, -21.6];
// fırın caddenin öteki yanında, tilkinin evinin karşısında; ikisi şehrin girişi. FIRINY: fırının saman karesi, POSTAY: posta kutusu. VARMI.fr: fırının arsası açıldı mı (tilkinin evi bitince)
export const FRY = [4.6, -17.2], FIRINY = [2.6, -20.8], POSTAY = [-1.95, -19.7], VARMI = { fr: 0, el: 0, ap: 0, kn: 0 };
// apartman fırının yanında; her kat bir daire. APRY: saman karesi, KONUK: taşınan hayvanın boyanmayı beklediği yer. VARMI.ap: arsası açıldı mı, VARMI.kn: kapıda bekleyen var mı
export const APY = [9.05, -17.2], APRY = [7.9, -20.9], KONUK = [5.9, -21.2];
// elma bahçesi: çiftliğin gri köşesi. Üç ağaçlık yer, ortadaki ilk dikilir. VARMI.el: kaç ağaç var (aracın yolunu keser)
export const ELMAY = [[-6.1, -35.7], [-3.1, -35.7], [-9.1, -35.7]];
export const ovada = (x, z) => Math.abs(x) < OVA[0] && z > OVA[1] && z <= OVA[2], icinde = (q, x, z) => Math.abs(x - q[0]) < q[2] && Math.abs(z - q[1]) < q[3];
export const TRAKTOR = [-2, 5.6], TRYON = 2.3; // traktörün durduğu yer (kulübenin yanı) ve duruş yönü
export const BAHCE = [2.72, 2.35], sergiYeri = i => [SERGI[0] + (1 - i % 3) * 1.72, SERGI[1] + (i < 3 ? 1.02 : -1.08)]; // BAHCE: çitli bahçelerin yarı eni ve boyu
export const cicekYeri = i => [CICEKLIK[0] + 2.1 - (i % 8) * .6, CICEKLIK[1] + 1.62 - Math.floor(i / 8) * .82]; // beş sıra, sırada sekiz
// traktör nereye girebilir: köyün içi, yapıların ve göletin üstü değil. Çarpmak ceza değil: araç kenarından sıyrılır (arac.js surAdim)
export const surulur = (x, z) => Math.abs(x) < KENAR[0] - .7 && z > OVA[1] + 1 && z < KENAR[2] - .7 && Math.hypot(x - EVY[0], z - EVY[1]) >= EVR + .6 && !(VARMI.fr && Math.hypot(x - FRY[0], z - FRY[1]) < EVR + .6) && !(VARMI.ap && Math.hypot(x - APY[0], z - APY[1]) < EVR + .6) && !(VARMI.kn && Math.hypot(x - KONUK[0], z - KONUK[1]) < 1.5) && !ELMAY.some(([a, b], i) => i < VARMI.el && Math.hypot(x - a, z - b) < 1.05) && !YER.some(([a, b], i) => RC[i] && Math.hypot(x - a, z - b) < RC[i] + .75); // gölet, bahçeler ve sergi sonradan geldiği için koy.js gecer() bakar
// sürerken kameranın eğimi: arkada bir yapı varsa üstünden bakacak kadar dikleşir, yapı araya giremez. ya: kameranın araca göre yönü
const BOY = [7.6, 8.2, 0, 5.4, 3.6, 4.7, 5.2, 6.4], KAMEN = .74, KAMUST = 1.36;
export function kamEgim(x, z, ya, d) { const sx = Math.sin(ya), sz = Math.cos(ya); let e = KAMEN; [...YER, EVY, FRY, APY].forEach(([a, b], i) => { const R = i < 5 ? RC[i] : i === 5 || (i === 6 ? VARMI.fr : VARMI.ap) ? EVR : 0; if (!R) return; const ax = a - x, az = b - z, u = ax * sx + az * sz, yan = Math.abs(ax * sz - az * sx), r = R + .5; if (yan >= r || u <= 0 || u > d) return; const g = Math.max(.6, u - Math.sqrt(r * r - yan * yan)); e = Math.max(e, Math.atan2(BOY[i] - .9, g)); }); return Math.min(KAMUST, e); }
export const CSAY = 40, yol = (x, z) => Math.hypot(x, z) < MEYDAN ? 3 : Math.abs(x) < CADDE ? 2 : Math.abs(x) < SX && SOKAK.some(s => Math.abs(z - s) < .75) ? 1 : 0;
export const arsa = (x, z) => [0, 1, 3].some(i => Math.abs(x - YER[i][0]) < 3 && Math.abs(z - YER[i][1]) < (i === 3 ? 3 : 3.3)), koyde = (x, z) => Math.abs(x) < KENAR[0] && z > KENAR[1] && z < KENAR[2];
// çit: arkası ve iki yanı kapalı, önü açık. nx, nz küp cinsinden yarı en ve boy
export function cit(nx = 14, nz = 12, a = '#8a6238', b = '#a67c4a') { const L = []; for (let z = -nz; z <= nz; z++) for (const x of [-nx, nx]) if (z % 6) L.push([x, 3, z, b]); else for (let y = 0; y < 5; y++) L.push([x, y, z, a]); for (let x = 1 - nx; x < nx; x++) if (x % 7) L.push([x, 3, nz, b]); else for (let y = 0; y < 5; y++) L.push([x, y, nz, a]); return L; }
// gezenler sokaktan sokağa yürür: bulunduğu yerden sonra nereye gitsin
export function gez(x, z, rnd = Math.random) {
  const j = () => (rnd() - .5) * 1.1, yk = SOKAK.reduce((a, s) => Math.abs(z - s) < Math.abs(z - a) ? s : a), sok = () => [(rnd() < .5 ? -1 : 1) * (2.6 + rnd() * 6), yk + j() * .6];
  if (Math.abs(x) < 1.8) { if (Math.abs(z - yk) < 1.6 ? rnd() < .3 : rnd() < .4) return [j(), -14 + rnd() * 27]; return Math.abs(z - yk) < 1.6 ? sok() : [j(), yk + j() * .6]; }
  return Math.abs(z - yk) > 1.1 ? [x, yk + j() * .6] : rnd() < .4 ? sok() : [j(), yk + j() * .6]; }
export const basla = n => { const s = SOKAK[n % 3], y = n % 2 ? -1 : 1; return n < 6 ? [y * 4.4, s] : [y * .7, -13 + (n - 6) * 3.7 % 26]; };
