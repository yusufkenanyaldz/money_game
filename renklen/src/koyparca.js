// Köy yapılarının küpleri: her seviyenin parçasını oyuncu elle boyar. Parça no: 1 kuyunun kendisi, 2-9 yapıya eklenenler, 10-25 havada dönen küpler
import { YAPI, hazirla } from './modeller.js'; import { KUYU } from './koykural.js';
const A = Math.abs, hs = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const kutu = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = typeof f === 'function' ? f(x, y, z) : f; if (c) L.push([x, y, z, c]); } return L; };
const CIC = ['#d9622b', '#e8a92c', '#c22f2b', '#4f9a3e', '#2f6fb0', '#d2608e', '#7a4aa8', '#3fa39a'];
const kuyuM = { ad: 'Boya kuyusu', yapi: 1, ya: 'Boya kuyusunu', guc: 'Sen yokken de boya biriktirir', renk: ['#8f887c', '#6b655c', '#6b4530', '#a8402a', '#e8892c', '#c25a3c', '#aba394'], goz: [], parca: { govde: { pivot: [0, 0, 0], vox: [
  ...kutu(-3, 3, 0, 3, -3, 3, (x, y, z) => { const h = Math.hypot(x, z); return h > 3.4 ? 0 : h < 2.3 ? (y === 2 ? 5 : 0) : y === 3 || y === 0 ? 2 : y === 1 ? 7 : 1; }), ...[-3, 3].flatMap(x => kutu(x, x, 4, 8, 0, 0, 3)), ...kutu(-3, 3, 8, 8, 0, 0, 3), ...kutu(-4, 4, 9, 12, -3, 3, (x, y, z) => { const u = 3 - (y - 9) - A(z); return u < 0 || u > 1 ? 0 : y % 2 ? 4 : 6; }), ...kutu(0, 0, 5, 7, 0, 0, 3)] } } };
const bas = i => i === KUYU ? kuyuM : YAPI[i];
// yapının asıl küpleri: [x, y, z, renk no, döner parça mı]
const temel = i => i === KUYU ? kuyuM.parca.govde.vox.map(q => [...q, 0]) : YAPI[i].kup.map(q => [q.x, q.y, q.z, q.c, YAPI[i].adlar[q.p] === YAPI[i].donen ? 1 : 0]);
export const olcu = i => { const L = temel(i).filter(q => !q[4]), en = k => L.reduce((t, q) => Math.max(t, A(q[k])), 0); return { ex: en(0), ez: en(2), ust: L.reduce((t, q) => Math.max(t, q[1]), 0) }; };
export const partNo = s => s < 10 ? s : 10 + (s - 10) % 16;
export const kupVox = () => kutu(-2, 2, -2, 2, -2, 2, (x, y, z) => { const n = (A(x) === 2) + (A(y) === 2) + (A(z) === 2); return !n ? 0 : n > 2 ? 4 : n > 1 ? 1 : A(x) + A(y) + A(z) === 2 ? 3 : A(y) === 2 ? 5 : 2; });
// bir parçanın küpleri ve ilk renkleri. s: parça no
// kullanılmayan renk numarası listeden düşer, numaralar 1'den art arda kalır
const pB = new Map(); export function parca(i, s) { const k = i + '/' + s; if (!pB.has(k)) { const h = ham(i, s), v = h.renk.map((_, c) => h.vox.some(q => q[3] === c + 1)), y = v.map((_, c) => v.slice(0, c + 1).filter(Boolean).length); pB.set(k, { ...h, renk: h.renk.filter((_, c) => v[c]), vox: h.vox.map(q => [q[0], q[1], q[2], y[q[3] - 1], ...q.slice(4)]) }); } return pB.get(k); }
function ham(i, s) {
  const { ex, ez, ust } = olcu(i), X = ex + 2, Z = ez + 2, kp = i === 2, ac = x => kp && A(x) < 8, R = bas(i).renk, kose = [[-X + 1, -Z], [X - 1, -Z], [-X + 1, Z], [X - 1, Z]];
  if (s === 1) return { renk: kuyuM.renk, vox: temel(KUYU) };
  if (s === 2) return { renk: ['#8f887c', '#6f685f', '#b9b0a2', '#7d8a6a', '#57514a', '#c0955c'], vox: [...kutu(-X, X, -2, -1, -Z, Z, (x, y, z) => ac(x) || (A(x) === X && A(z) === Z) ? 0 : A(x) === X || A(z) === Z ? (y === -2 ? 5 : A(x) > X - 2 && A(z) > Z - 2 ? 4 : 2) : ((x + 40 >> 1) + (z + 40 >> 1)) % 2 ? 3 : 1), ...(kp ? [] : kutu(-2, 2, -2, -2, -Z - 2, -Z - 1, 6))] };
  if (s === 3) return { renk: ['#55413a', '#ffc964', '#8a6a3c', '#261e1d', '#ffe7ad'], vox: kose.flatMap(([a, b]) => [...kutu(a, a, 0, 4, b, b, (p, y) => y < 2 ? 4 : 1), ...kutu(a - 1, a + 1, 5, 6, b - 1, b + 1, (p, y, q) => p !== a && q !== b ? 0 : y === 5 ? 5 : 2), [a, 7, b, 3], [a, 8, b, 3]]) };
  if (s === 4) { const L = []; const dik = (x, z, n) => { L.push([x, 0, z, n % 3 ? 1 : 7]); if (n % 2) { const c = [2, 3, 4, 5, 6][(n >> 1) % 5]; L.push([x, 1, z, c], [x, 2, z, c]); } }; for (let x = -X + 3, n = 0; x <= X - 3; x++) if (kp ? A(x) > 8 : 1) { if (kp || A(x) > 2) dik(x, -Z, ++n); if (!kp || x) dik(x, Z, n + 3); } if (!kp) for (let z = -Z + 3, n = 1; z <= Z - 5; z++) { dik(-X, z, ++n); dik(X, z, n + 1); } return { renk: ['#4f7f36', CIC[2], CIC[1], CIC[5], CIC[6], '#f4f0e0', '#7fa84a'], vox: L }; }
  if (s === 5) { const h = Math.round(ust * .72) + 3, z = Z - (kp ? 1 : 3); return { renk: ['#5b4030', i === 3 ? '#3d6f95' : R[i === KUYU ? 3 : 1], i === 0 ? '#6f93b0' : R[i === KUYU ? 4 : 3], '#e7b43c', '#3d2a20', '#f1e2c8'], vox: [-1, 1].flatMap(a => { const x = a * (X - 1) + a; return [...kutu(x, x, -2, h, z, z, (p, y) => y === h ? 4 : y < 1 ? 5 : 1), ...kutu(1, 4, h - 3, h - 1, z, z, (q, y) => q === 4 && y === h - 2 ? 0 : y === h - 2 ? 6 : q % 2 ? 2 : 3).map(q => [x + a * q[0], q[1], q[2], q[3]])]; }) }; }
  if (s === 6) return { renk: ['#8a5a38', '#4a4650', '#e8892c', '#2f6fb0', '#c22f2b', '#4f9a3e', '#a87448'], vox: [-1, 1].flatMap(a => [0, 1].filter(j => !kp || !j).flatMap(j => { const x = a * (X - 1 + (kp ? 0 : 0) - j * 0), z = -Z - 3 - j * 4; return kutu(-1, 1, -2, 1, -1, 1, (p, y, q) => y === 1 ? (p && q ? 2 : 3 + j * 2 + (a > 0 ? 1 : 0)) : y === -1 && (p || q) ? 2 : (p + q) % 2 ? 7 : 1).map(q => [q[0] + x, q[1] - (j ? 0 : 0), q[2] + z, q[3]]); })) };
  if (s === 7) return { renk: ['#e7b43c', '#ffe08a', '#b8442f', '#c98f24'], vox: kutu(-X, X, -1, -1, -Z, Z, (x, y, z) => ac(x) || (A(x) === X && A(z) === Z) ? 0 : A(x) === X || A(z) === Z ? (A(x) >= X - 1 && A(z) >= Z - 1 ? 4 : (A(x) + A(z)) % 6 === 0 ? 3 : (A(x) + A(z)) % 2 ? 1 : 2) : 0) };
  if (s === 8) { const t = kp || i === KUYU ? [0, 0, 0] : temel(i).filter(q => !q[4] && q[1] === ust)[0]; return { renk: ['#e7b43c', '#ffe08a', '#a8742a', '#c98f24'], vox: [[t[0], ust + 1, t[2], 3], ...kutu(-2, 2, 0, 4, -2, 2, (x, y, z) => { const n = A(x) + A(y - 2) + A(z); return n > 2 ? 0 : A(x) === 2 || A(z) === 2 || A(y - 2) === 2 || n < 2 ? 2 : y === 2 ? 4 : 1; }).map(q => [q[0] + t[0], q[1] + ust + 2, q[2] + t[2], q[3]])] }; }
  if (s === 9) return { renk: ['#8f887c', '#8e3a4c', '#ffcf73', '#6b655c', '#b05469', '#d3961f', '#b1a99a'], vox: [-1, 1].flatMap(a => { const x = a * (X - 2), z = Z + 4; return [...kutu(-1, 1, -2, 6, -1, 1, (p, y, q) => !p && !q && y > -2 && y < 6 ? 0 : y === 4 && !(p && q) ? 3 : y < 0 ? 4 : y % 2 ? 7 : 1), ...kutu(-2, 2, 7, 9, -2, 2, (p, y, q) => Math.max(A(p), A(q)) > 9 - y ? 0 : y === 9 ? 6 : y === 8 ? 5 : 2)].map(q => [q[0] + x, q[1], q[2] + z, q[3]]); }) };
  const j = s - 10; return { renk: [CIC[j % 8], CIC[(j + 3) % 8], '#f1e2c8', [j % 8, (j + 3) % 8, (j + 5) % 8].includes(1) ? '#a8a4ad' : '#e7b43c', CIC[(j + 5) % 8]], vox: kupVox() };
}
const an = q => q[0] + ',' + q[1] + ',' + q[2];
// s. seviyedeki yapının küpleri, gerçek renkleriyle: { L: gövde, D: döner parça }. rk(no) parçanın renkleri, br yapının renkleri. bek: alınmış ama boyanmamış parça no (gri durur)
export function yapiVox(i, s, br, rk, bek = 0) {
  const M = new Map(), D = []; for (const [x, y, z, c, d] of temel(i)) if (d) D.push([x, y, z, br[c - 1]]); else M.set(x + ',' + y + ',' + z, [x, y, z, br[c - 1]]);
  const ek = (n, renk) => { for (const [x, y, z, c] of parca(i, n).vox) { const k = x + ',' + y + ',' + z; if (n === 7 || !M.has(k)) M.set(k, [x, y, z, renk[c - 1]]); } };
  for (let n = 2; n <= Math.min(9, s); n++) ek(n, rk(n)); if (bek > 1 && bek < 10) ek(bek, ['#9b979b', '#87838a', '#aaa6aa', '#918d93', '#7f7b82', '#a39fa3', '#b3afb3', '#8c888e']); return { L: [...M.values()], D };
}
// boyanacak model: eski küpler boyalı durur, yalnız yeni parça numaralıdır. s: bitince olunacak seviye
const bel = new Map();
export function parcaModel(i, s, br, rk) {
  const no = partNo(s), P = parca(i, no), anahtar = i + '/' + s + '/' + br.join() + (s > 9 ? '' : [2, 3, 4, 5, 6, 7, 8].map(n => n < s ? rk(n).join() : '').join()); if (bel.has(anahtar)) return bel.get(anahtar); bel.clear();
  const b = bas(i), ortak = { ad: b.ad, yapi: 1, goz: [], renk: P.renk, no, sv: s }; let m;
  if (no === 1 || no > 9) { const D = new Set(P.vox.map(an)); m = hazirla({ ...ortak, parca: { govde: { pivot: [0, 0, 0], vox: P.vox.map(q => q.slice(0, 4)) } } }, q => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, c]) => !D.has([q.x + a, q.y + b, q.z + c].join()))); }
  else { const { L, D } = yapiVox(i, s - 1, br, rk), n = P.renk.length, eski = [], cn = h => { let k = eski.indexOf(h); if (k < 0) k = eski.push(h) - 1; return n + 1 + k; }, dolu = new Set(L.map(an)), yeni = P.vox.filter(q => no === 7 || !dolu.has(an(q))), yk = new Set(yeni.map(an));
    m = { ...ortak, parca: { govde: { pivot: [0, 0, 0], vox: [...yeni, ...L.filter(q => !yk.has(an(q))).map(q => [q[0], q[1], q[2], cn(q[3])])] } } }; if (D.length) { m.donen = b.donen; m.parca[b.donen] = { pivot: b.parca[b.donen].pivot, vox: D.map(q => [q[0], q[1], q[2], cn(q[3])]) }; }
    const ust = new Set(yeni.map(an)); L.forEach(q => ust.add(an(q))); D.forEach(q => ust.add(an(q))); const acikYuz = q => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, c]) => !ust.has([q.x + a, q.y + b, q.z + c].join())); // dört yanı kapalı küp istenmez
    m = hazirla(m, q => q.c <= n && acikYuz(q) && !(no === 2 && ust.has(q.x + ',' + (q.y + 1) + ',' + q.z) && !(q.y === -2 && !ust.has([q.x + 1, -2, q.z].join()) | !ust.has([q.x - 1, -2, q.z].join()) | !ust.has([q.x, -2, q.z + 1].join()) | !ust.has([q.x, -2, q.z - 1].join())))); // terasın altı ve yapının bastığı yer boyatılmaz
     m.eski = eski; m.yeniN = n; }
  bel.set(anahtar, m); return m;
}
