# Şehir planı

Kullanıcının fikri (2 Ocak): köy değil şehir. Ekin ekilir, ekinle bina dikilir, üründen yapılanlar dışarıdan gelen siparişlere gider, şehir büyüdükçe yeni hayvanlar gelir, büyür, koşuya çıkar, gri dünyayı renklendirir.
Aşağıda **[K]** kullanıcının kararı, **[Ö]** öneri (onay bekler). Sayılar başlangıç değeridir, oynanarak ayarlanır.

## HİKÂYE (kullanıcının sözleri, 2 Ocak) — bütün oyunun omurgası
"Bir şehir var, gri dünyanın tam ortasında renklenmeye başladı. Burada birkaç hayvan var ve dışarıda renk topluyorlar, mağaraları gezip bilmeceli taşları birleştirip can suyu çıkarıyorlar ve kendilerine bir şehir inşa ediyorlar. Bu şehir önce tek katlı sıcak evlerle doluyor, sonra ise kat çıkmak zorunda kalıyorlar, çünkü diğer hayvanlar kapılarına gelip kendilerini şehre almalarını istiyorlar. O zaman hikâye buysa ilk başta sadece tilki açık olacak."
- **Karar: başta yalnız tilki açık.**
- Koşu = dışarıda renk toplamak. Taşlar = mağarada bilmeceli taşlar, can suyu. Tarla ve fırın = şehri kurmak. Kat çıkmak = kapıya gelen hayvanlara yer açmak; süs değil ihtiyaç.
- Şehir iki çağdır: önce tek katlı sıcak evler (her hayvana bir ev), yer kalmayınca kat çıkma.

## SİSTEMİN KURALI (kullanıcının sözü, 2 Ocak)
"Tilki toprağı ekip biçiyor, dışarıdan siparişler alıyor, onlara topraktan çıkan her şeyle bir şeyler yapıyor. **Bir şeyden her şey, her şeyden bir şey olmalı.**"
Açılımı [Ö]:
- **Bir şeyden her şey:** her ekinin her parçası işe yarar, hiçbir şey çöpe gitmez.
  - Buğday: tane → un → ekmek, kurabiye; sap → saman → ev duvarı ve çatı; kepek → yem; bir avuç tohum → yeni ekim.
  - Elma: meyve → tart, elma şekeri; çekirdek → yeni ağaç; budanan dal → çit, iskele.
  - Mısır: tane → mısır ekmeği, patlamış mısır; koçan → fırının ateşi; yaprak → paket sepeti.
  - Pancar: şeker → kurabiye, tart; suyu → kırmızı boya. Ayçiçeği: çekirdek → yağ; taç yaprağı → sarı boya.
  - Balkabağı: içi → çorba, tart; kabuğu → sokak feneri (şehrin ışığı; yeni hayvanları o ışık çağırır).
  - Toprağın kendisi: kil → tuğla → ev, kat, fırın.
- **Her şeyden bir şey:** büyük işler tek ekinle olmaz, hepsinden ister. Ev = tuğla + saman + dal + fener. Yeni gelen hayvanın karşılaması = ev + sofra + ışık. Büyük sipariş = birkaç ürünün birlikte yollanması.
- "Binalar ekinle dikilir" kararının anlamı artık budur: saman ve kerpiçten duvar.
- Karışmaması için ekinler birer birer açılır. İlk parçada YALNIZ buğday: tane, sap, kepek.

## Yapılanlar
- **3.9.24, tilkinin ilk evi:** buğday biçilince tane ve sap birlikte gelir; 200 saman arsaya dökülür, ev küp küp yükselir, gri kalır, oyuncu boyar (462 küp), penceresi yanar, çevresi renklenir, tilki kapısında durur. Arsa köye girince ilk görünen köşede, aparat avlusu geriye kaydı. Aynı sürümde düzelen eski hata: boyanmış traktör oyun kapanınca hurdaya dönüyordu.
- **3.9.25, tilki yalnız başlar:** uyanmamış ve yolda bulunmamış hayvan evde görünmez, adı hiçbir yazıda geçmez (`tanis`, `gorunen`, `izli`). Yerine "Uzakta biri var: Orman, 2. yol" yazısı çıkar, dokununca macera haritası açılır; yeni düğme tanıtılırken bekler. Yolda bulununca adı ve kendisi görünür. Eski kayıtta uyananlar durur.
- **3.9.26, fırın ve mektuplar:** tilkinin evi bitince saman caddenin öbür yanındaki fırın arsasına gider (200 saman, oyuncu boyar). Tarla buna yer açmak için 4 birim öne alındı. Değirmene boşaltılan buğdayın 1'i 1 un olur, kepeği eskisi gibi 80'de 1 yem. Fırın yanınca leylek ilk mektubu getirir; fırında 20 saniye pişer, ilk ekmek ve ilk kurabiye **gri çıkar ve bir kez boyanır**, sonra hep o renktedir. Paketi leylek götürür, teşekkür yazısı, boya ve müşterinin pulu gelir (14 pul, albüm). Kurallar `src/posta.js`, pul resimleri `src/pul.js`, ürün modelleri `src/urun.js`, leylek ve kutu `src/postasahne.js`, ekran `oyun.js` `postaUi`. Sınav `posta.test.mjs`, `firin.cjs a|b|c`.
  - İlk iki mektup sabit (Karınca 2 ekmek, Kırkayak 40 kurabiye) ve geri yollanamaz; ürünleri onlar öğretir. Süre ve ceza yok. Ortalama mektup 36 un, 40 boya.
- Sırada: elma bahçesi ve elmalı tart, büyük sipariş; sonra apartman ve aslan. Gedikli müşteri (üç paket) için sayaç hazır (`S.koy.po.g`).

## Kullanıcı kararı: KIYAFET YOK (2 Ocak)
"Kıyafet işin rengini bozuyor. Çoraplar vs içinde koyun yünü lazım olacak." Çorap, kazak, dokuma evi, pamuk ve yün plandan çıktı. Doğan kural: **her ürünün bütün malzemesi topraktan gelir.** Süt, yumurta, yün, bal da yok; hayvandan bir şey alınmaz. Boynuz çorabı şakasının yerini müşteriye göre yemek aldı.

## Tek cümle
Dünyanın gri yerlerinden mektuplar gelir; sen şehrinde üretip onlara renkli bir şey yollarsın, onlar da bir gün şehrine taşınır.

## Büyük halka
ek, biç → (a) inşaata boşalt, bina yükselsin, boya → (b) fırında ürün yap → mektuba paket yolla → şehir ün kazanır → yeni gri hayvan gelir → boya, büyüt → onunla koş → koşudan tohum bul → yeniden ek

## Her şeyin tek işi olsun [Ö]
| Şey | Nereden gelir | Neye yarar |
|---|---|---|
| Ekin | tarla | bina diker [K], ürün olur [K] |
| Boya | koşu, mektuplar | hayvan, araç ve aparat alır |
| Yem | değirmende undan kalan kepek | hayvan büyütür |
| Can suyu | taşlar | bekleyen bir şeyi hemen bitirir |
| Tohum | koşu | yeni ekin çeşidi |
Yeni para birimi yok. Bugün yapılar boyayla alınıyor; bu sistemde yapı ekinle dikilir, boya canlıya ve araca kalır. Eski kayıttaki yapı seviyeleri aynen korunur.

## Bina nasıl dikilir
1. Boş arsada gri iskele durur, üstünde ne istediği yazar: "Fırın, 200 buğday".
2. Traktörle kareye girersin, taneler akar, bina **küp küp yükselir**. Bir seferde bitmek zorunda değil, bıraktığın yerde bekler. [K: ekinle dikilir]
3. Bitince gri ve numaralıdır, **sen boyarsın**. Son küple kapısı açılır, bacası tüter, renk çevresine yayılır. [K: düğmeyle yükselmez]
4. Sonraki kat için yine ekin ister. Toprak bitmez, şehir yukarı büyür. Her kat başka görünür, her kat bir şey açar (yeni tarif, ikinci tezgâh ya da yeni bir daire).

## Binalar
| Bina | İşi | Katları |
|---|---|---|
| Değirmen (var) | buğday → un, kepeği yem | daha çok un |
| Postane | mektuplar gelir, paketler gider | 3 mektup, sonra 4, 5 |
| Fırın | ekmek, kurabiye, elmalı tart | her kat yeni tarif |
| Elma bahçesi | ağaçlar bir kez dikilir, hep verir | yeni meyve |
| Şekerleme evi [Ö] | meyve ve pancar → reçel, elma şekeri, kurutulmuş meyve | her kat yeni tarif |
| Apartman | her kat bir daire, her daireye bir yeni hayvan | sonu yok |
| Hurdacı | rakun, gri araç ve aparat satar (boyayla) | yeni araçlar |
Var olan fener kulesi, taş kapı, dağ kulübesi ve kuyunun koşuya faydası değişmez.

## Mektuplar [K: dışarıdan, bizim hayvanlar değil]
Müşterinin modeli gerekmez: mektup, pul üstünde küçük resmi, yolladığı yer. Böylece yüzlerce müşteri olabilir.
- Ren geyiği, kutup: "Halka kurabiye, bir düzine. Boynuzuma takıp yolda yerim."
- Kırkayak, bahçe: "Kırk kurabiye. Her ayağıma bir tane. Paylaşmam."
- Flamingo, tuz gölü: "Pembe tart. Rengimi yediğimden alıyorum, lütfen ciddiye alın."
- Zürafa, savan: "Çok uzun bir ekmek. Boğazımdan inene kadar tadı bitmesin."
- Ahtapot, derin su: "Sekiz ekmek. Hepsini aynı anda tutacağım."
- Kirpi, çalılık: "Yumuşak bir kek. Balonlu doğum günü olmadı."
- Karınca, yuva: "Bir kırıntı. Büyük olsun. Kırk bin kişiyiz."
- Tembel hayvan, yağmur ormanı: "Bir kurabiye. Acelesi yok. Gerçekten yok."
- Köstebek, yeraltı: "Elmalı tart. Göremem ama kokusunu bulurum."
Kurallar: üç mektup durur, **süre yok, kaçırma yok, ceza yok**; istemediğini geri yollarsın, yenisi gelir. Karşılığı boya, arada tohum, bir de **pul**. Pullar albümde birikir. Aynı müşteriye üçüncü paketten sonra müşteri "gedikli" olur ve taşınmak ister. Her beşinci mektup büyük sipariştir (bir köyün tamamı).
Paketi **leylek** götürür, mektubu da o getirir.

## Yeni hayvan nasıl gelir
Apartmanda boş daire varsa gedikli müşteri taşınır. Yolu gri topraklardan geçtiği için **gri gelir**, kapında durur. Boyarsın, uyanır, dairesine çıkar, ışığı yanar. Yemle büyür, sonra koşuya çıkar. İlki aslan (YouTube'da istendi), sonra koyun, zürafa.
Her biri yeni model, büyüme ve koşu demek: içinde en çok emek olan parça burası. Hepsi birden değil, birer birer gelir.

## Bizim hayvanların şehirdeki yeri [Ö]
Müşteri değil, çalışan: ayı fırıncı, tavşan bahçıvan, geyik postacı, fil tarlayı sular, baykuş gece bekçisi. Çalışan hayvan koşuya yine çıkar, hiçbir şey kısıtlanmaz.

## Renklenen dünya [Ö, en son]
Postanede gri bir dünya haritası. Paket giden yer ve oralı hayvanla koşulan yer biraz renklenir. Oyunun uzun hedefi: haritada gri yer kalmasın.

## Beklemek
Ekin 2 dakika (ilk hasattan önce 42 saniye), fırın 20-40 saniye. Üç ürün sıraya konur, oyuncu o sırada başka iş yapar. Saatlerce bekleme yok, çıkınca bozulan yok.
Yeni bir ürün **ilk kez** yapılınca örneği elle boyanır, sonra hep o renkte çıkar (kullanıcı: aynı şeyi tekrar boyamak sıkıyor).

## İlk sayılar
Bir tarla turu 3 dakika, 240 ekin. Fırın 200, postane 120, apartmanın ilk katı 240; sonraki katlar her seferinde biraz artar (ikiye katlanmaz). Ekmek 10 un, kurabiye 15, bir mektup 40-90 ekin tutar. Hedef: bir tur yarısı inşaata, yarısı siparişe yetsin.

## Kaçınılacaklar
Enerji, süreli sipariş, ekin çürümesi, parayla hızlandırma, aynı şeyi tekrar boyatma, aynı anda ikiden çok yeni şey öğretme.

## Yapılış sırası (her biri ayrı APK, beğenilmezse durulur)
1. **Postane ve fırın:** ekinle inşaat, boyama, ekmek ve kurabiye, üç mektup, leylek. Bakılacak tek şey: oyuncu bir sonraki mektubu merak ediyor mu?
2. **Elma bahçesi:** elmalı tart, havuçlu kek, mısır ekmeği; büyük sipariş.
3. **Apartman ve aslan.**
4. Hurdacı ile römork, şekerleme evi.
5. Dünya haritası.

## Yapılanlar
- **3.9.26:** fırın, mektuplar, leylek, ekmek, kurabiye, pullar.
- **3.9.27 (2 Ocak):** elma bahçesi (kirpinin mektubuyla gelen çekirdek, büyüyen ve bir kez boyanan ağaç, parmakla elma toplama, üç ağaca kadar), elmalı tart, büyük siparişler (Nehir köyü, Kutup istasyonu, Çöl kervanı, Ada pazarı), 18 pul. Havuçlu kek ve mısır ekmeği yapılmadı.
- **3.9.27, araçlar:** kullanıcı bir araç görseli yolladı ("Biçici, Römork, Traktör, Pulluk, Sulayıcı") ve hepsi ona göre yeniden yapıldı. Traktör 9 renk ve 991 boyanacak küp; eski kayıttaki yarım boyama oranıyla gelir, boyalı traktör boyalı kalır. Aletler şimdilik renkli ve hazır durur; hurdacı gelince gri satılıp boyanacak (kullanıcının eski fikri).
- Römork artık bütün tarlayı bir seferde taşır (360 buğday), saman yine 130'ar taşınır.
- **3.9.28, araç düz gider (kod 64):** direksiyon yumuşadı, başparmağın küçük oynaması aracı savurmuyor; ekranın sağında parmak yukarı giderse kamera yaklaşır, aşağı giderse uzaklaşır. Kullanıcının gerçek telefondaki yorumu bekleniyor.
- **3.9.29, apartman ve aslan (kod 65):** tart öğrenilince aslan üç mektup yollar (aralarında en az iki başka paket gider, geri yollanamaz, yeri `posta.js` `ASL/ASM`). Üçüncü pakette oda ister, fırının yanında apartmanın arsası açılır (`ister`), 200 samanla küp küp yükselir, oyuncu boyar. Boyanınca aslan gri topraklardan yürüyerek gelir, tepesinde fırçayla kapıda bekler (`src/konuk.js`), dokununca boyanır. Uyanınca dairesinin pencereleri yanar, köyde gezer, yavru başlar, beslendikçe yelesi çıkar. Koşudaki gücü: çarpınca kükrer, önündeki engeller devrilir. Damdaki dört dikme bir sonraki kat için.
  - Yeni daire eklemek: `evmodel.js` `EVLER`'e kat modeli, `posta.js` `MUS`'a `s` alanlı müşteri, `hikaye.js` `SEHIR`'e hayvanın sırası.
- **Sırada:** hurdacı (rakun satıcı, gri araç ve aparatlar), şekerleme evi, apartmanın ikinci dairesi (koyun ya da zürafa), renklenen dünya haritası.
- **3.9.30, dönüş ve buğday (kod 66):** kullanıcı "sağa dönerken, sola dönerken yalpalıyor" dedi. Ölçüm: dönerken kamera gecikiyor, araç ekranda 20 piksel yana kayıp geri geliyor, burnu kameradan 70 derece ayrılıyordu. Artık sürerken kamera araca kilitli (`oyun.js` `koyKare`, `trS.kk`), dönüş hızı sabit ivmeyle artıp azalıyor (`arac.js` `DON_EN`, `DON_IV`, `direk`), keskin dönüşte araç yavaşlıyor (`YAVAS`), kol düzelince önce dönüş sönüyor sonra yön tutuluyor. Kayma 0 piksel, açı 37-41 derece. Sınavı: `arac.test.mjs` "dönerken yalpalamaz", `traktor.cjs c` "ekranda yana kaymaz".
  - Buğday 40 saniye yerine 120 saniyede olgunlaşır (`ekin.js` `BUYU`), sulama kaldı (kullanıcı: "ben sulayana kadar buğday çıkıyor … sulama kalsın"). İlk hasattan önce ekilen 42 saniyede olur (`TEZ`, hücrede `tz`, kayıtta 8 ve 9), yeni oyuncu boş beklemesin diye.
  - Sularken "Dön" düğmesi sulanmış şeride de geri gönderiyordu, sulama iki kat uzuyordu; artık yalnız kuru şeride götürür (`donHedef`).
