# Düzeltilecekler
Kullanıcı oynarken söylüyor, "hepsini bir düzeltirsin" dedi: o başla diyene kadar yalnız not al.

1. **Sürüyerek boyama birden çevirmeye dönüyor.** Aynı sayılı küplerin üstünde parmak sürürken cisim bir süre sonra dönmeye başlıyor. Sebep: 0.9'da eklenen kural, `oyun.js` pointermove içinde `t.bos > 46` olunca `t.is = 'don'` (boyanacak küpe rastlamadan 46 piksel). Düzeltme: boyayarak başlayan hareket parmak kalkana kadar boyama kalsın, çevirme yalnız boş yerden ya da boyanmayacak küpten başlasın; `his.cjs` içindeki "boşa giden boyama hareketi çevirmeye döner" denetimi tersine çevrilsin.
2. **Tablette yan dönmüyor.** Kullanıcı bir tablette denedi: akıcı, ama oyun yalnız dikey oynanıyor. Düzeltme: `android/AndroidManifest.xml` yön ayarına bak, tablette yatay açılabilsin; boyama, ev, köy, macera, koşu ve açılış filmi yatay tablet ekranında (ör. 1280x800) tek tek denensin (`koy.cjs e` ve `ekran.cjs` yatay telefon boyunu zaten deniyor), döndürünce oyun baştan başlamasın.
3. **Boyanan köy yapısı yere gömülüyor** (üç ekran görüntüsü, değirmenin taş terası). Büyük ihtimalle sebep: `oyun.js` `durus` gövdeyi `y = 0` tabanına göre oturtuyor, oysa teras parçasının küpleri `y = -2`den başlıyor (`kenar[1] = -2`), yani iki küp yerin altında kalıyor. Düzeltme: oturtma ve `orta()` hesabına `kenar[1]` payını kat; bütün parçalarda (özellikle 2, 5, 6, 9 ve ortası 0 olan renk küpü) dik bakışta en alt küpün yere değdiğini, çevirirken yere girmediğini ölçen denetim ekle.

## Kullanıcıya hatırlat
- **Tabletin modeli:** tablet bir abisinin, ona soracak. Söylemeyi unutursa tekrar sor (en geç düzeltmeleri teslim ederken).
