// Aşağıdaki: takas oyuğu, hediyeler ve vuruş ritmi. Kurallar saf hesap (Node'da da çalışır); modeller en altta.
// Karşıdaki hiç görünmez, metinler kim olduğunu söylemez.
import { TorusGeometry, ConeGeometry } from 'three';
export const HED = [
  { ad: 'Küçük kanca', ne: 'Demirini almış. Yerine bunu bırakmış.', raf: 1 },
  { ad: 'Onarılmış uç', ne: 'Bunu ben attım sanıyordum. Onarılmış.', raf: 1 },
  { ad: 'Taştan şehir', ne: 'Senin şehrin. Çatıları eksiksiz.', raf: 1 },
  { ad: 'Boş oyuk', ne: 'Bugün bir şey yok. Yalnız dört vuruş.' },
  { ad: 'Soğuk lamba', ne: 'Bu ışıktan canlılar kaçmıyor.', raf: 1 },
  { ad: 'El izi', ne: 'Tozda altı parmak. İz yukarı bakıyor.', raf: 1 }];
export const SONRA = { tas: ['Parlak bir taş', 'Verdiğinden ağır. Hâlâ ılık.'], yol: ['Yeni bir tünel', 'Dün burada duvar vardı. Tozu daha inmemiş.'], bos: ['Boş oyuk', 'Verdiğin tek parça da duruyor. Dokunulmamış.'] };
export const ENCOK = 5, UZAK = 9;
// ne gelir: ilk altısı sırayla; sonra verdiğine göre. az: arka arkaya kaç kez tek parça bırakıldı
export const gelen = (say, yolVar) => (say.hed || 0) < HED.length ? 'h' + (say.hed || 0) : (say.tkA || 0) >= 3 && yolVar ? 'yol' : (say.tkC || 0) >= 3 ? 'bos' : 'tas';
// oyuğun yeri: durağın üç dört hücre yanı. Eski madenlerde de bulunur, kurulu hiçbir şeye dokunmaz.
export function oyukBul(W, D, n) { const { OX, ix, ic, DURAK } = W, y0 = DURAK[n], dolu = (x, y) => [D.dam, D.magara, D.oda].some(L => L.some(q => Math.abs(q.x - x) < 2 && Math.abs(q.y - y) < 2)) || D.gizli.some(g => g[0] === x && g[1] === y) || D.lamba.some(l => l[0] === x && l[1] === y);
  for (const kat of [0, 1]) for (const [a, b] of [[3, 0], [-3, 0], [4, 0], [-4, 0], [3, -1], [-3, -1], [4, 1], [-4, 1], [5, 0], [-5, 0], [6, 0], [-6, 0]]) { const x = OX + a, y = y0 + b; if (ic(x, y) && D.K[ix(x, y)] < (kat ? 4 : 3) && !dolu(x, y)) return { x, y }; } return null; }
export function oyukKur(W, D) { D.tk ||= [null, null, null, null]; let yeni = 0; for (let n = 1; n < 4; n++) if (D.durak[n] && !D.tk[n]) { const q = oyukBul(W, D, n); if (!q) continue; const i = W.ix(q.x, q.y); D.tk[n] = q; D.K[i] = 0; D.M[i] = 0; D.G[i] = 1; yeni = 1; } if (yeni) { D.kirli = 1; W.acildi(D, () => { }); } return yeni; }
export const oyukYan = D => D.p >= 1 && D.tk ? D.tk.findIndex(q => q && Math.hypot(q.x - D.x, q.y - D.y) < 1.6) : -1;
// karşıdan açılan yol: oyuktan en yakın bulunmamış damara ya da mağaraya
export const yolHedef = (W, D, q) => [...D.dam.filter(d => !d.gor), ...D.magara.filter(m => !m.bul)].filter(h => Math.hypot(h.x - q.x, h.y - q.y) < 16 && !W.BANT.some(b => (h.y - b) * (q.y - b) < 0)).sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y))[0];
export function yolAc(W, D, q) { const h = yolHedef(W, D, q); if (!h) return 0; let { x, y } = q, n = 0; for (let t = 0; t < 40 && Math.abs(h.x - x) + Math.abs(h.y - y) > 1; t++) { const dx = h.x - x, dy = h.y - y; if (Math.abs(dx) > Math.abs(dy)) x += Math.sign(dx); else y += Math.sign(dy); const i = W.ix(x, y), k = D.K[i]; if (k > 3) break; D.K[i] = 0; D.G[i] = 1; if (k) n++; } D.kirli = 1; W.acildi(D, () => { }); return n; }
// ---- ritim: iki aralık, kısa ya da uzun
export const KISA = .32, UZUN = .78, ESIK = .53, ritimSec = (r, once) => { let L; do L = [r() < .5 ? KISA : UZUN, r() < .5 ? KISA : UZUN]; while (once && L.join() === once.join()); return L; };
export const ritimBak = (L, V) => V.length === 3 && L.every((g, i) => (V[i + 1] - V[i] < ESIK) === (g < ESIK));
// ---- modeller: oyukta ve üsteki rafta aynı şeyler. Her biri yaklaşık yarım birim, y = 0 tabanı.
export function hediyeModel(P, G, i) { const m = [], I = [];
  if (i === 0) { m.push(P(new TorusGeometry(.13, .032, 10, 24, 4.1), '#8d8078', [0, .2, 0], [0, 0, -2.5]), P(G.sil8, '#8d8078', [.02, .42, 0], [0, 0, .06], [.03, .2, .03]), P(new TorusGeometry(.05, .02, 8, 16), '#a59a90', [.01, .55, 0])); for (let j = 0; j < 4; j++) m.push(P(G.kutu, '#6f635c', [.02, .36 + j * .045, 0], [0, .4 * j, .06], [.075, .014, .075])); }
  if (i === 1) { m.push(P(G.koni, '#9aa2a6', [0, .3, 0], [0, 0, 0], [.17, .5, .17]), P(G.sil, '#5f676b', [0, .045, 0], [0, 0, 0], [.19, .09, .19])); for (let j = 0; j < 5; j++) m.push(P(new TorusGeometry(.165 - j * .03, .014, 6, 22), j % 2 ? '#c78a3c' : '#7c8488', [0, .11 + j * .085, 0], [1.4, .2, 0])); m.push(P(G.kutu, '#d39a48', [.07, .27, .09], [-.35, .5, .3], [.035, .2, .02])); }
  if (i === 2) { m.push(P(G.sil, '#8a7c70', [0, .03, 0], [0, 0, 0], [.33, .06, .33]), P(G.yari, '#b3a596', [0, .06, 0], [0, 0, 0], [.11, .12, .11]), P(G.koni, '#a39586', [.17, .2, -.08], [0, 0, 0], [.04, .28, .04])); for (let j = 0; j < 9; j++) { const a = j * .7 + .3, r = j % 2 ? .24 : .18, h = .07 + (j * 37 % 5) * .018, x = Math.cos(a) * r, z = Math.sin(a) * r; m.push(P(G.kutu, j % 3 ? '#a59788' : '#978a7c', [x, .06 + h / 2, z], [0, a, 0], [.07, h, .06]), P(new ConeGeometry(1, 1, 4), '#c1b3a3', [x, .06 + h + .022, z], [0, a + .785, 0], [.058, .045, .05])); } }
  if (i === 4) { m.push(P(G.sil8, '#3c4650', [0, .03, 0], [0, 0, 0], [.13, .06, .13]), P(G.koni, '#3c4650', [0, .47, 0], [0, 0, 0], [.14, .1, .14]), P(new TorusGeometry(.06, .012, 6, 18), '#56626e', [0, .55, 0])); for (let j = 0; j < 6; j++) m.push(P(G.sil8, '#4b5762', [Math.cos(j * 1.047) * .115, .24, Math.sin(j * 1.047) * .115], [0, 0, 0], [.009, .38, .009])); I.push(P(G.okta, '#8fd0ff', [0, .24, 0], [0, 0, 0], [.07, .13, .07])); }
  if (i === 5) { const t = '#4a3d38'; m.push(P(G.kutu, '#94806f', [0, .3, 0], [-.18, 0, 0], [.5, .58, .06])); const e = (x, y, r, sx, sy) => m.push(P(G.kure, t, [x, y, .032 - (y - .3) * .18], [-.18, 0, r], [sx, sy, .014])); e(0, .22, 0, .1, .095); for (let j = 0; j < 5; j++) { const a = (j - 2) * .3; e(Math.sin(a) * .2, .23 + Math.cos(a) * .2, -a, .021, .085); } e(-.15, .23, 1.1, .022, .07); }
  return { m, i: I }; }
export function oyukModel(P, G, durum) { const m = [], I = [], k = ['#5d5049', '#6a5c53', '#52463f'];
  // düzgün kesilmiş taş çerçeve ve alçak bir taş sehpa
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) m.push(P(G.kutu, k[(j + (s > 0)) % 3], [s * .47, -.34 + j * .3, .04], [0, 0, s * .015 * j], [.13, .28, .5])); m.push(P(G.kutu, k[1], [0, .53, .04], [0, 0, 0], [1.1, .13, .52]), P(G.kutu, k[2], [0, .02, -.2], [0, 0, 0], [.86, .98, .06]), P(G.kutu, k[1], [0, -.33, .08], [0, 0, 0], [.62, .2, .44]), P(G.kutu, '#7a6a5f', [0, -.215, .08], [0, 0, 0], [.7, .05, .5]));
  for (let j = 0; j < 4; j++) I.push(P(G.kutu, '#3f7fb4', [-.18 + j * .12, .53, .305], [0, 0, 0], [.022, .07, .012])); // dört çentik
  if (durum?.m !== undefined) for (let j = 0; j < durum.a; j++) m.push(P(G.kaya[j % 4], ['#a8643f', '#a9d8ee', '#c3ccd2', '#5fd8a6'][durum.m], [[0, -.17, .17, -.08, .1][j], -.1 + (j > 2 ? .12 : 0), [.12, .06, .08, .1, .1][j]], [j, j * 2, 0], .1));
  if (durum?.h !== undefined) { const q = durum.h === 'tas' ? { m: [P(G.kaya[1], '#8fe8cf', [0, .13, 0], [0, .6, 0], .17)], i: [] } : hediyeModel(P, G, durum.h); for (const [L, H] of [[q.m, m], [q.i, I]]) for (const g of L) { g.scale(.95, .95, .95); g.translate(0, -.19, .12); H.push(g); } }
  return { m, i: I }; }
// üsteki raf: beş göz, gelen hediyeler sırayla dizilir
export function rafModel(P, G, hed) { const m = [], I = [], t = ['#6a4630', '#7a5238', '#5d3d2a']; for (const s of [-1.75, 1.75]) m.push(P(G.kutu, t[2], [s, 1, 0], [0, 0, 0], [.14, 2, .62])); for (const y of [.42, 1.22]) m.push(P(G.kutu, t[1], [0, y, 0], [0, 0, 0], [3.5, .09, .64])); m.push(P(G.kutu, t[0], [0, 2.06, -.02], [.12, 0, 0], [3.95, .08, .95]), P(G.kutu, t[2], [0, .85, -.29], [0, 0, 0], [3.5, 1.7, .05]));
  const Y = [[-1.05, 1.27], [0, 1.27], [1.05, 1.27], null, [-.6, .47], [.6, .47]]; HED.forEach((h, i) => { if (!h.raf || i >= hed) return; const q = hediyeModel(P, G, i); for (const [L, H] of [[q.m, m], [q.i, I]]) for (const g of L) { g.scale(1.22, 1.22, 1.22); g.translate(Y[i][0], Y[i][1], .04); H.push(g); } }); return { m, i: I }; }
