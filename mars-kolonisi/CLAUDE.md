# Mars Kolonisi: proje kuralları

Tasarım: `docs/tasarim-rehberi.md` (görünüşe dokunmadan önce oku). T1, T2, T6 tamam; T3 (kalan renk rolleri), T4 (gezegen siluetleri), T5 (ödül anları) sırada. Tehlike = koyu gövde + `kenar()` ışıltısı. Araçlar `ARYOL` üstünde; yapı ekleyince `test/tasarim.cjs` yolu denetler.

Yol haritası: `docs/yol-haritasi.md` (araştırma ve öneri; sayıları botla ayarlanır). **Durum:** Aşama 0 tamam. Kullanıcının onayladığı sıra: rafineri + zırh ve gezegen kuralları (tamam) → deneme olarak iki durak oyunu (Phobos, Jüpiter; tamam, ses çıkmadı) → **kullanıcı en çok kazıyı seviyor, ağırlık orada**: kullanıcı kalıcı madeni beğendi ve eski otomatik inen kazının yerine koydurdu (zincir, katman kartı, dev kaya dövüşü kalktı). Eski kazı `8cc06de` commit'inde durur; eski kayıt tarayıcıda `mars-kolonisi-1-eski-kazi` anahtarında.

## Kimlik
- Döngü: Üs → Kazı → Yükseltme → Uçuş → Durak → Kapı → yeni gezegen.
- Sakin, gizemli ton. Türkçe arayüz. Dikey telefon, tek parmak.
- Dış varlık ve CDN yok: geometri kodla üretilir; font, kaya dokusu ve kullanıcının Gemini'de yaptırdığı müzik ile kırılma kayıtları gömülür. Çıktı üç dosya: `dist/index.html`, `dist/ses.js` (müzik, kırılmalar, film), `dist/resim.js` (görüntü levhaları). Yan yana durur, yayına ve APK'ya üçü birden gider; dosya başına sınır 31 MB (kullanıcı yer tasarrufu istemiyor, asıl sınır telefonun ısınması).

## Komutlar
- `npm install`, `npm run build`, `npm test` (Playwright genel kurulu olmalı: `NODE_PATH=$(npm root -g)`)
- `npm run bot -- <beceri 0..1> <tohum> [başka html]` → `reports/`. Ayrıntılı tablo için `AYRINTI=1`.
- İki sürümü kıyaslamak için iki tarafta da `KIYAS=1`, aynı beceri ve tohum.

## Kaynak
- `src/oyun.js` ana akış, ekonomi, arayüz · `us.js` üs · `maden.js` madenin kuralları (çizimsiz; node'da da çalışır) · `madensahne.js` madenin görüntüsü (`kur/yenile/ciz`) · `ucus.js` uçuş · `gezegen.js` gezegen kuralları, renkleri, hikâyesi · `duraklar.js` uçuş içi duraklar (`basla/adim/ciz/bas/birak/iptal/hud/puan` arayüzü; atlanabilir, atlayana yarım ödül) · `kayit.js` kayıt · `modeller.js` araç, matkap, roket ekleri · `ortak.js` geometri, malzeme, parçacık · `ses.js` sentez
- Kayıt anahtarı `mars-kolonisi-1`. Şema değişirse `kayit.js` içinde `SURUM` artar, `GOC` adımı ve `test/kayit.test.mjs` örneği eklenir; yeni alan `ac()` içinde de temizlenir.
- Oynanışı etkileyen rastgelelik tohumlu `rng` ile üretilir. `Math.random` yalnızca görüntü içindir.
- Yönlendirme yalnızca ilk parmağın `pointerId` değerine bağlıdır.
- three.js WebGLRenderer; WebGPU'ya geçme. Tekrar eden nesne `InstancedMesh`.

- Font ayıklanmış (`src/font`). Yeni bir özel harf ya da simge kullanınca `arac/font.py` çalıştır; derleme eksik harfte durur.

## Kalıcı maden (`src/maden.js`, `src/madensahne.js`)
- Her gezegenin kendi madeni var: `S.md` kayıttaki sıkışık hali (hücre başına bir harf, ~3 KB), `MD` canlı hali. Kasa ortak: `MD.ban === S.m`; `S` değişince `madenEt()` çağır.
- `MD.et` dış etkiler (varış, lab, kalıntı, kristal parçası, fırtına, gezegen); yeni etki `madenEt` içinde hesaplanır, kurallar yalnız `et` okur.
- Vagonlar `vagonlar()` ile her modda çalışır; oyun kapalıyken yarı hızda başlar, depo doldukça yavaşlar, toplamı en çok 12 dakikalık çalışma (`yokken`).
- Canlılar aynı anda en çok bir tane; hırsız ve solucan ışığa giremez (`aydin`). Solucandan 0,3 sn'de kaçan hiç vurulmamalı (testte).
- Dururken pil ve ısı azalmaz, canlı gelmez.
- `test/oyuncu.mjs` madeni oynayan bot; `maden.test.mjs` ve `bot.cjs` ortak kullanır.

## Grafik (`src/son.js`, `src/kaya.js`)
- İki ayar (menü, `mars-grafik`): Yüksek = HDR tampon + parlama + gölge + huzme; Normal = doğrudan ekrana, eskisinden ağır olmamalı. `#test` Normal'de açılır (yazılımsal GPU yavaş), yüksek mod `__mr.grf = 1`.
- Maden gölgesi: duvarın ve üstündeki taşların yüksekliği `hT` dokusunda; gölgelendirici ışığa doğru 14 adım yürür. Gölge haritası (cube) kullanma.
- `isT` kanalları: R görülen, G lamba, B lav, A soğuk ışık (kristal, mantar, yarık).
- Ekran renginde yazan `ShaderMaterial` mutlaka `ham()` ile sarılır; `colorspace_fragment` içerenler zaten doğru.
- Kazma: duvar matkabın ucuyla oyulur (`oyBas/oyAdim`, `HM` en derin hâli tutar, kapanmaz); kırıntılar gerçek taş (`tasAdim`, en çok 240), parıltı değil. Nesne tek karede silinmesin, önce `titret` ile ufalsın. Kırıntı z'si −0,4'ü geçmesin, yoksa duvarın yüzünden kayar.
- Sarsıntı: `vurus` (yaylı darbe) + `gum` (kazarken); `sarsG` ve telefon titreşimi (`titre`) menüdeki Sarsıntı ayarına bağlı.
- Matkap `AR.agir(kd)`: m gövde, i ışık, b kesici, p kayan palet. `kirlet` gövdeyi ve yapıları katmanın tozuyla kirletir. Parlak beyaz/temiz renk kullanma, oyuncak gibi duruyor.
- Yeraltı yapıları: metan patlayınca `D.oda` kaydı açılır (t -1 boş, 0 rafineri, 1 jeneratör, 2 sera; s 1-3). Durağa açık yolu (`yol`) olunca çalışır, katmanda türden bir tane. Eski kayıtta odalar tohumdan bulunur. Panel `odaP`, model `AR.yapi`, test `test/yapi.cjs`.
- Testte `__mr.dur(1)` iken sahne kendiliğinden yenilenmez; ekrana geldiğini denetlerken `dur(0)` ile gerçek döngüyü çalıştır.
- Döngü en çok 60 kare/sn (`sira`), 120 Hz telefon ısınmasın.

## Çalışma
- Fiyat gezegen başına ×2,5 (`ZOR`), maden geliri ×1,5. Bot ölçümü (geniş maden): 1. gezegen 30-33, 2. gezegen 26-31, 3. gezegen 18-29 dk. Madendeki çarpanlar (lab, varış, altın, fırtına, gezegen) birbiriyle çarpılır; birini büyütünce geliri yeniden ölç.
- Denge sayısı değişince en az iki beceride bot çalıştır, sonucu yaz. Kabul ölçütü sağlanmadan aşama bitmiş sayılmaz.
- Günlük giriş ödülü, reklam, bekleme duvarı ve ceza sayacı ekleme.
- Yol haritasından bilinçli sapma: Vite + TypeScript yerine esbuild + JavaScript modülleri. Çevrimdışı çalışan aynı çıktıyı üretiyor.

## Dipsiz Kuyu
- `MA[0]` asıl maden, `MA[n]` kuyunun n. bölümü; `MD` içinde olunan bölüm, `S.ak` onun sırası. Kuyu bölümleri `S.ky` içinde paketli durur.
- Bölüm sıradan bir madendir (`yeni(tohum, [], n)`, `D.kuyu = n`): aynı ızgara, aynı kurallar. Katman gerektiren hesaplar `kat3` kullanır, değer ve fiyat bölüm başına 1,5 kat, taş 1,17 kat artar.
- Seviyeler (`lv`) ve kasa bütün bölümlerde ortaktır. Her bölüm seviye sınırını 2 artırır (`yukM`).
- Yerler `YER` listesinde, modelleri `AR.yer(t)` içinde. Dibe inince halka `kapida(D)` ile geçit olur, geçişi `bolum(n, iner)` yapar.
- Kuyudaki bütün bedeller (seviye `KUYUB`, durak, otomatik matkap, oda) toplam olarak verilir ve `KUYUO` ile kuyunun gerçek gelir oranında dört madene bölünür. Tek madene yüklersen o maden darboğaz olur, matkap büyümez (0.32 öncesi böyleydi). Gelir oranı değişirse yeniden ölç.
- Yerler: `YER` 0-5 ilk bölümden, 6-11 (`YERY`) 2. bölümden başlayarak birer birer (`yerIlk`). Bölümün kendi yeri iki kez çıkar. İşleri `yerAdim`, görünüşleri `AR.yer(t)` ve `yeniYer`. Yeni yer eklerken sona ekle, kayıttaki `m.t` sıraya bağlı. Testi `test/yerler.cjs`.
- Testi `test/kuyu.cjs` (gerçek dokunuş) ve `test/maden.test.mjs` içindeki kuyu botları.

## Taşın çağrısı
- Kurallar `src/maden.js`: `D.cg` çağıran taş, `D.ts` taşınan sayı, `D.tv` değerleri, `D.kis` ışık kısık (kaydedilmez), `tasK` çarpan, `tasY` pil ağırlığı. `D.et.cag` ilk boşaltmadan sonra açılır.
- Dalga `nabizAdim` (oyun.js) ile yürür, `kz.nab` üzerinden çizilir. İz metinleri `src/oyku.js`.
- Testi `test/cagri.cjs`, dengesi `test/maden.test.mjs` içindeki "çağrı" botları.

## Android (APK)
- `KEYSTORE=/yol/veyra.p12 KEYPASS=... VCODE=n VNAME=x ./android/build.sh cikti.apk`. SDK istemez, `dist/index.html` dosyasını paketler: önce `node derle.mjs`.
- Paket `com.veyra.oyun`, anahtar takma adı `veyra`. Anahtar ve şifre kullanıcıda, depoya girmez. Güncellemenin üstüne kurulması için aynı anahtar ve daha büyük `VCODE` gerekir. Son verilen: VCODE 44, 0.44.
- Oyun tarafı: `window.VeyraGeri` (geri tuşu) ve `VeyraAndroid.titre` (titreşim). Testi `test/android.cjs`.

## Kat düzeni
- Kural `maden.js` `hal(D, y)`: 0 hırsız, 1 ışıldak, 2 cam tünel ve solucan, 3 vuruş, 4 halka. `CANLI[hal]` hangi canlının geleceğini, `KATS` (oyku.js) ilk giriş sözünü verir.
- `yeni(tohum, kal, kuyu, kd)`: `kd = 0` eski üretimdir, yalnız çok eski kayıtlar için durur. Üretimi değiştirirken kd = 0 yolunu bozma.
- `D.cam` cam tüneller (kayıtta `cm`), `D.C` ondan hesaplanan hücre haritası. `D.vr` vuran gizli oda.
- İç derinlik 10/hücre; ekrana yazarken `metreY`.
- Pencereler (`.pen`) `pointer-events:auto` olmalı, yoksa dokunma sahneye gider. Testi `test/menu.cjs`, kat düzeninin testi `test/kat.test.mjs` ve `test/kat.cjs`.

## Araçlar ve alt panel
- `araclar.js`: `matkap(seviye)` ve `kademe(...)` (roket). Görünüş eşiği `KADEME`. Matkabın kesici ucu yerel y -1.7 civarında kalmalı, duvar oyuğu ona göre (`test/arac.cjs`).
- Kaya kabartması `yH` ile dokudan örneklenir; `dFdx(yuk)` 2x2 blok bırakır, geri dönme.
- Çözünürlük `dongu` içinde iki yönlü ayarlanır (en az 1,25, en çok 2).
- Alt sekmeler `GRUP`; `d0`-`d4` matkap seviyeleridir, `BIN` içinde değildir. Test `test/panel.cjs`.

## Şehir, geniş maden, yol oku
- `src/sehir.js`: derinlik mahalle doğurur (`sehirN` olması gereken, `S.say.mah` doğmuş olan, `dogur` gösterir). Açılışta da çizilir. Testi `test/sehir.cjs`.
- Maden 37 sütun (`EN`, `OX = 18`); eski 21 sütunluk çekirdek `DEN`, kayma `KAY = 8`. Eski kayıt `genis(D)` ile taşınır (`test/genis.test.mjs`, örnek `test/dar-kayit.json`).
- Haritada işaretler `pinKur/pinCiz`, hedef `hdf`, yol `rota(D, x, y)`, ok `okCiz`. Durak hedefinde varış, Durak düğmesinin çıktığı yerdir. Pil azalınca ok kendiliğinden en yakın durağı gösterir. Testi `test/harita.cjs`.

## Kaya dokusu
- `arac/kaya.py` `src/doku/kaya.webp` dosyasını pişirir. Maden duvarı `src/kaya.js` ile, yüzey (üs, vadi, aylar) `yerMalz` ile kullanır. `yerU` Normal ayarda kabartmayı kapatır.
- Zemin gölgelendiricisi ekranın yarısını kaplar: doku okuması ekleyince kare süresini önceki sürümle Normal ve Yüksek ayarda kıyasla.
- `malz('kaya')` gürültü kabartması büyükse taş benekli durur (0,3 yeter). Farın dibindeki metal için `yumus`.
- `hT` döngü içinde `textureLod` ile okunur, yoksa kare kare leke çıkar.

## Elçiler
- `src/elci.js`: olaylar `ELC` (metin, bedel, güven, iz), figürler ve izler. Akış `oyun.js` içinde `elciBak`, `elciAc`, `elciSecim`, `elciKapat`. Metin kaynağı `docs/veyra-oyku.md`; gizli gerçek yazılmaz.
- Durum `S.say` içinde: `elB` kapıdaki olay + 1, `el0..` cevap (1 ya da 2), `gv0-2` güven, `elT` son cevabın süresi, `kulK` kül çizgisinin biteceği sepet. Şema değişmez.
- İz yerleri ve kamera açısı `IZY`, yarıçapı `IZR`. Yeni iz ekleyince `test/elci.cjs` bina, yol, ayrıntı ve diğer izlerle çakışmayı denetler.

## Aşağıdaki (takas oyuğu, ritim)
- Kurallar, metinler ve modeller `src/takas.js`; akış `oyun.js` içinde `oyuk*`, `ritim*`, `rafBak`. Durum `S.say`: `hed`, `tkB/tkM/tkA/tkI/tkH/tkC`, `rafG`. Yerler `D.tk` (kayıtta `tk`), görünen içerik `D.tkD` (kaydedilmez, `tkYaz` hesaplar).
- Karşıdaki hiç görünmez ve metin kim olduğunu söylemez. Oyuk yalnız oyuncu uzaktayken değişir.
- Gizli oda oyunda ritimle açılır (`D.rtY = 1`), kural testlerindeki botta kendiliğinden. Testi `test/takas.test.mjs`, `test/takas.cjs`.

## Müzik ve kayıtlı sesler
- `src/ses/*.ogg` ve `dizin.js` üretilmiştir: `python arac/ses.py <ham klasör>` (numpy, scipy, ffmpeg). Ham dosyalar depoda değil.
- `src/muzik.js` ~12 sn'lik parçaları sırası gelince açar; bütün parçayı bir kerede açma, bellekte onlarca MB tutar. Hangi yerde ne çaldığı `ses.js` `CAL`.
- Derin müzikteki vurmalı kısım bilerek ayıklandı: oyunda vuruş gerçek bir işarettir. Son nefeste ve halkada müzik susar.
- Demir, titanyum, kristal, altın, buz, taş, toprak kayıttan çalar (`KY`; yalnız bunları pişirmek için `arac/ses.py <ham> kirik`); açılamazsa `kirik.js` hesaplar. Metalik çınlama kullanıcıya çan, tiz hışırtı (eski metan) hava kaçağı gibi geliyor, ekleme.
- Toprak tek kayıttır, katlarda `TOP` hızıyla koyulaşır. Notasızdır ve yankıya girmez: nota ya da biriken yankı kullanıcıya boş teneke gibi geldi. Roketin çarpması `ses.carp`.
- Kuyudaki göl, çark ve dev sesleri `arac/yerses.py <ham>` ile pişer (`y-*.ogg`); çark ve dev telefonda duyulsun diye üst sesle zenginleştirilir. Yaklaşınca çalan `yerSesAdim` (oyun.js).
- Testi `test/muzik.cjs`.

## Astronot (Phobos)
- `python arac/astro.py <klasör>` yeşil perdeli videolardan (`durus, comelme, sicrama, inis`, varsa `sevinc` .mp4) `src/doku/astro.webp` ve `astro.js` pişirir. Videolar depoda değil. `sevinc` videosunun yalnız 8-34. kareleri kullanılır (sonrasında ışık patlıyor, kamera yaklaşıyor); üç numunede oynar, kamera yaklaşır, sonuç 3,2 sn sonra gelir.
- `src/adam.js` kareyi seçer: çömelme `U.guc` ile derinleşir, kalkış çömelmenin tersidir. Sıçrama videosunun başındaki duman kullanılmaz. Kare sayısını azaltma: saniyede 4-8 kare kullanıcıya kesik geldi, şimdi 12-24. Testi `test/adam.cjs`.

## Açılış ve kaçış (`src/sahneler.js`, akış `src/oyun.js` sonunda)
- `acl` açılış, `kac` kaçış durumudur. İkisi sürerken `kaydet()` yazmaz, `anons()` susar; sahnenin kendi yazısı `soyle()` ile çıkar.
- Açılış yalnız yepyeni kayıtta başlar. `#test` adresinde başlamaz, `#testa` ile başlar. Menüdeki "Açılışı izle" geçici bir `S/MD/MA` kurar, sonunda aslını geri koyar.
- `acilisKur` yolun üstündeki zengin damarı taşır (damar delinmez, oyuncu takılırdı). `test/sahne.test.mjs` 400 haritada bakar.
- Kaçış, uyanmış halkada bir kez başlar (`S.say.kacis`). Halkada duran testler bu bayrağı 1 yapmalıdır. Göçükler geçicidir, `gocAc` geri açar. Yakalanmak ceza değildir.
- Zorluk `isikHiz` ile ayarlanır; aynı test üç tür oyuncunun kurtulma oranını yazar.

## Kapı ve koloniler (`src/koloni.js`, kayıt sürümü 6)
- `S` etkin dünyadır, ötekiler `S.dny` içinde park eder. Dünyaya ait alanlar `ALAN` ve `SALAN`'dadır; yeni bir alan eklersen hangisine ait olduğuna karar ver (dünyaya aitse `ALAN`'a ve `kayit.js` içindeki `dunya()`'ya ekle).
- `gezegeneGit(n)` iki yöne de geçer, hiçbir şey silmez. `gecis()` yeni koloni kurar. Yeni gezegen için en uzak dünyanın `son` bayrağı gerekir.
- Park eden dünyalar yarı hızda kazanır (`gonder`): kolonininki n=0'a, ana şehrinki kendi kasasına. Dakikalık kazanç ayrılırken `kazanc()` ile ölçülür.
- 5. sürümden gelen ve kapıdan geçmiş kayıtta eski şehir `-yedek` anahtarından geri gelir; yoksa `onar` binaları kurar.
- Ekranda oyunun ve ana gezegenin adı Veyra'dır. `mars-kolonisi-1` kayıt anahtarı ve `mars-*` ayar anahtarları **değişmez** (değişirse kayıtlar kaybolur). Yedek kodu `VEYRA` ile başlar, `MARS` ile başlayanlar da okunur.
- Jüpiter mesajları tam 10 kelime olmalıdır (kelime başına bir sinyal).

## Kayıp madenciler (`src/kayip.js`)
- Ana madenin her katmanında bir kişi (kuyuda yok). `kisiKur` bir kez yerleştirir, eski ve bitmiş madenlerde de çalışır. Maden durumu: `D.kp` bekleyenler `{x, y, i, gor}`, `D.kr` taşınan kişi + 1; ikisi de `paket`/`acPaket` içinde.
- Kişi asla ölmez: pil biterse ya da bölüm değişirse olduğu yerde bekler. Sepette `kisiYer` yer tutar; boş yer için `sepM` değil `yerM` kullan.
- `S.say.kr0..3` = kurtarıldığı gezegen + 1 (bütün gezegenlerde geçerli), `kg0..3` yapısı üste gösterildi. Etkiler `madenEt` içinde: Mirel pil %8, Tovan lamba bedeli ve ışığı, Sefa haritada işaret, Osk pil bitince üçte bir düşüş (`et.can`).
- Üsteki yer, boy ve kamera `KYER` dizisinde. Yeni yapı varsayılan bakışta görünmeli, kamerasının önünü vinç ya da çan kulesi kapatmamalı.
- Testler: `test/kayip.test.mjs`, `test/kayip.cjs`.

## Siyaset (`src/siyaset.js`)
- 18 teklif (`ELC`), güven basamakları (30, 60, 80), ipuçları ve siparişler burada; figürler, izler ve avlular `src/elci.js`. İlk altı olayın (`IZLI`) üste kendi izi var, sonrakiler gücün avlusuna bir parça ekler (`AVLU`, en çok dört).
- `olay(S, i)` önceki seçimi hatırlayan sözü verir (`eski`). 1000 ve üstü sıra sipariştir; aynı sayı hep aynı siparişi üretir, sonu yoktur. Ödeme çarpanı `S.say.elK` elçi gelince sabitlenir ki ekranda yazan ile alınan aynı olsun.
- İpucu: cevap verilince `iq{i}`, bulununca `ik{i}`; yeri `D.kn` (kayıtta `kn`), haritada hep işaretli. Aynı anda bir tane.
- Süreli etkiler `kulK/hrsK/slnK/satK`, `S.kazi` sayar ve gezegene özeldir (`SALAN`). Fayda çarpanları `etkile` ile `D.et` içine girer (`trt`, `st`, `hrs`, `sln`).
- Metinler düz olmalı; cevapsız soru bırakılmaz. Testler: `test/siyaset.test.mjs`, `test/siyaset.cjs`, `test/elci.cjs`.

## Kazı gücü, ısı ve araç görünüşleri
- `kazHiz(n, esk)`: yeni oyuncu ağır başlar (%55), 6. seviyeden sonra eski eğriyle aynıdır. `S.say.esk` (0.22 öncesi kayıt) ve sonraki gezegenler eski eğriyi kullanır; kimse güç kaybetmez.
- Isı `D.sic` (0-100), `D.kzg` kızgın. Sert taş hızlı ısıtır; durmak hızlı, tünel yavaş, buz kırmak anında soğutur. 100'de kazı hızı `KIZ`, `SOGU`'da biter. İlk iki inişte, açılışta ve kaçışta kapalı (`et.isn`). Kırağı'da (`g.buz`) kapalıdır: orada kural soğuktur. Yeni oyuncuda alt katman toprağı da ağırdır (`sure`, 1–1,45).
- Görünüş (`src/araclar.js`): her 3 seviyede yeni araç (`kad`), arada parça (`n % 3`), renk `boya(n)`. Tavan yok. Roket seviyesi `rokPuan(sv, say)`, usta seviyeler dahil.

## Açılış filmi
- `src/film/acilis.webm` (VP9+Opus, 22 sn, beş Gemini sahnesi) `arac/film.sh` ile kurulur; ham videolar depoda yoktur. Yazılar videoda değil `src/film.js` `YAZI`'dadır.
- Sıra: dokunuş (`acl.hal` 0) → film (0.5) → üç vuruş (1). İlk Geç filmi, ikincisi açılışı geçer. Açılamazsa ya da 4-6 sn takılırsa kendiliğinden geçer. Film sürerken 3B çizilmez.
- Testlerde `window.__filmsiz = 1` filmi atlatır; film testi `test/film.cjs`.
- Öteki testlerde ses kapalıdır (`dur(1)`): ses çağrısı eklersen `test/olay.cjs` sesli oynayıp dener.
- Başlangıç logosu: `arac/logo.py girdi.mp4` yeşil perdeli animasyonu `src/film/logo.webm` + `logo.webp` yapar. `logoKur` (film.js) bir kez oynatır, sonra taş yanıp söner. Tarayıcı dokunmadan ses açtırmaz, APK'da sesli başlar.

## Ray hattı (0.27)
Otomatik matkap kurulunca hat hemen bağlanmaz: `rayPlan` HER ZAMAN en kısa yolu çizer, üstündeki kayayı oyuncu temizler; eşit uzunlukta açık tüneli seçer, taş uydurmaz (kullanıcı kuralı), `rayDose` saniyede 1,4 hücre döşer. Önü kapalıysa `d.tik=1`, `rayTik` olayı ve "Ray yolu kapalı" iğnesi gelir; maden `d.ham`da en çok 90 saniyelik birikir. Bitince `d.pl` silinir, `d.yol` olur. Planı olmayan (eski kayıttaki) hatlar eskisi gibi çalışır. Test: `test/ray.cjs`, `test/maden.test.mjs`.

Oyun her açılışta logoyla başlar (`girisBasla`); testte `#testg`.

## Uçuş durakları ve kapının ötesi (0.31)
Ekranda Phobos = Orsa, Deimos = Delva, Jüpiter = Tarmun; kodda ve dosyalarda eski adlar durur. Kapıdan sonra hedefler `uzak(n)` (ucus.js) ile sonsuza gider: m = 9000 × 1,45^n, her biri dünya başına bir kez kristal verir (`S.say.uzk`, `SALAN`). Sıradaki hedefi `sirada()` verir, `HED[S.varis]` boş olabilir. Test: `test/uzak.cjs`.

## Hırsız (0.37)
`python arac/hirsiz.py <klasör>` pembe fonlu videolardan (`yuru, cal, yakala` .mp4; ham dosyalar depoda değil) `src/doku/hirsiz.webp` pişirir. `src/hirsiz.js`: adım hızı gerçek hızına bağlı, yavaşlayınca `cal`, yakalanınca `yakala` oynar (`kz.hirsizSon`); kaçış sahnesindeki sürü aynı kareleri kullanır. Çizim sırası 5,5: farın huzmesinin (5) üstünde olmalı, yoksa hayalet gibi solar. Kristalleri yeşil olduğu için fon yeşil değil pembe istenir.

## Menüler (0.38)
Bütün pencereler `sablon.html` sonundaki ortak levha kuralını kullanır (perçin, ışık, gölge); yeni pencere eklenince seçicisi oraya yazılır. Simge: `sim('ad')` → `#s-ad` sembolü. Açma-kapama ayarı `.anh` (role=switch) ile yapılır, 'Kapat' yazan düğmeyle değil. Turuncu dolu düğme ekranda tek olmalı.

## Solucan ve ışıldak (0.39)
`python arac/canli.py <klasör>` yeşil fonlu `saldir, carp` ve siyah fonlu `uc, buldu` videolarından (ham dosyalar depoda değil) `solucan.webp`, `isildak.webp` pişirir. `src/canlilar.js`: solucan `yer(d)` ile verilen yol boyunca bükülen bir şerit (kaçış sahnesi de bunu kullanır), ışıldak ekran karışımıyla çizilir ve başı hedefine bakar. Son hareketler `kz.canliSon(k, bit, Y)` ile başlar.

## Üste gezinti (0.40)
`src/gezinen.js`: astronot, kullanıcının videolarından pişmiş kareler (`arac/gezinen.py`: arka-yuru, arka-kos, don, selam). **Kullanıcı kuralı: kare atlaması ve bir hareketten öbürüne kesiklik yok, karakter yalpalamaz, durunca adım ortasında donmaz.** Bütün klipler **aynı resimle** (don 34, sırttan) başlatılmış videolardan gelir; başka resimle başlayan video başka çanta uydurur, karıştırma. `kalk` → `yuru`/`kos` döngüsü → `dur`/`kdur` gerçek videodur, ara resim uydurulmaz. Bırakınca `TD`/`TK` tablosu (32 evre) duruş klibinin aynı adımdaki karesini verir (-1: o evrede girilmez, döngü sürer); ek yeri `ayril()` ile .13 sn'de kaynar. Gövdenin hızı `m.pay` ile bacağa uyar. Yerinde dönüşü `kareYon` seçer: levha bir yarıyı taşır, öbür yarı aynasıdır, dikişleri `gec3/gec4` kapatır. Levha 8192'yi aşmamalı. Ölçüsü `gezi.cjs`: art arda çizilen iki kare arasındaki fark 0,08'i geçemez (koşu 0,05). Astronot yürürken hep arkadan görünür: yana çekince kamera onunla döner, geriye çekince yarım tur atıp düz gider (`ref`).
`src/gezi.js`: yürüme, çarpma, arkadan kamera; elçiler gibi yumuşak engellerin (4. alan) içinden kamera geçer. `us.gezi(1)` engel listesini o anki üsse göre kurar (`engeller`), `us.gzYakin()` yanına varılan işi söyler (`isler`): kazi, rampa, kapi, elci, kisi0-3. Yeni bina eklenince ikisine de yazılır. Dokunma ve düğmeler `oyun.js`te `gzi` ile: alt yarı yürütür, üst yarı ya da ikinci parmak baktırır. Göğün iki ayı (Orsa sabit, Delva gezer) `us.js` gök gölgelendiricisindeki `ay()`. Müzik `PARCA.gezinti` (`arac/ses.py <ham> gezinti`). Test: `gezi.cjs`.
- **Resim olduğunu belli etme:** tepeden bakış `EGIM` ile sınırlı, levha kameraya doğru yatar (`egil`), derinliği `m2` ayrıca yazar (yoksa arkadaki ışıklar üstüne taşar), kamera dönünce kare aynı anda döner.
- **Küçük işler (`src/isler.js`):** arıza (vana: basılı tut, yeşilde bırak; ibre: yeşildeyken vur) ve göktaşı. Ceza yok, bozuk makine çalışmaya devam eder. Onarım bir sonraki sepete fayda verir (`isEtki`). Yeni makine `ARIZA` listesine yazılır. `S.say.ar*`, `gt*` gezegene özeldir (`SALAN`). Onarma ve yerden alma videoları gelince `gz.is` sırasında oynatılacak. Testler: `isler.test.mjs`, `isler.cjs`.
- **Gökyüzü (0.44, `us.js` `gokU`):** gece kuzey ışıkları (`perde`, renkleri gezegene göre `PERDE`), titreyen yıldızlar, kayan yıldız (`kyAdim`), her üç gecenin birinde yıldız yağmuru (`yagmurVar`); gündüz sürüklenen bulut. Fırtına (`fi`) kapatır. Gök en son çizilir (`renderOrder 1`), önü kapalı yer hesaplanmaz; yeni katman ekleyince kare süresini kıyasla. Test: `gokyuzu.cjs`.
- **Üs kamerası:** `us.js` içindeki `kalk`, kamera ile üs arasındaki tepelerin üstünden baktırır; `test/sehir.cjs` 24 açıyı dener. Gezintide içinden geçilmeyecek yeni sabit eşya `KATI` listesine yazılır; `test/katilar.js` atlananı bulur.
