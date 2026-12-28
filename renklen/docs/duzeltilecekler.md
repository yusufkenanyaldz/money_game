# Düzeltilecekler
Kullanıcı oynarken söylüyor, "hepsini bir düzeltirsin" dedi: o başla diyene kadar yalnız not al.

1. **Sürüyerek boyama birden çevirmeye dönüyor.** Aynı sayılı küplerin üstünde parmak sürürken cisim bir süre sonra dönmeye başlıyor. Sebep: 0.9'da eklenen kural, `oyun.js` pointermove içinde `t.bos > 46` olunca `t.is = 'don'` (boyanacak küpe rastlamadan 46 piksel). Düzeltme: boyayarak başlayan hareket parmak kalkana kadar boyama kalsın, çevirme yalnız boş yerden ya da boyanmayacak küpten başlasın; `his.cjs` içindeki "boşa giden boyama hareketi çevirmeye döner" denetimi tersine çevrilsin.
2. **Tablette yan dönmüyor.** Kullanıcı bir tablette denedi: akıcı, ama oyun yalnız dikey oynanıyor. Düzeltme: `android/AndroidManifest.xml` yön ayarına bak, tablette yatay açılabilsin; boyama, ev, köy, macera, koşu ve açılış filmi yatay tablet ekranında (ör. 1280x800) tek tek denensin (`koy.cjs e` ve `ekran.cjs` yatay telefon boyunu zaten deniyor), döndürünce oyun baştan başlamasın.

## Kullanıcıya hatırlat
- **Tabletin modeli:** tablet bir abisinin, ona soracak. Söylemeyi unutursa tekrar sor (en geç düzeltmeleri teslim ederken).
