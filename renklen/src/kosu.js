// Koşunun kuralları (çizimsiz, node'da da çalışır). İleri yön -z; d = gidilen metre.
export const SERIT = 2.4, G = 27, PAT = 40;
export const hizi = d => 12 + 12 * (1 - Math.exp(-d / 900)) + d / 900;
const mulb = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// engeller: 1 kütük (zıpla), 2 kaya (yana kaç), 3 dal (altından geç), dere: bütün yol (zıpla)
export const BOY = { 1: [0, .75], 2: [0, 2.05], 3: [1.15, 3.2] }, DERIN = { 1: .5, 2: .85, 3: .4 };
export function yeniKosu(m, tohum = 1) {
  return { m, r: mulb(tohum), d: 0, x: 0, s: 0, y: 0, vy: 0, kay: 0, bek: null, v: 9, can: m.can, enCan: m.can, boya: 0, dol: 0, pat: 0, dok: 0, sira: [], damla: [], parca: [], son: 34, onceki: 1, ip: 0, t: 0, bitti: 0, kirik: 0, olay: [] };
}
export function planla(K, ufuk) {
  while (K.son < ufuk) {
    const d = K.son, r = K.r, n = K.ip++; let L, dere = 0;
    if (n === 0) L = [0, 2, 0]; else if (n === 1) L = [1, 1, 1]; else if (n === 2) L = [3, 3, 3]; else if (n === 3) L = [2, 0, 2];
    else {
      const z = r(), zor = Math.min(1, d / 900);
      if (z < .13) L = [1, 1, 1]; else if (z < .24) { L = [0, 0, 0]; dere = 1; } else if (z < .36) L = [3, 3, 3];
      else if (z < .68) { const b = Math.floor(r() * 3); L = [2, 2, 2]; L[b] = 0; if (r() > .35 + zor * .5) L[(b + 1) % 3] = r() < .5 ? 0 : 1; }
      else { L = [0, 1, 2].map(() => [0, 1, 2, 3][Math.floor(r() * 4)]); if (L.every(q => q === 2)) L[Math.floor(r() * 3)] = 1; if (!L.some(q => q)) L[Math.floor(r() * 3)] = 2; }
    }
    // güvenli şerit: öncekine en yakın geçilebilir olan; boyalar yolu gösterir
    const uy = [0, 1, 2].filter(i => L[i] !== 2).sort((a, b) => (L[a] ? .6 : 0) + Math.abs(a - K.onceki) + r() * .8 - ((L[b] ? .6 : 0) + Math.abs(b - K.onceki)))[0];
    K.sira.push({ d, L, dere, gecti: 0 });
    const v = hizi(d), atla = dere || L[uy] === 1, egil = L[uy] === 3, ad = 6, ara = 1.55;
    for (let i = 0; i < ad; i++) { const q = (i - (ad - 1) / 2) * ara, tu = q / v, T = K.m.zip / G; const y = atla ? Math.max(.55, .55 + K.m.zip * (tu + T) - G / 2 * (tu + T) ** 2) : egil ? .4 : .55; K.damla.push({ d: d + q, s: uy - 1, x: (uy - 1) * SERIT, y, renk: Math.floor(r() * K.m.renk.length), al: 0 }); }
    if (r() < .4 && n > 3) { const s = Math.floor(r() * 3) - 1, o = d + v * .52; for (let i = 0; i < 3; i++) K.damla.push({ d: o + i * 1.4, s, x: s * SERIT, y: .55, renk: Math.floor(r() * K.m.renk.length), al: 0 }); }
    K.onceki = uy; K.son += v * (1.42 - .42 * Math.min(1, d / 1100)) + (n < 4 ? 9 : 0) + r() * 3;
  }
}
export function yap(K, is) { // 'sol' 'sag' 'yukari' 'asagi'
  if (K.bitti) return;
  if (is === 'sol' || is === 'sag') { const n = Math.max(-1, Math.min(1, K.s + (is === 'sol' ? -1 : 1))); if (n !== K.s) { K.s = n; K.olay.push(['serit']); } }
  else if (is === 'yukari') { if (K.y <= .02) { K.vy = K.m.zip; K.y = .03; K.kay = 0; K.bek = null; K.olay.push(['zip']); } else K.bek = ['yukari', .22]; }
  else if (is === 'asagi') { if (K.y > .02) { K.vy = -17; K.bek = ['asagi', .5]; } else { K.kay = K.m.ozel === 'kabuk' ? .85 : .62; K.olay.push(['kay']); } }
}
function carp(K, ne) {
  K.can--; K.dok = 1.5; K.v *= .62; K.dol = Math.max(0, K.dol - 8); K.olay.push(['carp', ne]);
  if (K.can <= 0) { K.bitti = 1; K.olay.push(['bitti']); return; }
  K.parca.push({ d: K.d + 38 + K.r() * 10, s: null, al: 0 });
}
export function adim(K, dt) {
  if (K.bitti) return; K.t += dt;
  const hv = hizi(K.d) * (K.pat > 0 ? 1.35 : 1); K.v += (hv - K.v) * Math.min(1, dt * 1.8); const once = K.d; K.d += K.v * dt; planla(K, K.d + 130);
  const hx = K.s * SERIT, dx = hx - K.x, en = dt * (13 + K.v * .35); K.x += Math.max(-en, Math.min(en, dx * Math.min(1, dt * 16)));
  if (Math.abs(dx) < .01) K.x = hx;
  if (K.y > 0) { K.vy -= G * dt; K.y += K.vy * dt; if (K.y <= 0) { K.y = 0; K.vy = 0; K.olay.push(['in']); if (K.bek) { const b = K.bek[0]; K.bek = null; yap(K, b); } } }
  if (K.bek && (K.bek[1] -= dt) <= 0) K.bek = null;
  K.kay = Math.max(0, K.kay - dt); K.dok = Math.max(0, K.dok - dt); if (K.pat > 0 && (K.pat -= dt) <= 0) { K.pat = 0; K.dok = Math.max(K.dok, .9); }
  const ust = K.y + (K.kay > 0 ? .8 : 1.5);
  for (const q of K.sira) { if (q.d > K.d + 3) break; if (q.gecti) continue;
    if (q.dere) { if (K.d > q.d - .95 && K.d < q.d + .95 && K.y < .12 && !K.pat) { if (K.dok <= 0) carp(K, 'dere'); K.vy = 7; K.y = .15; q.gecti = 1; } }
    else for (let i = 0; i < 3; i++) { const t = q.L[i]; if (!t || Math.abs(K.x - (i - 1) * SERIT) > 1.25) continue; if (K.d < q.d - DERIN[t] || once > q.d + DERIN[t]) continue; const [a, b] = BOY[t]; if (ust <= a || K.y >= b - .12) continue;
      if (K.pat > 0 || (t === 1 && K.kay > 0 && K.m.ozel === 'kabuk')) { q.L[i] = 0; K.kirik++; K.olay.push(['kir', t, i, q.d]); continue; }
      if (K.dok > 0) continue; carp(K, t); q.L[i] = 0; K.olay.push(['kir', t, i, q.d]); if (K.bitti) return; break; }
    if (K.d > q.d + 2) q.gecti = 1; }
  const cek = K.pat > 0 ? 3.4 : K.m.ozel === 'cek' ? 2.6 : 0;
  for (const p of K.damla) { if (p.al || p.d > K.d + 5) continue; const dz = p.d - K.d;
    if (cek && dz < 4 && dz > -1 && Math.abs(p.x - K.x) < cek && Math.abs(p.x - K.x) > .05) p.x += (K.x - p.x) * Math.min(1, dt * 9);
    if (dz < .9 && dz > -1.2 && Math.abs(p.x - K.x) < 1.05 && p.y > K.y - .5 && p.y < K.y + 1.9) { p.al = 1; K.boya++; K.olay.push(['damla', p]); if (!K.pat && ++K.dol >= PAT) { K.dol = 0; K.pat = 5; K.olay.push(['patla']); } } }
  for (const p of K.parca) { if (p.al) continue; if (p.s === null) { const q = K.sira.find(q => q.d > p.d - 7 && q.d < p.d + 7); if (q) p.d = q.d + 6.5; p.s = K.s; p.x = p.s * SERIT; } if (Math.abs(p.d - K.d) < 1.1 && Math.abs(p.x - K.x) < 1.3 && K.y < 1.8) { p.al = 1; if (K.can < K.enCan) K.can++; K.olay.push(['tamam']); } }
  if (K.sira.length && K.sira[0].d < K.d - 40) K.sira.shift(); while (K.damla.length && K.damla[0].d < K.d - 14) K.damla.shift(); if (K.parca.length && K.parca[0].d < K.d - 10) K.parca.shift();
}
// deneme oyuncusu: tepki = gecikme (sn), hata = kaçırma olasılığı
export function bot(K, h, rnd) {
  const v = K.v, q = K.sira.find(q => q.d > K.d + .5 && !q.gecti); if (!q || q.gor === 2) return; const t = (q.d - K.d) / v;
  if (!q.plan) { q.plan = q.dere ? { s: K.s, i: 'yukari' } : (() => { const s = [-1, 0, 1].filter(s => q.L[s + 1] !== 2).sort((a, b) => Math.abs(a - K.s) + (q.L[a + 1] ? .5 : 0) - Math.abs(b - K.s) - (q.L[b + 1] ? .5 : 0))[0]; return { s, i: { 1: 'yukari', 3: 'asagi' }[q.L[s + 1]] }; })(); q.kac = rnd() < h.hata; q.ge = .06 * h.titrek * (rnd() - .5) * 2; }
  if (q.kac) return; if (t < .72 && K.s !== q.plan.s && !(K.bb > K.t)) { yap(K, q.plan.s < K.s ? 'sol' : 'sag'); K.bb = K.t + .14; }
  if (q.plan.i && t < (q.plan.i === 'yukari' ? K.m.zip / G : .28) + q.ge && K.s === q.plan.s) { yap(K, q.plan.i); q.gor = 2; }
}
