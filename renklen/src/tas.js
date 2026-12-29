// Gri taşlar: üç benzer taş yan yana gelince gizli renkleri ortaya çıkar, küpler uçup tepedeki gri canlıyı boyar.
// Saf kurallar, çizim yok (çizim tassahne.js). Taşın türü şeklinden bilinir, rengi ancak birleşince görülür.
// Canlı bitince: olağan bölüm 1, ekstra zor bölüm (her beşinci) 3 can suyu (kullanıcı kuralı).
import { HAMLE, OLC } from './tashamle.js';
export const ODUL = [1, 3], KOL = { yatay: 1, dikey: 2, bomba: 3, kova: 4 }, YARD = 3; // YARD: aynı bölümde üç kez kalan oyuncuya gelen hamle
const EN = 60, TUR = 20; // ölçülmüş bölüm sayısı; sonrası son yirmi düzeni yeni canlılarla sürdürür
export const duzen = no => no <= EN ? no : EN - TUR + 1 + (no - EN - 1) % TUR;
export function rasgele(t) { let s = t >>> 0 || 1; return () => { s = s + 0x6D2B79F5 >>> 0; let q = Math.imul(s ^ s >>> 15, 1 | s); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
const DELIK = [ // boş yerler, hep iki yana eş
  (x, y, W, H) => (x === 0 || x === W - 1) && (y === 0 || y === H - 1), (x, y, W, H) => x === (W - 1) / 2 && (y === 3 || y === 4), (x, y, W, H) => (x < 2 || x > W - 3) && y === H - 1 || (x === 0 || x === W - 1) && y === H - 2,
  (x, y, W, H) => (x === 0 || x === W - 1) && (y === 3 || y === 4), (x, y, W, H) => (x === 1 || x === W - 2) && y === 4];
export function bolum(no, olc = OLC[duzen(no) - 1] || 1) {
  const c = duzen(no), zor = no % 5 === 0 ? 1 : 0, r = rasgele(c * 7919 + 17), W = c < 3 ? 6 : 7, H = c < 3 ? 6 : c < 9 ? 7 : 8, tip = c < 4 ? 4 : c < 24 || c % 3 ? 5 : 6;
  const k = c < 2 ? 2 : c < 8 ? 3 : 2 + Math.floor(r() * 3), top = (c < 2 ? 18 : c < 4 ? 27 : 34 + Math.min(14, c * .4)) * (zor ? 1.12 : 1), pay = Array.from({ length: k }, () => .7 + r() * .6), pt = pay.reduce((a, b) => a + b), hedef = pay.map(p => Math.max(6, Math.round(top * olc * p / pt)));
  const dl = c >= 9 && r() < .55 ? DELIK[Math.floor(r() * DELIK.length)] : null, delik = [], kaya = [], buz = [], bos = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (dl?.(x, y, W, H)) delik.push(y * W + x); else bos.push([x, y]);
  // kaya ve buz iki yana eş konur; ilk kaya 5., ilk buz 8. bölümde
  const es = (n, L, y0) => { for (let i = 0; i < 40 && L.length < n; i++) { const [x, y] = bos[Math.floor(r() * bos.length)]; if (y < y0) continue; for (const j of new Set([y * W + x, y * W + W - 1 - x])) if (![...kaya, ...buz, ...delik].includes(j)) L.push(j); } };
  if (c >= 5 && (c < 8 || c % 3 !== 2)) es(c < 8 ? 4 : zor ? 10 : 4 + Math.floor(r() * 5), kaya, 2); if (c >= 8 && (c < 11 || c % 3 !== 1)) es(c < 11 ? 4 : zor ? 10 : 4 + Math.floor(r() * 5), buz, 1);
  return { no, c, zor, W, H, tip, hedef, delik, kaya, buz, kalin: c > 20 && c % 4 === 0 ? 2 : 1, hamle: HAMLE[c - 1] || 22, odul: ODUL[zor] }; }
// tahta: g[i] = null (delik) | { k: kaya kalınlığı } | { id, t: tür, o: özel, b: buz } | 0 (boş)
export function tahta(b, r = Math.random, hamle = b.hamle) {
  const T = { b, W: b.W, H: b.H, g: [], hamle, kalan: [...b.hedef], id: 1, r, bulundu: new Set() }, { W, H } = b;
  for (let i = 0; i < W * H; i++) T.g.push(b.delik.includes(i) ? null : b.kaya.includes(i) ? { k: b.kalin } : 0);
  do { for (let i = 0; i < W * H; i++) if (T.g[i] === 0 || T.g[i]?.id) T.g[i] = { id: T.id++, t: 0, o: 0, b: b.buz.includes(i) ? 1 : 0 }; doldur(T); } while (!ipucu(T)); return T; }
function doldur(T) { const { W, g } = T; g.forEach((q, i) => { if (!q?.id) return; const y = [...Array(T.b.tip).keys()].filter(t => !(i % W > 1 && g[i - 1]?.t === t && g[i - 2]?.t === t) && !(i >= 2 * W && g[i - W]?.t === t && g[i - 2 * W]?.t === t)); q.t = y[Math.floor(T.r() * y.length)]; q.o = 0; }); }
const tut = q => !!q?.id && !q.b, tur = q => q?.id && q.o !== KOL.kova ? q.t : -1;
// birleşen diziler: { L: yerler, yon: 0 yatay 1 dikey }
export function bul(T) { const { W, H, g } = T, L = []; for (let y = 0; y < H; y++) for (let x = 0; x < W;) { const t = tur(g[y * W + x]); let n = 1; while (t >= 0 && x + n < W && tur(g[y * W + x + n]) === t) n++; if (n > 2) L.push({ t, yon: 0, L: Array.from({ length: n }, (_, i) => y * W + x + i) }); x += n; }
  for (let x = 0; x < W; x++) for (let y = 0; y < H;) { const t = tur(g[y * W + x]); let n = 1; while (t >= 0 && y + n < H && tur(g[(y + n) * W + x]) === t) n++; if (n > 2) L.push({ t, yon: 1, L: Array.from({ length: n }, (_, i) => (y + i) * W + x) }); y += n; } return L; }
export const komsu = (T, a, b) => { const { W } = T, d = Math.abs(a - b); return d === W || d === 1 && Math.floor(a / W) === Math.floor(b / W); };
const degis = (T, a, b) => { [T.g[a], T.g[b]] = [T.g[b], T.g[a]]; };
export function olur(T, a, b) { const p = T.g[a], q = T.g[b]; if (!komsu(T, a, b) || !tut(p) || !tut(q)) return false; if (p.o === KOL.kova || q.o === KOL.kova || p.o && q.o) return true; if (p.t === q.t) return false; degis(T, a, b); const v = cizgi(T, a) || cizgi(T, b); degis(T, a, b); return v; }
function cizgi(T, i) { const { W, H, g } = T, t = tur(g[i]); if (t < 0) return false; const x = i % W, y = (i - x) / W, say = (dx, dy) => { let n = 0, a = x + dx, b = y + dy; while (a >= 0 && a < W && b >= 0 && b < H && tur(g[b * W + a]) === t) { n++; a += dx; b += dy; } return n; }; return say(1, 0) + say(-1, 0) > 1 || say(0, 1) + say(0, -1) > 1; }
export function hamleler(T) { const L = []; for (let i = 0; i < T.g.length; i++) { if ((i + 1) % T.W && olur(T, i, i + 1)) L.push([i, i + 1]); if (i + T.W < T.g.length && olur(T, i, i + T.W)) L.push([i, i + T.W]); } return L; }
export const ipucu = T => hamleler(T)[0] || null;
// bir hamle: iki taşı değiştirir, ilk dalgayı döndürür. Sonra bos() ve bul() boşalana dek dalga() ile sürer
export function takas(T, a, b) { if (T.hamle < 1 || !olur(T, a, b)) return null; const p = T.g[a], q = T.g[b]; degis(T, a, b); T.hamle--;
  if (p.o === KOL.kova || q.o === KOL.kova || p.o && q.o) { const S = new Set(), { W, H } = T, x0 = b % W, y0 = (b - x0) / W, is = [];
    if (p.o === KOL.kova && q.o === KOL.kova) { T.g.forEach((s, i) => s && S.add(i)); is.push({ o: KOL.kova, i: b, L: [...S] }); p.o = q.o = 0; }
    else if (p.o === KOL.kova || q.o === KOL.kova) { const kv = p.o === KOL.kova ? p : q, s = kv === p ? q : p, L = []; T.g.forEach((w, i) => { if (w?.id && w !== kv && w.o !== KOL.kova && w.t === s.t) { if (s.o && !w.o) w.o = s.o === KOL.bomba ? KOL.bomba : 1 + i % 2; S.add(i); L.push(i); } }); const ik = T.g.indexOf(kv); S.add(ik); kv.o = 0; kv.t = s.t; is.push({ o: KOL.kova, i: ik, L }); }
    else { const g = p.o === KOL.bomba && q.o === KOL.bomba ? 0 : p.o === KOL.bomba || q.o === KOL.bomba ? 1 : 2; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = Math.abs(x - x0), dy = Math.abs(y - y0); if (g === 0 ? dx < 3 && dy < 3 : g === 1 ? dx < 2 || dy < 2 : !dx || !dy) S.add(y * W + x); } S.add(a); is.push(g === 0 ? { o: KOL.bomba, i: b, g: 2 } : { o: 5, i: b, g }); p.o = q.o = 0; }
    return patlat(T, S, new Map(), is, new Set()); }
  return dalga(T, [b, a]); }
// birleşenleri bulur ve patlatır; 4'lü dizi süpürge, köşe bomba, 5'li kova bırakır
export function dalga(T, yer = []) { const G = bul(T); if (!G.length) return null; const S = new Set(), ek = new Map(), say = new Map(); for (const q of G) for (const i of q.L) { S.add(i); say.set(i, (say.get(i) || 0) + 1); }
  const koy = (L, o, t) => { const u = L.filter(i => !ek.has(i) && !T.g[i].b && !T.g[i].o), i = yer.find(j => u.includes(j)) ?? u[Math.floor(u.length / 2)]; if (i !== undefined) ek.set(i, { o, t }); };
  const bit = new Set(); for (const q of G) if (q.L.length > 4) { koy(q.L, KOL.kova, q.t); bit.add(q); }
  for (const q of G) if (!bit.has(q)) { const ks = q.L.find(i => say.get(i) > 1); if (ks === undefined) continue; const E = G.filter(w => w.L.includes(ks)); if (E.some(w => bit.has(w))) continue; E.forEach(w => bit.add(w)); koy([ks], KOL.bomba, q.t); }
  for (const q of G) if (!bit.has(q) && q.L.length === 4) koy(q.L, q.yon ? KOL.yatay : KOL.dikey, q.t);
  return patlat(T, S, ek, [], new Set(S)); }
function patlat(T, S, ek, isin, es) { const { W, H, g } = T, K = [...S], sil = [], kaya = [], yeni = [], buz = [], vurK = new Set();
  const kat = j => { if (!S.has(j) && g[j]) { S.add(j); K.push(j); } };
  for (let n = 0; n < K.length; n++) { const i = K[n], q = g[i], x = i % W, y = (i - x) / W; if (!q) continue; if (q.k) { vurK.add(i); continue; } if (!q.o) continue;
    if (q.o === KOL.yatay) { for (let a = 0; a < W; a++) kat(y * W + a); isin.push({ o: 1, i }); } else if (q.o === KOL.dikey) { for (let a = 0; a < H; a++) kat(a * W + x); isin.push({ o: 2, i }); }
    else if (q.o === KOL.bomba) { for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (x + a >= 0 && x + a < W && y + b >= 0 && y + b < H) kat((y + b) * W + x + a); isin.push({ o: 3, i, g: 1 }); }
    else { const s = {}; g.forEach(w => { if (w?.id && w.o !== KOL.kova) s[w.t] = (s[w.t] || 0) + 1; }); const t = +(Object.entries(s).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0), L = []; g.forEach((w, j) => { if (w?.id && w.o !== KOL.kova && w.t === t) { kat(j); L.push(j); } }); isin.push({ o: 4, i, L }); } }
  for (const i of es) { const x = i % W; for (const j of [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) if (g[j]?.k) vurK.add(j); } // yanında birleşme olan kaya çatlar
  for (const i of vurK) { g[i].k--; kaya.push({ i, k: g[i].k }); if (!g[i].k) g[i] = 0; }
  for (const i of S) { const q = g[i]; if (!q?.id) continue; if (q.b) buz.push(i); const say = q.t < T.kalan.length && T.kalan[q.t] > 0 && (q.o !== KOL.kova); if (say) T.kalan[q.t]--; if (q.o !== KOL.kova) T.bulundu.add(q.t); sil.push({ i, id: q.id, t: q.t, o: q.o, say }); const e = ek.get(i); if (e) { g[i] = { id: T.id++, t: e.t, o: e.o, b: 0 }; yeni.push({ i, ...g[i] }); } else g[i] = 0; }
  return { sil, kaya, buz, yeni, isin }; }
// boşlukları doldurur: taş kendi sütununda düşer, kaya, buz ve deliğin içinden geçer
export function dus(T) { const { W, H, g } = T, M = []; for (let x = 0; x < W; x++) { const Y = []; for (let y = H - 1; y >= 0; y--) { const q = g[y * W + x]; if (q === 0 || tut(q)) Y.push(y * W + x); } const S = Y.filter(i => g[i]).map(i => [i, g[i]]); Y.forEach((i, n) => { if (S[n]) { g[i] = S[n][1]; if (S[n][0] !== i) M.push({ id: g[i].id, a: S[n][0], b: i }); } else { g[i] = { id: T.id++, t: Math.floor(T.r() * T.b.tip), o: 0, b: 0 }; M.push({ id: g[i].id, t: g[i].t, ust: n - S.length + 1, b: i }); } }); } return M; }
// hamle kalmadıysa taşlar yer değiştirir; özel taş ve buz yerinde kalır
export function karistir(T) { const I = T.g.map((q, i) => tut(q) && !q.o ? i : -1).filter(i => i >= 0); for (let n = 0; n < 200; n++) { for (let i = I.length - 1; i > 0; i--) { const j = Math.floor(T.r() * (i + 1)); degis(T, I[i], I[j]); } if (!bul(T).length && ipucu(T)) return true; } for (let n = 0; n < 200; n++) { for (const i of I) T.g[i].t = Math.floor(T.r() * T.b.tip); if (!bul(T).length && ipucu(T)) return true; } return false; }
export const kazandi = T => T.kalan.every(n => n < 1);
// canlının rengi hangi türde: en kalabalık k renk hedef türlere dağılır, küçük renkler en yakınına katılır. Dağılım bölümden bölüme değişir
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), uz = (a, b) => { const p = hex(a), q = hex(b); return 2 * (p[0] - q[0]) ** 2 + 4 * (p[1] - q[1]) ** 2 + 3 * (p[2] - q[2]) ** 2; };
const EK = ['#e8742c', '#2f9db0', '#7a4fb0', '#e2b43a', '#d2456b', '#4f9048', '#3f62b8', '#e6d3b0'];
export function renkler(m, b) { const n = {}; for (const q of m.kup) if (!q.goz && q.acik !== false) n[q.c] = (n[q.c] || 0) + 1; const k = b.hedef.length, R = Object.keys(n).map(Number).sort((a, c) => n[c] - n[a]), ana = [R[0]]; while (ana.length < k) { let en = -1, e = 0; for (const c of R) if (!ana.includes(c)) { const u = Math.min(...ana.map(a => uz(m.renk[a - 1], m.renk[c - 1]))) * Math.sqrt(n[c]); if (u > en) { en = u; e = c; } } ana.push(e); }
  const r = rasgele(b.no * 104729 + 5); for (let i = k - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ana[i], ana[j]] = [ana[j], ana[i]]; }
  const renk = ana.map(c => m.renk[c - 1]); while (renk.length < b.tip) renk.push([...EK].sort((x, y) => Math.min(...renk.map(q => uz(q, y))) - Math.min(...renk.map(q => uz(q, x))))[0]);
  const tur = {}; for (const c of R) tur[c] = ana.includes(c) ? ana.indexOf(c) : ana.map((a, i) => [uz(m.renk[a - 1], m.renk[c - 1]), i]).sort((x, y) => x[0] - y[0])[0][1]; return { renk, tur }; }
export const canli = no => (no * 7 + 26) % 40; // hangi küçük canlı: kırk bölümde bir döner
export const tasOku = v => ({ n: Math.min(99999, Math.max(1, Math.floor(+v?.n) || 1)), y: Math.min(999, Math.max(0, Math.floor(+v?.y) || 0)) }); // kayıt: sıradaki bölüm, bu bölümde kaç kez kalındı
// ölçen oyuncu. dik: hamlelerin ne kadarını görür
export function oyna(b, r, dik = .5, hamle) { const T = tahta(b, r, hamle); let n = 0; const sur = w => { for (let z = 0; w && z < 60; z++) { dus(T); w = dalga(T); } }; while (T.hamle > 0 && !kazandi(T)) { let L = hamleler(T); if (!L.length) { if (!karistir(T)) break; continue; } const G = L.filter(() => r() < dik); if (G.length) L = G; let en = -1, m = L[0]; for (const q of L) { const p = puan(T, q) + r(); if (p > en) { en = p; m = q; } } sur(takas(T, ...m)); n++; } return { ok: kazandi(T), n, T }; }
function puan(T, [a, b]) { const p = T.g[a], q = T.g[b]; if (p.o === KOL.kova || q.o === KOL.kova) return 14; if (p.o && q.o) return 12; degis(T, a, b); let s = 0; for (const w of bul(T)) { s += (T.kalan[w.t] > 0 ? 3 : 1) * w.L.length / 3 + (w.L.length - 3) * 5; for (const i of w.L) { if (T.g[i].o) s += 5; if (T.g[i].b) s += 1; } } degis(T, a, b); return s; }
