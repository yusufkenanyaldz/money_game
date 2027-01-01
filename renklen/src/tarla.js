// Boya tarlası kuralları: tohum koşuda bulunur, köydeki yataklara ekilir, saatler içinde gri çiçek olur, oyuncu boyayınca açar ve bir şişe özel boya verir. Açan çiçek köyün bir yerine dikilir. Çizim yok, testte koşar.
export const YATAK = 10, TAR_BED = [900, 2600, 6000], TAR_EN = TAR_BED.length, yatSay = T => 6 + 2 * Math.min(2, T.sv || 0), bereket = T => (T.sv || 0) > 2 ? 2 : 1,  SURE = 4 * 3600e3, ILK = 75e3, EN_TOHUM = 16; // ILK: oyunun ilk tohumu hemen büyür ki ne işe yaradığı görülsün
const tam = v => Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0, dort = L => [0, 1, 2, 3].map(i => tam(Array.isArray(L) ? L[i] : 0));
// t: tohumlar, y: yataklar { k: tür, b: ekildiği an, s: süresi }, a: açtırılan çiçekler, s: şişeler (hepsi türe göre dört sayı), n: ekilen toplam
export function tarOku(u) { u = u && typeof u === 'object' ? u : {}; const y = Array.isArray(u.y) ? u.y : []; return { t: dort(u.t), y: Array.from({ length: YATAK }, (_, i) => { const q = y[i]; return q && Number.isInteger(q.k) && q.k >= 0 && q.k < 4 ? { k: q.k, b: tam(q.b), s: Math.min(SURE, tam(q.s) || SURE) } : null; }), a: dort(u.a), s: dort(u.s), n: tam(u.n), sv: Math.min(TAR_EN, tam(u.sv)) }; } // sv: tarlanın seviyesi, ilk ikisi ikişer yatak ekler, üçüncüsü yemi ikiye katlar
const top = L => L.reduce((a, b) => a + b, 0);
export const tohumlar = T => top(T.t), acan = T => top(T.a), bosYatak = T => T.y.filter((q, i) => !q && i < yatSay(T)).length;
// boyanmış kelebek ve arılar çiçekleri çabuk büyütür, en çok yarıya iner
export const cabuk = uf => Math.min(.5, uf.B.filter(q => q.t === 1 || q.t === 5).length * .04);
// saat geri alındıysa kalan süre en baştakinden uzun olamaz
export const kalan = (q, an) => Math.max(0, Math.min(q.s, q.b + q.s - an)), olgun = (q, an) => !!q && kalan(q, an) <= 0;
// eldeki tohumları boş yataklara eker, türler karışsın diye sırayla. Ekilen yatakların numaraları döner
export function ekim(T, an, hiz) { const o = []; for (let i = 0; i < yatSay(T) && tohumlar(T); i++) { if (T.y[i]) continue; const say = k => T.y.filter(q => q?.k === k).length, k = [0, 1, 2, 3].filter(k => T.t[k]).sort((a, b) => say(a) - say(b) || T.t[b] - T.t[a])[0]; T.t[k]--; T.y[i] = { k, b: an, s: T.n ? Math.round(SURE * (1 - hiz)) : ILK }; T.n++; o.push(i); } return o; }
// her tür bir kez boyanır (kullanıcı: aynısını tekrar boyamak sıkıyor), sonra renkli yetişir
export const bilinen = (T, i) => !!T.y[i] && T.a[T.y[i].k] > 0;
// çiçek toplanır, yatak boşalır. İlk boyanışta (ne: 2) şişe de yem de gelir, sonra oyuncu birini seçer: 0 şişe, 1 yem
export function acti(T, i, ne = 2) { const q = T.y[i]; if (!q) return -1; T.y[i] = null; T.a[q.k]++; if (ne !== 1) T.s[q.k]++; return q.k; }
// yolda çıkacak tohum: en az görülen tür öne geçer
export function tohumSec(T, r) { const say = k => T.t[k] + T.a[k] + T.y.filter(q => q?.k === k).length; return [0, 1, 2, 3].map(k => [say(k) + r() * 1.6, k]).sort((a, b) => a[0] - b[0])[0][1]; }
export const sureYaz = ms => { const d = Math.ceil(ms / 6e4); return d < 1 ? 'Az kaldı' : d < 60 ? d + ' dk' : `${Math.floor(d / 60)} sa${d % 60 ? ` ${d % 60} dk` : ''}`; };
