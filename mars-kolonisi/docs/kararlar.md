# Oyun kararları

Çalışma biçimi: her gün tek kısım. Önce konuşulur, sonra yapılır, oynanır, düzeltilir. Kullanıcı "tamam" demeden sonraki kısma geçilmez. Yeni fikirler en alttaki listeye yazılır.
Sıra: 1 amaç, 2 kazı, 3 maden dünyası, 4 üs, 5 uçuş, 6 ilerleme, 7 sunum.

## 1. gün: amaç
- Cümle: **Derine indikçe yukarıda bir şehir doğuyor. İkisinin de sonu yok.**
- Son ekran yok. Büyük anlar yeni bir kapı açar.
- Her yeni derinlik şehirde gözle görülür bir şey ekler, şehir de daha derine inecek gücü verir.
- Oyuncunun kurduğu hiçbir şey elinden alınmaz.
- Yeni gezegen sıfırlama değildir: ana şehir kalır, diğer gezegenler ona maden yollayan bağlı koloniler olur.
- Dünya uydurma: ana gezegenin adı **Veyra**. Mars, Phobos, Jüpiter adları kalkacak.
- Öyküleme Dune ağırlığında, ama ondan isim ya da olay alınmaz. Kazıyı kesen uzun konuşma yok. Öykü elçiler, kısa teklifler ve şehirde görünen seçimlerle akar.
- Taslak: yeşil kristal = yankı taşı (yıldızlar arasında yol bulduran tek şey, derinde güçlenir). Üç güç: Sarn Hanedanı, Kül Kardeşliği, Serbest Ocaklar. Üçü de kalıyor.

## 2. gün: kazı (deneme)
- Sorun: kazı sıkmıyor ama sürüklemiyor. Çağıran bir şey ve risk yoktu.
- **Taşın çağrısı** denemesi: ışık kısılınca yankı taşının dalgası izlenir, canlılar sıklaşır, ışıldak yalnız o zaman gelir. Taşınan her taş hepsinin değerini artırır, pili de giderek hızlı yedirir. Pil biterse taşların yarısı kalır. Kullanıcı oynayıp karar verecek, tutmazsa çıkarılır.
- Botla ölçülen tatlı nokta 7-8 taş. Hiç dönmeyen bot daha fazla kazanmıyor.

- Kullanıcı 3. güne geçti: taşın çağrısı kalıyor.

## 3. gün: maden dünyası
- Her katın tek kuralı ve tek duygusu var: Kızıl Kabuk (hırsız, merak), Soğuk Damar (buz mağarası ve ışıldak, hayranlık), Av Katı (cam tüneller ve solucan, korku), Vuruş Katı (duvarın ardından vuruş ve gizli oda, tedirginlik), Halka (canlı, ses ve çağrı yok, sessizlik).
- Özel madenler dağıldı: metan ve altın 1., jeot 2., manyetit 3., uranyum 4. katta ilk kez çıkar. Soğuk Damar'da lav yok.
- Kuyu bölümleri de bu kurallardan birini taşır (`KUYU[].h`).
- Ekranda hücre başına 55 metre yazar, ilk halka 5.000 metrede. İç birim değişmedi.
- İzler sırayla ama kendi derinliğinden önce çıkmaz. Gizli oda da iz verir.
- Eski madenlerin arazisi değişmez: cam tünel ve yeni maden dağılımı yalnız yeni açılan madende ve kuyu bölümünde. Canlılar, vuruşlar, metre ve renkler her yerde.
- Derinlerin devi iptal: halka sessiz kalacak.

## 4. gün: üs
- Araçlar üç kademe: sarı iş makinesi, beyaz taşıyıcı, siyah ve mavi ışıklı. Matkap 3. ve 6. seviyede, roket yakıt+motor+gövde toplamı 9 ve 18 olunca değişir. Kademe sayısını rampa belirler.
- Sepetin doluluğu araçtan okunur: sarıda lamba yanıp söner, beyazda hazne yığılır, siyahta mavi çubuklar dolar.
- Alt panel üç sekme: Roket, Üs, Matkap. Rozet alınabilir yükseltme sayısıdır. Matkap seviyeleri artık üsten de alınır.
- Bekleyen öneri (onaylanmadı): derinlik mahalle doğurur, sonra elçiler.

## Öykü dosyası (`veyra-oyku.md`): oyuna uydurma notları
Dosya eski, tur tur kazılan sürüme göre yazılmış. Öneriler, henüz uygulanmadı:
- Derinlik yalnız ekrandaki sayıdır. Hücre başına 10 yerine 55 m gösterilirse katman sınırları yaklaşık 1.000 / 2.250 / 3.600 metreye, ilk halka 5.000 metreye denk gelir. Harita ve denge değişmez.
- Dosyadaki "her 1.500 metrede halka", bizde bölüm başına yaklaşık 5.000 metre olur.
- "Pay", "sonraki 5 kazı", "3 kazıda bir elçi" kalıcı madende karşılıksız. Süreye, gelire ya da derinliğe bağlanacak.
- Asansör durağı sorunu zaten çözük (duraklar ve Dipsiz Kuyu var).
- Yankı taşı beşinci maden olur, yeşil kristal kristal olarak kalır (önceki taslağın yerine geçer).
- Işıldak lambadan kaçar, lamba kısılınca gelir: yeni kural, 2. ya da 3. gün konuşulacak.
- Halka katında canlı yok, "derinlerin devi" fikri buna ters.
- Elçinin adı dosyada iki türlü yazılmış, doğrusu İldera.
- Önce 30 hazır olay yapılır. Sonsuz olay üretimi (7. bölüm) en sona kalır.
- Gizli gerçek hiçbir oyun metninde açıkça yazılmaz.

## Bekleyen fikirler
- Vuruşa cevap vermek (üç vur, dört gelsin)
- Matkap türleri ve parçaları
- Kayıp yerler ve bulmacaları

## 4. gün ekleri: mahalleler, geniş maden, oynayarak düzeltme
- Yapıldı: derinlikten doğan mahalleler, 37 sütunluk maden, haritada yapı işaretleri ve yol oku.
- Oyun bir insan gibi baştan oynandı; bulunanlar düzeltildi (kaya, buz, titanyum, halka, Phobos, kalkış vadisi, far parlaması, uzun yazılar, durağa varış).
- Karar: oyun kapalıyken kazanç en çok 12 dakikalık çalışma kadar. Önceki kural (2 saat, yarı hız) bütün binaların toplam fiyatının dört katını veriyordu.
- 6. güne: ileri aşamada görev ödülleri (60 demir) çok küçük kalıyor; maden seviyeleri bitince vagon geliri fiyatları çabuk aşıyor.
- Fikir: şehrin adını oyuncu versin.

## 4. gün ekleri: elçiler (ilk 6 olay)
- Kullanıcı şehri onayladı, elçiler yapıldı. Sıra: Ödünç Kazma, İlk Sözleşme, Kül Çizgisi; ekranda 500 metreyi geçince İki Anahtar, Dayanışma Salonu, Bacalı Ev.
- İlk elçi ilk mahalle doğduktan ve 3 sepet boşaldıktan sonra gelir. Sonrakiler arasında en az 4 dakika oyun süresi var. Kapıda süresiz bekler, kazıyı bölmez.
- Dosyadaki "pay" bina seviyesine göre büyüyen maden miktarı oldu. "Sonraki 5 kazı" 5 sepet oldu. Bütün bedel ve etkiler düğmenin üstünde yazar.
- Seçimler, güven ve izler yeni gezegene geçince silinmez.
- Güvenin şimdilik oyuna etkisi yok, yalnız birikiyor ve şehir panelinde görünüyor. Kalan olaylarda işe yarayacak.
- Dosyadan sapma: Bacalı Ev'in ikinci yeri pazarın yanı değil yol kenarı (mahalle yamacında yer yoktu).
- Bekleyen: kalan 24 olay.

## Oynayarak eksik bulma turları
Kullanıcı isteği: her seferinde oyunun bir kısmı oynanır, eksikler çıkarılır (grafik, mekanik, mantık, hız).
Sıra: 1 başlangıç ve ilk kazılar (yapıldı), 2 üs ve ilk fırlatış, 3 derin katmanlar ve canlılar, 4 duraklar ve uçuşun sonu, 5 Dipsiz Kuyu ve yeni gezegen.

### Tur 1: başlangıç ve ilk 5 dakika
- Düzeltildi: ilk inişten 55 demirle dönülüyor, en ucuz matkap yükseltmesi 60'tı. Pil 35 demir + 25 buz, Sepet 50 + 10, Otomatik matkap 110 + 50 oldu. Buz da harcanıyor, iki maden birden gerektiği için seçim oluyor. Bot: 84 → 80 dakika, ilk 3 dakikada 5 → 7 alım.
- Düzeltildi: buz çiçeğe benziyordu; haritada etiketler üst üste biniyordu ve damarın madeni yazmıyordu; mavi ışıkların mağara olduğu anlatılmıyordu; lamba yokken "lamba koy" deniyordu; pil çubuğu yazılarla hizasızdı.
- Açık: ilk 5 dakikada buz hâlâ fazla birikiyor (6. güne). Karanlık alanlar ekranın büyük kısmını boş bırakıyor.

### Tur 2: üs ve ilk fırlatış
- Düzeltildi: kalkış yeri üsten kopuktu. Artık aynı arazi, aynı rampa ve arkada oyuncunun şehri var (`ucus.js`, `zem`). Ateşlemede yer dumanı, sarsıntı, titreşim ve ortada büyük geri sayım eklendi. Yerin rengi gezegene uyuyor.
- Düzeltildi: roketin dört parçası tamamlanınca oyun susuyordu. "Roketin hazır" çıkıyor, Fırlat düğmesi ilk uçuşa kadar parlıyor.
- Düzeltildi: ilk elçi üsse ilk çıkışta, roket kurulmadan geliyordu. İlk uçuştan sonra geliyor.
- Düzeltildi: üsse ilk çıkış geceye denk geliyordu. Gün 200 → 300 saniye, oyun gündüz başlıyor.
- Düzeltildi: uzaydan gezegen düz bir topa benziyordu; ilk kademe ayrılması önceden anlatılmıyordu; kurulabilir yer "Yeni bina" diye duyuruluyordu.
- Açık: ilk uçuş yaklaşık 14 saniye. Rampa 2 (800 demir, 400 buz, 250 titanyum) ilk uçuştan sonra uzak bir sıçrama (6. güne).

## Sürükleyici fikirler (`surukleyici-fikirler.md`)
Kullanıcı dosyayı "uygula, dene, düzelt" diye verdi. Yön: **Aşağıda biri var. Sana cevap veriyor. Ve ışığın bitmek üzere.** Her eklenti merak, bağ ya da gerilimden birini besler.
Sıra: 1 Yük Zinciri ve Son Nefes (yapıldı), 2 Aşağıdaki, 3 ilk 60 saniye, 4 kapı ve hikâye kararı, 5 Kayıp Madenciler, 6 seçimin geri dönsün, 7 kaçış. Her adımdan sonra oynanır; adım yeni iniş isteği doğurmuyorsa sonrakine geçilmez. Hikâye metinleri kullanıcı onayı olmadan değişmez (4. adım: önce liste).

### Adım 1: Yük Zinciri ve Son Nefes
- Kural `maden.js`: `zn` zincirdeki parça, `ZF`/`ZK` basamak ve çarpanlar, `du` düşen sepet, `nefes()` 0..1.
- Dosyadan sapma: basamaklar 5 parçada bir değil, sepetin yarısı / tamamı / 1,5 / 2 katında. 5'er parçayla sepet dolunca hep en üst basamaktaydı, risk kalmıyordu.
- Çarpanlar ×1,05 / ×1,15 / ×1,7 / ×2,5. ×3 geliri %25 sınırının üstüne çıkardı. Ölçüm: sepet dolunca dönen +%15, 1,5 kat kalan +%18, 2 kat kalan +%26.
- Sepet doluyken kazılan maden sepete girmez, zinciri büyütür ve aynı katmanda başka bir kayada yeniden çıkar; maden tükenmez.
- Pil bitince yarı yük (yankı taşlarının payı dahil) düştüğü yerde bekler. Yeni sepet düşerse eskisinin yarısı kasaya gelir. Haritada iğnesi var.

### Usta seviyeler (tavan yok)
Kullanıcı her şeyi en üst seviyeye çıkarıp "bitti" dedi; bu "sonu yok" kararına tersti.
- Bina en üst seviyeye gelince yükseltme sürer: "Usta 1, 2, 3…". Roketin dengesi değişmez, etkisi madene yazılır (`USTA`, `S.say.u_<bina>`). Fiyat her adımda ×1,45. Yeni gezegene de gelir.
- Kristal parçaların 6 sınırı kalktı (Tarayıcı hariç). Matkap, pil, sepet ve vagon sınırını Dipsiz Kuyu bölümleri yükseltir; panel bunu söyler.

### Kazma görüntüsü (oyunun kalbi)
- Kaya matkabın önünde levhalara ayrılır (`KIRIK` gölgelendiricisi, `madensahne.js`): çatlak büyür, levhalar tek tek kopar. Çatlağın rengi maddeye göre: taş ve toprak kızıl, buz mavi, kristal yeşil.
- Temas yerinde kıvılcım çizgileri ve toz; kırılınca iri parçalar; kazılmış tünelin tabanında kalıcı moloz.
- Isı parlaması kısık tutulur: ilk denemede kaynak makinesi gibi patlayıp çatlakları örtüyordu.
- "Normal" grafikte çatlak ve ısı kapalı, moloz ve parçalar açık.

### Kırılma sesleri
- `src/kirik.js`: 16 madde sesi hesapla üretilir (dosya yok). Kazarken aynı maddenin ufalanması, kırılınca tam sesi çalar. Her birinin 3 çeşidi var, perde de hafif oynar.
- Madene inince sesler azar azar hazırlanır; ilk vuruşta takılma olmaz.
- `test/kirik.test.mjs` seslerin temiz ve birbirinden farklı olduğunu ölçer. Kulakla denetim kullanıcıda.
- Kullanıcı kırılma seslerini onayladı.

### Adım 2: Aşağıdaki (`src/takas.js`)
- **Takas oyuğu:** 2., 3. ve 4. durağın 3 ile 6 hücre yanında (kuyu bölümlerinde de). Eski madenlerde de açılır; damara, mağaraya, odaya dokunmaz. Yanındayken 1 ile 5 arası maden bırakılır.
- **Değişim görülmez:** sepet bir kez boşalmış ve oyuncu 9 hücreden uzakta olmalı. O zaman aşağıdan dört vuruş gelir (3 + 1). Üsteyken de duyulur.
- **Hediyeler:** dosyadaki altı hediye sırayla. Beşi üsteki rafta (kuyu kulesinin solunda) sergilenir; el izi de rafa girdi. Alınca matkabın önünde büyüyüp döner. Metinler günlükte, Kalıntılar sayfasında.
- **Altıncıdan sonra sürer:** 3 ve üstü bırakınca en yakın bulunmamış damara ya da mağaraya tünel açılır; az bırakınca parlak taş gelir; arka arkaya üç kez tek parça bırakılırsa oyuk boş kalır.
- **Ritim:** Vuruş Katı'ndaki gizli oda artık üç vuruşluk ritimle açılır (iki aralık, kısa .32 sn ya da uzun .78 sn). Yanlışta ceza yok, ritim değişir. Hiç dokunulmazsa baştan çalar. Ses kapalıyken ekrandaki noktalar yanar. İlk ritim hep uzun-uzun.
- Arayüzsüz bot için oda eskisi gibi kendiliğinden açılır (`D.rtY` yalnız oyunda 1).
- Soğuk mavi ışık oyuğun ve hediyelerin rengi. Buz katmanı da mavi; ayrım görsel kurallar adımında ele alınacak.

## Sesler (0.12)
- Kullanıcı parlak maddelerdeki çan sesini beğenmedi. Demir, titanyum, kristal, altın ve buz artık Gemini'de yaptırdığı kayıtlardan çalıyor; diğerleri hesaplanan seslerle duruyor, hangileri kötüyse numarasını söyleyecek.
- Dört müzik (üs, üst katlar, derin katlar, uçuş) kullanıcıdan. Menüde ayrı Müzik düğmesi var.

## 0.13 ve astronot
- Kullanıcı müziği ve madde seslerini beğendi. Toprağın teneke sesi ve roketin çarpma sesi değişti.
- Phobos astronotu "çok donuk" bulundu: Gemini'de karakter ve hareketleri yaptırılacak, Phobos'a kare kare gömülecek (duruş, çömelme, sıçrama, iniş, sevinme). Karakter sağa bakar, sola giderken aynalanır.

## Kalan işlerin paketleri (kullanıcı onayladı: A ile başla)

- **A:** İlk 60 saniye + Kaçış. Menüye "Açılışı izle".
- **B:** Kapı ve hikâye, tek başına (kayda dokunuyor; "mesajı gönderen sensin" metinleri önce listelenir, onaysız değişmez).
- **C:** Kayıp Madenciler + Seçimin geri dönsün.

### Kullanıcının yeni fikirleri (henüz yapılmadı)

1. **Zor başlangıç:** Yeni oyuncu toprakta "yağ gibi" ilerlemesin; kazmak başta ağır olsun, güçlendikçe açılsın.
2. **Matkap ve roket seviyeleri:** Her seviyenin ayrı görünüşü olsun, seviyeler şimdiki kadar hızlı ilerlemesin. (1 ile birlikte denge işi; eski kayıtlar güç kaybetmemeli.)
3. **Astronotla gezme:** Gezegene inip içeride astronotla dolaşmak. Kullanıcı "çok ilerisi" dedi, unutulmasın.
4. **Açılış hikâye animasyonu:** Gemini'ye yaptırılacak. A'daki oynanan açılışın önüne gelir, atlanabilir olmalı.
5. **Matkap ısınsın:** Uzun ve sert kazınca ısınıp yavaşlasın, soğuyunca toparlansın. (1 ve 2 ile aynı denge işinde ele alınmalı; Kırağı'daki "ısını koru" kuralıyla çakışmamalı.)
6. **Çevrim içi birlikte kazma (çok ileride, Play Store'a çıkarsa):** arkadaş roketiyle oyuncunun gezegenine gelir, kendi matkabını getirir, ikisi yeraltını aynı anda kazar. Seviyeye bağlı olacak: herkes herkese yardım edemez.

Kullanıcı aklına geldikçe yazacak: buraya ekle, sırası gelince yapılır.

## Paket A yapıldı (0.17)
İlk 60 saniye ve Kaçış oyunda; kullanıcının yorumu bekleniyor. Sonraki: Paket B (Kapı ve hikâye). Gemini'nin hikâye animasyonu gelince açılıştaki üç vuruşun önüne konur.

## Paket A onaylandı, Paket B yapıldı (0.18)
- Kullanıcı kaçışı beğendi ("iyi iyi"); ışıktan kolay kaçtığını söyledi ama değişiklik istemedi.
- Kapı artık silmiyor: ana şehir ve koloniler arasında gidip gelinir, koloniler ana şehre maden yollar, üste kapı dikilir.
- "Mesajı gönderen sensin" metinleri kaldırıldı, Mars adı Veyra oldu (0.19, kullanıcı onayladı).
- **Metin üslubu:** kullanıcı bilmece gibi, gizemli cümleleri saçma buldu. Metinler kısa, düz ve ne dediği belli olmalı. Gizemi yalnız elçiler ve yeraltı izleri taşır.
- Phobos, Deimos ve Jüpiter adları uçuş gününde değişecek.
- Kullanıcı 0.19'u deneyip dönecek; bu sırada Paket C'nin Kayıp Madenciler kısmına geçilmesini istedi.

## Paket C, birinci yarı: Kayıp Madenciler yapıldı (0.20)
- Dört kişi: Mirel (fırın), Tovan (lamba atölyesi), Sefa (harita masası), Osk (çan kulesi). Sözler düz üslupla yeniden yazıldı.
- Fikir dosyasından farkı: pil +5 yerine %8 (yüksek seviyede de hissedilsin), büyük sepette kişi beş yerine sepetin dörtte birini tutuyor.
- Sonraki: Seçimin geri dönsün (elçi güveni işe yarasın, kalan elçi olayları).

## Paket C, ikinci yarı: Seçimin geri dönsün yapıldı (0.21)
- Güven 30, 60 ve 80'de işe yarıyor; o gücün adamı madende durakta bekliyor.
- 12 yeni teklif eklendi (toplam 18), hepsi önceki bir seçimi ya da kurtarılan kişiyi hatırlıyor. Öykü dosyasındaki 30 olaydan 12'si daha duruyor; kalanlar bilmece gibi olduğu için alınmadı.
- Eski "açık sorular" kalktı, yerine madende bulunan ipuçları geldi.
- Teklifler bitince üç güç sırayla sipariş veriyor, sonu yok.
- Paketler (A, B, C) tamam. Sonraki: kullanıcının 1, 2 ve 5. fikirleri (zor başlangıç, matkap ve roket seviyeleri, ısınma) tek denge işi olarak.

## Zor başlangıç, araç seviyeleri ve ısınma yapıldı (0.22) (1, 2 ve 5. fikirler)
- Matkap %55 hızla başlar. Botta 2. seviye 2,6 yerine 6, 3. seviye 10 yerine 11-18. dakikada geliyor; ilk gezegen 28 dakikadan 27-31'e çıktı.
- Her seviyede matkap değişiyor: üç seviyede bir yeni araç, arada yeni parça. Roket aynı.
- Matkap ısınıyor. Dikkatli oynayan çok az vakit kaybeder, güçlü matkap zor ısınır.
- Kalan fikirler: 4 (açılış hikâye animasyonu), 3 ve 6 (çok ileride).

## Açılış hikâye filmi yapıldı (0.23) (4. fikir)
- Beş sahne, 22 saniye: gezegen, yankı taşı, üç güç, eski ocak, iniş. Sonunda ışıklar söner, üç vuruş gelir. Menü → Açılışı izle ile yeniden izlenir.

## Baştan sona oynama turu (0.24)
- Düzeltilen: gizli oda hatası, Kırağı'da ısınma ile soğuğun çakışması, uçuş ödülünün madenin yanında önemsiz kalması, demir darlığı (yüksek matkap seviyesi titanyum da ister), dibin uçuştan çok önce bitmesi (alt katman toprağı ağırlaştı), kurtarılacak madencinin matkabın altında kalması.
- Kalıntılar bölümündeki 20 not düz cümleye çevrildi (0.25, kullanıcı onayladı).
- Açılış ekranında kullanıcının logo animasyonu sesiyle oynar, bitince yalnız taş yanıp söner (0.26). Menü → Açılışı izle de logodan başlar.

## 0.27
- Logo animasyonu her açılışta oynar, dokununca geçilir.
- Madendeki hışırtı müzikten değil, oyunun kendi motor ve rüzgâr sesindendi. Kısıldı, müzik öne alındı.
- Otomatik matkabın rayı yavaş döşenir. Önünde kaya varsa durur, haber verir, yol açılınca sürer.

## Kısım kısım oynama turu
Sıra: 1) ilk 10 dakika ✅ 0.28, 2) orta maden ve raylar ✅ 0.29, 3) üs ve elçiler ✅ 0.30, 4) uçuş ve duraklar ✅ 0.31, 5) Dipsiz Kuyu ✅ 0.32.
- 0.28: harita keşfedilen yere sığacak kadar yaklaşır; tek seçenekli sekmeler gizli; vagon yükseltmesi ilk otomatik matkapla, koloni görevi koloni yeriyle açılır.
- 0.29: ilk 9 dakikada demir yetişmiyor, buz birikiyordu; durak, otomatik matkap ve matkap (2. seviyeden sonra) buz da ister. Hırsız belirginleşti, ok peşinden gider, haritada iğnesi var.
- 0.30: koloni üretimi seviye başına 1,25 kat katlanır (yükseltmek anlamsızdı). Elçi konuşmasında sıradaki güven faydası yazar. Şehir küçükken üs görünümü yaklaşır ve ortalanır.
- 0.31: kapıdan sonra uçuşun hedefi yoktu; artık sonsuz gezegen dizisi var, her biri bir kez kristal verir. Adlar: Phobos → Orsa, Deimos → Delva, Jüpiter → Tarmun. Fikir (sorulmadı): Delva'ya sondaj deliği durağı.
- 0.32: kuyuda seviye fiyatı 1,95 kat büyüyor, maden 1,5 kat değerleniyordu; matkap beş bölüm 6'da kalıyordu. Fiyat 1,26 kat büyür, dört madene bölünür. Fikir: altı yerin hepsi ilk bölümde görülüyor; ileriki bölümlere yeni yerler.
- 0.32: taş ve toprak kırılma sesleri kullanıcının yeni kayıtlarıyla değişti; toprak daha gür ve uzun olduğu için `TOP` düzeyi kısıldı.
- 0.33: kuyuya altı yeni yer (göl, eski istasyon, durmuş çark, yıldız odası, dikili taşlar, uyuyan dev); 2-7. bölümler birer tane açar. Eskiden açılmış bölümler değişmez.
- 0.34: demir sesi kullanıcının yeni kaydıyla değişti (eskisi cızırtılıydı).
- 0.35: Uygulama simgesi açılış logosunun amblemi (`android/icon.py`). Delva durağı: halatla iniş, basılı tut fren, 8 kapak, 3 kristal; sonunda delik devam eder, dibi gösterilmez. Sırada Gemini'den gelecek üç ses var: `gol`, `cark`, `dev`; sonra menüler ve 2.-3. gezegen dengesi.
- 0.36: Göl, çark ve devin kendi sesi var (kullanıcının Gemini kayıtları); dev uyurken nefesi duyulur. Sırada: hırsıza animasyon (resim + `yuru`, `cal`, `yakala` videoları, pembe fon #FF00FF), menüler, 2.-3. gezegen dengesi.
- 0.37: Hırsız artık kullanıcının Gemini videolarından gerçek görünümlü yaratık (yürür, maden koparır, yakalanınca kabuğuna çekilir). İstenirse aynı yöntemle ışıldak ve solucan yapılır. Sırada menüler ve 2.-3. gezegen dengesi.
- 0.38: Menüler elden geçti (simgeler, anahtarlar, ortak levha). 
- 0.39: Solucan ve ışıldak da kullanıcının videolarından gerçek görünümlü oldu. Sırada 2. ve 3. gezegen dengesi.
- Karar: Üste gezinti. Üsse in → astronot arkadan görünür, parmakla yürür; gökte iki ay (Orsa, Delva); göğe bakma; ayrı müzik. Sonra kapılar, insanlar, arızalar (ceza yok). Eski düğmeler kalır. Videolar (arka, on, yan, gok) ve gezinti müziği kullanıcıdan bekleniyor.
- 0.40: Gezintinin ilk adımı yapıldı (yürüme, iki ay, göğe bakma, ayak sesi; madene, rokete, kapıya, elçiye ve madencilere yürüyerek ulaşma). Müzik ve astronot videoları bekleniyor. İkinci adım: bina önlerinde işler, arızalar (ceza yok).
- 0.40: Kullanıcının 15 astronot videosu ve gezinti müziği geldi. Kullanılan: arkadan yürüyüş, arkadan koşu, kendi çevresinde dönüş, eli kaskında bakış. İleride: zıplama, yerden alma, yandan/önden yürüyüş ve koşu. Kural: kareler kesik kesik olmasın, karakter yalpalamasın, hareketten harekete geçiş kesiksiz.

- 0.40 oynama turlarında bulunanlar: üs kamerası bazı açılarda tepenin içine giriyordu (eski hata), koşu/yürüyüş arası karışık kalıyordu, tezgâhların dokunma alanı küçüktü. Hepsi düzeldi, testleri var. Kullanılmayan videolar (zıplama, yerden alma, yandan ve önden yürüyüş/koşu) 2. adım (üste küçük işler) için bekliyor.
- 0.41: astronot durunca adım ortasında donuyordu (duruş yürüyüş karesinden alınmıştı). Artık adımını tamamlayıp gerçek duruşa geçiyor; geçişler solma yerine üretilmiş ara kareler.
- 0.42: astronotun çantası her videoda başka çıkıyordu (hepsi yandan resimle başlıyordu). Kullanıcı sırttan başlangıç resmiyle yeni videolar yaptırdı; kalkış, yürüme, koşma, yavaşlama, duruş ve göğe bakış artık onlardan.
- 0.43: Üste küçük işler: makine arızası (ceza yok, onarınca sonraki sepete fayda) ve göktaşı. Onarma ve yerden alma için iki video komutu verildi, bekleniyor. Kullanıcı astronotun tepeden ve yandan bakınca bozulduğunu gösterdi: eğim sınırlandı, ışık taşması ve dönüş gecikmesi düzeltildi. Üstteki siyah şerit kaldırıldı.
- 0.44: Kullanıcı göğe animasyon istedi: kuzey ışıkları (her gezegende başka renk), kayan yıldızlar, yıldız yağmuru, titreyen yıldızlar, gündüz bulutları. Video değil, kodla çizilir. Unity'ye geçilmiyor; Play Store hedefi var, önce orta seviye bir telefonda 20 dakika denenecek.
