# Voxanima (eski adı Renklen)

Adı kullanıcı seçti. Klasör, kayıt anahtarı (`renklen-1`), köprü adları ve paket adı (`com.renklen.oyun`) eski kaldı: değişirse telefondaki kayıt kaybolur. Paket adı Play Store'a ilk yüklemeden önce bir kez değiştirilecek, sonra değişemez.
Küp hayvanı numarasına göre boya → canlanır → onunla koş → boya topla → yeni hayvan aç. three.js + esbuild, tek dosya: `node derle.mjs` → `dist/index.html`.

- `src/modeller2.js` altı yeni hayvan, dört yapı, gri dev · `src/macera.js` yollar, yıldızlar (beşer yolluk bölge, sonu yok)
- `src/modeller.js` hayvanlar (küp listesi, renk, güç, fiyat) · `src/kosu.js` koşunun saf kuralları ve deneme oyuncusu · `src/hayvan.js` küp ağı, hareketler, `gec()` yumuşak geçiş · `src/dunya.js` arazi, iklimler, gri→renk dalgası · `src/kup.js` küp geometrisi ve gölgelendirici · `src/oyun.js` akış, boyama, kamera, arayüz, kayıt (`renklen-1`) · `src/ses.js` sesler.
- Kullanıcının istedikleri: çocuksu durmasın, hareketler arasında kesiklik olmasın, tıslama/çan/hışırtı sesi olmasın, yazılar kısa ve düz Türkçe.
- Hareket değişen her yerde `H.gec(süre)` çağrılır. `H.gor = 0` ani yer değiştirmede geçişi atlar.
- Hayvan sırası kayıtta kullanılır: yalnız sona ekle. Yapıların kaydı `hay.y0..y3`, macera kaydı `S.mac`.
- Boyarken kamera sabit, hayvan parmağı birebir izleyerek döner; kayma, yaylanma ekleme (kullanıcı denedi, istemedi). Yanlış küp kızarır, renk kendiliğinden seçilmez (kullanıcı kuralı: kolaylık ekleme).
- Canlanma: `hayvan.js` içindeki `UYAN`, her hayvanın kendi hareketi; evde dokununca yinelenir. Yanlış küpte yazı çıkmaz, yalnız kızarır (kullanıcı kuralı).
- Koşu sonsuza dek sürmemeli: `hizi` ve `aralik` hiç durulmaz, `yuv` satırındaki kaya son anda şerit değiştirir. Sonsuz koşunun başlangıç zorluğu `S.zk` oyuncuya göre değişir (`zorAyar`, hedef bir dakika kadar). Kusursuz bot yine de çarpmadan geçebilmeli.
- Açılış filmi: `src/film.js` + `src/film/acilis.webm`, oyunun dünyasında griden renge, tilki küçük (kullanıcı siyah zemini ve büyük tilkiyi istemedi). Üretimi `arac/acilis.cjs <klasör> [AD]` sonra `arac/acilis.py`; ad değişirse ikisini yeniden çalıştır. `test/film.cjs` sınar.
- Köy: `src/koykural.js` saf kurallar (fiyat, fayda, kuyu; seviyenin sonu yok, her seviye bir şey vermeli), `src/koy.js` sahne, akışı `oyun.js` içinde `koy…` işlevleri. Kayıt `S.koy` {s: seviyeler, ku, kb}. Köyde asıl dünya `D.gizle(1)` ile saklanır, çıkarken geri açılır. Köy büyüdükçe renk yayılır (`renkYari`). Yapı boyanınca köye gidilir.
- Testler (`export NODE_PATH=$(npm root -g)`): `kosu.test.mjs` denge, `oyna.cjs [0|1|2]` dokunarak baştan sona, `boyanmaz.cjs` görünen her küp boyanır, `kayit.cjs`, `akici.cjs` sıçrama, `ekran.cjs` ekran boyları, `anlar.cjs` koşu anları ve 6 km, `yuk.cjs` yük, `macera.test.mjs` ve `macera.cjs [a|b]` macera, `onu.cjs` kameranın önü, `koy.test.mjs` ve `koy.cjs [a|b|e|g]` köy (akış, dolaşma, ekranlar, gerçek kayıt), `his.cjs` dönüş hissi ve yuvarlanan kaya; `oyna/onu/akici/boyanmaz` model numarası alır (0-8 hayvan, 9-12 yapı). `#test` adresiyle `window.__r` açılır.
