# Mars Kolonisi: proje kuralları

Yol haritası: `docs/yol-haritasi.md` (araştırma ve öneri; sayıları botla ayarlanır). **Durum: Aşama 0 tamam, sırada Aşama 1.**

## Kimlik
- Döngü: Üs → Kazı → Yükseltme → Uçuş → Durak → Kapı → yeni gezegen.
- Sakin, gizemli ton. Türkçe arayüz. Dikey telefon, tek parmak.
- Dış varlık ve CDN yok: geometri ve ses kodla üretilir, font gömülür. Çıktı tek dosya: `dist/index.html` (en çok 800 KB).

## Komutlar
- `npm install`, `npm run build`, `npm test` (Playwright genel kurulu olmalı: `NODE_PATH=$(npm root -g)`)
- `npm run bot -- <beceri 0..1> <tohum> [başka html]` → `reports/`. Ayrıntılı tablo için `AYRINTI=1`.
- İki sürümü kıyaslamak için iki tarafta da `KIYAS=1`, aynı beceri ve tohum.

## Kaynak
- `src/oyun.js` ana akış, ekonomi, arayüz · `us.js` üs · `kazi.js` kazı · `ucus.js` uçuş · `kayit.js` kayıt · `ortak.js` geometri, malzeme, parçacık · `ses.js` sentez
- Kayıt anahtarı `mars-kolonisi-1`. Şema değişirse `kayit.js` içinde `SURUM` artar, `GOC` adımı ve `test/kayit.test.mjs` örneği eklenir; yeni alan `ac()` içinde de temizlenir.
- Oynanışı etkileyen rastgelelik tohumlu `rng` ile üretilir. `Math.random` yalnızca görüntü içindir.
- Yönlendirme yalnızca ilk parmağın `pointerId` değerine bağlıdır.
- three.js WebGLRenderer; WebGPU'ya geçme. Tekrar eden nesne `InstancedMesh`.

## Çalışma
- Denge sayısı değişince en az iki beceride bot çalıştır, sonucu yaz. Kabul ölçütü sağlanmadan aşama bitmiş sayılmaz.
- Günlük giriş ödülü, reklam, bekleme duvarı ve ceza sayacı ekleme.
- Yol haritasından bilinçli sapma: Vite + TypeScript yerine esbuild + JavaScript modülleri. Aynı tek dosyayı üretiyor.
