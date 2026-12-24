// Kayıt: sürüm, göç zinciri, dışa/içe aktarma kodu
export const ANAHTAR = 'mars-kolonisi-1', SURUM = 5, BINALAR = ['yakit', 'motor', 'govde', 'lab', 'rampa', 'koloni', 'rafineri', 'zirh'], USTU = { rampa: 4, rafineri: 6, zirh: 6 };
export const bos = () => ({ v: SURUM, m: [0, 0, 0, 0], sv: { yakit: 0, motor: 0, govde: 0, lab: 0, rampa: 0, koloni: 0, rafineri: 0, zirh: 0 }, nesil: 0, hava: 0, hz: [0, 0], mat: [0, 0, 0, 0], md: '', kal: Array(12).fill(0), gor: [], say: {}, depo: 0, sonT: Date.now(), varis: 0, rekor: 0, enD: 0, kazi: 0, ucus: 0, sure: 0, ses: 1, son: 0 });
// GOC[n]: n. sürümü n+1'e taşır. Şema değişince SURUM'u artır, buraya adım ve teste örnek ekle.
const GOC = { 1: k => ({ ...bos(), ...k, sv: { ...bos().sv, ...k.sv }, v: 2 }), 2: k => ({ ...bos(), ...k, sv: { ...bos().sv, ...k.sv }, v: 3 }), 3: k => ({ ...bos(), ...k, v: 4 }), 4: k => ({ ...bos(), ...k, md: '', v: 5 }) };
const sayi = (x, us = 1e15) => typeof x === 'number' && isFinite(x) ? Math.max(0, Math.min(us, x)) : 0;
export function ac(ham) {
  if (!ham || typeof ham !== 'object' || !ham.sv || !Array.isArray(ham.m)) return null; let k = ham, v = k.v || 1; if (v > SURUM) return null; while (v < SURUM) { k = GOC[v](k); v++; }
  const b = bos(), s = { ...b }; for (const a of ['depo', 'varis', 'rekor', 'enD', 'kazi', 'ucus', 'sure', 'ses', 'son', 'nesil', 'hava', 'sonT']) s[a] = sayi(k[a]); s.varis = Math.min(7, Math.floor(s.varis)); s.nesil = Math.min(99, Math.floor(s.nesil)); s.sonT = Math.min(Date.now(), s.sonT || Date.now());
  s.m = b.m.map((_, i) => sayi(k.m[i])); for (const a of BINALAR) s.sv[a] = Math.min(USTU[a] || 8, Math.floor(sayi(k.sv[a]))); s.kal = b.kal.map((_, i) => k.kal?.[i] ? 1 : 0); s.gor = Array.from({ length: 64 }, (_, i) => k.gor?.[i] ? 1 : 0); s.say = {}; for (const a in k.say || {}) if (/^\w{1,20}$/.test(a)) s.say[a] = sayi(k.say[a]); s.hz = [0, 1].map(i => Math.min(6, Math.floor(sayi(k.hz?.[i])))); s.md = typeof k.md === 'string' && k.md.length < 2e4 ? k.md : ''; s.mat = [0, 1, 2, 3].map(i => Math.min(6, Math.floor(sayi(k.mat?.[i])))); return s; }
const ozet = t => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0; return (h >>> 0).toString(36); };
export const kodYap = S => { const t = btoa(JSON.stringify(S)); return `MARS${SURUM}.${ozet(t)}.${t}`; };
export function kodAc(kod) { const p = String(kod).replace(/\s+/g, '').match(/^MARS\d+\.(\w+)\.([\w+/=]+)$/); if (!p || ozet(p[2]) !== p[1]) return null; try { return ac(JSON.parse(atob(p[2]))); } catch (e) { return null; } }
export function yukle() { for (const a of [ANAHTAR, ANAHTAR + '-yedek']) try { const ham = localStorage.getItem(a), h = JSON.parse(ham), k = ac(h); if (k) { const eski = (h.v || 1) < 5 && h.kazi > 0; if (eski && !localStorage.getItem(ANAHTAR + '-eski-kazi')) localStorage.setItem(ANAHTAR + '-eski-kazi', ham); return { S: k, eski }; } } catch (e) { } return { S: bos(), eski: false }; }
export const sakla = S => { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); return true; } catch (e) { return false; } };
export const yedekle = S => { try { localStorage.setItem(ANAHTAR + '-yedek', JSON.stringify(S)); } catch (e) { } };
