// Traktöre takılanların küp modelleri (kullanıcının görseline göre, 2 Ocak): pulluk, ekici, biçici ve römorku, sulayıcı.
// Ölçü traktörle aynı: bir birim TR_K. İleri +z, traktörün arka ucu z=-11, önü z=12. Çizim yok, ekinsahne.js basar.
const A = Math.abs;
const kutu = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) L.push([x, y, z, c]); } return L; };
const KR = '#d3412b', KK = '#a93222', SA = '#f2bb2e', DE = '#45424a', GR = '#85828b', AC = '#bdbac3', KA = '#262327', TA1 = '#b07b43', TA2 = '#9c6a36', TA3 = '#6f4724', YE = '#459a3a', YK = '#367c2e', MA = '#3f97dd', BE = '#eaf1f5';
// disk ve teker: dönenler kendi merkezinde yazılır (merkez 0,0,0), p ile yerine konur
const disk = (r, f) => kutu(0, 0, -r, r, -r, r, (x, y, z) => { const h = Math.hypot(y, z); return h > r + .45 ? 0 : f(h); });
const teker = (r, g, ic, cem) => [...Array(g)].flatMap((_, i) => disk(r, h => i && i < g - 1 ? KA : h < .6 ? AC : h < r * .5 ? ic : h < r * .75 && cem ? cem : KA).map(([, y, z, c]) => [i - (g - 1) / 2, y, z, c]));
// üç noktalı askı: traktörün kollarından yükselen çatal
const aski = [...kutu(-3, 3, 4, 4, -12, -12, KR), ...[-1, 1].flatMap(k => [[2 * k, 5, -12, KR], [2 * k, 6, -12, KK], [k, 7, -12, KR], [k, 8, -12, KK]]), [0, 9, -12, KR], [0, 10, -12, SA]];
const egik = (x0, z0, x1, z1, y, r = KR, r2 = KK) => { const n = Math.max(A(x1 - x0), A(z1 - z0)), L = []; for (let i = 0; i <= n; i++) L.push([Math.round(x0 + (x1 - x0) * i / n), y, Math.round(z0 + (z1 - z0) * i / n), i % 2 ? r : r2]); return L; };
const tek = L => { const M = new Map(); for (const q of L) M.set(q[0] + ',' + q[1] + ',' + q[2], q); return [...M.values()]; };

// ---- pulluk: kırmızı kafes çatı, altında beş çarpık disk, köşede destek tekeri
const PD = [-8, -4, 0, 4, 8].map((x, i) => [x, 2, -15 - i]);
const pulluk = { sabit: tek([...aski, ...egik(-6, -13, 6, -13, 5), ...egik(-10, -20, 10, -20, 5), ...egik(-6, -13, -10, -20, 5), ...egik(6, -13, 10, -20, 5), ...egik(-9, -15, 9, -19, 5), ...egik(0, -13, 0, -20, 5),
  [0, 9, -13, KR], [0, 8, -14, KK], [0, 8, -15, KR], [0, 7, -16, KK], [0, 7, -17, KR], [0, 6, -18, KK], [0, 6, -19, KR], ...PD.flatMap(([x, , z]) => [[x, 4, z, DE], [x, 3, z, DE], [x, 6, z, DE]]), [10, 4, -20, DE], [11, 4, -20, DE], [11, 3, -20, DE]]),
  don: [...PD.map(p => ({ p, yon: .42, hiz: 1, vox: disk(3, h => h < .6 ? AC : h < 1.5 ? DE : h < 2.5 ? '#6b6871' : AC) })), { p: [12, 2, -20], hiz: 1, vox: teker(2, 1, GR) }] };

// ---- ekici: yeşil tohum sandığı, sarı kapaklar, borular ve açıcı diskler
const EX = [-8, -5, -2, 2, 5, 8];
const ekici = { sabit: tek([...aski, ...egik(-10, -13, 10, -13, 4), ...kutu(-9, 9, 5, 9, -18, -14, (x, y, z) => { if (y === 5 && (z === -18 || z === -14)) return 0; if (y === 9) return A(x) === 9 || z === -18 || z === -14 ? YK : x % 6 === 3 || x % 6 === -3 ? YK : SA; const ic = A(x) < 9 && z > -18 && z < -14 && y > 5; return ic ? 0 : A(x) % 6 === 3 ? YK : YE; }),
  ...EX.flatMap(x => [[x, 4, -16, DE], [x, 3, -16, DE], [x, 3, -17, DE]]), ...kutu(-10, 10, 4, 4, -18, -18, (x) => x % 2 ? KR : KK), ...[-10, 10].flatMap(x => kutu(x, x, 3, 4, -17, -14, KR))]),
  don: [...EX.map(x => ({ p: [x, 1, -18], hiz: 1, vox: disk(1, h => h < .6 ? GR : AC) })), ...[-11.5, 11.5].map(x => ({ p: [x, 3, -16], hiz: 1, vox: teker(3, 2, SA, KR) }))] };

// ---- biçici: önde geniş tabla, üstünde dönen dolap. Kestiği, arkadaki römorka gider
const kol6 = [...Array(6)].map((_, k) => k * Math.PI / 3);
const bicici = { sabit: tek([...[-3, 3].flatMap(x => kutu(x, x, 4, 4, 9, 13, KR)), ...kutu(-10, 10, 2, 7, 14, 14, (x, y) => y === 7 ? KR : y === 3 ? SA : y === 2 ? KR : x % 7 === 0 ? KR : KK), ...kutu(-10, 10, 1, 1, 14, 20, (x, y, z) => (x + z) % 2 ? '#8a6a3a' : '#7c5d31'),
  ...kutu(-10, 10, 1, 1, 21, 21, x => x % 2 ? AC : DE), ...[-1, 1].flatMap(k => [...kutu(11, 11, 1, 6, 14, 21, (x, y, z) => y > 4 && z > 19 ? 0 : y === 6 ? KR : KK), ...kutu(12, 12, 1, 4, 15, 19, SA), ...kutu(11, 11, 1, 2, 22, 24, SA), [11, 1, 25, SA], [12, 2, 17, AC], ...kutu(11, 11, 7, 7, 14, 18, KR)].map(([x, y, z, c]) => [x * k, y, z, c]))]),
  don: [{ p: [0, 7, 18], hiz: 1.5, vox: tek([...[-10, 0, 10].flatMap(x => kutu(x, x, -4, 4, -4, 4, (_, y, z) => { const h = Math.hypot(y, z); return h > 3.3 && h < 4.4 || h < 1.2 || (!y || A(y) === A(z)) && h < 4.4 ? GR : 0; })), ...kutu(-10, 10, 0, 0, 0, 0, DE), ...kol6.flatMap(a => { const y = Math.round(Math.sin(a) * 4), z = Math.round(Math.cos(a) * 4), dy = Math.round(Math.sin(a) * 5), dz = Math.round(Math.cos(a) * 5); return [...kutu(-10, 10, y, y, z, z, AC), ...kutu(-9, 9, dy, dy, dz, dz, x => x % 2 ? GR : 0)]; })]) }] };

// ---- römork: çekiye kendi ucundan bağlı (z=0 çeki noktası), dönerken arkadan kıvrılır
const tahta = (a, y) => (Math.floor((a + y * 5 + 60) / 4) + y) % 2 ? TA1 : TA2;
const romork = { sabit: tek([...kutu(0, 0, 4, 4, -6, 0, DE), [-1, 4, -6, DE], [1, 4, -6, DE], [-1, 4, -5, DE], [1, 4, -5, DE], ...kutu(-6, 6, 5, 5, -21, -7, (x, y, z) => A(x) === 6 || z === -7 || z === -21 ? KR : TA3), ...kutu(-6, 6, 4, 4, -14, -14, DE), ...kutu(-6, 6, 3, 3, -14, -14, DE),
  ...kutu(-6, 6, 6, 11, -21, -7, (x, y, z) => { const kx = A(x) === 6, kz = z === -7 || z === -21; if (!kx && !kz) return 0; if (kx && (kz || z === -14) || kz && A(x) === 3) return TA3; return y === 8 || y === 11 ? 0 : tahta(kx ? z : x, y); }), ...[[-6, -7], [6, -7], [-6, -21], [6, -21]].map(([x, z]) => [x, 12, z, TA3]),
  ...[-1, 1].flatMap(k => [[5 * k, 4, -21, '#e0262b'], [4 * k, 4, -21, '#f28a22']])]), don: [-7.5, 7.5].map(x => ({ p: [x, 3, -14], hiz: 1, vox: teker(3, 2, GR) })) };
// kasaya yığılan buğday: alttan doldurulur, tepe ortada yükselir
export const YIGIN = (() => { const L = []; for (let y = 6; y <= 13; y++) for (let x = -5; x <= 5; x++) for (let z = -20; z <= -8; z++) { const u = Math.max(A(x) / 5.5, A(z + 14) / 6.8); if (y > 9 && u > 1 - (y - 9) * .24) continue; if ((x * 7 + z * 13 + y * 5) % 9 === 0) continue; L.push([x, y, z, y + u * 2]); } return L.sort((a, b) => a[3] - b[3]); })();

// ---- sulayıcı: mavi beyaz çizgili su deposu, arkada damlatan kol
const MEME = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];
const sulayici = { sabit: tek([...kutu(0, 0, 4, 4, -14, -11, DE), [-1, 4, -13, DE], [1, 4, -13, DE], ...kutu(-3, 3, 4, 4, -22, -14, (x, y, z) => A(x) > 1 || z === -14 || z === -22 ? DE : 0), ...kutu(-5, 5, 3, 3, -19, -19, DE),
  ...kutu(-4, 4, 5, 11, -21, -14, (x, y, z) => { const ky = A(y - 8), kz = z === -21 || z === -14; if (A(x) + ky > 6 || kz && (A(x) === 4 || ky === 3) || A(x) + ky === 6 && kz) return 0; if (A(x) < 4 && ky < 3 && !kz && A(x) + ky < 5) return 0; return y === 7 || z === -17 || z === -18 ? BE : MA; }),
  ...kutu(-1, 1, 12, 12, -19, -16, DE), [0, 13, -17, GR], [0, 13, -18, GR],
  ...kutu(-11, 11, 5, 5, -24, -24, x => MEME.includes(x) ? '#6fc6f2' : GR), ...[-2, 2].flatMap(x => kutu(x, x, 4, 7, -23, -23, AC)), ...kutu(-1, 1, 7, 7, -23, -23, AC), ...[-2, 2].flatMap(x => kutu(x, x, 5, 5, -23, -22, AC))]),
  don: [-6.5, 6.5].map(x => ({ p: [x, 3, -19], hiz: 1, vox: teker(3, 2, '#8fcbe8', BE) })) };
export const MEMELER = MEME.map(x => [x, 4, -24]);
export const APARAT = [null, pulluk, ekici, bicici, sulayici], ROMORK = romork;
// römorkun kıvrılması: çeki noktası traktörle gider, tekerlek geriden gelir. th: römorkun yönü, v: hız
export const CEKI = -11.5, RBOY = 14; // çekinin traktördeki yeri, çekiden tekerleğe uzaklık (birim)
export function kivril(th, ya, v, dt, boy) { const f = Math.atan2(Math.sin(ya - th), Math.cos(ya - th)); const d = v >= 0 ? v / boy * Math.sin(f) * dt : f * Math.min(1, dt * 2); const g = f - d, s = Math.max(-1.05, Math.min(1.05, g)); return ya - s; }
