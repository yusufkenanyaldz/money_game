# Köy planı

1 Ocak 2027'de yazıldı. Dayandığı kararlar: `duzeltilecekler.md` madde **33** (traktör, biçerdöver, süreli otomatik), **34** (üyelik), **35** (köyün amacı), **54** (köy ormana dönüşsün), **16** (köy baskını).
"Karar" yazan satırlar kullanıcının onayıdır. "Fikir" yazanlar onaysızdır, konuşulacak.
Farming Simulator incelemesi: `farming-simulator-notu.md` (neyi sevilmiş, neye kızılmış, bize uyan ve uymayan kısımlar).

## Sorun
Kullanıcının sözü: "Köy boş duruyor, işlevsiz", "amaç olmadan köy kendi içinde kopuk duruyor".
Bugün köyde yapılabilen tek şey var: yapıyı boyayıp seviyesini artırmak, tarlaya tohum ekip çiçeği boyamak. Köyün kendi içinde bir döngüsü, hayvanların köyde bir işi yok.

## Amaç: zincir (madde 35)
**Karar (kullanıcı):** binalar birbirine bağlansın, hayvanların köyde işi olsun.
**Karar (kullanıcı):** köyün hissi ikisi birden: hem seyretmek ("tavşan nasıl da sürüyor aracı") hem yapmak ("bir araca ben atlayıp gezmeliyim").
**Karar (kullanıcı, 1 Ocak akşamı; eski "iki üç dakika" fikrinin yerine):** "Köy işi 2-3 dakika az olur. Belli başlı yapılacak şeyler olsun ama çok vakit almasın." Ölçü önerisi: günde 5-7 dakika, her iş 1-2 dakika, istenen yerde bırakılır (aşağıda "Günün köy işleri").

Zincir: **tarla → değirmen → fırın → akşam sofrası → koşu.**
Değirmen zaten var (yapı 0). Fırın ve sofra yeni. Sofrada karnı doyan hayvan koşuya küçük bir iyilikle çıkar.

## Parçalar
Her parça kendi başına oynanır ve denenir. Sıradaki parçaya kullanıcı beğenince geçilir.

### 1. parça — Traktör (küçük, tek başına denenir)
**Karar (kullanıcı):** makineler hurda ve gri bulunur, oyuncu boyayınca motoru çalışır. Traktörü oyuncu parmağıyla sürer. Her tur kısa olsun (yarım dakika).

**Karar (kullanıcı, 1 Ocak): traktör hiçbir şeyi kısaltmaz.** İlk taslakta traktör çiçeğin süresini kısaltıyordu; kullanıcı "traktör niye bir şeyleri kısaltıyor ki?" diye sordu. Sebep kabul edildi: kısaltmak oyuncuyu tarladan uzaklaştırır, oysa istenen tarlaya girmek; üstelik iş kılığına girmiş bedava kolaylık olur. **Traktöre fayda değil iş verilir.** Beklemeye (`SURE`) ve tek dokunuşla ekime dokunulmaz.

- Tarla açılınca kulübenin yanında **gri hurda traktör** durur. Numaralı küplerle gelir, oyuncu elle boyar (yapı parçaları gibi, düğmeyle yükselme yok).
- Boyanınca motoru çalışır, köyde traktöre dokununca sürüş başlar. Kamera arkadan, parmak yön verir.
- **İş 1 — taşımak:** zincirde ürün kendi kendine gitmez. Traktör kasasına yüklenir, değirmene götürülür; un fırına, ekmek sofraya. Taşıma köyün amacının kendisidir, süsü değil. "Tavşan nasıl da sürüyor aracı" hissi de burada doğar (2. parçadaki otomatikle).
- **İş 2 — toprak açmak:** traktörün geçtiği ham toprak sürülür, orada yeni yatak açılır. Tarla boyayla değil **oyuncunun emeğiyle** büyür. Açılan yerin x, z'si kayda yazılır (madde 54'teki kuralın aynısı), sonradan taşıma istenirse eski tarlalar bozulmaz.
- **Karar (kullanıcı):** traktör hurda durur, boyanınca çalışır; tarladan çıkıp **köyün yollarında da gezilir**. Sınır `koyKap`.
- **Kasa dolunca tur biter** (Farming Simulator'dan alındı): turun yarım dakikada bitmesi için yapay sınır koymaya gerek yok, kasa dolunca boşaltmaya gidilir. Sebep oyunun içinden gelir.
- **Toprak satın alınmaz, sürülerek açılır** (Farming Simulator'ın pahalı toprak ekonomisi alınmadı). Aşağıdaki öneriye göre bu yalnız **buğday tarlası** için geçerli; çiçek tarlası bugünkü boya bedeliyle büyümeye devam eder.
- Sürüş tek parmakla, ama **yönlendirilebilir** olmalı; kendi giden bir şerit değil (mobil Farming Simulator'da en çok kızılan şey sürüş denetimi). Ders ayrı bir yazı penceresi açmaz, karşılamaya bağlanır (`karsila.js`).
- **Eski yol kapanmaz:** tohum bugünkü gibi tek dokunuşla da ekilir. Traktör onun yerine geçmez, yanına yeni bir iş koyar.
- Kayıt: `S.koy.tr` (boyandı mı, renkleri), açılan yataklar ve kasadaki yük.
- Açık soru: bugünkü boya bedeliyle tarla büyütme (`TAR_BED` 900/2600/6000) kalsın mı, yoksa büyüme tamamen sürmeye mi geçsin? İkisi birden çift iş olur. (Aşağıdaki "Açık sorulara önerilen cevaplar" bunu ayrı buğday tarlasıyla çözüyor; kullanıcının onayı bekleniyor.)

### 2. parça — Biçerdöver ve süreli otomatik
**Karar (kullanıcı):** otomatik hiçbir zaman kalıcı olmaz, hep sürelidir. Süre bitince makine oyuncuda kalır, yalnız şoför iner. Ürün tarlada bekler, kaybolmaz.
**Karar (kullanıcı):** süreler 3 saat / 7 saat / 1 gün, can suyuyla. Şoför oyuncunun bir hayvanı olsun.

- Biçerdöver açan çiçekleri toplar (bugün tek tek dokunularak toplanıyor).
- Otomatik kiralanınca şoför koltuğuna oyuncunun seçtiği hayvan oturur ve iş kendi yürür. **Seyretme hissi buradan gelir.**
- Fiyat fikri (onaysız): 1 / 2 / 5 can suyu. Kullanıcı bir günde 18 can suyu biriktirmişti, bu aralık tutuyor; yapılırken ölçülecek.
- Üyelik (madde 34): üyeye her gün kendi seçtiği bir araç otomatik.
- **Otomatik yalnız tekrarı alır** (Farming Simulator'ın yardımcı işçisinden alınan ders): oyuncunun sevdiği anı değil, sıkıcı olanı devralır.

### 3. parça — Fırın, ambar, akşam sofrası (köyün amacı)
- Tarladan çıkan ürün **değirmende** una, **fırında** ekmeğe döner. Fırın yeni gri binadır, öteki yapılar gibi elle boyanır.
- Akşam sofrasında hayvanlar yer. **Karnı tok hayvan koşuya küçük bir iyilikle çıkar** (tek koşuluk, küçük; koşunun zorluğuna dokunulmaz — madde 32 "DOKUNMA").
- **Ambar** ürünü saklar. Gri devin baskını (madde 16) ambara göz diker.
- **Günde iki üç köy işi**, fazlası değil (Farming Simulator 26'nın "yirmi dört saatte üç sözleşme"sinden alındı; kullanıcının "köy işi günde iki üç dakikayı geçmesin" kuralıyla da aynı yerde). Günlük görevlere bağlanır (`gorev.js`, `S.gun`).
- Gübreleme gibi **bakacak bir şey vermeyen ara adımlar eklenmez.**
- Açlık cezası yok (büyüme maddesindeki kuralın aynısı): karnı aç hayvan hiçbir şey kaybetmez, tok olan küçük bir şey kazanır.

### 4. parça — Orman (madde 54)
**Karar (kullanıcı):** orman kendi büyür, oyuncu yalnız ne ekeceğini seçer, yer seçmez. Aşamalar: köy, çayır, koru, orman, Amazon. Her ağacın ve bitkinin yeri baştan kayda yazılır (x, z).
- Orman "şu türün kilidini aç" der, oyuncu onu boyar, o da ormanda gezer.
- Önce 1. ve 2. aşama (köy, çayır), **telefon yükü ölçüldükten sonra**.

## Baştan sona dokunulmayacaklar
- Koşunun zorluğu, düşünce can suyuyla devam ve bedeli (madde 32).
- Yapılar düğmeyle yükselmez: boya parçayı alır, parça gri ve numaralı gelir, oyuncu elle boyar.
- Köyün yerleri yalnız `koyplan.js` içinde; yeni bir şeyin yeri oraya yazılır.
- Köyden çıkan her yol `koyKap`tan geçer.
- Devler köyde yaşamaz. Karga boyanmaz, dost olmaz.
- Telefonun ısınması önemli: her parçadan sonra yük ölçülür (`yuk.cjs`).

## Konuşulacaklar (kullanıcıya soruldu, cevap bekliyor)
1. Traktörün iki işinden **hangisi ilk parçada olsun**: taşımak mı, toprak açmak mı? Taşımak zinciri de gerektiriyor (fırın, sofra), toprak açmak tek başına denenebilir.
2. Tarla büyümesi boya bedeliyle mi kalsın, yoksa **sürmeye** mi geçsin?
3. ~~Sürüş köyün yollarına da açılsın mı~~ **Karar (kullanıcı): açılsın.**
4. Orman (54) köyden **önce mi sonra mı**? Bugünkü sıra: traktör → biçerdöver → zincir → orman.

(1. soru "kısaltma" üstüneydi, kullanıcı onu eledi; yerine bu geldi.)

## Ayrıntılı öneri (eski sohbetin katkısı, 1 Ocak akşamı)
Buradaki her şey **fikirdir**, kullanıcı onaylamadı. Yukarıdaki kararlarla çelişirse karar geçerlidir.

### Açık sorulara önerilen cevaplar
- **1. soru (ilk iş hangisi):** ikisi birden ama küçük: **buğday**. Traktör kendi tarlasını sürer ve eker, biçilen ürünü değirmene taşır. Fırını beklemeden baştan sona bir iş olur.
- **2. soru (tarla büyümesi):** çiçek tarlası bugünkü gibi boyayla büyür, dokunulmaz; oyuncunun ödediği boşa gitmez. Traktörün **ayrı buğday tarlası** olur, o yalnız sürerek açılır. Çift iş çıkmaz.
- **4. soru (orman):** köyden sonra. Önce döngü otursun.

### Neden buğday
Çiçek zaten boya ya da yem veriyor. Aynı çiçeği bir de traktöre verirsek iki düzen karışır. Buğday yeni ve yalnız traktörün işidir. 1. parçada değirmen buğdayı **yeme** çevirir; yem zaten hayvanları büyütüyor, yani iş ilk günden işe yarar. 3. parçada aynı buğday una, fırında ekmeğe döner, yem yolu da açık kalır.

### 1. parçanın adımları (her adım denenir, sonra öbürüne geçilir)
1. **Hurda:** kulübenin yanında yan yatmış, tek tekerleği çıkmış gri traktör. Dokununca boyama açılır. 300-500 küp, 6-8 renk. Numara ve boyama kuralları öteki modellerle aynı.
   - **YAPILDI (1 Ocak).** `src/arac.js`: traktörün küp modeli (599 küp, 519'u boyanır, 7 renk; gövde, lastik, jant, kaput, cam, koltuk, baca) ve saf kuralları (kasa sınırı 12, sürüş, çarpma). Üç parça: gövde, arka tekerler, ön tekerler (ileride dönecekler). Silüet traktörü anlatır: arkada iri teker (yarıçap 4), önde küçük (2), aralarında alçak kaput, arkada açık koltuk ve dört direkli tavan, yanda egzoz bacası, arkada bağlantı demiri (pulluk oraya takılacak).
   - Köydeki yeri `koyplan.js` `TRAKTOR` (kulübenin cadde tarafı, meydanın ve yolların dışında). Boyanmadan önce gri ve yana yatık durur; dokununca boyama açılır; son küpte boyanır, doğrulur ve köye dönülür. Model numarası `oyun.js` `NTR`, kaydı `S.koy.tr` {b boyandı mı, y kasadaki yük, r renkleri}, yarım boyaması `S.hay.t`.
   - **Yük:** köy sahnesi 355.234 üçgen / 47 çizim; traktörün payı 6.684 üçgen (%1,9) ve **tek çizim çağrısı**. Ölçü `test/traktor.cjs b` içinde, her değişiklikte yeniden bakılır.
   - Sınavlar: `test/arac.test.mjs` (kurallar), `test/traktor.cjs a` (gerçek dokunuşlarla boyama akışı) ve `b` (ekran, yük), `test/boyanmaz.cjs 23` (görünen her küp boyanır). Üçü de `arac/sinav.sh` listesinde.
   - **Eksik:** "tek tekerleği çıkmış" hurda duruşu henüz yok, traktör bütün ve yana yatık duruyor. Parça parça gizleme gerektiriyor, 2. adımda (uyanış) tekerleğin yerine oturmasıyla birlikte yapılacak.
2. **Uyanış:** son küpte tekerleği yerine oturur, öksürür, iki kez teklere düşer, sonra çalışır. Bacasından renkli küçük küpler çıkar. Ölçü: "ona ben can verdim". Hayvanlar başını çevirip bakar.
   - **YAPILDI (1 Ocak).** `arac.js` `TR_UYAN`: hurda duruşuyla başlar (ön tekerlek yere düşmüş yan yatıyor, gövde yana eğik), tekerlek yerine yuvarlanır, motor iki kez tekler, üçüncüde tutar, tekerlekler dönmeye başlar, bacadan renkli küpler çıkar. Hurda duruşunun ölçüleri `TR_HURDA`, köydeki gri traktör de aynı duruşta bekler.
   - `hayvan.js` `uyan()` artık gözü olmayan modelin kendi canlanmasını da taşıyor (eskiden hepsi yapı canlanmasıydı). `bitir()` traktörde yumuşak geçişi atlar, yoksa hurda duruşu görünmezdi.
   - **Eksik:** hayvanların başını çevirip bakması yok; köydeki hayvanlar ayrı sahnede, boyama ekranında yoklar. Sürüş adımında köye dönünce yapılabilir.
3. **Sürüş:** dokununca binilir. Direksiyona oyuncunun seçili hayvanı oturur, oyuncu parmağıyla yön verir; parmak kalkınca yumuşakça durur. Hız sakin. Binaya çarpınca hafifçe sekip durur, ceza yok. "İn" düğmesi ve geri tuşu sürüşten çıkarır.
   - **YAPILDI (1 Ocak).** Boyalı traktöre dokununca binilir. **Sol altta sürüş kolu (joystick):** ileri itmek gaz (ne kadar itilirse o kadar hız), yana yatırmak direksiyon. Ortada ölü bölge var, hafif titreme araca işlemez. Parmak kalkınca kol kendi ortalanır, araç yumuşakça durur, geri gitmez. Kamera arkadan ve yukarıdan izler, yapı araya girince dikleşir (`koyplan.js` `kamEgim`, 2 Ocak: eski alçak kamera değirmenin içine giriyordu).
   - **Karar (kullanıcı, 1 Ocak): joystick.** Önce ekranın herhangi bir yerinde tek parmak (bas-git, yana kaydır-dön) denendi; kullanıcı "tek parmakla araba kontrolü olmaz" dedi. Sonra solda sola/sağa, sağda gaz düğmeleri önerildi; kullanıcı onun yerine joystick istedi. Görünür kumanda şart: oyuncu nereye basacağını görmeli.
   - Yolda bulunan hata: sürerken köy ekranı saniyede bir kendini tazeleyip kolu parmağın altından alıyordu (kuyu sayacı). Sürerken tazeleme durduruldu. Direksiyona köydeki lider hayvan oturur (`koy.js` `O.surucu` ve `O.surPoz`; baykuşun geyiğin başında durmasıyla aynı yol).
   - Nereye girilebileceği `koyplan.js` `surulur`: köyün içi, yapıların ve göletin üstü değil. Çarpmak **ceza değil**, hafif sekme (`arac.js` `SUR.sek`); can, süre, yol yemez.
   - "İn" düğmesi ve geri tuşu indirir. İnilen yer kayda yazılır (`S.koy.tr` x, z, ya), traktör bıraktığın yerde bekler.
   - Sınav `test/traktor.cjs c`: binme, ilerleme, durma, dönme, köyün dışına çıkmama, geri tuşu, inilen yerin kaydı.
   - **Eksik:** korna yok (uygun ses yok), traktöre binince hayvanların dönüp bakması yok.
4. **Gezmek:** yollarda sürerken yakındaki hayvan kasaya atlar (en çok iki), biraz gezip iner. Kornaya basınca hayvanlar döner bakar. Ödül vermez, yalnız keyif.
   - **Bekliyor:** hayvanların atlayacağı kasa römorkla geliyor, römork da hurdacı dükkânından alınıyor. Sıra: önce kullanıcı sürüşü denesin, sonra römork.
5. **Sürmek ve ekmek:** buğday tarlası küçük bir kareler alanı. Traktörün geçtiği kare sürülür ve ekilir, yol ardında belli olur. Hepsini örtmek 30-40 saniye sürer; tek tek kaçan kare aratılmaz, yüzde 90'ı geçince kendiliğinden tamamlanır.
6. **Biçmek:** buğday büyüyünce aynı yoldan geçip biçer, balyalar kasaya uçar. (2. parçada bu işi biçerdöver alır.) Büyüme süresi çiçeğinkinden farklı olsun ki köye günde iki uğrama sebebi doğsun; süre ölçülerek konur.
7. **Taşımak:** kasadaki yük değirmene götürülür, değirmen hızlanıp döner, yem çuvalı çıkar.

### Günün köy işleri
Köyde küçük bir liste, **günde üç iş**, her biri 1-2 dakika. Aynı üçlü art arda gelmez. Örnekler:
- Tarlayı sür ve ek. / Buğdayı biç, değirmene götür.
- Bir hayvanın isteği: "Tavşan kasada gezmek istiyor", "Ayı ekmek bekliyor" (3. parçadan sonra).
- Yapılardan birinde solmuş on küpü yeniden boya.
- Karga çitte bekliyor, kovala (bugünkü haberci karga).
Üçü bitince küçük bir can suyu ya da boya. Yapılmayan iş ertesi güne yığılmaz, ceza ve sitem yok. Var olan günlük görevlerle (`GOREV`) **birleşsin**, ikinci bir liste açılmasın.

### Sıkmasın diye
- Aynı hareket günde bir kez yeter; ikinci kez yapmak serbest ama gerekli değil.
- Otomatik sürelidir (karar). Otomatik çalışırken hayvanın sürüşü izlenebilir, üstüne atlayıp direksiyonu almak serbesttir.
- Büyümüş ürün bekler, bozulmaz.

### Bitti demenin ölçüsü
- Traktöre binip tarlayı ekmek, ilk kez gören birine yazı okutmadan anlaşılır olmalı.
- Köy sahnesinin çizim yükü bugünkünden belirgin artmamalı (`yuk.cjs`, önce bugünkü değer yazılır); traktör tek çizim, buğday tek toplu çizim.
- Eski kayıt sorunsuz açılır; yarım sürülmüş tarla ve kasadaki yük kapatıp açınca durur.
- Sınavlar: kurallar için saf bir dosya ve `.test.mjs`, dokunarak sürme için ayrı bir `.cjs`, ikisi de `arac/sinav.sh` listesine girer. Sonunda oynayıp eksik arama turu.

### Sırası
Önce mağaza ve kapalı test. Sonra 1. parça 1-4. adımlar ve kullanıcı dener; beğenirse 5-7. 2, 3 ve 4. parçalar ayrı ayrı sürümlerle gelir.

## Traktörün arkasına takılan parçalar (1 Ocak akşamı)
**Karar (kullanıcı):** traktörün arkasına parça takılsın; Farming Simulator bizim oyuna göre uyarlansın.
Araç sayısı iki: traktör ve biçerdöver. Sulama ayrı araç değil, traktöre takılan tank. Aşağısı **fikirdir**, onay bekler.

Araştırmadan alınan: orada iş sırası sürmek, ekmek, beslemek, biçmek, taşımak; her işin ayrı parçası var, parça sökülüp takılıyor, indirilip çalıştırılıyor. Sevilen yanı sakinliği. Alınmayacaklar: çok tuş, yakıt, para hesabı, mevsim, uzun tarla turu. Oyuncular her şeyi en iyi yapmaya uğraşınca rahatlığın kaçtığını, asıl gerginliğin ne yapacağını anlamamaktan geldiğini yazıyor.

| Parça | İşi | Görünen sonuç |
|---|---|---|
| Pulluk | toprağı sürer | arkasında koyu kabarık izler |
| Ekici | buğday eker | izlere tohum küpleri düşer |
| Su tankı | sular | toprak koyulaşır, filiz dikleşir |
| Römork | balya, hayvan, yem taşır | kasadaki yük küp küp görünür |

- Her parça hurda ve gri bulunur, oyuncu boyayınca çalışır. Hepsi birden verilmez: önce traktör ve römork (gezmek için), sonra pulluk ile ekici, en son su tankı. Her biri yeni bir boyama ve yeni bir iş.
- **Takmak:** parçalar kulübenin yanında dizili durur; traktör geri geri değil, yanına gelince "Tak" düğmesi çıkar, parça küp sesiyle yerine oturur. Takılı parça varsa kendiliğinden yerine döner. Parçanın işe başlaması için ayrı tuş yok: tarlaya girince iner, çıkınca kalkar.
- **Aynı tarlayı üst üste turlatma:** bir uğramada en çok iki geçiş. Uğrama 1: sür ve ek. Uğrama 2: sula. Uğrama 3: biç ve taşı. Her geçiş 20-30 saniye. Sulamak şart değildir: sulanan tarla biraz fazla ürün verir, sulanmayan da büyür.
- **Çizim:** parça başına tek toplu çizim; aynı anda yalnız takılı olan hareket eder.
- Gerçek traktör markası, rengi ve logosu, o oyunun adı, resmi ve sesi kullanılmaz; tasarım bize özgü olur.
- 1. parçanın ilk dört adımı değişmez, yalnız römork eklenir (hayvanlar ona atlar).

## Hurdacı dükkânı (kullanıcı fikri, 1 Ocak akşamı)
**Karar (kullanıcı):** köyde araçların satıldığı bir dükkân ve bir satıcı olsun. Hikâyesi: **dev geldikten sonra araçlar renksiz hurdalara döndü.**
Fikirler (onaysız):
- Satıcı gerçek bir hayvan, oyunda henüz olmayan biri: rakun (parlak şey toplar, hurdacılığa yakışır). Kendisi de gri bulunur, oyuncu boyayınca dükkânını açar.
- Ödeme boyayla, gerçek parayla değil. Alınan şey gri hurda gelir, oyuncu boyar, sonra çalışır. Böylece boyanın harcanacağı yeni bir yer olur.
- İlk traktör satılmaz, kulübenin yanında bedava bulunur: dükkân para istemeden önce sürüşün keyfi görülsün. Dükkânda römork, pulluk, ekici, su tankı, biçerdöver satılır.
- Tezgâhta aynı anda en çok iki üç parça durur, sıradakinin yalnız gölgesi görünür. Alınacak şeyin işi bir cümleyle yazar.
- Satıcı kısa ve komik konuşur, ısrar etmez, geri sayım ya da "kaçırma" baskısı yok.
- Dükkân 1. parçadan sonra, ilk parça takılırken gelir.

## Kararlar, 2 Ocak (kullanıcı)
- **Mağaza bekler, önce köy biter.** Büyük yenilikleri bu (eski) sohbet yapar; öteki sohbete iş verilmez.
- Traktörün **arka aparatları olacak**, **köyün toprakları genişleyecek**, gerekirse **köyde ekran yan dönecek**.
- **1. adım YAPILDI (2 Ocak, 3.9.18):** `koyplan.js` `OVA` (köyün önünde 23x20 birim çiftlik), `EKIN` (ekin tarlası), `AVLU` (makine ve hurdacı yeri). Binince ekran yan döner (`yon()`, Android `Kopru.yon`), inince dikleşir. Traktör bırakıldığı yerde dokunmayı görür, gaz kolun itildiği kadar. Bahçe, gölet ve eşyaya çarpma `KO.gecer`. Sıradaki: römork ve hurdacı.
- Sıra önerisi: 1) toprak ve yan ekran, 2) römork ve hurdacı, 3) pulluk, ekici, buğday, 4) biçme, değirmen, su tankı, 5) günün köy işleri. Her adım sonunda APK.

## Kullanıcının getirdiği araştırmadan süzülenler (2 Ocak; öneri, sıra değişikliği onay bekler)
Araştırma Farming Simulator ve benzerlerini inceliyor; kod komutları da veriyor ama oyunumuzun bugünkü halini bilmiyor, **komutlar olduğu gibi uygulanmaz**.
Alınacaklar:
- Tarla hücre hücre durum tutar: gri, sürülmüş, ekili, filiz, büyüyor, olgun, biçilmiş. Her geçiş rengi biraz daha açar. `EKIN` alanı yaklaşık 10x20 = 200 hücre; zemin ve bitki birer toplu çizim, yalnız değişen hücre güncellenir.
- **Büyüme saatler değil 60-90 saniye:** sür, ek, biç, boşalt aynı uğramada biter (toplam 3-5 dk). Yukarıdaki "üç uğrama" fikrinin yerine geçer. Çıkılırsa ürün bekler, ölmez.
- Aparat, yanındaki parlayan kareye girince kendiliğinden takılır; tarlaya girince iner.
- **Boşaltma anı:** değirmenin önünde parlayan kare; yarım saniye durunca küpler tek tek ve sesle değirmene akar, sayaç sayar. Yanlış yük ya da dolu değirmen renk ve kısa yazıyla anlatılır.
- Tarla içinde hafif şerit yardımı; sıra sonunda "dön" düğmesi. Römork fiziksiz, traktörün izini geriden takip eder.
- Tatlı şans: sulanan tarlada arada altın başak.
Alınmayacaklar: tek parmakla sürükleyerek sürüş (kullanıcı joystick istedi), ayrı sahne (çiftlik köyün içinde yapıldı), tarladan can suyu (taşların değeri düşer), undan doğrudan boya (koşunun değeri düşer; değirmen yem verir), 7 ekin ve 6 bina (önce tek ekin, tek bina), yardımcıya yem bedeli (otomatik can suyuyla, süreli: karar).
Önerilen yeni sıra: **önce çekirdek döngü** (pulluk, ekici, biçme tablası, buğday, değirmene boşaltma), sonra hurdacı ve römork, sonra su tankı, biçerdöver, günün işleri. Sebep: döngü keyifli değilse dükkânda satılacak şeyin anlamı olmaz.
- **Onay (2 Ocak): önce sür, ek, biç, boşalt. "Baktık olmuyor köy için başka bir şey buluruz, devam etmeyiz."** Bu bir deneme; beğenilmezse `ekin.js`, `ekinsahne.js` ve `oyun.js`'teki ek* satırları çıkar.
- **YAPILDI (3.9.20, kullanıcı denemesi bekliyor):** 12x20 hücre, üç aparat avluda, parlayan karede yarım saniye durunca takılır; şerit yardımı ve "Dön" düğmesi; buğday 40 saniyede olur; kasa 130 tane; değirmenin önünde boşaltınca 80 buğday 1 yem (sırayla dört tür). Bir tur 181 saniye, 3 yem. Sınav: `test/ekin.test.mjs`, `test/ekin.cjs`.
- Kullanıcının 3.9.18 denemesi: ekran yan dönüp geri dikleşti (uygulamanın kendi dik kilidi; 3.9.19'da düzeldi), araç boş yerde takıldı, geri vites istendi (3.9.19), joystick rahat.
- **Sürüş kolu baştan yapıldı (3.9.22).** Kullanıcı: direksiyon ters, sonra "joystick çok sıkıntı, hareketleri ve dönmesi üzerinde yoğunlaş". Araba direksiyonu gibi kol bırakıldı: geç ve titrek bir el 120 hedefin 112'sini kaçırıyordu. Şimdi parmak ekranda nereyi gösterirse araç oraya gider (0 kaçan), dümdüz aşağı çekmek geri vites. Kol parmağın bastığı yere gelir (sol alt bölge), boş yere sürüklemek kamerayı çevirir. Yön sınavları ekrana göre bakmalı: `test/surus.cjs`.

## Tarlanın oyuna bağlanması (2 Ocak, kullanıcı istedi)
1. **Enerji (kullanıcının fikri):** her hayvanın enerjisi olur, biten koşamaz, yem yiyince dolar. Ayrıntı önerileri (onaysız): dolu enerji 5 koşu; 1 yem doldurur; kendi kendine de yavaşça dolar; enerji hayvan başınadır, biri yorulunca öteki koşar; yorgun hayvan köyde uyurken görünür; köy açılana kadar yeni oyuncuda enerji yok. Dikkat: bugünkü "açlık cezası yok" kuralını değiştirir, can suyu ya da reklamla enerji satılmasın.
2-4 için öneriler (onaysız): 2) azık: değirmen ekmeği koşudan önce verilir, o koşuda güç olur. 3) tohum koşuda bulunur: her diyarın ekini ayrı (mısır, ayçiçeği, pancar), ekini de yemi de başka. 4) uyanan hayvanların çiftlikte işi olur: fil sular, tavşan sürer, baykuş kargayı kovar.
Yedek: can suyu buğdayı hemen büyütür; devin baskınında ekin griye döner.
- **Sonuç (2 Ocak): enerji, toprak kurtarma ve azık fikirlerinin üçü de kullanıcının içine sinmedi, yapılmayacak.** Bağ kendiliğinden aklına gelmezse ekin tarlası tamamen kaldırılacak, köye başka bir şey bulunacak. Kararı kullanıcı verecek; o zamana kadar tarlaya yeni bir şey eklenmez, kaldırılmaz da. Gözlem: sevdiği şeyler sistem değil an (fenerde dev, kargayla rengin geri gelmesi, boyayı nereye vereceğine karar verememek).

## KARAR (2 Ocak, kullanıcının fikri): köy değil ŞEHİR
Kullanıcının sözü: "Köy değil, şehir olacak. Ekincilik yaparak ürünler üretilecek ve siparişler olacak, o siparişlere göre elmalı tart, ekmek, kurabiye, hatta giyim: kazak, çorap, ama bu mesela geyiğin boynuzları için çorap gibi daha hayvansal satışlar yapılacak ve binalar yükselecek. Şehir büyüdükçe yeni hayvanlar gelecek, o hayvanlar büyüyecek ve koşuya çıkacak, onlar da gri dünyayı renklendirmeye çalışacak."
- Ekin tarlası KALIYOR, şehrin başlangıcı oldu. Yukarıdaki "kaldırılabilir" notu geçersiz.
- Toprak derdini çözer: şehir yana değil YUKARI büyür, siparişin sonu yoktur.
- Korunacak eski kurallar: yapı düğmeyle yükselmez, yeni katı oyuncu elle boyar; yalnız gerçek hayvanlar; karga gri kalır; oyuncunun yaptığı geri alınmaz; iki şey birbirine benzemez.
- **Kullanıcı düzeltmesi (2 Ocak):** (1) binalar EKİNLE dikilir, ekin yapı malzemesidir; (2) dikilen giysiler bizim hayvanlar için değildir, siparişler DIŞARIDAN, başka yerlerin hayvanlarından gelir. Bizim hayvanlar müşteri değil, şehrin çalışanı ve sakinidir.
- Öneriler (onaysız): traktör ekini inşaata boşaltır, bina küp küp yükselir, sonra gri gelir ve oyuncu boyar. Siparişler mektupla gelir (kırkayak, ahtapot, zürafa, flamingo, deve, kirpi); müşterinin modeli gerekmez, mektup ve pul yeter. Sipariş boya ve yeni tohum getirir, yeni para birimi yok, süre ve ceza yok. Memnun kalan müşteri şehir büyüyünce taşınır, boyanır, büyür, koşuya çıkar (ilki aslan).

**Bundan sonrası `docs/sehir-plani.md` içinde.**
