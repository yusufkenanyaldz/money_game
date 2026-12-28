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
export const zorAyar = (z, sn) => Math.max(0, Math.min(8500, z + Math.max(-300, Math.min(500, (sn - 55) * 14))));
export function yeniKosu(m, tohum = 1, g = null, f = {}, zk = 0) {
  const sy = (v, d) => v === true ? d : +v || 0, en = g?.tip === 'tek' ? 1 : (m.can || 3) + sy(f.can, 1), dv = g?.tip === 'dev';
  return { m, g, zd: g ? g.zor : zk, bit: g && !dv ? g.hedef : 1e9, koru: f.koru || 1.5, pat0: dv ? g.pat || 26 + Math.min(40, g.i * 2) : (m.ozel === 'av' ? PAT / 2 : PAT), patE: m.ozel === 'av' ? 55 : 110, patSn: 5 + sy(f.patlama, 2) + (m.ozel === 'ejder' ? 3 : 0), gucT: 0, vurS: 0, gri: g?.tip === 'kac' ? -19 : null, dev: dv ? { can: g.canD || 3, en: g.canD || 3, d: 34, x: 0, hx: 0, vur: 0 } : null, kazandi: 0, r: mulb(tohum), d: 0, x: 0, s: 0, y: 0, vy: 0, kay: 0, bek: null, v: 9, can: en, enCan: en, boya: 0, dol: f.cubuk && !dv ? Math.floor((m.ozel === 'av' ? PAT / 2 : PAT) * sy(f.cubuk, .5)) : 0, pat: 0, dok: 0, sira: [], damla: [], kalp: [], kalpD: 130, f, uz: f.dyr?.[0] ? 1.5 : 1, tram: [], esya: [], esyD: 210, cat: [], ozN: 3, mik: 0, kan: 0, kalkan: f.dyr?.[3] && !dv ? 1 : 0, dost: 0, dostD: 260, seritT: -9, seritE: 0, son: 34, onceki: 1, ip: 0, t: 0, bitti: 0, kirik: 0, olay: [] };
}
// ---- yolun özel yerleri. Her biri kusursuz oynayınca geçilir; ek boyalar p.ek ile işaretlidir, yol hedeflerine sayılmaz
export const TRV = 15.5, KOPY = 6; // trambolin hızı, köprünün yarı boyu
const bo = (K, d, s, y, r, ek = 1) => K.damla.push({ d, s, x: s * SERIT, y, renk: Math.floor(r() * K.m.renk.length), al: 0, ek });
const kavis = (K, d, s, v, r, tip, ek = 1) => { for (let i = 0; i < 5; i++) { const q = (i - 2) * 1.6, t = q / v + K.m.zip / G; bo(K, d + q, s, tip === 1 ? Math.max(.55, .55 + K.m.zip * t - G / 2 * t * t) : tip === 3 ? .4 : .55, r, ek); } };
const OZEL = {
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
export const ESY = { mik: 8, kan: 4.5 };
function esyaAl(K, p, tip) { const v = Math.max(K.v, 14);
  if (tip === 'kut') { if (K.r() < .5) return esyaAl(K, p, ['mik', 'kal', 'kan'][Math.floor(K.r() * 3)]); const n = K.m.ozel === 'ez' ? 24 : 12; K.boya += n; if (!K.pat) K.dol = Math.min(Math.round(K.pat0) - 1, K.dol + n); K.olay.push(['esya', p, 'boya', n]); return; }
  if (tip === 'mik') K.mik = ESY.mik * K.uz; else if (tip === 'kal') K.kalkan = 1; else { const sn = ESY.kan * K.uz; K.kan = sn; K.kay = 0; K.bek = null; let s = K.s, n = 0; for (let q = v * .55; q < v * sn - 3; q += 1.7) { if (++n % 7 === 0) s = Math.max(-1, Math.min(1, s + (s ? -s : K.r() < .5 ? -1 : 1))); bo(K, K.d + q, s, 4, K.r); } K.damla.sort((a, b) => a.d - b.d); }
  K.olay.push(['esya', p, tip]); }
export function planla(K, ufuk) {
  while (K.son < Math.min(ufuk, K.bit - 20)) {
    const d = K.son, dz = d + K.zd, r = K.r, n = K.ip++; let L, dere = 0, yuv = null; const yn = K.g ? K.g.no * 75 : dz;
    if (!K.dev && yn > 140 && n - K.ozN > 3 && d + 95 < K.bit && r() < (yn > 3000 ? .2 : .36)) { const U = ['tr', yn > 330 && 'sal', yn > 480 && 'kop', yn > 600 && 'cat'].filter(Boolean); K.ozN = n; OZEL[U[Math.floor(r() * U.length)]](K, d, hizi(dz), aralik(dz), r); continue; }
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
    if (K.enCan > 1 && !K.dev && d > K.kalpD && r() < .3) { const s = Math.floor(r() * 3) - 1, kf = KALP * (K.f.dyr?.[1] ? .75 : 1); K.kalp.push({ d: d + v * aralik(dz) * .5, s, x: s * SERIT, al: 0 }); K.kalpD = d + (kf + r() * kf) * (yn > 5000 ? 1.8 : 1); }
    else if (!K.dev && yn > 100 && n > 5 && d > K.esyD && r() < .4) { const s = Math.floor(r() * 3) - 1; K.esya.push({ d: d + v * aralik(dz) * .5, s, x: s * SERIT, tip: ['kut', 'mik', 'kut', 'kal', 'kan'][Math.floor(r() * 5)], al: 0 }); K.esyD = d + (230 + r() * 230) * (yn > 3000 ? 2 : 1); }
    K.onceki = uy; K.son += v * aralik(dz) + (n < 4 && !(K.g ? K.g.no > 1 : K.zd > 250) ? 9 : 0) + r() * 3;
  }
}
export function yap(K, is) { // 'sol' 'sag' 'yukari' 'asagi'
  if (K.bitti) return;
  if (is === 'sol' || is === 'sag') { const n = Math.max(-1, Math.min(1, K.s + (is === 'sol' ? -1 : 1))); if (n === 0 && K.s && catta(K)) K.olay.push(['duvar']); else if (n !== K.s) { K.seritE = K.s; K.seritT = K.t; K.s = n; K.olay.push(['serit']); } }
  else if (K.kan > 0) return;
  else if (is === 'yukari') { if (K.y <= .02) { K.vy = K.m.zip; K.y = .03; K.kay = 0; K.bek = null; K.cz = 0; K.olay.push(['zip']); } else if (K.m.ozel === 'cift' && !K.cz) { K.cz = 1; K.vy = K.m.zip * .95; K.olay.push(['zip', 2]); } else K.bek = ['yukari', .22]; }
  else if (is === 'asagi') { if (K.y > .02) { K.vy = -17; K.bek = ['asagi', .5]; } else { K.kay = K.m.ozel === 'kabuk' ? .85 : K.m.ozel === 'kaygan' ? 1.25 : .62; K.olay.push(['kay']); } }
}
function carp(K, ne) {
  if (K.kalkan) { K.kalkan = 0; K.dok = K.koru; K.olay.push(['kalkanKir']); return; } if (K.dost > 0) { K.dost = 0; K.dok = K.koru; K.olay.push(['dostKir']); return; }
  K.can--; K.vurS++; K.dok = K.koru; K.v *= .62; K.dol = Math.max(0, K.dol - 8); K.olay.push(['carp', ne]);
  if (K.gri !== null) K.gri += 4.5;
  if (K.can <= 0) { K.bitti = 1; K.olay.push(['bitti']); return; }
}
export function adim(K, dt) {
  if (K.bitti) return; K.t += dt;
  const hv = hizi(K.d + K.zd) * (K.pat > 0 ? 1.35 : 1); K.v += (hv - K.v) * Math.min(1, dt * 1.8); const once = K.d; K.d += K.v * dt; planla(K, K.d + 130);
  const hx = K.s * SERIT, dx = hx - K.x, en = dt * (13 + K.v * .35) * 1.125; K.x += Math.max(-en, Math.min(en, dx * Math.min(1, dt * 16)));
  if (Math.abs(dx) < .01) K.x = hx;
  K.mik = Math.max(0, K.mik - dt); if (K.kan > 0) { K.kan -= dt; K.y += (3.5 - K.y) * Math.min(1, dt * 7); K.vy = 0; K.kay = 0; if (K.kan <= 0) { K.kan = 0; K.dok = Math.max(K.dok, 1.3); } }
  const ct = catta(K); if (ct && !K.s && K.d > ct.d0 - .5) { K.s = ct.e; }
  for (const p of K.tram) if (!p.al && !K.kan && K.d > p.d - 1.2 && once < p.d + 1.2 && K.y < .9 && Math.abs(K.x - p.s * SERIT) < 1.35) { p.al = 1; K.vy = TRV; K.y = Math.max(K.y, .05); K.kay = 0; K.bek = null; K.tr = 1; K.olay.push(['tram', p]); }
  if (K.f.dost && !K.kan && (!K.dev || K.g.buyuk) && K.d > K.dostD) { K.dostD = K.d + 420 + K.r() * 260; K.dost = 7; K.olay.push(['dost']); } if (K.dost > 0 && (K.dost -= dt) <= 0) K.dost = 0;
  if (K.y > 0 && !K.kan) { K.vy -= G * ((K.m.ozel === 'suz' || K.m.ozel === 'ejder') && !K.tr && K.vy < 1 && K.vy > -12 && !(K.bek && K.bek[0] === 'asagi') ? .36 : 1) * dt; K.y += K.vy * dt; if (K.y <= 0) { K.y = 0; K.vy = 0; K.tr = 0; K.olay.push(['in']); if (K.bek) { const b = K.bek[0]; K.bek = null; yap(K, b); } } }
  if (K.bek && (K.bek[1] -= dt) <= 0) K.bek = null;
  K.kay = Math.max(0, K.kay - dt); K.dok = Math.max(0, K.dok - dt); if (K.pat > 0 && (K.pat -= dt) <= 0) { K.pat = 0; K.dok = Math.max(K.dok, .9); }
  K.gucT = Math.max(0, K.gucT - dt);
  if (K.gri !== null) { K.gri = Math.max(K.gri + hizi(K.d + K.zd) * (K.t < 2 ? .75 : 1.045) * dt, K.d - 21); if (K.gri > K.d - .8) { K.bitti = 1; K.olay.push(['yuttu'], ['bitti']); return; } }
  if (K.dev) { const D = K.dev; D.vur = Math.max(0, D.vur - dt); const q = K.sira.find(q => q.d > K.d + D.d - 2); if (q) { const i = q.L.indexOf(2) >= 0 ? q.L.indexOf(2) : q.L.findIndex(t => t); D.hx = i >= 0 ? (i - 1) * SERIT : 0; } D.x += (D.hx - D.x) * Math.min(1, dt * 3.5); }
  if (K.d >= K.bit) { K.bitti = 1; K.kazandi = K.g.tip !== 'boya' || K.boya >= K.g.boya ? 1 : 0; K.olay.push([K.kazandi ? 'kazandi' : 'azboya'], ['bitti']); return; }
  for (const q of K.sira) if (q.yuv && !q.yuvT && q.d - K.d < K.v * 1.15) { const [a, b] = q.yuv; q.yuvT = K.t; if (q.L[a] === 2) { q.L[a] = 0; q.L[b] = 2; q.plan = null; K.olay.push(['yuvar', q.d, a, b]); } }
  for (const q of K.sira) if (q.kop && !q.kopT && q.d - KOPY - K.d < K.v * 1.2) { q.kopT = K.t; K.olay.push(['kopru', q]); }
  const ust = K.y + (K.kay > 0 ? .8 : 1.5);
  for (const q of K.sira) { if (q.d > K.d + 9) break; if (q.gecti || q.d - (q.kop ? KOPY : 0) > K.d + 3) continue;
    if (q.kop) { if (Math.abs(K.d - q.d) < KOPY - .3 && K.y < .05 && !K.pat && Math.abs(K.x - q.kop.s * SERIT) > 1.6) { if (K.dok <= 0 && !q.dus) carp(K, 'dere'); q.dus = 1; K.vy = 6.5; K.y = .1; if (K.bitti) return; } if (K.d > q.d + KOPY + 1) q.gecti = 1; continue; }
    if (q.sal) { if (Math.abs(K.d - q.d) < .7 && K.y < 1.9 && Math.abs(K.x - salX(q, K.t)) < 1.3) { if (K.pat > 0) { q.sal = null; K.kirik++; K.olay.push(['salKir', q.d, K.x]); } else if (K.dok <= 0) { carp(K, 'sal'); if (K.bitti) return; } } if (K.d > q.d + 2) q.gecti = 1; continue; }
    if (q.dere) { if (K.d > q.d - .95 && K.d < q.d + .95 && K.y < .12 && !K.pat) { if (K.dok <= 0) carp(K, 'dere'); K.vy = 7; K.y = .15; q.gecti = 1; } }
    else for (let i = 0; i < 3; i++) { const t = q.L[i]; if (!t || Math.abs(K.x - (i - 1) * SERIT) > 1.4) continue; if (K.d < q.d - DERIN[t] || once > q.d + DERIN[t]) continue; const [a, b] = BOY[t]; if (ust <= a || K.y >= b - .12) continue;
      const gc = t === 2 && K.m.ozel === 'guc' && !K.gucT; if (K.pat > 0 || gc || (t === 3 && K.m.ozel === 'boynuz') || (t === 1 && (K.m.ozel === 'ez' || K.kay > 0 && K.m.ozel === 'kabuk'))) { if (gc && !K.pat) K.gucT = 10; q.L[i] = 0; K.kirik++; K.olay.push(['kir', t, i, q.d]); continue; }
      if (K.dok > 0) continue; carp(K, t); q.L[i] = 0; K.olay.push(['kir', t, i, q.d]); if (K.bitti) return; break; }
    if (K.d > q.d + 2) { q.gecti = 1; if (K.m.ozel === 'suru' && K.t - K.seritT < .75 && q.L[K.seritE + 1] === 2 && !K.dok) { K.boya += 3; if (!K.pat) K.dol = Math.min(Math.round(K.pat0) - 1, K.dol + 3); K.v += 1; K.olay.push(['kilpayi']); } } }
  const cek = K.mik > 0 ? 6.5 : K.pat > 0 || K.dost > 0 ? 3.4 : K.m.ozel === 'cek' ? 2.6 : 0;
  for (const p of K.damla) { if (p.al || p.d > K.d + 5) continue; const dz = p.d - K.d;
    if (cek && dz < 4 && dz > -1 && Math.abs(p.x - K.x) < cek && Math.abs(p.x - K.x) > .05) p.x += (K.x - p.x) * Math.min(1, dt * 9);
    if (dz < .9 && dz > -1.2 && Math.abs(p.x - K.x) < 1.05 && (p.y > K.y - .5 || K.mik > 0) && p.y < K.y + 1.9) { p.al = 1; K.boya += K.kay > 0 && K.m.ozel === 'kaygan' ? 2 : 1; if (K.gri !== null) K.gri -= .13; K.olay.push(['damla', p]); if (!K.pat && ++K.dol >= Math.round(K.pat0)) { K.dol = 0; if (K.dev) { K.dev.can--; K.dev.vur = .8; K.olay.push(['devvur']); if (K.dev.can <= 0) { K.bitti = K.kazandi = 1; K.olay.push(['kazandi'], ['bitti']); return; } } else { K.pat = K.patSn; K.pat0 = Math.min(K.patE, K.pat0 * 1.3); K.olay.push(['patla']); } } } }
  for (const p of K.esya) if (!p.al && !K.kan && p.d < K.d + 1.1 && p.d > once - 1.1 && Math.abs(p.x - K.x) < 1.35 && K.y < 2.2) { p.al = 1; esyaAl(K, p, p.tip); }
  for (const p of K.kalp) if (!p.al && p.d < K.d + 1.1 && p.d > once - 1.1 && Math.abs(p.x - K.x) < 1.35 && K.y < 2) { p.al = 1; if (K.can < K.enCan) { K.can++; K.olay.push(['kalp', p]); } else K.olay.push(['bosKalp', p]); } // can doluyken alınan kalp boşa gider
  if (K.sira.length && K.sira[0].d < K.d - 40) K.sira.shift(); while (K.damla.length && K.damla[0].d < K.d - 14) K.damla.shift(); if (K.kalp.length && K.kalp[0].d < K.d - 10) K.kalp.shift(); for (const L of [K.tram, K.esya]) if (L.length && L[0].d < K.d - 10) L.shift(); if (K.cat.length && K.cat[0].d1 < K.d - 20) K.cat.shift();
}
// reklam izleyip sürdürme: koşu başına bir kez
export function sur(K) { if (K.devam || !K.bitti || K.kazandi) return false; K.devam = 1; K.bitti = 0; K.can = 1; K.dok = 2.5; K.v = 9; K.y = K.vy = 0; K.olay = []; if (K.gri !== null) K.gri = K.d - 19; return true; }
// deneme oyuncusu: tepki = gecikme (sn), hata = kaçırma olasılığı
export function bot(K, h, rnd) {
  if (K.kan > .4 || K.tr && K.vy > -4) return; const v = K.v, q = K.sira.find(q => q.d + (q.kop ? KOPY + .8 : 0) > K.d + .5 && !q.gecti); if (!q || q.gor === 2) return; const t = (q.d - (q.kop ? KOPY : 0) - K.d) / v; if (q.kop && !q.kopT) return; if (q.sal && t > .85) return;
  if (!q.plan) { q.plan = q.dere ? { s: K.s, i: 'yukari' } : q.kop ? { s: q.kop.s } : q.sal ? (x => ({ s: Math.abs(K.s * SERIT - x) > 1.9 ? K.s : x > 0 ? (x > 1.6 && K.s === 1 ? 0 : -1) : x < -1.6 && K.s === -1 ? 0 : 1 }))(salX(q, K.t + t)) : (() => { const s = [-1, 0, 1].filter(s => q.L[s + 1] !== 2 && !(q.orta && !s)).sort((a, b) => Math.abs(a - K.s) + (q.L[a + 1] ? .5 : 0) - Math.abs(b - K.s) - (q.L[b + 1] ? .5 : 0))[0]; return { s, i: { 1: 'yukari', 3: 'asagi' }[q.L[s + 1]] }; })(); q.kac = rnd() < h.hata * (v / 20) ** 2 / Math.min(1, aralik(K.d + K.zd)) * (q.yuv ? 1.6 : 1); q.ge = .06 * h.titrek * (rnd() - .5) * 2; }
  if (q.kac) return; if (t < .72 && K.s !== q.plan.s && !(K.bb > K.t) && !K.sira.some(w => w.d > K.d - 1.3 && w.d <= K.d + .5 && w.L[K.s + (q.plan.s < K.s ? 0 : 2)] === 2)) { yap(K, q.plan.s < K.s ? 'sol' : 'sag'); K.bb = K.t + .14; }
  if (K.y > .3 && !q.inis && q.plan.i && !K.sira.some(w => w !== q && w.d > K.d - 1.2 && w.d <= K.d + .6 && w.L.some(l => l)) && t < K.m.zip / G + .4) { q.inis = 1; yap(K, 'asagi'); }
  if (q.plan.i && t < (q.plan.i === 'yukari' ? K.m.zip / G : .28) + q.ge && K.s === q.plan.s) { yap(K, q.plan.i); q.gor = 2; }
}
