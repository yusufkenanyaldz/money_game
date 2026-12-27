# Renklen
Küp hayvanı numarasına göre boya → canlanır → onunla koş → boya topla → yeni hayvan aç. three.js + esbuild, tek dosya: `node derle.mjs` → `dist/index.html`.

- `src/modeller.js` hayvanlar (küp listesi, renk, güç, fiyat) · `src/kosu.js` koşunun saf kuralları ve deneme oyuncusu · `src/hayvan.js` küp ağı, hareketler, `gec()` yumuşak geçiş · `src/dunya.js` arazi, iklimler, gri→renk dalgası · `src/kup.js` küp geometrisi ve gölgelendirici · `src/oyun.js` akış, boyama, kamera, arayüz, kayıt (`renklen-1`) · `src/ses.js` sesler.
- Kullanıcının istedikleri: çocuksu durmasın, hareketler arasında kesiklik olmasın, tıslama/çan/hışırtı sesi olmasın, yazılar kısa ve düz Türkçe.
- Hareket değişen her yerde `H.gec(süre)` çağrılır. `H.gor = 0` ani yer değiştirmede geçişi atlar.
- Testler (`export NODE_PATH=$(npm root -g)`): `kosu.test.mjs` denge, `oyna.cjs [0|1|2]` dokunarak baştan sona, `boyanmaz.cjs` görünen her küp boyanır, `kayit.cjs`, `akici.cjs` sıçrama, `ekran.cjs` ekran boyları, `anlar.cjs` koşu anları ve 6 km, `yuk.cjs` yük. `#test` adresiyle `window.__r` açılır.
