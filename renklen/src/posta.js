// Mektuplar: dünyanın gri yerlerinden gelen siparişler. Kurallar ve yazılar burada, çizim yok, testte koşar. Görüntü postasahne.js, panel oyun.js
// Kullanıcı kuralları: müşteri dışarıdandır, bizim hayvanlardan biri değildir; süre, kaçırma, ceza yok; her ürünün malzemesi topraktan gelir
export const URUN = [{ k: 'ekmek', ad: 'Ekmek', un: 10 }, { k: 'kurabiye', ad: 'Kurabiye', un: 2 }, { k: 'tart', ad: 'Elmalı tart', un: 6, el: 4 }]; // el: elma
export const PISME = 20, ARA = 45; // PISME: fırında kalma (sn). ARA: bir paketten sonra yeni mektubun gelişi (sn)
// müşteriler: p pul resmi (pul.js), y yolladığı yer
export const MUS = [
  { ad: 'Karınca', y: 'Yuva', p: 'karinca' }, { ad: 'Kırkayak', y: 'Bahçe', p: 'kirkayak' }, { ad: 'Ahtapot', y: 'Derin su', p: 'ahtapot' }, { ad: 'Zürafa', y: 'Savan', p: 'zurafa' },
  { ad: 'Tembel hayvan', y: 'Yağmur ormanı', p: 'tembel' }, { ad: 'Köstebek', y: 'Yeraltı', p: 'kostebek' }, { ad: 'Flamingo', y: 'Tuz gölü', p: 'flamingo' }, { ad: 'Kirpi', y: 'Çalılık', p: 'kirpi' },
  { ad: 'Deve', y: 'Çöl', p: 'deve' }, { ad: 'Kunduz', y: 'Nehir', p: 'kunduz' }, { ad: 'Mors', y: 'Kuzey kıyısı', p: 'mors' }, { ad: 'Koala', y: 'Okaliptüs ormanı', p: 'koala' }, { ad: 'Yengeç', y: 'Kumsal', p: 'yengec' }, { ad: 'Papağan', y: 'Tropik ada', p: 'papagan' },
  // büyük siparişi verenler: bir köyün tamamı
  { ad: 'Nehir köyü', y: 'Su kenarı', p: 'nehir', b: 1 }, { ad: 'Kutup istasyonu', y: 'Buzul', p: 'kutup', b: 1 }, { ad: 'Çöl kervanı', y: 'Kum yolu', p: 'kervan', b: 1 }, { ad: 'Ada pazarı', y: 'Açık deniz', p: 'ada', b: 1 },
  // şehre taşınanlar. s: hangi hayvan (modeller.js sırası). Üç paketten sonra oda ister
  { ad: 'Aslan', y: 'Sarı otlak', p: 'aslan', s: 12 }];
// m müşteri, u ürün, n kaç tane, un: istediği un başkaysa, y mektup, t teşekkürü. İlk ikisi hep bu sırayla gelir. b: büyük sipariş, [ürün, kaç tane] listesi. Yeni mektup hep sona eklenir, sırası kayıtta durur
export const MEK = [
  { m: 0, u: 0, n: 2, y: 'Gece bir pencere yandı, buradan gördük. Orada biri mi var? Varsa iki ekmek yollar mısın? Kırk bin kişiyiz ama az yeriz.', t: 'Ekmeğin rengi varmış! Yuvada herkes sıraya girdi, bakmak için.' },
  { m: 1, u: 1, n: 40, y: 'Kırk kurabiye. Her ayağıma bir tane. Paylaşmam.', t: 'Kırkını da taktım. Yürüyemiyorum ama çok mutluyum.' },
  { m: 2, u: 0, n: 8, y: 'Sekiz ekmek. Hepsini aynı anda tutacağım, kimse sırasını beklemesin.', t: 'Sekiz ekmek, sekiz kol. Hayatımda ilk kez hesap tuttu.' },
  { m: 4, u: 1, n: 1, y: 'Bir kurabiye. Acelesi yok. Gerçekten yok. Bu mektubu geçen yaz yazmaya başladım.', t: 'Geldi mi? Ne güzel. Haftaya bakarım.' },
  { m: 3, u: 0, n: 1, un: 50, y: 'Bir tane çok uzun ekmek. Boğazımdan inene kadar tadı bitmesin.', t: 'Sabah yuttum, tadı akşam geldi. Tam istediğim gibi.' },
  { m: 5, u: 0, n: 3, y: 'Üç ekmek. Rengini göremem ama kokusunu bulurum. Kabuğu çıtırdasın ki yolu şaşırmayayım.', t: 'Çıtırtıyı takip ettim. Mutfak komşununmuş ama ekmek benim.' },
  { m: 6, u: 1, n: 20, y: 'Yirmi kurabiye, turuncu tarafından. Rengim yediğimden gelir, burada yıllardır gri geziyorum.', t: 'Sol kanadım pembeleşti! Sağ için tekrar yazacağım.' },
  { m: 7, u: 0, n: 2, y: 'Doğum günüm. Geçen sene balonluydu, iyi geçmedi. Bu sene ekmek kesiyoruz, iki tane.', t: 'Kimse patlamadı. En güzel doğum günümdü.' },
  { m: 8, u: 0, n: 6, y: 'Altı ekmek. Üçünü şimdi yer, üçünü hörgücüme saklarım. Yol uzun, kum gri.', t: 'Hörgücüm ekmek kokuyor. Kervan arkamdan ayrılmıyor.' },
  { m: 9, u: 1, n: 24, y: 'İki düzine kurabiye, kenarları düzgün olsun. Yemeyeceğim, barajda bir delik var.', t: 'Baraj tuttu. İki tanesini denetim için yedim.' },
  { m: 10, u: 0, n: 5, y: 'Beş ekmek, dilimlemeyin. Dişlerim var, gururum da var.', t: 'Dişimi taktım, tek hamlede ayırdım. Martılar alkışladı.' },
  { m: 11, u: 1, n: 6, y: 'Altı kurabiye. Günde yirmi saat uyurum, kalan dört saatte atıştırmalık gerekiyor.', t: 'Birini uykumda yemişim. Rüyam tarçınlıydı.' },
  { m: 12, u: 1, n: 10, y: 'On kurabiye. Kapıya düz gelmesin, yandan gelsin. Nedenini sorma.', t: 'Yandan geldi, yandan yedim. Sonunda beni anlayan biri.' },
  { m: 13, u: 0, n: 3, y: 'Üç ekmek! Üç ekmek! Üç ekmek dedim! Bir de kurabiye diyecektim ama cümle başladı bir kere.', t: 'Teşekkürler! Teşekkürler! Komşular artık bunu da biliyor.' },
  { m: 0, u: 1, n: 5, y: 'Beş kurabiye, kırıntısı bol olsun. Taşıması bize ait, kaldıramadığımızı yuvarlarız.', t: 'Biri yokuşta kaçtı. Üç gün kovaladık, destan oldu.' },
  { m: 1, u: 0, n: 4, y: 'Dört ekmek. Bu sefer takmak için değil, misafir geliyor. Onun yüz ayağı var, çok yer kaplıyor.', t: 'Misafir ayakkabılarını çıkarana kadar ekmek bayatladı. Yine de güzeldi.' },
  { m: 2, u: 1, n: 32, y: 'Otuz iki kurabiye. Çocuklara sekizer tane, kavga çıkmasın. Dört çocuk, otuz iki kol, bir ben.', t: 'Kavga çıkmadı. Mürekkep çıktı ama konumuz o değil.' },
  { m: 3, u: 1, n: 12, y: 'Bir düzine kurabiye, yüksek rafa konsun. Başka kimsenin uzanamadığı şeyleri seviyorum.', t: 'Rafa koydum. Yerini unuttum, yüksekte bir yerde.' },
  { m: 4, u: 0, n: 1, y: 'Merhaba. Kurabiye gelmiş. Şimdi de bir ekmek. Yine acelesi yok, leylek dinlensin.', t: 'Leylekle arkadaş olduk. O uyandı, ben hâlâ başlıyorum.' },
  { m: 5, u: 1, n: 15, y: 'On beş kurabiye. Tünelin duvarına dizip yolu bulacağım. Yemem, söz. Bir ikisini belki.', t: 'Yolu bulamadım ama karnım doydu. Yeni yol da güzelmiş.' },
  { m: 6, u: 0, n: 4, y: 'Dört ekmek. Tek ayak üstünde yenecek, devrilmeyen cinsten olsun.', t: 'Devrilmedi. Ben devrildim ama zarifçe.' },
  { m: 7, u: 1, n: 9, y: 'Dokuz kurabiye. Üstüme takıp pazara götüreceğim, en iyi sepet benim.', t: 'Yolda herkes bir tane çekti. Yine de gülümsediler.' },
  { m: 8, u: 1, n: 30, y: 'Otuz kurabiye. Kum gibi dağılmasın. Kumdan yeterince var, inan.', t: 'Dağılmadı. Çölde ilk kez gıcırdamayan bir şey yedik.' },
  { m: 9, u: 0, n: 7, y: 'Yedi ekmek, sert olsun. Tahta kemirmekten bıktım, dişlerime tatil veriyorum.', t: 'Dişlerim tatilden memnun. Dönmek istemiyorlar.' },
  { m: 10, u: 1, n: 18, y: 'On sekiz kurabiye. Buz gri, deniz gri, ben gri. Masada bir renk olsun istedim.', t: 'Masaya koyduk, kimse yemeye kıyamadı. Sonra ben kıydım.' },
  { m: 11, u: 0, n: 2, y: 'İki ekmek. Yastık büyüklüğünde olsun. Birini yiyeceğim.', t: 'Hangisini yediğimi hatırlamıyorum, yatak biraz sert.' },
  { m: 12, u: 0, n: 4, y: 'Dört ekmek. Martılar duymasın, kutunun üstüne "taş" yazın.', t: 'Martılar inanmadı ama geç kaldılar.' },
  { m: 13, u: 1, n: 16, y: 'On altı kurabiye! Renkli mi? Renkliyse adını bana da öğret, burada bütün kelimeler gri kaldı.', t: 'Turuncu! Turuncu! Turuncu! Bütün ada öğrendi.' },
  // 28: Kirpi'nin çekirdeği, elma bahçesini açar (CEK). Sonrakiler tart öğrenilince gelir
  { m: 7, u: 2, n: 1, y: 'Dikenime bir çekirdek takılmış, zarfa koydum. Ağaç olursa bana bir elmalı tart yapar mısın? Beklerim, hep beklerim.', t: 'Tartı dikenime takmadım, tabakta yedim. İlk kez.' },
  { m: 0, u: 2, n: 1, y: 'Bir elmalı tart. Kırk bin dilime böleceğiz, cetveli hazırladık.', t: 'Kesmesi dört gün sürdü. Herkese bir koku düştü.' },
  { m: 1, u: 2, n: 2, y: 'İki elmalı tart. Yirmi tabak tutabiliyorum, boş kalmasınlar.', t: 'Tabakları düşürdüm. Tartları düşürmedim.' },
  { m: 2, u: 2, n: 3, y: 'Üç tart. Derinde ağaç yok. Elmayı bir kere batık bir sandıkta gördüm, hâlâ anlatırım.', t: 'Elma suda batmıyormuş. Bütün öğleden sonra peşinden yüzdük.' },
  { m: 3, u: 2, n: 1, y: 'Bir tart. Elmayı daldan kendim yerdim ama buralarda bütün ağaçlar gri.', t: 'Kırmızı bir şey yedim! Üç gün boyunca boynumdan aşağı indi.' },
  { m: 4, u: 2, n: 1, y: 'Bir tart istesem. Ama önce şu cümleyi bitireyim. Tamam, bitti.', t: 'Tart geldiğinde uyuyordum, uyandığımda tart soğumuştu. Berabere kaldık.' },
  { m: 5, u: 2, n: 2, y: 'İki elmalı tart. Göremem ama kokusunu bulurum. Birini yanlış yere gömerim, o yüzden iki.', t: 'İkisini de buldum. Hayatımda ilk kez yön duygum çalıştı.' },
  { m: 6, u: 2, n: 2, y: 'İki elmalı tart, kabuğu kırmızı tarafından. Renk bu sefer dizlerime insin istiyorum.', t: 'Dizlerim kızardı! Herkes utandım sanıyor.' },
  { m: 8, u: 2, n: 3, y: 'Üç tart. Ne zaman serap görsem elma ağacı çıkıyor. Bir de gerçeğini deneyelim.', t: 'Gerçeği daha güzelmiş. Seraba dönüp özür diledim.' },
  { m: 9, u: 2, n: 2, y: 'İki tart. Ağacına dokunmam, söz. Meyvesini ilk kez ayrı ısmarlıyorum.', t: 'Ağacın meyvesi de oluyormuş. Bunca yıl yanlış yerinden yemişim.' },
  { m: 10, u: 2, n: 3, y: 'Üç tart, sıcak gelsin. Buz erisin diye değil, merakımdan.', t: 'Buz eridi. Taşındık. Değdi.' },
  { m: 11, u: 2, n: 1, y: 'Bir tart. Yapraklısı var mı? Yoksa elmalısı da olur, uykumda ayırt etmem.', t: 'Ayırt ettim. Uyandım bile.' },
  { m: 12, u: 2, n: 1, y: 'Bir tart, yusyuvarlak olsun ki yan yan yuvarlayayım.', t: 'Kumsaldan denize kadar indi. Dalgalar teşekkür ediyor.' },
  { m: 13, u: 2, n: 2, y: 'Elma! Tart! Elma! Tart! İkisini birden söyleyince daha güzel oluyor, iki tane yolla!', t: 'Elmalı tart! Söylemesi bile tatlı!' },
  // büyük siparişler: her beş pakette bir
  { m: 14, b: [[0, 4], [1, 12], [2, 1]], y: 'Su değirmenimiz yıllardır dönmüyordu, bu hafta döndü! Bütün köy kutluyor, sofra köprünün üstünde.', t: 'Köprünün iki ucundan başladık, ortada buluştuk. Köprü çöktü, kimse sofradan kalkmadı.' },
  { m: 15, b: [[1, 20], [2, 2]], y: 'Altı aylık gece başladı. Masanın ortasına koyacak sıcak renkli bir şey arıyoruz.', t: 'Lambaya gerek kalmadı, tartın etrafında oturuyoruz.' },
  { m: 16, b: [[0, 6], [1, 10], [2, 2]], y: 'Kırk gün yolumuz var. Her molada bir şey açıp sevineceğiz.', t: 'Otuz dokuzuncu güne tek kurabiye kaldı. Ona isim taktık.' },
  { m: 17, b: [[0, 5], [1, 20], [2, 1]], y: 'Pazar açılıyor ama tezgâhlar boş. Boş tezgâhla pazar olmuyormuş, yeni öğrendik.', t: 'Yarım saatte her şey bitti. Sonra tezgâhları da sattık.' },
  { m: 14, b: [[0, 5], [2, 2]], y: 'Nehir taştı, herkes damda. Damda yenecek bir şeyler yolla, çatal yok.', t: 'Su çekildi ama damdan inen olmadı. Manzara güzelmiş.' },
  { m: 15, b: [[0, 6], [1, 15]], y: 'Kar fırtınası üç gün sürecek, biz beş kişiyiz. Hesabı sen yap.', t: 'Hesap tuttu. Fırtına bitti, kimse dışarı çıkmak istemedi.' },
  { m: 16, b: [[1, 16], [2, 4]], y: 'Vahada düğün var. Gelin kırmızı istiyor, kumda kırmızı yok.', t: 'Tartlar gelinden çok alkış aldı. Damat hâlâ düşünceli.' },
  { m: 17, b: [[0, 3], [1, 30], [2, 2]], y: 'Gemi geliyor, otuz misafir. Adada üç tabak var.', t: 'Üç tabağı sırayla kullandık. Son misafir sabah yedi.' },
  // aslanın üç mektubu: hep bu sırayla, arada başka paketler gider. Yelesi daha yok, büyüdükçe çıkacak
  { m: 18, u: 0, n: 6, y: 'Altı ekmek. Ben aslanım, kükreyince herkes kaçar. Yani kaçacak. Daha küçüğüm.', t: 'Ekmeği yerken kükredim. Kırıntılar kaçtı. Bu da bir başlangıç.' },
  { m: 18, u: 1, n: 14, y: 'On dört kurabiye. Çok yiyenin yelesi çabuk çıkarmış. Kaç tane yemem gerektiğini bilen yok.', t: 'Aynaya baktım, bir tel çıkmış. Sonra kırıntı olduğunu gördüm.' },
  { m: 18, u: 2, n: 2, y: 'İki elmalı tart, biri senin. Karşılıklı yeriz diye düşündüm, sonra uzakta olduğun aklıma geldi.', t: 'İkisini de yedim, kusura bakma. Orada boş bir oda var mı? Az yer kaplarım, yelem daha çıkmadı.' }];
export const CEK = 28, TSAY = 14, ASL = 18, ASM = MEK.findIndex(m => m.m === ASL); // CEK: çekirdeği getiren mektup, TSAY: tek tek yazan müşteri sayısı, ASL: aslan, ASM: ilk mektubu
export const TASIN = 3, ister = P => (P.g[ASL] || 0) >= TASIN; // aslan oda istedi mi: apartmanın arsası açılır
const SABIT = [0, 1, CEK]; // oyuncuya ürünü öğreten mektuplar: geri yollanmaz
// mektubun istedikleri: [{ u, n, un, el }]
export const parcalar = m => (m.b || [[m.u, m.n]]).map(([u, n]) => ({ u, n, un: m.un || n * URUN[u].un, el: n * (URUN[u].el || 0) }));
export const unu = m => parcalar(m).reduce((a, q) => a + q.un, 0), odulu = m => Math.round((15 + parcalar(m).reduce((a, q) => a + q.un + q.el * 3, 0) * .7) * (m.b ? 1.4 : 1)), sinir = P => P.n < 1 ? 1 : P.n < 3 ? 2 : 3; // bir elma üç un sayılır
export const istekP = (q, m) => q.n === 1 ? `Bir ${m?.un ? 'uzun ' : ''}${URUN[q.u].ad.toLocaleLowerCase('tr')}` : `${q.n} ${URUN[q.u].ad.toLocaleLowerCase('tr')}`, istek = m => parcalar(m).map(q => istekP(q, m)).join(', ');
const tam = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v) || 0)));
// kayıt. L: kapıdaki mektuplar { k: MEK'teki yeri, h: 0 bekler 1 fırında 2 yollanmaya hazır, t: pişeceği an (ms), p: büyük siparişte pişen parçalar, j: fırındaki parça }, n: yollanan paket, a: aslana son paket yollandığında n kaçtı, g: müşteriye göre kaç paket, e: bu turda gelenler, b: yeni mektubun en erken anı (ms)
export function postaOku(u, simdi = Date.now()) { u = u && typeof u === 'object' ? u : {}; const L = [], g = {}; let fir = 0;
  for (const q of Array.isArray(u.L) ? u.L : []) { const k = Math.floor(Number(q?.k)); if (!(k >= 0 && k < MEK.length) || L.length >= 3 || L.some(a => a.k === k)) continue; let h = tam(q.h, 0, 2); if (h === 1 && fir++) h = 0; const y = { k, h, t: h === 1 ? Math.min(Number(q.t) || 0, simdi + PISME * 1000) : 0 }; /* telefonun saati geri alındıysa fırın takılmasın */
    if (MEK[k].b) { y.p = MEK[k].b.map((_, j) => h === 2 || q.p?.[j] ? 1 : 0); y.j = tam(q.j, 0, y.p.length - 1); if (!h && y.p.every(v => v)) y.h = 2; } L.push(y); }
  for (const k in (u.g && typeof u.g === 'object' ? u.g : {})) if (MUS[k]) g[+k] = tam(u.g[k], 0, 1e6);
  return { L, n: tam(u.n, 0, 1e6), a: tam(u.a, 0, 1e6), g, e: (Array.isArray(u.e) ? u.e : []).filter(k => Number.isInteger(k) && MEK[k]), b: Math.min(Number(u.b) || 0, simdi + ARA * 1000) }; }
// yeni mektup: ilk ikisi sabit, üç paketten sonra çekirdek; tart öğrenilince (tart) her beşinci büyük sipariş. Kapıda aynı müşteriden iki mektup durmaz
export function sonraki(P, rnd = Math.random, tart = 0) { const var_ = k => P.L.some(q => q.k === k || MEK[q.k].m === MEK[k].m), sec = L => L[Math.floor(rnd() * L.length)] ?? -1; for (const k of [0, 1]) if (!P.e.includes(k)) return var_(k) ? -1 : k;
  if (P.n >= 3 && !P.e.includes(CEK) && !var_(CEK)) return CEK;
  if (tart && P.n % 5 === 4 && !P.L.some(q => MEK[q.k].b)) { const H = MEK.map((_, k) => k).filter(k => MEK[k].b); let L = H.filter(k => !P.e.includes(k)); if (!L.length) { P.e = P.e.filter(k => !MEK[k].b); L = H; } const il = L.filter(k => !L.some(a => a < k && MEK[a].m === MEK[k].m)), y = il.filter(k => !P.g[MEK[k].m]); return sec(y.length ? y : il); }
  { const a = P.g[ASL] || 0; if (tart && a < TASIN && P.n >= Math.max(6, P.a ? P.a + 2 : 0) && /* iki aslan mektubunun arasında başka paketler gider */ !P.L.some(q => MEK[q.k].m === ASL)) return ASM + a; }
  const ol = k => !MEK[k].b && !MUS[MEK[k].m].s && !SABIT.includes(k) && (tart || MEK[k].u !== 2), sn = MEK[P.e.at(-1)]?.m, hep = MEK.map((_, k) => k).filter(ol); let L = hep.filter(k => !P.e.includes(k) && !var_(k)); if (!L.length) { P.e = P.e.filter(k => MEK[k].b || MUS[MEK[k].m].s || SABIT.includes(k)); L = hep.filter(k => !var_(k)); }
  L = L.filter(k => !L.some(a => a < k && MEK[a].m === MEK[k].m && (MEK[a].u === 2) === (MEK[k].u === 2))); // bir müşterinin mektupları yazıldığı sırayla gelir
  const yeni = L.filter(k => !P.g[MEK[k].m]); if (yeni.length) L = yeni; /* önce hiç yazmamış olanlar */ const bas = L.filter(k => MEK[k].m !== sn); if (bas.length) L = bas; /* az önce yazan hemen yazmaz */ if (tart && rnd() < .5) { const t = L.filter(k => MEK[k].u === 2); if (t.length) L = t; } return sec(L); }
export const gelir = (P, simdi) => P.L.length < sinir(P) && simdi >= P.b;
export function gel(P, simdi, rnd, tart) { const k = sonraki(P, rnd, tart); if (k < 0) return null; const q = { k, h: 0, t: 0 }; if (MEK[k].b) { q.p = MEK[k].b.map(() => 0); q.j = 0; } P.L.push(q); P.e.push(k); P.b = simdi + ARA * 1000; return q; }
export const firinda = P => P.L.find(q => q.h === 1) || null;
// D: { un, el } eldekiler, j: büyük siparişte kaçıncı parça. Yetiyorsa harcanacakları döndürür, yetmiyorsa null
export function pisir(P, i, D, simdi, j = 0) { const q = P.L[i]; if (!q || q.h || firinda(P)) return null; const f = parcalar(MEK[q.k])[j]; if (!f || q.p?.[j] || D.un < f.un || (D.el || 0) < f.el) return null; q.h = 1; if (q.p) q.j = j; q.t = simdi + PISME * 1000; return f; }
// pişen varsa { q, u }: büyük siparişte bütün parçalar bitince yollanmaya hazır olur
export function bak(P, simdi) { const q = firinda(P); if (!q || simdi < q.t) return null; const u = parcalar(MEK[q.k])[q.j || 0].u; if (q.p) q.p[q.j] = 1; q.h = !q.p || q.p.every(v => v) ? 2 : 0; q.t = 0; return { q, u }; }
export function yolla(P, i, simdi) { const q = P.L[i]; if (!q || q.h !== 2) return null; const m = MEK[q.k], ilk = !P.g[m.m]; P.L.splice(i, 1); P.n++; if (m.m === ASL) P.a = P.n; P.g[m.m] = (P.g[m.m] || 0) + 1; P.b = Math.min(P.b, simdi + 12000); return { m, boya: odulu(m), ilk }; }
export const iadeOlur = q => !!q && !q.h && !SABIT.includes(q.k) && !MUS[MEK[q.k].m].s && !q.p?.some(v => v);
export function iade(P, i, simdi) { if (!iadeOlur(P.L[i])) return false; P.L.splice(i, 1); P.b = Math.max(P.b, simdi + 10000); return true; }
export const pulSay = P => MUS.filter((_, i) => P.g[i]).length;
