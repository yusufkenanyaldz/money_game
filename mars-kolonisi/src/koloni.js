// Gezegenler arası bağ: her gezegen kendi üssünü, madenini ve kasasını saklar. S etkin olandır, ötekiler S.dny içinde park eder.
// Veyra (n = 0) ana şehirdir. Oyuncu başka yerdeyken koloniler yarı hızda çalışır ve madeni ana şehrin kasasına yollar.
export const ALAN = ['m', 'sv', 'hz', 'md', 'ky', 'ak', 'depo', 'hava', 'varis', 'rekor', 'enD', 'kazi', 'ucus', 'son'], SALAN = ['mah', 'uzk', 'kulK', 'hrsK', 'slnK', 'satK', 'arB', 'arE', 'arK', 'gtV', 'gtX', 'gtZ'], HIZ = .5, UST = 9e8;
const kop = v => v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v;
export const enUzak = S => Math.max(S.nesil, ...S.dny.map(d => d.n));
// kapının ardında yeni bir gezegen var mı: en uzaktaki dünyanın kapısına ulaşılmış olmalı
export const yeniVar = S => { const n = enUzak(S); return !!(n === S.nesil ? S.son : S.dny.find(d => d.n === n).son); };
export function parkEt(S, gel) { const d = { n: S.nesil, say: {}, gel: gel.map(v => Math.max(0, +v || 0)), ham: [0, 0, 0, 0], bir: [0, 0, 0, 0] }; for (const a of ALAN) d[a] = kop(S[a]); for (const a of SALAN) d.say[a] = S.say[a] || 0; return d; }
// etkin dünyayı bırakıp n'e geçer. bos: yeni gezegenin başlangıcı. Ortak olan her şey (kalıntı, kristal parça, usta, izler, elçiler) S'te kalır
export function gec(S, n, gel, bos) { if (n === S.nesil) return S; const p = parkEt(S, gel), v = S.dny.find(d => d.n === n), al = v || { ...bos, kazi: 9, ucus: 9, say: {} }, Y = { ...S, nesil: n, dny: [...S.dny.filter(d => d.n !== n), p].sort((a, b) => a.n - b.n), say: { ...S.say } }; for (const a of ALAN) Y[a] = kop(al[a]); for (const a of SALAN) Y.say[a] = al.say[a] || 0; return Y; }
// dk dakikada park eden dünyaların kazancı. Koloninin madeni ana şehre, ana şehrinki kendi kasasına
export function gonder(S, dk) { if (!S.dny.length || !(dk > 0)) return [0, 0, 0, 0]; const ana = S.nesil ? S.dny.find(d => d.n === 0) : null, L = [0, 0, 0, 0]; for (const d of S.dny) for (let i = 0; i < 4; i++) { d.ham[i] += d.gel[i] * dk * HIZ; const v = Math.floor(d.ham[i]); if (!v) continue; d.ham[i] -= v; if (S.nesil && ana) { ana.m[i] += v; ana.bir[i] += v; } else { S.m[i] += v; L[i] += v; } } return L; }
export const akis = S => S.dny.filter(d => d.n).reduce((a, d) => a.map((v, i) => v + d.gel[i] * HIZ), [0, 0, 0, 0]);
// eski kayıtlarda geçilen gezegen silinmişti: yedeği yoksa binaları son hâline yakın kurulur, madeni yeniden açılır
export const onar = (n, bos) => ({ n, ...Object.fromEntries(ALAN.map(a => [a, kop(bos[a])])), sv: { yakit: 6, motor: 6, govde: 6, lab: 5, rampa: 4, koloni: 5, rafineri: 3, zirh: 3 }, varis: 7, rekor: 6600, kazi: 9, ucus: 9, son: 1, say: Object.fromEntries(SALAN.map(a => [a, 0])), gel: [20, 20, 9, 3].map(v => v * 1.5 ** n), ham: [0, 0, 0, 0], bir: [0, 0, 0, 0] });
// S kaydından yalnız n dünyasının alanlarını çıkarır (yedekten geri getirirken)
export const cikar = (S, n, gel) => S.nesil === n ? parkEt(S, gel) : S.dny.find(d => d.n === n);
