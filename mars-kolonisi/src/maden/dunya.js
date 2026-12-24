// Kalıcı maden denemesi: kurallar (çizim yok, node'da da çalışır)
export const EN = 21, BOY = 98, OX = 10;
export const HAM = [{ ad: 'Demir', renk: '#e39a68' }, { ad: 'Titanyum', renk: '#c3cfe6' }, { ad: 'Kristal', renk: '#7ff0c4' }];
export const BANT = [19, 42, 67], KATLAR = ['Kızıl toprak', 'Bazalt', 'Mavi kaya', 'Derin karanlık'];
export const DURAK = [1, ...BANT.map(b => b + 3)], DFIY = [null, [30, 0, 0], [70, 25, 0], [120, 60, 20]];
// K: 0 boş 1 toprak 2 sert taş 3 lav 4 dev kaya 5 dev kayanın yarığı 6 damar
export const YUK = [{ ad: 'Matkap', d: n => `Kazı hızı +%${n * 35}`, m: 6 }, { ad: 'Pil', d: n => `${60 + n * 25} birim`, m: 6 }, { ad: 'Sepet', d: n => `${20 + n * 12} maden`, m: 6 }, { ad: 'Far', d: n => `${2 + n} kare görüş`, m: 3 }, { ad: 'Otomatik matkap', d: n => `Üretim +%${n * 40}`, m: 5 }];
export const yFiy = (i, n) => [Math.round([14, 12, 12, 18, 30][i] * 1.75 ** n), n > 1 ? Math.round(7 * 1.7 ** (n - 2)) : 0, n > 3 ? Math.round(6 * 1.7 ** (n - 4)) : 0];
export const LAMBA = [4, 0, 0], OTO = [[15, 0, 0], [25, 6, 0], [40, 16, 0], [60, 30, 8]], URET = [.24, .13, .06];
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const ix = (x, y) => y * EN + x, ic = (x, y) => x >= 0 && x < EN && y >= 0 && y < BOY, katNo = y => BANT.filter(b => y > b + 1).length;
const YON = [[0, 1], [1, 0], [-1, 0], [0, -1]];
export function yeni(tohum = 7) {
  const r = rng(tohum), K = new Uint8Array(EN * BOY).fill(1), M = new Uint8Array(EN * BOY), dam = [], magara = [];
  for (let y = 0; y < BOY; y++) for (let x = 0; x < EN; x++) { const i = ix(x, y), k = katNo(y); if (y < 3) continue; const s = r(); if (s < .05 + k * .015) K[i] = 2; else if (s < .05 + k * .015 + [0, .02, .035, .05][k]) K[i] = 3; }
  // maden öbekleri: kısa rastgele yürüyüş
  const ham = (k, p = r()) => k === 0 ? 1 : k === 1 ? p < .68 ? 1 : 2 : k === 2 ? p < .4 ? 1 : p < .84 ? 2 : 3 : p < .25 ? 1 : p < .65 ? 2 : 3;
  for (let y = 3; y < BOY - 11; y += .5) if (r() < .8) { let x = r() * EN | 0, z = y | 0; const m = ham(katNo(y)), n = 3 + r() * 5 | 0; for (let j = 0; j < n; j++) { if (ic(x, z) && z > 2) { K[ix(x, z)] = 1; M[ix(x, z)] = m; } const q = YON[r() * 4 | 0]; x += q[0]; z += q[1]; } }
  // mağaralar ve zengin damarlar
  const ust = [3, ...BANT.map(b => b + 6)], alt = [...BANT.map(b => b - 2), BOY - 14];
  for (let k = 0; k < 4; k++) for (let j = 0; j < (k ? 3 : 2); j++) { const sag = (j + k) % 2, cy = Math.round(ust[k] + (alt[k] - ust[k]) * (j + .55) / (k ? 3 : 2)), cx = sag ? 14 + r() * 4 : 3 + r() * 4, a = 2.2 + r() * 1.5, h = 1.3 + r() * .8; const ic2 = []; for (let y = 0; y < BOY; y++) for (let x = 0; x < EN; x++) { const u = Math.hypot((x - cx) / a, (y - cy) / h); if (u < 1 && y > 3 && !BANT.some(b => y >= b - 1 && y <= b + 4)) { K[ix(x, y)] = 0; M[ix(x, y)] = r() < .3 ? ham(k) : 0; ic2.push([x, y]); } } magara.push({ x: Math.round(cx), y: cy, bul: 0, k });
    if (ic2.length) { const kn = []; for (const [x, y] of ic2) for (const q of YON) { const X = x + q[0], Y = y + q[1]; if (ic(X, Y) && K[ix(X, Y)] && Y > 3 && !BANT.some(b => Y >= b - 1 && Y <= b + 4)) kn.push([X, Y]); } const [x, y] = kn[r() * kn.length | 0]; K[ix(x, y)] = 6; M[ix(x, y)] = 0; dam.push({ x, y, m: k === 0 ? 0 : k === 1 ? j % 2 : k === 2 ? 1 + (j > 1) : 1 + j % 2, kur: 0, yol: null, t: 0, ham: 0, gor: 0, k }); } }
  const yar = BANT.map((b, i) => { const L = [2 + r() * 4 | 0, 8 + r() * 5 | 0, 15 + r() * 4 | 0]; for (let x = 0; x < EN; x++) for (const y of [b, b + 1]) { K[ix(x, y)] = 4; M[ix(x, y)] = 0; } for (const x of L) { K[ix(x, b)] = 5; for (const q of [-1, -2]) if ([2, 3, 6].includes(K[ix(x, b + q)]) && K[ix(x, b + q)] !== 6) K[ix(x, b + q)] = 1; } return 3; });
  for (const b of BANT) for (let x = OX - 1; x <= OX + 1; x++) for (const y of [b + 2, b + 3, b + 4]) if (K[ix(x, y)] !== 6) { K[ix(x, y)] = y === b + 3 ? 0 : 1; M[ix(x, y)] = 0; }
  for (let x = 7; x <= 13; x++) for (const y of [0, 1]) { K[ix(x, y)] = 0; M[ix(x, y)] = 0; } for (let y = BOY - 10; y < BOY - 2; y++) for (let x = 1; x < EN - 1; x++) if (Math.hypot((x - 10) / 9.6, (y - BOY + 6) / 4.2) < 1) { K[ix(x, y)] = 0; M[ix(x, y)] = 0; }
  const D = { v: 1, tohum, K, M, G: new Uint8Array(EN * BOY), x: OX, y: 1, pil: 60, sep: [0, 0, 0], ban: [0, 0, 0], lv: [0, 0, 0, 0, 0], durak: [1, 0, 0, 0], yar, lamba: [], dam, magara, sure: 0, son: 0, bitti: 0, enD: 1, say: {} };
  hazirla(D); gorAc(D); return D; }
export const pilM = D => 60 + D.lv[1] * 25, sepM = D => 20 + D.lv[2] * 12, sepN = D => D.sep[0] + D.sep[1] + D.sep[2], bos = (D, x, y) => ic(x, y) && D.K[ix(x, y)] === 0;
const hazirla = D => { D.cx = D.x; D.cy = D.y; D.tx = D.x; D.ty = D.y; D.p = 1; D.kaz = 0; D.bek = 0; };
export const durakNo = D => D.p >= 1 && Math.abs(D.x - OX) <= 1 ? DURAK.indexOf(Math.max(1, D.y)) : -1;
export const yeter = (D, f) => f.every((v, i) => D.ban[i] >= v), ode = (D, f) => { f.forEach((v, i) => D.ban[i] -= v); };
// görüş: açık hücrelerde yayılır, komşu duvarları da gösterir
export function yayil(D, x0, y0, R, f) { const Q = [[x0, y0, 0]], V = new Set([ix(x0, y0)]); while (Q.length) { const [x, y, u] = Q.shift(); f(x, y, u); if (u >= R || D.K[ix(x, y)] !== 0) continue; for (const [a, b] of YON) { const X = x + a, Y = y + b; if (ic(X, Y) && !V.has(ix(X, Y))) { V.add(ix(X, Y)); Q.push([X, Y, u + 1]); } } } }
export function gorAc(D, olay = () => { }) { const R = 2 + D.lv[3]; const ac = (x, y) => { if (!ic(x, y)) return; const i = ix(x, y); if (D.G[i]) return; D.G[i] = 1; D.kirli = 1; if (D.K[i] === 6) { const d = D.dam.find(d => d.x === x && d.y === y); if (d && !d.gor) { d.gor = 1; olay('damar', d); } } }; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (Math.hypot(x, y) < R + .3) ac(D.x + x, D.y + y); yayil(D, D.x, D.y, R + 4, (x, y) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) ac(x + a, y + b); });
  for (const m of D.magara) if (!m.bul && bos(D, D.x, D.y) && Math.abs(m.x - D.x) < 4 && Math.abs(m.y - D.y) < 3 && D.G[ix(m.x, m.y)]) { m.bul = 1; olay('magara', m); } }
export const sure = (D, k, kat) => (k === 2 ? 2.4 : k === 5 ? 3.4 : 1) * [.3, .42, .56, .74][kat] / (1 + D.lv[0] * .35);
export function adim(D, dt, yon, olay) {
  D.sure += dt;
  // vagonlar: ürün damarda birikir, vagon durağa varınca hesaba geçer
  for (const d of D.dam) if (d.kur && d.yol) { const L = Math.max(1, d.yol.length - 1); d.ham += URET[d.m] * (1 + D.lv[4] * .4) * dt; const o = d.t; d.t += dt * 2.6 / L; if (o % 2 < 1 && d.t % 2 >= 1) { const n = Math.floor(d.ham); d.ham -= n; if (n) { D.ban[d.m] += n; olay('vagon', d, n); } } }
  if (D.bek > 0) { D.bek -= dt; return; }
  if (D.p >= 1) { if (!yon) return; const X = D.x + yon[0], Y = D.y + yon[1]; if (!ic(X, Y)) return; const i = ix(X, Y), k = D.K[i]; if (k === 4 || k === 6) { if (D.engel !== i) { D.engel = i; olay('engel', k); } return; } D.engel = -1; D.cx = D.x; D.cy = D.y; D.tx = X; D.ty = Y; D.p = 0; D.kaz = k; }
  else if (yon && yon[0] === D.cx - D.tx && yon[1] === D.cy - D.ty && D.p < .85) { const k = D.kaz; [D.cx, D.tx, D.cy, D.ty] = [D.tx, D.cx, D.ty, D.cy]; D.p = 1 - D.p; D.kaz = 0; D.geri = k ? 1 : 0; }
  const ss = D.kaz ? sure(D, D.kaz, katNo(D.ty)) : .15; D.p += dt / ss; D.pil -= dt / ss * (D.kaz === 0 ? .11 : D.kaz === 2 ? 1.5 : .8);
  if (D.p >= 1) { D.p = 1; D.x = D.tx; D.y = D.ty; const i = ix(D.x, D.y), k = D.K[i]; if (k) { D.K[i] = 0; D.kirli = 1; olay('kaz', k); if (k === 3) { D.pil -= 10; olay('lav'); } if (k === 5) yarik(D, olay); yollar(D, olay); } al(D, olay); D.enD = Math.max(D.enD, D.y); gorAc(D, olay); varis(D, olay); if (!D.bitti && D.y >= BOY - 9) { D.bitti = 1; olay('dip'); } }
  if (D.pil <= 0) cek(D, olay); }
function al(D, olay) { const i = ix(D.x, D.y), m = D.M[i]; if (!m) return; if (sepN(D) >= sepM(D)) { olay('dolu'); return; } D.M[i] = 0; D.kirli = 1; D.sep[m - 1]++; olay('al', m - 1); if (sepN(D) >= sepM(D)) olay('dolu'); }
export function varis(D, olay) { const n = durakNo(D); if (n < 0 || !D.durak[n]) return; const t = sepN(D); if (t) { D.sep.forEach((v, i) => D.ban[i] += v); const L = [...D.sep]; D.sep = [0, 0, 0]; olay('bosalt', L); } if (D.pil < pilM(D)) { D.pil = pilM(D); olay('sarj'); } }
function yarik(D, olay) { const n = BANT.indexOf(D.y); if (--D.yar[n] > 0) { olay('yarik', D.yar[n]); return; } for (let x = 0; x < EN; x++) for (const y of [BANT[n], BANT[n] + 1]) D.K[ix(x, y)] = 0; for (let x = OX - 1; x <= OX + 1; x++) D.K[ix(x, BANT[n] + 2)] = 0; D.kirli = 1; D.bek = 1.1; olay('cok', n); }
export function cek(D, olay) { const n = Math.max(...D.durak.map((v, i) => v ? DURAK[i] <= Math.max(D.y, 1) + 2 ? i : 0 : 0)), kay = D.sep.map(v => Math.ceil(v / 2)); D.sep = D.sep.map((v, i) => v - kay[i]); D.x = OX; D.y = DURAK[n]; hazirla(D); D.pil = pilM(D); olay('cekildi', kay); varis(D, olay); }
export function git(D, n) { if (durakNo(D) < 0 || !D.durak[n]) return false; D.x = OX; D.y = DURAK[n]; hazirla(D); gorAc(D); return true; }
// durak: yukarıdan aşağı asansör kuyusu açar
export function durakKur(D, olay) { const n = durakNo(D); if (n < 1 || D.durak[n] || !yeter(D, DFIY[n]) || !D.durak[n - 1]) return false; ode(D, DFIY[n]); D.durak[n] = 1; for (let y = 1; y <= DURAK[n]; y++) { const i = ix(OX, y); if (D.K[i] !== 6) { D.K[i] = 0; if (D.M[i]) { D.ban[D.M[i] - 1]++; D.M[i] = 0; } } for (const a of [-1, 0, 1]) D.G[ix(OX + a, y)] = 1; } D.kirli = 1; yollar(D, olay); varis(D, olay); return true; }
export const lambaVar = D => D.lamba.some(l => Math.hypot(l[0] - D.x, l[1] - D.y) < 2.5);
export function lambaKoy(D) { if (D.p < 1 || !bos(D, D.x, D.y) || lambaVar(D) || durakNo(D) >= 0 || !yeter(D, LAMBA)) return false; ode(D, LAMBA); D.lamba.push([D.x, D.y]); D.kirli = 1; return true; }
export const yanDamar = D => D.p < 1 ? null : D.dam.find(d => !d.kur && Math.abs(d.x - D.x) + Math.abs(d.y - D.y) === 1) || null;
export function otoKur(D, olay) { const d = yanDamar(D); if (!d || !yeter(D, OTO[d.k])) return false; ode(D, OTO[d.k]); d.kur = 1; D.kirli = 1; yollar(D, olay); return true; }
// damardan en yakın durağa açık tünel yolu
export function yollar(D, olay = () => { }) { for (const d of D.dam) if (d.kur) { const y = yol(D, d); if (y && (!d.yol || y.length < d.yol.length)) { const ilk = !d.yol; d.yol = y; d.t = 0; D.kirli = 1; if (ilk) olay('hat', d); } } }
export function yol(D, d) { const O = new Map([[ix(d.x, d.y), -1]]), Q = [ix(d.x, d.y)]; while (Q.length) { const i = Q.shift(), x = i % EN, y = i / EN | 0; const n = DURAK.indexOf(y); if (n >= 0 && D.durak[n] && Math.abs(x - OX) <= 1 && D.K[i] === 0) { const L = []; for (let j = i; j >= 0; j = O.get(j)) L.push([j % EN, j / EN | 0]); return L.reverse(); } for (const [a, b] of YON) { const X = x + a, Y = y + b, j = ix(X, Y); if (bos(D, X, Y) && !O.has(j)) { O.set(j, i); Q.push(j); } } } return null; }
export function yukselt(D, i) { const n = D.lv[i], f = yFiy(i, n); if (n >= YUK[i].m || !yeter(D, f)) return false; ode(D, f); D.lv[i]++; if (i === 1) D.pil = pilM(D); return true; }
export const kaydet = D => JSON.stringify({ ...D, K: D.K.join(''), M: D.M.join(''), G: D.G.join(''), son: Date.now(), kirli: undefined });
export function ac(t, simdi = Date.now()) { try { const k = JSON.parse(t); if (k?.v !== 1 || k.K?.length !== EN * BOY || k.M?.length !== EN * BOY || k.G?.length !== EN * BOY || !Array.isArray(k.dam)) return null; for (const a of ['K', 'M', 'G']) k[a] = Uint8Array.from(k[a], Number); if (!ic(k.x, k.y) || k.K[ix(k.x, k.y)]) { k.x = OX; k.y = 1; } hazirla(k); const sn = Math.min(7200, Math.max(0, (simdi - k.son) / 1000)), yok = [0, 0, 0]; if (sn > 60) for (const d of k.dam) if (d.kur && d.yol) yok[d.m] += Math.floor(sn * URET[d.m] * (1 + k.lv[4] * .4) * .5); yok.forEach((v, i) => k.ban[i] += v); k.yok = yok; k.yokSn = sn; return k; } catch { return null; } }
