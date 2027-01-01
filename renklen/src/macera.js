// Macera: dört bölge, her bölgede beş yol. Yirminci yoldan sonra da sürer, yollar gittikçe hızlanır.
import { yeniKosu, planla, adim, bot } from './kosu.js';
const TIP = ['var', 'boya', 'kac', 'tek', 'dev'];
const AD = { var: 'Yol açık', boya: 'Boya avı', kac: 'Gri geliyor', tek: 'Tek can', dev: 'Gri dev' };
// Yolların olayları (kurallar kosu.js). sal: nehir ve sal. nil: nilüferden nilüfere sıçrama. kab: arkadan su kabarır. kova: kapıya su taşınır
// kyg: gökten kor düşer. buh: buhar delikleri göğe fırlatır. cok: yerin kabuğu çöker. kab 2: arkadan lav gelir. kzg: zemin kızgın, aynı şeritte durulmaz
// buz: kaygan göl. tipi: rüzgâr iter. kab 3: çığ. ktp: kartopları. usu: soğuk, ocaklar ısıtır
// Ormanın yolları: her birinin kendi adı ve olayı var. gece: karanlık, ateşböcekleri aydınlatır. agc: yola ağaç devrilir. sus: karga uçarken uyuyor, kuru dal uyandırır (kosu.js)
const ORMAN = [[{ ad: 'Ormanın girişi' }, { ad: 'Ateşböcekleri', gece: 1 }, { ad: 'Devrilen ağaçlar', agc: 1 }, { ad: 'Uyurgezer karga', sus: 1 }, { ad: 'Ormanın devi' }],
  [{ ad: 'Fırtınadan sonra', agc: 1 }, { ad: 'Kör karanlık', gece: 1 }, { ad: 'Karanlıkta kaçış', gece: 1, agc: 1 }, { ad: 'Karganın düşü', sus: 1, gece: 1 }, { ad: 'Ormanın devi döndü' }]];
const KIYI = [[{ ad: 'Sal yolu', sal: 1 }, { ad: 'Nilüferler', nil: 1 }, { ad: 'Kabaran su', kab: 1 }, { ad: 'Bir kova can suyu', kova: 1 }, { ad: 'Suyun devi' }],
  [{ ad: 'Coşkun nehir', sal: 1, nil: 1 }, { ad: 'Nilüfer dansı', nil: 1 }, { ad: 'Sel', kab: 1, nil: 1 }, { ad: 'Uzaktaki fidan', kova: 1, nil: 1 }, { ad: 'Suyun devi döndü' }]];
const KOR = [[{ ad: 'Kor yağmuru', kyg: 1 }, { ad: 'Buhar delikleri', buh: 1 }, { ad: 'Çöken yer', cok: 1, kab: 2 }, { ad: 'Kızgın zemin', kzg: 1 }, { ad: 'Korun devi' }],
  [{ ad: 'Kor fırtınası', kyg: 1, buh: 1 }, { ad: 'Buhar tarlası', buh: 1 }, { ad: 'Yer yarılıyor', cok: 1, kyg: 1, kab: 2 }, { ad: 'Tabanların yansın', kzg: 1, kyg: 1 }, { ad: 'Korun devi döndü' }]];
const KAR = [[{ ad: 'Donmuş göl', buz: 1 }, { ad: 'Tipi', tipi: 1 }, { ad: 'Çığ', kab: 3, ktp: 1 }, { ad: 'Ocaktan ocağa', usu: 1 }, { ad: 'Karın devi' }],
  [{ ad: 'Gölde fırtına', buz: 1, tipi: 1 }, { ad: 'Kartopu savaşı', ktp: 1, tipi: 1 }, { ad: 'Dağ uyandı', kab: 3, ktp: 1, buz: 1 }, { ad: 'Son ocak', usu: 1, tipi: 1 }, { ad: 'Karın devi döndü' }]];
const BOLGE = [ORMAN, KIYI, KOR, KAR], OZ = i => { const b = Math.floor(i / 5); return BOLGE[b % 4]?.[b > 3 ? 1 : 0][i % 5] || null; };
const bel = new Map(), sureD = i => 22 + Math.min(i, 19); // süre yirminci yoldan sonra uzamaz, yoksa üçüncü yıldız bedava olur
const bes = v => Math.round(v / 5) * 5, tb = Math.floor;
// yıldızın boya hedefi alınabilir olsun: yolu gücü olmayan bir hayvanla kusursuz bir oyuncu koşar, hedef onun topladığını aşarsa iner (yol ilk açıldığında bir kez)
const alinir = g => { const K = yeniKosu({ zip: 9, can: 3, renk: [1, 2, 3] }, g.tohum, g); while (!K.bitti && K.t < 200) { bot(K, { hata: 0, titrek: 0 }, () => .5); K.olay.length = 0; adim(K, 1 / 60); } return tb(K.boya * .95 / 5) * 5; };
export function yol(i) {
  if (bel.has(i)) return bel.get(i);
  const j = i % 5, tip = TIP[j], no = i + 1, g = { i, no, tip, ad: AD[tip], bolge: Math.floor(i / 5) % 4, tohum: 1000 + i * 77, zor: Math.min(1700, i * 48), hedef: Math.min(1100, 340 + i * 26) };
  Object.assign(g, OZ(i)); if (tip === 'tek') g.hedef = Math.round(g.hedef * .8); if (tip === 'kac') g.hedef = Math.round(g.hedef * .95);
  g.hedef = Math.round(g.hedef / 10) * 10; if (i && (tip === 'var' || tip === 'boya' || tip === 'tek')) { g.cnv = g.hedef < 760 ? 1 : 2; g.krg = i > 5 && tip === (i % 10 < 5 ? 'boya' : 'var') ? 1 : 0; if (g.krg && g.cnv > 1) g.cnv--; g.kapi = i > 5 && tip === (i % 10 < 5 ? 'var' : 'boya') ? 1 : 0; /* sonunda dört karo kapısı */ } // krg: gri devin kargası da gelir. bu yolda kaç gri canlı çıkar (canavar.js)
  if (tip !== 'dev') { const K = yeniKosu({ zip: 9, can: 3, renk: [1, 2, 3] }, g.tohum, g); planla(K, 1e6); g.toplam = K.damla.filter(p => !p.ek).length; }
  g.boya = tip === 'dev' ? 0 : Math.round(g.toplam * (tip === 'boya' ? .6 : .75) / 5) * 5;
  g.anlat = { var: `${g.hedef} metre sonraki kapıya var.`, boya: `Kapıya varana kadar ${g.boya} boya topla.`, kac: `Arkandan ${g.kab > 2 ? 'çığ geliyor' : g.kab > 1 ? 'lav geliyor' : g.kab ? 'su kabarıyor' : 'gri geliyor'}. ${g.hedef} metre kaç, çarparsan yaklaşır.`, tek: g.usu ? 'Hava buz gibi. Yoldaki ocaklara uğra, yoksa donarsın.' : g.kzg ? 'Zemin kızgın. Aynı şeritte uzun durma, ayağın yanar.' : g.kova ? 'Kapıdaki fidana su götür. Her hamlede biraz dökülür, çarparsan çok dökülür.' : g.sus ? 'Karga uykusunda uçuyor. Kuru dala basma, çarpma. Üçüncü seste uyanır.' : `Tek canın var. ${g.hedef} metre hiç çarpma.`, dev: 'Dev önüne kaya atıyor. Boya topladıkça onu renklendir. Sonrasında yere dikkat et.' }[tip] + (g.gece ? ' Ortalık karanlık, ateşböcekleri yolunu aydınlatır.' : '') + (g.sal ? ' Yolun bir kısmı sal üstünde.' : '') + (g.nil ? ' Nilüferlerde hayvanın kendi sıçrar, sen nereye konacağını seç.' : '') + (g.buz ? ' Göl kaygan, bir kaydın mı kenara kadar gidersin.' : '') + (g.tipi ? ' Rüzgâr seni yana iter, uğultuyu duyunca hazırlan.' : '') + (g.ktp ? ' Kartopları yuvarlanıyor.' : '') + (g.kyg ? ' Gökten kor düşüyor, parlayan yerden kaç.' : '') + (g.buh ? ' Duvarı aşmak için buharın üstüne bas.' : '') + (g.cok ? ' Yerin kabuğu çöküyor.' : '') + (g.agc ? ' Yola ağaçlar devriliyor.' : '') + (g.kapi ? ' Kapı dört karoyla kilitli, yoldaki taşların sırasını aklında tut.' : '');
  // yıldızlar: 1 bitir, 2 ve 3 ek hedef. İlk bakıldığında hesaplanır
  let Y = null; const yl = () => { if (Y) return Y; const b3 = tip === 'dev' ? 0 : Math.min(tip === 'boya' ? bes(g.toplam * .85) : g.boya, alinir(g)), b2 = tip === 'tek' ? Math.min(bes(g.boya * .8), b3 - 10) : 0;
    return Y = { b: [b2, b3], m: [{ var: 'Kapıya var', boya: `${g.boya} boyayla var`, kac: g.kab > 2 ? 'Çığdan kaç' : g.kab > 1 ? 'Lavdan kaç' : g.kab ? 'Sudan kaç' : 'Griden kaç', tek: g.kzg || g.usu ? 'Kapıya var' : g.kova ? 'Suyu fidana ulaştır' : g.sus ? 'Kargayı uyandırma' : 'Çarpmadan var', dev: 'Devi renklendir' }[tip], g.kova ? 'Suyun yarısı kalsın' : g.kzg || g.usu ? 'Hiç çarpma' : tip === 'tek' ? `${b2} boya topla` : i < 5 ? 'En çok bir kez çarp' : 'Hiç çarpma', tip === 'dev' ? `${sureD(i)} saniyede renklendir` : `${b3} boya topla`] }; };
  Object.defineProperties(g, { yil: { get: () => yl().m }, yilB: { get: () => yl().b } });
  bel.set(i, g); return g;
}
export function yildiz(K) { if (!K.kazandi) return 0; const g = K.g; return 1 | (g.kova ? (K.su >= .5 ? 2 : 0) : g.tip === 'tek' && !g.kzg && !g.usu ? (K.boya >= g.yilB[0] ? 2 : 0) : K.vurS <= (g.i < 5 ? 1 : 0) ? 2 : 0) | (g.tip === 'dev' ? ((K.devT ?? K.t) <= sureD(g.i) ? 4 : 0) : K.boya >= g.yilB[1] ? 4 : 0); }
// On iki hayvan uyanınca açılan büyük karşılaşma; her yenilgide dev daha güçlü döner
export const buyuk = n => { const k = 'b' + n; if (!bel.has(k)) bel.set(k, { i: 99 + n, no: 25 + n, tip: 'dev', buyuk: n + 1, canD: 5 + Math.min(4, n), pat: Math.min(75, 46 + n * 5), ad: 'Büyük karşılaşma', bolge: (3 + n) % 4, tohum: 7000 + n * 31, zor: Math.min(2600, 500 + n * 260), hedef: 1000, anlat: `Dev ${5 + Math.min(4, n)} kez boyanmadan durmaz. Dostların yanında.`, odul: 500 + n * 250 }); return bel.get(k); };
export const yilSay = m => (m & 1) + (m >> 1 & 1) + (m >> 2 & 1);
