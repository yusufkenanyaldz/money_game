# Mars Kolonisi: Tasarım Rehberi

Claude Code için. Yol haritası raporuyla birlikte kullanılır; bu dosya yalnız görünüm ve arayüzü yönetir.

- **[Ölçüm]**: oyun çalıştırılarak ya da renk hesabıyla bulundu.
- **[Kaynak]**: bağlantısı verilen belgeye dayanıyor.
- **[Öneri]**: tasarım kararı. Sayılar başlangıç değeridir, telefonda bakılarak ayarlanır.

Örnek uygulama: `Mars_Kolonisi_tasarim_ornegi.html`. İşareti **(örnekte var)** olan maddeler orada çalışıyor. Bu dosya derlenmiş kopyadır; değişiklikler ondan kopyalanmaz, asıl kaynak projeye yeniden uygulanır.

## 1. Yön

**Yorgun ama bakımlı bir keşif üssü, çok büyük ve sessiz bir gezegende.**

1. **Ölçek:** Üs küçük, gezegen büyük görünür. Ufuk her zaman kadrajdadır.
2. **Işık insanındır:** Sıcak ışık (pencere, lamba, motor) koloniye, soğuk mavi-yeşil ışık sinyale ve Kapı'ya aittir. Soğuk ışık hikâye ilerledikçe artar.
3. **Önce okunurluk:** Oyuncu bir şeyin "topla" mı "kaç" mı olduğunu yarım saniyede anlar.
4. **Az söz:** Hikâye önce görüntüyle, sonra tek cümleyle anlatılır.

Korunacaklar: Barlow Condensed, koyu kahve paneller, turuncu gövde çizgileri, prosedürel modeller, dikey ekran.

Dayanak: Dorfromantik ekibi paletleri gri tonda denetliyor, önce siluetin net olmasını istiyor ve gece modunu da yeni bir biyom gibi renk kümesi değiştirerek kuruyor [Kaynak 1]. Alto's Odyssey'nin sanatçısı biçimi özüne kadar sadeleştirip boşluğu oyuncuya bırakmaktan ve hikâyeyi çevreyle sezdirmekten söz ediyor [Kaynak 2].

## 2. Bulunan sorunlar

| # | Sorun | Dayanak | Öncelik |
|---|---|---|---|
| 1 | Üs ekranında gökyüzü görünmüyor. Kodda gündüz, gece, yıldız ve güneş var ama dikey telefonda başlangıç kamerası onları kadraj dışında bırakıyor | [Ölçüm] 390×844 ekran görüntüsü | Yüksek |
| 2 | Demir ve lav aynı turuncu; toplanacak şey tehlikenin içinde kayboluyor | [Ölçüm] aynı sahne, karşılaştırma görseli | Yüksek |
| 3 | Yeni gezegenler yalnız renk çarpanı alıyor. "Yeşil Mars" kahverengi, "Mavi Mars" gri-kahve, "Solgun Mars" ilk Mars'la neredeyse aynı | [Ölçüm] dört gezegenin görüntüsü | Yüksek |
| 4 | Dört madenin simgesi aynı kare; ayrım yalnız renkte. Buz ile titanyumun renk farkı (ΔE76) 14,7; yeşil körlüğü benzetiminde 6,7 | [Ölçüm] | Yüksek |
| 5 | Duyuru yazısı matkabın ve engellerin üstüne biniyor | [Ölçüm] | Orta |
| 6 | Hasar parlaması bütün ekranı kızartıp pil yazısını okunmaz yapıyor | [Ölçüm] | Orta |
| 7 | "Ses" 59×40, "Görevler" 102×42 px. Android 48×48 dp, Apple 44×44 pt alt sınır veriyor | [Ölçüm] + [Kaynak 3, 4] | Orta |
| 8 | Fırlat, Yükselt, Al ve bildirimler aynı turuncu; asıl eylem öne çıkmıyor | [Öneri] | Orta |
| 9 | Kalıntılar yalnız yazı listesi; bulma anının görsel bir ödülü yok | [Ölçüm] | Düşük |

## 3. Renk rolleri

Her rengin tek görevi vardır.

| Rol | Renk | Kural |
|---|---|---|
| Asıl eylem | `#e2622a` | Ekranda aynı anda tek dolu turuncu düğme |
| İkinci eylem | `#e9dccd` | Kazıya in |
| Küçük eylem (Al, Topla) | Çerçeve `#ff9a56`, dolgu yok | Asıl eylemle yarışmaz |
| Tehlike | Koyu kabuk + `#ff5a1a` kenar | Her tehlikede koyu gövde ve parlak kenar |
| Enerji, pil | `#ffd25a` | Yalnız pil ve yakıt |
| Sinyal, Kapı, turbo | `#8ff0ff` | Başka yerde kullanılmaz |
| Panel | `#22130d`, metin `#f3e9de`, ikincil `#dcc7b7` | |

**Madenler renk ve biçimle ayrılır (örnekte var):**

| Maden | Simge | Renk | 3B biçim |
|---|---|---|---|
| Demir | Daire | `#c98662` | Açık bakır yuvarlak topak |
| Buz | Altıgen | `#a9dcec` | Dağınık kıymık |
| Titanyum | Kare | `#b9c3d6` | Köşeli kütle |
| Kristal | Dik elmas | `#7ff0c4` | Dik yıldız |

Bilgiyi yalnız renge yüklememek hem Game Accessibility Guidelines'ın hem Xbox rehberinin temel kuralı [Kaynak 5, 6].

## 4. Üs ekranı

- **Kamera (örnekte var):** dikey ekranda açı 0,42 → 0,16 rad; bakış noktası yukarı alınır. Ekranın üst üçte birinde ufuk kalır. Bina seçilince eski yakın kadraja döner.
- **Mavi gün batımı (örnekte var):** Mars'ta gün batımı gerçekten mavimsidir, çünkü ince toz mavi ışığı kırmızıdan daha verimli geçirir [Kaynak 7]. Parlaklık en çok güneşin çevresinde artar. Oyunun en akılda kalan görüntüsü bu olmalı.
- **Canlılık:** gece pencereler sırayla yanar, araçlar farla dolaşır, seviye yükselince ışık sayısı artar.
- **İlerleme gökyüzünde görünsün:** uğranan her durak gece göğüne eklenir (uydu geçişi, Phobos, Deimos, sonunda Kapı'nın soluk halkası).
- **Bilinen kusur:** kamera alçalınca soldaki tepede birkaç kaya havada gibi duruyor. Kaya yüksekliğini arazi ağıyla aynı noktadan örnekleyin ya da dik yamaca kaya koymayın.
- **Üst şerit:** açık gökyüzünde yazı okunsun diye koyu geçiş gerekir (örnekte var). 360 px genişlikte "Kristal" ile "Ses" birbirine çok yaklaşıyor; Ses bir ayarlar simgesine dönüşmeli.

## 5. Gezegen paletleri

Tek renk çarpanı yerine her gezegene ayrı **zemin, gök ve sis** değeri verilir. Çarpan, turuncu zeminden maviyi ya da yeşili çıkaramadığı için bugünkü yöntem sonuç vermiyor.

Örnekteki doğrusal RGB değerleri (`setRGB`):

| Gezegen | Zemin çarpanı | Gök çarpanı | Sis |
|---|---|---|---|
| Mars | 1, 1, 1 | 1, 1, 1 | .485, .254, .133 |
| Mavi | .8, 2.7, 6.6 | .34, .72, 1.45 | .20, .34, .47 |
| Yeşil | .42, 1.75, 1.5 | .62, 1.05, .9 | .27, .35, .22 |
| Mor | .62, .95, 4.2 | .75, .5, 1.3 | .30, .17, .36 |
| Solgun | 1.35, 3.3, 4.6 | .95, 1.12, 1.05 | .55, .45, .29 |

Kurallar:

- Palet `data/planets.ts` içinde durur. Kazı duvarı, uçuş göğü ve küre de aynı paletten beslenir (örnekte yalnız üs değişti).
- Binalar ve arayüz renk değiştirmez; koloni her gezegende tanınır.
- Renk tek başına yetmez: her gezegen **bir ufuk silueti ve bir hava olayı** da alır. Rapordaki kurallarla eşleme: Kırağı = buz levhaları ve ince kar; Demir Ova = toz duvarı; Çatlak = yarık ve buhar; Mağara Dünyası = çökmüş tüp ağızları; Hafif Ay = siyah gök ve keskin gölge.

## 6. Kazı

- **Lav (örnekte var):** neredeyse siyah kabuk, ince parlak çatlak, belirgin kenar. Işık yayar ama alanı doldurmaz.
- **Demir (örnekte var):** açık bakır; lavın koyu kabuğu üstünde parlar.
- **Derinlik bölgeleri:** 0-160 m kızıl, 160-300 m kahve, 300-520 m mavi-gri, 520 m sonrası mor-siyah. Kodda bu geçiş var ama yumuşak; her sınıra ince bir katman çizgisi ve tek kelimelik ad eklenir.
- **Uyarı sırası:** tehlike kadraja girince kenarı bir kez parlar, çarpınca kısa sarsıntı olur.
- **Hasar (örnekte var):** parlama kenarda ince kalır, arayüz boyanmaz.
- **Kalıntı:** oyun bir saniye yavaşlar, nesne ortada döner, adı yazılır. Aynı 3B nesne Kalıntılar ekranında rafta durur; bulunmamış olan siluettir.

## 7. Uçuş

- Çarpılacak kaya: koyu gövde, sıcak kenar ışığı. Alınacak halka: soğuk mavi. Bu ayrım hiçbir gezegende bozulmaz.
- Her durağın 3 saniyelik kendi kadrajı olur; duyuru gökcismini kapatmaz.
- Asteroit kuşağı seyrek olur; büyük ve yavaş kayalar, uzun boşluk.
- Kapı ilk kez uçuşun ortasından itibaren çok uzakta bir ışık noktası olarak görünür.

## 8. Arayüz kuralları

| Konu | Kural |
|---|---|
| Dokunma alanı | En az 48×48 px |
| Metin | Oyun içi en az 16 px, ayarla %100/125/150 |
| Kontrast | Normal metin 4,5:1; büyük metin ve pasif öğe 3:1. Değişken zeminde en kötü nokta ölçülür [Kaynak 8] |
| Duyuru | Üst çubuğun altında, koyu zeminli, en çok iki satır; oyun alanının ortası boş (örnekte var) |
| Aralık | 4, 8, 12, 16, 24 px |
| Köşe | Düğme 6, panel 10, eylem düğmesi 12 px |
| Hareket | Basma 80 ms, panel 180 ms, ödül 400 ms. Azaltılmış harekette sarsıntı ve ölçek yok |
| Bina düğmeleri | Sayı ve yazıya ek olarak bina silueti |
| Yetersiz maden | Kırmızı sayıya ek olarak "461 eksik" yazısı |
| Pasif düğme | Soluk renge ek olarak nedeni yazılır |

## 9. Uygulama sırası

Aşama 0 bitmeden başlamayın. Her adım ayrı commit, her adımda önce/sonra görüntüsü.

**T1, okunurluk**
> Tasarim_Rehberi.md bölüm 3, 6 ve 8'i oku. Maden simgelerini biçimle ayır, lav ve demir malzemesini değiştir, duyuruyu üst çubuğun altına al, hasar parlamasını kenara indir, dokunma alanlarını 48 px yap. Oynanış sayılarına dokunma. Playwright ile 360×640 ve 390×844 boyutlarında önce/sonra görüntüsü üret; gri ton kopyasında maden ile lavın ayrıldığını göster.

**T2, ufuk ve gün döngüsü**
> Bölüm 4'ü uygula: dikey kamera, mavi gün batımı, gece ışıkları, havada duran kayalar. Bina seçimi ve parmakla döndürme aynen çalışmalı. Gündüz, gün batımı ve gece görüntülerini ver.

**T3, renk rolleri**
> Bölüm 3'teki rolleri tek bir token dosyasına topla; kodda başka sabit renk kalmasın. Her ekranda en çok bir dolu turuncu düğme olsun. Kontrastı testle ölç.

**T4, gezegen kimliği** (yol haritası Aşama 5 ile)
> Bölüm 5'i data/planets.ts'e taşı; üs, kazı ve uçuş aynı paletten beslensin. Her gezegene bir siluet ve bir hava olayı ekle.

**T5, ödül anları** (Aşama 6 ile)
> Kalıntı bulma sahnesi, 3B kalıntı rafı ve durak kadrajları.

**Kabul ölçütleri**
- Oyunu bilmeyen biri tek kazı görüntüsünde toplanacak ve kaçılacak şeyleri doğru gösteriyor.
- Beş gezegenin üs görüntüsü yazı olmadan ayırt ediliyor.
- Metin kontrastı bölüm 8'deki sınırları geçiyor.
- Orta seviye gerçek bir telefonda kare hızı T2 öncesine göre %10'dan fazla düşmüyor. **Bu henüz ölçülmedi**; ufuk açılınca çizilen alan büyüyor.

## 10. Araçlar ve üs ayrıntıları

Görsel: `Arac_tasarimlari.png`. Model kodu: `Arac_modelleri.js` (okunur kaynak; projeye bu dosya taşınır). Bütün modeller oyunun kendi basit geometrileriyle kuruldu, dış dosya yok.

**Ortak dil:** kemik beyazı gövde, koyu alt takım, tek turuncu şerit, sarı hareketli parça, açık mavi cam, sıcak far. Her aracın işi siluetinden anlaşılır.

| Üs aracı | Ayırt eden parça | Açılma (Koloni) |
|---|---|---|
| Gezgin | Yuvarlak basınçlı kabin, büyük cam, anten | Baştan |
| Cevher kamyonu | Açık kasa, görünen maden | 2 |
| Su tankeri | Yatay tank, mavi kuşak | 4 |
| Vinç | Palet, kırık kol, kanca | 6 |

| Matkap | Ayırt eden parça | Yol haritasındaki dal |
|---|---|---|
| Sondaj | Dar gövde, uzun burgu | Derin |
| Avcı | Geniş gövde, kısa burgu, iki toplama kolu | Geniş |
| Bilim | Çanak, üç numune tüpü | Bilim |

Matkap seviyesi görünür: uç rengi altın → çelik → kristal olur; 2'de hidrolik kollar, 4'te zırh dilimleri, 6'da halka ve tepe lambası eklenir.

| Roket | Ayırt eden parça |
|---|---|
| Hafif | Çıplak gövde, mavi ve altın şerit |
| Zırhlı | Her kademede gri plakalar |
| Kargo | İki yan tank, geniş üst bölme |

Motor seviyesi lüle sayısıyla görünür: 1, 3 (seviye 3), 5 (seviye 6).

**Üs ayrıntıları:** yollarda yürüyen astronotlar, güneş panelleri, sinyal çanağı, aydınlatma direği, yük kasaları, bayrak. Koloni seviyesiyle birer birer gelirler. Çanağın ucu mavidir; sinyal gelince yanıp söner.

**Örnekte olanlar:** dört üs aracı, bütün ayrıntılar, Sondaj matkabı ve seviyeleri, Hafif roket (Gövde 6'dan sonra Zırhlı). Avcı, Bilim ve Kargo yalnız görselde ve kodda; seçimleri yol haritası Aşama 4'te gelir.

**Bulunan hata [Ölçüm]:** eski araç yolu altı yapının da içinden geçiyordu. Yeni yol yapı platformlarının kenarından en az 1,1 birim uzak merkezden geçer (`ARYOL`).

**Performans [Ölçüm]:** aynı üs sahnesinde çizim çağrısı 34 → 59, üçgen 197 bin → 220 bin. Durağan ayrıntılar tek ağda birleştirilince çağrı sayısı düşer; T6'da bunu yapın.

**Zayıf nokta:** Hafif ve Zırhlı roket uzaktan birbirine benziyor. Hafif'in kanatları inceltilmeli, Zırhlı'nın burnu kütleşmeli.

**T6, araçlar** (T2'den sonra)
> Tasarim_Rehberi.md bölüm 10'u ve Arac_modelleri.js'i oku. Modelleri src/models altına taşı. Üs araçlarını ARYOL yoluna koy, ayrıntıları Koloni seviyesine bağla, durağan ayrıntıları tek ağda birleştir. Matkap ve roket görünüşünü tip ve seviyeye bağla, oynanış sayılarına dokunma. Her aracın ayrı görüntüsünü üret; üs sahnesinde çizim çağrısı 45'i geçmesin. Araç yolunun yapılarla kesişmediğini testle doğrula.

## 11. Yol haritası raporuna düzeltmeler

- **Yumuşak tavan:** "Seviye 8'den sonra çarpan 2,6" önerisi bugün işlemez, çünkü binalar zaten en çok seviye 8 (rampa 4). Ya sınır artırılır ya da çarpan seviye 5'ten sonra büyür.
- **Gezegen süreleri:** Raporda her gezegenin kısaldığı yazıyor. Bot ölçümünde böyle bir düzen yok; örneğin yüksek beceride 37,6 → 42,8 → 36,6 dakika.
- **±%5 kabul ölçütü:** Tohum bugün saatten üretiliyor. Önce sabit tohum gerekir, yoksa ölçüt rastgele geçer ya da kalır.

## Kaynaklar

1. https://80.lv/articles/how-dorfromantik-expands-its-cozy-world-through-minimalist-design
2. https://www.gamedeveloper.com/business/road-to-the-igf-team-alto-s-i-alto-s-odyssey-i-
3. https://developer.android.com/guide/topics/ui/accessibility/apps
4. https://developer.apple.com/design/tips
5. https://gameaccessibilityguidelines.com/?p=12
6. https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/103
7. https://svs.gsfc.nasa.gov/11875
8. https://devdocs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast.md

Renk körlüğü değerleri Machado 2009 dönüşümüyle, tam şiddette hesaplandı.
