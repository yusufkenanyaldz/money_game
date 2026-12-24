# Mars Kolonisi: proje kuralları

Tasarım: `docs/tasarim-rehberi.md` (görünüşe dokunmadan önce oku). T1, T2, T6 tamam; T3 (kalan renk rolleri), T4 (gezegen siluetleri), T5 (ödül anları) sırada. Tehlike = koyu gövde + `kenar()` ışıltısı. Araçlar `ARYOL` üstünde; yapı ekleyince `test/tasarim.cjs` yolu denetler.

Yol haritası: `docs/yol-haritasi.md` (araştırma ve öneri; sayıları botla ayarlanır). **Durum:** Aşama 0 tamam. Kullanıcının onayladığı sıra: rafineri + zırh ve gezegen kuralları (tamam) → deneme olarak iki durak oyunu (Phobos, Jüpiter; tamam, ses çıkmadı) → **kullanıcı en çok kazıyı seviyor, ağırlık orada**: özel madenler, zincir, katman kartı ve kristalle matkap parçaları, dev kaya tamam. Yeraltı canlıları (hırsız, ışıldak, solucan) tamam. Sırada önerilen: matkap türleri.

## Kimlik
- Döngü: Üs → Kazı → Yükseltme → Uçuş → Durak → Kapı → yeni gezegen.
- Sakin, gizemli ton. Türkçe arayüz. Dikey telefon, tek parmak.
- Dış varlık ve CDN yok: geometri ve ses kodla üretilir, font gömülür. Çıktı tek dosya: `dist/index.html` (en çok 800 KB).

## Komutlar
- `npm install`, `npm run build`, `npm test` (Playwright genel kurulu olmalı: `NODE_PATH=$(npm root -g)`)
- `npm run bot -- <beceri 0..1> <tohum> [başka html]` → `reports/`. Ayrıntılı tablo için `AYRINTI=1`.
- İki sürümü kıyaslamak için iki tarafta da `KIYAS=1`, aynı beceri ve tohum.

## Kaynak
- `src/oyun.js` ana akış, ekonomi, arayüz · `us.js` üs · `kazi.js` kazı (`devBas/devAdim/devBitir` katman sonundaki dev kaya; ikinci fışkırma oyuncudan en az 3,8 birim uzakta kalmalı ki kaçış hep olsun · `YAR` ve `yarAdim` canlılar, aynı anda en çok bir tane · `OZ` özel madenler, `PARCA` katman kartı, `MAT` kalıcı parçalar) · `ucus.js` uçuş · `gezegen.js` gezegen kuralları, renkleri, hikâyesi · `duraklar.js` uçuş içi duraklar (`basla/adim/ciz/bas/birak/iptal/hud/puan` arayüzü; atlanabilir, atlayana yarım ödül) · `kayit.js` kayıt · `modeller.js` araç, matkap, roket ekleri · `ortak.js` geometri, malzeme, parçacık · `ses.js` sentez
- Kayıt anahtarı `mars-kolonisi-1`. Şema değişirse `kayit.js` içinde `SURUM` artar, `GOC` adımı ve `test/kayit.test.mjs` örneği eklenir; yeni alan `ac()` içinde de temizlenir.
- Oynanışı etkileyen rastgelelik tohumlu `rng` ile üretilir. `Math.random` yalnızca görüntü içindir.
- Yönlendirme yalnızca ilk parmağın `pointerId` değerine bağlıdır.
- three.js WebGLRenderer; WebGPU'ya geçme. Tekrar eden nesne `InstancedMesh`.

- Font ayıklanmış (`src/font`). Yeni bir özel harf ya da simge kullanınca `arac/font.py` çalıştır; derleme eksik harfte durur.

## Kalıcı maden denemesi (`src/maden/` → `dist/maden.html`)
- Asıl oyundan ayrı sayfa, kayıt anahtarı `mars-maden-deneme-1`. Kullanıcı beğenirse kazının yerini alır, beğenmezse silinir; o zamana kadar `kazi.js`e taşıma.
- `dunya.js` kurallar (çizimsiz, node'da bot oynar) · `sahne.js` oyulan duvar ve hücre başına aydınlık dokusu · `oyun.js` girdi ve arayüz. Test: `test/maden.test.mjs`, `test/maden.cjs`.

## Çalışma
- Fiyat gezegen başına ×2,5 (`ZOR`), maden geliri ×1,5. Bot ölçümü: gezegen başına yaklaşık 16-28 dk. Kazıdaki çarpanlar (zincir, altın, prizma, derinlik) birbiriyle çarpılır; birini büyütünce geliri yeniden ölç.
- Denge sayısı değişince en az iki beceride bot çalıştır, sonucu yaz. Kabul ölçütü sağlanmadan aşama bitmiş sayılmaz.
- Günlük giriş ödülü, reklam, bekleme duvarı ve ceza sayacı ekleme.
- Yol haritasından bilinçli sapma: Vite + TypeScript yerine esbuild + JavaScript modülleri. Aynı tek dosyayı üretiyor.
