# Düzeltilecekler
Kullanıcı oynarken söylüyor, "hepsini bir düzeltirsin" dedi: o başla diyene kadar yalnız not al.

1. **Sürüyerek boyama birden çevirmeye dönüyor.** Aynı sayılı küplerin üstünde parmak sürürken cisim bir süre sonra dönmeye başlıyor. Sebep: 0.9'da eklenen kural, `oyun.js` pointermove içinde `t.bos > 46` olunca `t.is = 'don'` (boyanacak küpe rastlamadan 46 piksel). Düzeltme: boyayarak başlayan hareket parmak kalkana kadar boyama kalsın, çevirme yalnız boş yerden ya da boyanmayacak küpten başlasın; `his.cjs` içindeki "boşa giden boyama hareketi çevirmeye döner" denetimi tersine çevrilsin.
