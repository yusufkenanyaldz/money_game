// Koşunun kuralları (çizimsiz, node'da da çalışır). İleri yön -z; d = gidilen metre.
export const SERIT = 2.7, G = 27, PAT = 40;
// hız hiç durulmaz, engellerin arası da mesafeyle kısalır: koşu eninde sonunda biter
export const hizi = d => 13 + 14 * (1 - Math.exp(-d / 550)) + d / 450, aralik = d => 1.32 - .6 * Math.min(1, d / 850) - .18 * Math.min(1, Math.max(0, d - 850) / 2200) - .08 * Math.min(1, Math.max(0, d - 3050) / 5000);
const mulb = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// engeller: 1 kütük (zıpla), 2 kaya (yana kaç), 3 dal (altından geç), dere: bütün yol (zıpla)
export const BOY = { 1: [0, .75], 2: [0, 2.05], 3: [1.15, 3.2] }, DERIN = { 1: .5, 2: .85, 3: .4 };
export const KALP = 330; // iki kalp arası en az bu kadar metre
// g: macera görevi (yoksa sonsuz koşu), f: bölge yapılarının faydaları { can, cubuk, patlama }
// sonsuz koşunun başlangıç zorluğu oyuncuya göre: hedef, koşunun bir dakika kadar sürmesi
export const zorAyar = (z, sn) => Math.max(0, Math.min(7000, z + Math.max(-300, Math.min(500, (sn - 55) * 14))));
export function yeniKosu(m, tohum = 1, g = null, f = {}, zk = 0) {
  const sy = (v, d) => v === true ? d : +v || 0, en = g?.tip === 'tek' ? 1 : (m.can || 3) + sy(f.can, 1), dv = g?.tip === 'dev';
  return { m, g, zd: g ? g.zor : zk, bit: g && !dv ? g.hedef : 1e9, koru: f.koru || 1.5, pat0: dv ? 26 + Math.min(40, g.i * 2) : (m.ozel === 'av' ? PAT / 2 : PAT), patE: m.ozel === 'av' ? 55 : 110, patSn: 5 + sy(f.patlama, 2) + (m.ozel === 'ejder' ? 3 : 0), gucT: 0, vurS: 0, gri: g?.tip === 'kac' ? -19 : null, dev: dv ? { can: 3, d: 34, x: 0, hx: 0, vur: 0 } : null, kazandi: 0, r: mulb(tohum), d: 0, x: 0, s: 0, y: 0, vy: 0, kay: 0, bek: null, v: 9, can: en, enCan: en, boya: 0, dol: f.cubuk && !dv ? Math.floor((m.ozel === 'av' ? PAT / 2 : PAT) * sy(f.cubuk, .5)) : 0, pat: 0, dok: 0, sira: [], damla: [], kalp: [], kalpD: 130, son: 34, onceki: 1, ip: 0, t: 0, bitti: 0, kirik: 0, olay: [] };
}
export function planla(K, ufuk) {
  while (K.son < Math.min(ufuk, K.bit - 20)) {
    const d = K.son, dz = d + K.zd, r = K.r, n = K.ip++; let L, dere = 0, yuv = null;
    if ((K.g ? K.g.no > 1 : K.zd > 250) && n < 4) L = [[0, 2, 0], [2, 0, 1], [3, 1, 2], [0, 2, 2]][n]; else if (n === 0) L = [0, 2, 0]; else if (n === 1) L = [1, 1, 1]; else if (n === 2) L = [3, 3, 3]; else if (n === 3) L = [2, 0, 2];
    else {
      const z = r(), zor = Math.min(1, dz / 700);
      // yuvarlanan kaya: açık duran şeridi son anda kapatır, kendi yerini boşaltır
      if (dz > 320 && !K.dev && r() < .1 + zor * .16) { const b = Math.floor(r() * 3), a = b === 1 ? (r() < .5 ? 0 : 2) : 1; L = [2, 2, 2]; L[b] = 0; if (r() < .4) L[3 - a - b] = 1; yuv = [a, b]; }
      else if (z < .13) L = [1, 1, 1]; else if (z < .24) { L = [0, 0, 0]; dere = 1; } else if (z < .36) L = [3, 3, 3];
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
    if (K.enCan > 1 && !K.dev && d > K.kalpD && r() < .3) { const s = Math.floor(r() * 3) - 1; K.kalp.push({ d: d + v * aralik(dz) * .5, s, x: s * SERIT, al: 0 }); K.kalpD = d + KALP + r() * KALP; }
    K.onceki = uy; K.son += v * aralik(dz) + (n < 4 && !(K.g ? K.g.no > 1 : K.zd > 250) ? 9 : 0) + r() * 3;
  }
}
export function yap(K, is) { // 'sol' 'sag' 'yukari' 'asagi'
  if (K.bitti) return;
  if (is === 'sol' || is === 'sag') { const n = Math.max(-1, Math.min(1, K.s + (is === 'sol' ? -1 : 1))); if (n !== K.s) { K.s = n; K.olay.push(['serit']); } }
  else if (is === 'yukari') { if (K.y <= .02) { K.vy = K.m.zip; K.y = .03; K.kay = 0; K.bek = null; K.cz = 0; K.olay.push(['zip']); } else if (K.m.ozel === 'cift' && !K.cz) { K.cz = 1; K.vy = K.m.zip * .95; K.olay.push(['zip', 2]); } else K.bek = ['yukari', .22]; }
  else if (is === 'asagi') { if (K.y > .02) { K.vy = -17; K.bek = ['asagi', .5]; } else { K.kay = K.m.ozel === 'kabuk' ? .85 : .62; K.olay.push(['kay']); } }
}
function carp(K, ne) {
  K.can--; K.vurS++; K.dok = K.koru; K.v *= .62; K.dol = Math.max(0, K.dol - 8); K.olay.push(['carp', ne]);
  if (K.gri !== null) K.gri += 4.5;
  if (K.can <= 0) { K.bitti = 1; K.olay.push(['bitti']); return; }
}
export function adim(K, dt) {
  if (K.bitti) return; K.t += dt;
  const hv = hizi(K.d + K.zd) * (K.pat > 0 ? 1.35 : 1); K.v += (hv - K.v) * Math.min(1, dt * 1.8); const once = K.d; K.d += K.v * dt; planla(K, K.d + 130);
  const hx = K.s * SERIT, dx = hx - K.x, en = dt * (13 + K.v * .35) * 1.125; K.x += Math.max(-en, Math.min(en, dx * Math.min(1, dt * 16)));
  if (Math.abs(dx) < .01) K.x = hx;
  if (K.y > 0) { K.vy -= G * ((K.m.ozel === 'suz' || K.m.ozel === 'ejder') && K.vy < 1 && K.vy > -12 && !(K.bek && K.bek[0] === 'asagi') ? .36 : 1) * dt; K.y += K.vy * dt; if (K.y <= 0) { K.y = 0; K.vy = 0; K.olay.push(['in']); if (K.bek) { const b = K.bek[0]; K.bek = null; yap(K, b); } } }
  if (K.bek && (K.bek[1] -= dt) <= 0) K.bek = null;
  K.kay = Math.max(0, K.kay - dt); K.dok = Math.max(0, K.dok - dt); if (K.pat > 0 && (K.pat -= dt) <= 0) { K.pat = 0; K.dok = Math.max(K.dok, .9); }
  K.gucT = Math.max(0, K.gucT - dt);
  if (K.gri !== null) { K.gri = Math.max(K.gri + hizi(K.d + K.zd) * (K.t < 2 ? .75 : 1.045) * dt, K.d - 21); if (K.gri > K.d - .8) { K.bitti = 1; K.olay.push(['yuttu'], ['bitti']); return; } }
  if (K.dev) { const D = K.dev; D.vur = Math.max(0, D.vur - dt); const q = K.sira.find(q => q.d > K.d + D.d - 2); if (q) { const i = q.L.indexOf(2) >= 0 ? q.L.indexOf(2) : q.L.findIndex(t => t); D.hx = i >= 0 ? (i - 1) * SERIT : 0; } D.x += (D.hx - D.x) * Math.min(1, dt * 3.5); }
  if (K.d >= K.bit) { K.bitti = 1; K.kazandi = K.g.tip !== 'boya' || K.boya >= K.g.boya ? 1 : 0; K.olay.push([K.kazandi ? 'kazandi' : 'azboya'], ['bitti']); return; }
  for (const q of K.sira) if (q.yuv && !q.yuvT && q.d - K.d < K.v * 1.15) { const [a, b] = q.yuv; q.yuvT = K.t; if (q.L[a] === 2) { q.L[a] = 0; q.L[b] = 2; q.plan = null; K.olay.push(['yuvar', q.d, a, b]); } }
  const ust = K.y + (K.kay > 0 ? .8 : 1.5);
  for (const q of K.sira) { if (q.d > K.d + 3) break; if (q.gecti) continue;
    if (q.dere) { if (K.d > q.d - .95 && K.d < q.d + .95 && K.y < .12 && !K.pat) { if (K.dok <= 0) carp(K, 'dere'); K.vy = 7; K.y = .15; q.gecti = 1; } }
    else for (let i = 0; i < 3; i++) { const t = q.L[i]; if (!t || Math.abs(K.x - (i - 1) * SERIT) > 1.4) continue; if (K.d < q.d - DERIN[t] || once > q.d + DERIN[t]) continue; const [a, b] = BOY[t]; if (ust <= a || K.y >= b - .12) continue;
      const gc = t === 2 && K.m.ozel === 'guc' && !K.gucT; if (K.pat > 0 || gc || (t === 3 && K.m.ozel === 'boynuz') || (t === 1 && K.kay > 0 && K.m.ozel === 'kabuk')) { if (gc && !K.pat) K.gucT = 10; q.L[i] = 0; K.kirik++; K.olay.push(['kir', t, i, q.d]); continue; }
      if (K.dok > 0) continue; carp(K, t); q.L[i] = 0; K.olay.push(['kir', t, i, q.d]); if (K.bitti) return; break; }
    if (K.d > q.d + 2) q.gecti = 1; }
  const cek = K.pat > 0 ? 3.4 : K.m.ozel === 'cek' ? 2.6 : 0;
  for (const p of K.damla) { if (p.al || p.d > K.d + 5) continue; const dz = p.d - K.d;
    if (cek && dz < 4 && dz > -1 && Math.abs(p.x - K.x) < cek && Math.abs(p.x - K.x) > .05) p.x += (K.x - p.x) * Math.min(1, dt * 9);
    if (dz < .9 && dz > -1.2 && Math.abs(p.x - K.x) < 1.05 && p.y > K.y - .5 && p.y < K.y + 1.9) { p.al = 1; K.boya++; if (K.gri !== null) K.gri -= .13; K.olay.push(['damla', p]); if (!K.pat && ++K.dol >= Math.round(K.pat0)) { K.dol = 0; if (K.dev) { K.dev.can--; K.dev.vur = .8; K.olay.push(['devvur']); if (K.dev.can <= 0) { K.bitti = K.kazandi = 1; K.olay.push(['kazandi'], ['bitti']); return; } } else { K.pat = K.patSn; K.pat0 = Math.min(K.patE, K.pat0 * 1.3); K.olay.push(['patla']); } } } }
  for (const p of K.kalp) if (!p.al && p.d < K.d + 1.1 && p.d > once - 1.1 && Math.abs(p.x - K.x) < 1.35 && K.y < 2) { p.al = 1; if (K.can < K.enCan) { K.can++; K.olay.push(['kalp', p]); } else K.olay.push(['bosKalp', p]); } // can doluyken alınan kalp boşa gider
  if (K.sira.length && K.sira[0].d < K.d - 40) K.sira.shift(); while (K.damla.length && K.damla[0].d < K.d - 14) K.damla.shift(); if (K.kalp.length && K.kalp[0].d < K.d - 10) K.kalp.shift();
}
// reklam izleyip sürdürme: koşu başına bir kez
export function sur(K) { if (K.devam || !K.bitti || K.kazandi) return false; K.devam = 1; K.bitti = 0; K.can = 1; K.dok = 2.5; K.v = 9; K.y = K.vy = 0; K.olay = []; if (K.gri !== null) K.gri = K.d - 19; return true; }
// deneme oyuncusu: tepki = gecikme (sn), hata = kaçırma olasılığı
export function bot(K, h, rnd) {
  const v = K.v, q = K.sira.find(q => q.d > K.d + .5 && !q.gecti); if (!q || q.gor === 2) return; const t = (q.d - K.d) / v;
  if (!q.plan) { q.plan = q.dere ? { s: K.s, i: 'yukari' } : (() => { const s = [-1, 0, 1].filter(s => q.L[s + 1] !== 2).sort((a, b) => Math.abs(a - K.s) + (q.L[a + 1] ? .5 : 0) - Math.abs(b - K.s) - (q.L[b + 1] ? .5 : 0))[0]; return { s, i: { 1: 'yukari', 3: 'asagi' }[q.L[s + 1]] }; })(); q.kac = rnd() < h.hata * (v / 20) ** 2 / Math.min(1, aralik(K.d + K.zd)) * (q.yuv ? 1.6 : 1); q.ge = .06 * h.titrek * (rnd() - .5) * 2; }
  if (q.kac) return; if (t < .72 && K.s !== q.plan.s && !(K.bb > K.t) && !K.sira.some(w => w.d > K.d - 1.3 && w.d <= K.d + .5 && w.L[K.s + (q.plan.s < K.s ? 0 : 2)] === 2)) { yap(K, q.plan.s < K.s ? 'sol' : 'sag'); K.bb = K.t + .14; }
  if (K.y > .3 && !q.inis && q.plan.i && t < K.m.zip / G + .4) { q.inis = 1; yap(K, 'asagi'); }
  if (q.plan.i && t < (q.plan.i === 'yukari' ? K.m.zip / G : .28) + q.ge && K.s === q.plan.s) { yap(K, q.plan.i); q.gor = 2; }
}
