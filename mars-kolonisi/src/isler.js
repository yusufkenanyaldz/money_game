// Üsteki küçük işler: bozulan makine onarılır, düşen göktaşı toplanır. Ceza yoktur: bozuk makine de çalışır, taş beklerken kaybolmaz.
// Kurallar burada (three'siz), sahne işi isKur'da. S.say: arB bozuk makinenin sırası+1, arT sonraki arızanın saati, arE/arK işleyen fayda ve bittiği sepet,
// gtV yerde taş var mı, gtX/gtZ yeri (+50), gtT sonraki taşın saati, onN/gtN sayaçlar
import { Mesh, MeshStandardMaterial, MeshBasicMaterial, IcosahedronGeometry, Group } from 'three';
import { kis } from './ortak.js';
export const ARIZA = [
  { b: 'yakit', ad: 'Yakıt Tesisi', ne: 'Vana sızdırıyor', tur: 'vana', et: 'pilin %15 fazla' },
  { b: 'motor', ad: 'Motor Atölyesi', ne: 'Dişli sıkıştı', tur: 'ibre', et: 'kazın %15 hızlı' },
  { b: 'govde', ad: 'Gövde Tersanesi', ne: 'Perçinler gevşedi', tur: 'ibre', et: 'sepetin 10 parça büyük' },
  { b: 'lab', ad: 'Laboratuvar', ne: 'Basınç düştü', tur: 'vana', et: 'madenin %15 değerli' },
  { b: 'rafineri', ad: 'Rafineri', ne: 'Boru tıkandı', tur: 'vana', et: 'pilin %15 fazla' }];
export const ARA_A = 300, ARA_G = 200, KAC = 3; // iki arıza ve iki göktaşı arası (sn), onarımın vuruş sayısı
export const arizaVar = S => { const a = ARIZA[(S.say.arB || 0) - 1]; return a && S.sv[a.b] ? a : null; };
// yeni arıza: kurulu makinelerden, bir öncekinden başka
export function arizaSec(S, r = Math.random()) { if (arizaVar(S) || S.kazi < 4 || S.sure < (S.say.arT || 0)) return null; const L = ARIZA.map((a, i) => i + 1).filter(i => S.sv[ARIZA[i - 1].b] && i !== S.say.arS), n = L.length ? L[Math.min(L.length - 1, r * L.length | 0)] : 0; if (!n) return null; S.say.arB = n; return ARIZA[n - 1]; }
export function onarildi(S) { const a = arizaVar(S); if (!a) return null; S.say.arS = S.say.arE = S.say.arB; S.say.arK = S.kazi + 1; S.say.arB = 0; S.say.arT = S.sure + ARA_A; S.say.onN = (S.say.onN || 0) + 1; return a; }
export const fayda = S => S.kazi < (S.say.arK || 0) ? ARIZA[(S.say.arE || 0) - 1]?.b : '';
export function isEtki(S, et) { const f = fayda(S); if (f === 'yakit' || f === 'rafineri') et.pk *= 1.15; else if (f === 'motor') et.hiz *= 1.15; else if (f === 'govde') et.sp += 10; else if (f === 'lab') et.ver = et.ver.map(v => v * 1.15); }
// ödül: dakikalık gelirin payı, yeni başlayanda bile boş değil
export const odul = (S, gel, dk, kr) => { const t = 1.8 ** S.nesil; return [0, 1, 2, 3].map(i => i < 3 ? Math.round(Math.max(i ? gel[i] ? 4 * t : 0 : 14 * t, Math.min(gel[i], 1e12) * dk)) : Math.round(Math.max(kr * t, gel[3] * dk))); };
// onarım göstergesi. ibre: gidip gelir, yeşildeyken vur. vana: basılı tut, dolunca yeşilde bırak. Iskalamak bir şey götürmez.
export function onarimKur(tur, r = Math.random) {
  const o = { tur, n: 0, v: 0, y: 0, gen: .2, yer: 0, bas: 0, isk: 0, t: 0, ara: 0, yeni() { o.gen = .24 - o.n * .035; o.yer = tur === 'vana' ? .5 + r() * (.44 - o.gen) : .12 + r() * (.76 - o.gen); if (tur === 'vana') o.v = 0; },
    adim(dt) { o.t += dt; if (o.ara > 0) { o.ara -= dt; return ''; } if (tur === 'ibre') { o.y += dt * (.62 + o.n * .12); const u = o.y % 2; o.v = u < 1 ? u : 2 - u; return ''; } if (o.bas) { o.v += dt * (.5 + o.n * .1); if (o.v >= 1) { o.v = 1; return o.dene(); } } else o.v = Math.max(0, o.v - dt * 1.6); return ''; },
    basla() { if (o.ara > 0) return ''; if (tur === 'ibre') return o.dene(); o.bas = 1; return ''; },
    birak() { if (!o.bas) return ''; return o.v < .12 ? (o.bas = 0, '') : o.dene(); },
    dene() { o.bas = 0; const tm = o.v >= o.yer - .015 && o.v <= o.yer + o.gen + .015; o.ara = .28; if (!tm) { o.isk++; if (tur === 'vana') o.v = 0; return 'iska'; } o.n++; if (o.n >= KAC) return 'bitti'; o.yeni(); return 'tamam'; } };
  o.yeni(); return o; }
// göktaşının düşeceği yer: astronotun yürüyerek varabildiği, işlerin önünü kapatmayan boş zemin
export function tasYeri(gz, isler, r = Math.random) {
  const A = .8, bos = new Map(), F = [[0, 0]], ok = (x, z) => !gz.cak(x, z, .35) && Math.hypot(x, z + 2) < 26; while (F.length) { const [i, j] = F.pop(), k = i + ',' + j; if (bos.has(k)) continue; const x = gz.x + i * A, z = gz.z + j * A; if ((i || j) && !ok(x, z)) continue; bos.set(k, [x, z]); if (Math.abs(i) < 22 && Math.abs(j) < 22) F.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); }
  const fx = -Math.sin(gz.ya), fz = -Math.cos(gz.ya), L = [...bos.values()].filter(([x, z]) => { const u = Math.hypot(x - gz.x, z - gz.z); return u > 5 && u < 17 && !gz.cak(x, z, 1.1) && isler.every(q => Math.hypot(x - q[1], z - q[2]) > q[3] + 2.4); }); if (!L.length) return null;
  const on = L.filter(([x, z]) => { const u = Math.hypot(x - gz.x, z - gz.z); return ((x - gz.x) * fx + (z - gz.z) * fz) / u > .82; }), K = on.length > 3 ? on : L; return K[Math.min(K.length - 1, r() * K.length | 0)]; }
export function isKur(sc, par, yuk) {
  const g = new IcosahedronGeometry(.27, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(x * 19 + y * 7) * .11 + Math.sin(z * 23 - x * 11) * .1; p.setXYZ(i, x * k * 1.15, y * k * .82, z * k); } g.computeVertexNormals();
  const G = new Group(), tm = new MeshStandardMaterial({ color: '#33241f', roughness: .78, metalness: .35, emissive: '#ff4a12', emissiveIntensity: 0, flatShading: true }), tas = new Mesh(g, tm), oz = new Mesh(new IcosahedronGeometry(.085, 0), new MeshBasicMaterial({ color: '#8ff2c4' })); oz.position.set(.13, .16, .13); tas.castShadow = true; G.add(tas, oz); G.visible = false; G.userData.yumusak = true; sc.add(G);
  let ar = null, dus = null, sic = 0, al = 0, T = 0, dx = 0, dz = 0; const S = { x: 0, z: 0, y: 0 };
  return { tas: G, get dusuyor() { return !!dus; }, get ar() { return ar; }, get sicak() { return sic; }, get al() { return al; }, S,
    ariza(x, z, r, h) { ar = x === null ? null : { x, z, r, h }; }, koy(x, z) { if (x === null) { G.visible = false; dus = null; return; } S.x = x; S.z = z; S.y = yuk(x, z); G.position.set(x, S.y + .12, z); G.scale.setScalar(1); G.rotation.set(.3, x * 3, .2); G.visible = true; al = 0; },
    dusur(x, z, vur, gz) { /* baktığın yönün göğünden gelir */ const yn = Math.random() < .5 ? 9 : -9; dx = gz.x - x - Math.sin(gz.ya) * 84 + Math.cos(gz.ya) * yn; dz = gz.z - z - Math.cos(gz.ya) * 84 - Math.sin(gz.ya) * yn; S.x = x; S.z = z; S.y = yuk(x, z); dus = { t: 0, vur }; G.visible = false; }, topla() { al = .0001; }, kivilcim(x, y, z, n = 10, iyi = 1) { for (let i = 0; i < n; i++) par.zer({ x, y, z, vx: (Math.random() - .5) * 3.4, vy: 1 + Math.random() * 2.4, vz: (Math.random() - .5) * 3.4, s: 1.2, b: .1, bb: .03, om: .35 + Math.random() * .4, rk: iyi ? [1, .82, .4] : [1, .38, .16], a: 1 }); },
    adim(dt, gz) { T += dt;
      if (ar) { if (Math.random() < dt * 9) par.zer({ x: ar.x + (Math.random() - .5) * .8, y: ar.h, z: ar.z + (Math.random() - .5) * .8, vx: .5, vy: 1.7, b: .7, bb: 3.4, om: 3.6, rk: [.17, .15, .14], a: .5, tur: 1 }); const kr = Math.sin(T * 5) > 0 ? 1 : .15; par.ekle(ar.x, ar.h + .2, ar.z, 1.1, 1, .2, .1, .8 * kr); if (gz?.acik) { const a = gz.x - ar.x, b = gz.z - ar.z, u = Math.hypot(a, b) || 1, x = ar.x + a / u * (ar.r - .25), z = ar.z + b / u * (ar.r - .25); if (Math.random() < dt * 1.6) this.kivilcim(x, 1.1, z, 6); par.ekle(x, 1.1, z, .9, 1, .5, .2, .5 * kr); } }
      if (dus) { dus.t += dt / 1.9; const u = Math.min(1, dus.t), k = 1 - u, x = S.x + k * dx, y = S.y + k * 31, z = S.z + k * dz; for (let i = 0; i < 9; i++) { const q = i * .014; par.ekle(x + q * dx, y + q * 31, z + q * dz, (2.6 + k * 3.4) * (1 - i * .085), 1, .66 - i * .05, .3 - i * .03, .95 - i * .1); } if (u >= 1) { const f = dus.vur; dus = null; this.koy(S.x, S.z); sic = 1; for (let i = 0; i < 26; i++) { const a = Math.random() * 6.283, h = 1.4 + Math.random() * 3.2; par.zer({ x: S.x, y: S.y + .15, z: S.z, vx: Math.cos(a) * h, vy: 1 + Math.random() * 3.4, vz: Math.sin(a) * h, s: 1.5, b: .4, bb: 1.9, om: 1.7, rk: [.5, .31, .2], a: .5, tur: 1 }); } this.kivilcim(S.x, S.y + .3, S.z, 24); f?.(); } }
      if (al) { al = Math.min(1, al + dt * 2.1); if (gz) { const e = al * al * (3 - 2 * al); G.position.set(S.x + (gz.x - S.x) * e, S.y + .12 + Math.sin(e * 2.6) * 1.15, S.z + (gz.z - S.z) * e); G.scale.setScalar(1 - e * .75); } if (al >= 1) { G.visible = false; al = 0; } }
      if (G.visible) { sic = Math.max(0, sic - dt / 9); tm.emissiveIntensity = .12 + sic * 2.2; const n = .5 + .5 * Math.sin(T * 2.6), uz = gz?.acik ? kis((Math.hypot(gz.x - S.x, gz.z - S.z) - .9) / 1.4, 0, 1) : 1; par.ekle(G.position.x + .1, G.position.y + .2, G.position.z + .1, .9 + n * .5, .45, 1, .72, .5 * uz); if (sic > .05) par.ekle(G.position.x, G.position.y, G.position.z, 1.8, 1, .4, .1, sic * .7 * uz); if (Math.random() < dt * (2 + sic * 8)) par.zer({ x: S.x, y: S.y + .3, z: S.z, vy: .8, vx: .25, b: .15, bb: .9, om: 2, rk: [.6, .52, .46], a: .26, tur: 1 }); } } }; }
