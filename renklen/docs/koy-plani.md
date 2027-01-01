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

- Tarla açılınca kulübenin yanında **gri hurda traktör** durur. Numaralı küplerle gelir, oyuncu elle boyar (yapı parçaları gibi, düğmeyle yükselme yok).
- Boyanınca motoru çalışır, köyde traktöre dokununca sürüş başlar. Kamera arkadan, parmak yön verir.
- Geçtiği yatak **sürülür ve sulanır**: o çiçeğin kalan süresi kısalır. Boş yataktan geçerken eldeki tohum oraya ekilir.
- **Her çiçek bir kez sulanır.** Tur uzadıkça fayda bitsin, oyuncu yarım dakikada işini bitirsin; tekrar tur atmak bir şey kazandırmasın.
- Tarladan çıkıp köyün yollarında da gezilir (madde 35'teki "araç tarlayla sınırlı değil"). Sınır `koyKap`.
- **Eski yol kapanmaz:** tohum bugünkü gibi tek dokunuşla da ekilir. Traktör ekmeyi kolaylaştırmıyor, **beklemeyi kısaltıyor**. Böylece oyuncunun elinden bir şey alınmıyor, bedava kolaylık da eklenmiyor.
- Kayıt: `S.koy.tr` (boyandı mı, renkleri), sulanan yatak `y[i].su`.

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
1. Traktör **neyi kısaltsın**: çiçeğin süresini mi, yoksa bir yataktan çıkan ürünü mü artırsın? (Plan süreyi kısaltıyor.)
2. Sürüş **köyün yollarına da açılsın mı** ilk parçada, yoksa önce yalnız tarlada mı kalsın?
3. Fırın ve sofra zinciri **3. parçaya mı kalsın**, yoksa traktörle birlikte mi başlasın?
4. Orman (54) köyden **önce mi sonra mı**? Bugünkü sıra: traktör → biçerdöver → zincir → orman.
