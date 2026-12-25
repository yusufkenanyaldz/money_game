// Film gibi iki sahnenin saf kuralları: açılış (ilk iniş) ve kaçış (halka uyanınca). Çizim madensahne.js'te, akış oyun.js'te.
import { EN, BOY, OX, ix, ic, pilM, deger, hazirla, gorAc, rota } from './maden.js';
export const AC = { SURE: 45, BEKLE: 12, Y: 9, VUR: [.7, 1.5, 2.3], AC: 3.5, CEK: 6 };
export const KC = { SUS: 2, KALK: 1.7, SURE: 40, GOC: 1.5 };
// açılış madeni: matkap eski, dar bir kuyunun dibinde durur. İki kare ötede her yönde demir, yedi kare ötede küçük bir mağara vardır.
export function acilisKur(D) {
  const Y = AC.Y, yum = i => (D.K[i] < 4 || D.K[i] === 7) && !D.gizli.some(g => ix(g[0], g[1]) === i), oy = (x, y, k, m = 0) => { if (!ic(x, y)) return; const i = ix(x, y); if (!yum(i)) return; D.K[i] = k; D.M[i] = m; };
  // zengin damar delinmez: yolun üstündeyse yakındaki boş bir kayaya taşınır
  const yol = (x, y) => Math.abs(y - Y) < 3 && Math.abs(x - OX) < 12 || Math.abs(x - OX) < 4; for (const d of D.dam) if (d.y < 19 && yol(d.x, d.y)) { let en = 1e9, h = null; for (let y = 4; y < 18; y++) for (let x = 2; x < EN - 2; x++) { const u = Math.hypot(x - d.x, y - d.y); if (u < en && !yol(x, y) && D.K[ix(x, y)] === 1 && !D.dam.some(q => q !== d && Math.hypot(q.x - x, q.y - y) < 4)) { en = u; h = [x, y]; } } if (h) { D.K[ix(d.x, d.y)] = 1; [d.x, d.y] = h; D.K[ix(...h)] = 6; D.M[ix(...h)] = 0; } }
  for (let y = Y - 7; y <= Y + 9; y++) for (let x = OX - 11; x <= OX + 11; x++) if (ic(x, y) && y > 1 && y < 18) { const i = ix(x, y); if (D.K[i] === 2 || D.K[i] === 3 || D.K[i] === 7) { D.K[i] = 1; D.M[i] = 0; } }
  for (const [a, b, r, h] of [[OX - 8, Y, 2.4, 1.6], [OX + 8, Y, 2.4, 1.6], [OX, Y + 7, 2.6, 1.4]]) for (let y = Y - 3; y < 18; y++) for (let x = OX - 11; x <= OX + 11; x++) if (Math.hypot((x - a) / r, (y - b) / h) < 1) oy(x, y, 0, (x * 7 + y * 5) % 4 === 0 ? 1 + (x + y) % 2 : 0);
  for (let y = 1; y <= Y; y++) oy(OX, y, 0); oy(OX - 1, Y, 0); oy(OX + 1, Y, 0);
  for (const s of [-1, 1]) for (const [a, b] of [[3, 0], [4, 0], [3, -1], [4, 1]]) oy(OX + s * a, Y + b, 1, 1); for (const [a, b] of [[0, 2], [0, 3], [1, 2], [-1, 3]]) oy(OX + a, Y + b, 1, 1);
  D.x = OX; D.y = Y; D.I = null; hazirla(D); gorAc(D); D.pil = pilM(D); D.kirli = 1; return D; }
// yalnız açık karelerden giden en kısa yol; yoksa düz çizgi
export function acikYol(D, x0, y0, x1, y1) { const O = new Map([[ix(x0, y0), -1]]), Q = [ix(x0, y0)], h = ix(x1, y1); for (const i of Q) { if (i === h) { const L = []; for (let j = i; j >= 0; j = O.get(j)) L.push([j % EN, j / EN | 0]); return L.reverse(); } const x = i % EN, y = i / EN | 0; for (const [a, b] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) { if (!ic(x + a, y + b)) continue; const j = ix(x + a, y + b); if (O.has(j) || D.K[j] && j !== h) continue; O.set(j, i); Q.push(j); } } return [[x0, y0], [x1, y1]]; }
// matkabı yol boyunca bir noktaya koyar (kazmadan)
export function yolda(D, L, s) { const n = L.length - 1; if (n < 1) return; const t = Math.max(0, Math.min(n - 1e-6, s)), i = Math.floor(t); [D.cx, D.cy] = L[i]; [D.tx, D.ty] = L[i + 1]; D.p = t - i; D.kaz = 0; [D.x, D.y] = L[i]; }
export function dur(D, x, y) { D.x = D.cx = D.tx = x; D.y = D.cy = D.ty = y; D.p = 1; D.kaz = 0; }
// ---- kaçış: alttan yükselen ışık. Uzaktaysa yetişir, yaklaşınca yavaşlar: hep ensende olur ama şans da verir
export const kacUygun = (D, S) => !S.say.kacis && D.bitti && D.p >= 1 && D.y >= BOY - 9;
export const kacKur = D => (D.et.yum = 1, /* derin toprak kaçışta ağırlaşmaz */ { hal: 0, t: 0, y: BOY + 5, goc: [], gt: 0, L: null, bit: 0, y0: D.y });
export const isikHiz = u => u > 6 ? 1.35 + (u - 6) * 1.7 : u < 3 ? .6 : 1.35;
export function kacAdim(D, k, dt, olay) { k.t += dt; D.yar = null; D.yt = Math.max(D.yt, 40); D.pil = Math.max(D.pil, pilM(D) * .35);
  if (k.hal === 0) { if (k.t >= KC.SUS) { k.hal = 1; k.t = 0; olay('uyan'); } return; }
  if (k.hal === 1 && k.t >= KC.KALK) { k.hal = 2; k.t = 0; }
  if (k.hal > 2) return; const y = D.cy + (D.ty - D.cy) * D.p;
  if (k.hal === 2) { k.y -= isikHiz(k.y - y) * dt; if (k.y - y < .45) { k.hal = 3; k.t = 0; k.bit = 1; olay('deydi'); return; } }
  if (y < 1.6) { k.hal = 3; k.t = 0; k.bit = 2; olay('kacti'); return; }
  if (k.hal === 2 && (k.gt -= dt) <= 0 && D.p >= 1) { k.gt = KC.GOC; const L = k.L = rota(D, OX, 1), q = L && L[Math.min(L.length - 1, 6)]; if (q && q[1] > 3 && y > 9) { const i = ix(...q); if (D.K[i] === 0) { D.K[i] = 1; D.M[i] = 0; D.I = null; D.kirli = 1; k.goc.push(i); olay('goc', q[0], q[1]); } } } }
// göçükler kalıcı değil: sahne bitince (ya da yarıda bırakılınca) tüneller eski hâline döner
export function gocAc(D, k) { for (const i of k.goc) if (D.K[i] === 1) D.K[i] = 0; k.goc = []; D.I = null; D.kirli = 1; }
// sepete oyuncunun koymadığı bir yankı taşı
export function tasKoy(D) { D.ts++; D.tv[0] += deger(D, 0, 3) * 2; D.tv[2] += deger(D, 2, 3); D.tv[3] += deger(D, 3, 3) * .8; }
