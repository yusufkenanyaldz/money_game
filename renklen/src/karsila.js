// Karşılama: yeni oyuncu okuyarak değil yaparak öğrenir, evdeki düğmeler sırası gelince birer birer açılır.
// Her şey kayıttan çıkarılır, ayrı bir "öğretici" durumu yoktur: eski kayıtlarda her şey zaten açıktır.
export const acik = S => { const k = S.kosu || 0, g = S.gor || {}, b = S.uf?.B?.length || 0, u = b || (S.uf?.L || []).filter(q => q.c === 1).length, /* c 1: yolda bulunan; defter baştan altı şeyle gelir */ t = S.tar?.n || 0; return {
  mac: k >= 1, renk: k >= 2, cs: !!g.cs || k >= 2,
  def: k >= 3 || !!S.mac?.ac || u > 0,
  koy: k >= 4 || b > 0 || t > 0 || !!S.koy?.gor,
  tas: k >= 4, gor: k >= 5 }; };
// açılan düğmeyi bir kez tanıtan cümle. ad: sıradaki hayvanın iyelik hâli ("Geyiğin")
const TANIT = { mac: ad => ad ? [`${ad} izi burada`, 'Donmuş hayvanları macerada bulursun'] : ['Macera', 'Donmuş hayvanları burada bulursun'], def: () => ['Küçük şeyler burada', 'Boya, canlansınlar, köyüne gelsinler'], koy: () => ['Burası senin köyün', 'Boyadıkların orada yaşıyor'], tas: () => ['Gri taşlar', 'Birleştir, renklensin, can suyu kazan'], gor: () => ['Günün üç görevi', 'Oynarken kendiliğinden tamamlanır'] };
export const TANIS = Object.keys(TANIT), COK = 9; // bu kadar koşudan sonra tanıtma biter
export function tanit(S, ad) { const k = S.kosu || 0; if (k >= COK) return null; const a = acik(S), g = S.gor || {}; for (const t of TANIS) if (a[t] && !g['k_' + t] && !(g['n_' + t] && k - g['n_' + t] >= 3)) return { k: t, yazi: TANIT[t](ad) }; return null; }
// koşu dersi: ilk üç engel sabittir (ortada kaya, boydan kütük, boydan dal). Bit bit tutulur
export const ders = L => L[1] === 2 && !L[0] && !L[2] ? 1 : L.every(t => t === 1) ? 2 : L.every(t => t === 3) ? 4 : 0;
export const DERS = { 1: ['Yana kaydır', 'Kayadan kaç'], 2: ['Yukarı kaydır', 'Üstünden atla'], 4: ['Aşağı kaydır', 'Altından geç'] };
export const dersYap = (K, d) => d === 1 ? !!K.s : d === 2 ? K.y > .02 : K.kay > 0;
export const dersYer = (K, d) => K.v * (d === 1 ? .46 : d === 2 ? K.m.zip / 27 + .05 : .3); // zaman burada yavaşlar: hareket tam yetişir
// erken yapılan hareket derste cezasız kalır: engelin üstüne düşecek zıplama uzar, dibinde bitecek eğilme sürer. Çok erkense dokunmaz, ders yeniden ister
export function dersKolla(K, d, q) { const v = Math.max(K.v, 1), u = q.d - K.d; if (d === 2 && K.y > .02) { const t = (K.vy + Math.sqrt(Math.max(0, K.vy ** 2 + 54 * K.y))) / 27, in_ = K.d + v * t, T = (u + .7) / v; if (T > .02 && in_ > q.d - .5 - v * .45) K.vy = Math.max(K.vy, 13.5 * T + (.8 - K.y) / T); } else if (d === 4 && K.kay > 0) { const T = (u + .7) / v; if (u > -.5 && K.kay < T && T < 1.1) K.kay = T; } }
// "?" sayfası: yalnız açılmış olanlar
export const NEDIR = [
  ['', 'Koşu', 'Yana, yukarı, aşağı kaydır. Boyaları topla.'],
  ['', 'Boya', 'Yeni hayvan uyandırır, köyünü büyütür.'],
  ['cs', 'Can suyu', 'Bir şeye can verdikçe birikir. Koşuda düşeni kaldırır, tohumu büyütür.'],
  ['mac', 'Macera', 'Donmuş hayvanların izi bu yollarda. Bul, uyandır.'],
  ['def', 'Boya defteri', 'Yolda bulduğun küçük şeyler. Boyayınca canlanıp köyüne gelirler.'],
  ['koy', 'Köy', 'Yapıları boya, koşuda sana güç versinler. Kuyuda boya birikir.'],
  ['tar', 'Boya tarlası', 'Yolda bulduğun tohumlar burada çiçek olur. Her çeşidi bir kez boyarsın, sonra renkli açar.'],
  ['byu', 'Büyüt', 'Çiçek toplarken yemini seç. Hayvanın büyür, yediğine göre dönüşür, yuva kurar.'],
  ['gor', 'Görevler', 'Her gün üç tane, bitirince boya verir.'],
  ['', 'Kalanı göster', 'Boyarken bulamadığın küpü gösterir. Boya ister.']];
export const nedir = S => { const a = acik(S), t = S.tar?.n > 0; return NEDIR.filter(([k]) => !k || (k === 'tar' || k === 'byu' ? a.koy && t : a[k])); };
