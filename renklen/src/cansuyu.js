// Can suyu: yeni dikilen fidana verilen ilk su. Oyunun ender birimi, yalnız emekle gelir: bir şeye can verince, üç görev de bitince,
// dev geri çekilince, defterin bir sayfası tamamlanınca. Kaybolup gidecek bir şeyi yaşatmaya yarar. Çizim yok, testte koşar.
import { UFAK, boyU } from './ufak.js'; import { diyarT, sec } from './defter.js';
export const KAZ = { boy: [1, 1, 2, 4], hayvan: 5, gorev: 2, dev: 5, sayfa: 10 }, BED = { kos: 3, cicek: 2, golge: 6, tas: 3 }, TASH = 5, HOS = 30; // HOS: can suyu gelmeden önce verilen canların karşılığı en çok bu kadar
export const csOku = v => Number.isFinite(+v) ? Math.min(99999, Math.max(0, Math.floor(+v))) : 0;
// eski kayıt: o güne dek uyandırılanlar ve boyananlar sayılır
export const csEski = (uyanik, B) => Math.min(HOS, uyanik * 3 + B.length);
// deftere giren şeyin karşılığı. bitti() çağrılmadan önce sorulur. sayfa: bu türle diyarın on türü de tamamlandı
export function kazanc(u, q) { const V = new Set(u.B.map(w => w.t)), s = !V.has(q.t) && diyarT(UFAK[q.t].dyr).every(t => t === q.t || V.has(t)); return { n: KAZ.boy[boyU(q)], sayfa: s ? KAZ.sayfa : 0 }; }
// defterdeki gölge: o türden bekleyen varsa odur (bedelsiz), yoksa hiç alınmamış bir çeşidi
export const golgeNe = (u, t, r) => { const w = u.L.find(q => q.t === t); return w ? { ...w, var: 1 } : { ...sec(u, [t], r), t }; };
