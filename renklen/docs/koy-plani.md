# Köy planı

1 Ocak 2027'de yazıldı. Dayandığı kararlar: `duzeltilecekler.md` madde **33** (traktör, biçerdöver, süreli otomatik), **34** (üyelik), **35** (köyün amacı), **54** (köy ormana dönüşsün), **16** (köy baskını).
"Karar" yazan satırlar kullanıcının onayıdır. "Fikir" yazanlar onaysızdır, konuşulacak.

## Sorun
Kullanıcının sözü: "Köy boş duruyor, işlevsiz", "amaç olmadan köy kendi içinde kopuk duruyor".
Bugün köyde yapılabilen tek şey var: yapıyı boyayıp seviyesini artırmak, tarlaya tohum ekip çiçeği boyamak. Köyün kendi içinde bir döngüsü, hayvanların köyde bir işi yok.

## Amaç: zincir (madde 35)
**Karar (kullanıcı):** binalar birbirine bağlansın, hayvanların köyde işi olsun.
**Karar (kullanıcı):** köyün hissi ikisi birden: hem seyretmek ("tavşan nasıl da sürüyor aracı") hem yapmak ("bir araca ben atlayıp gezmeliyim").
**Karar (kullanıcı):** köy işi günde iki üç dakikayı geçmesin.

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
- Tarladan çıkıp köyün yollarında da gezilir (madde 35'teki "araç tarlayla sınırlı değil"). Sınır `koyKap`.
- **Eski yol kapanmaz:** tohum bugünkü gibi tek dokunuşla da ekilir. Traktör onun yerine geçmez, yanına yeni bir iş koyar.
- Kayıt: `S.koy.tr` (boyandı mı, renkleri), açılan yataklar ve kasadaki yük.
- Açık soru: bugünkü boya bedeliyle tarla büyütme (`TAR_BED` 900/2600/6000) kalsın mı, yoksa büyüme tamamen sürmeye mi geçsin? İkisi birden çift iş olur.

### 2. parça — Biçerdöver ve süreli otomatik
**Karar (kullanıcı):** otomatik hiçbir zaman kalıcı olmaz, hep sürelidir. Süre bitince makine oyuncuda kalır, yalnız şoför iner. Ürün tarlada bekler, kaybolmaz.
**Karar (kullanıcı):** süreler 3 saat / 7 saat / 1 gün, can suyuyla. Şoför oyuncunun bir hayvanı olsun.

- Biçerdöver açan çiçekleri toplar (bugün tek tek dokunularak toplanıyor).
- Otomatik kiralanınca şoför koltuğuna oyuncunun seçtiği hayvan oturur ve iş kendi yürür. **Seyretme hissi buradan gelir.**
- Fiyat fikri (onaysız): 1 / 2 / 5 can suyu. Kullanıcı bir günde 18 can suyu biriktirmişti, bu aralık tutuyor; yapılırken ölçülecek.
- Üyelik (madde 34): üyeye her gün kendi seçtiği bir araç otomatik.

### 3. parça — Fırın, ambar, akşam sofrası (köyün amacı)
- Tarladan çıkan ürün **değirmende** una, **fırında** ekmeğe döner. Fırın yeni gri binadır, öteki yapılar gibi elle boyanır.
- Akşam sofrasında hayvanlar yer. **Karnı tok hayvan koşuya küçük bir iyilikle çıkar** (tek koşuluk, küçük; koşunun zorluğuna dokunulmaz — madde 32 "DOKUNMA").
- **Ambar** ürünü saklar. Gri devin baskını (madde 16) ambara göz diker.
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
3. Sürüş **köyün yollarına da açılsın mı** ilk parçada, yoksa önce yalnız tarlada mı kalsın?
4. Orman (54) köyden **önce mi sonra mı**? Bugünkü sıra: traktör → biçerdöver → zincir → orman.

(1. soru "kısaltma" üstüneydi, kullanıcı onu eledi; yerine bu geldi.)
