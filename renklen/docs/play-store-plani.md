# Play Store planı
Karar (kullanıcı, 28 Aralık 2026): Veyra beklemede, bütün iş Voxanima'da (eski adı Renklen). Hedef: 1 ay içinde Play Store'a hazır (yaklaşık 27 Ocak 2027).

1. **28 Aralık - 5 Ocak, ilk APK ve kapalı test:** Android paketi (AAB), simge, isim kontrolü, gizlilik metni, orta seviye telefonda ısınma ve takılma. Kapalı test 5-6 Ocak'ta başlamalı.
2. **6 - 19 Ocak, içerik ve 14 günlük test:** yeni hayvanlar, boyadığın şeylerin dünyada kalması, günlük sebep, müzik. Test edenlerin yorumlarıyla düzeltme.
3. **20 - 27 Ocak, cila ve başvuru:** mağaza görselleri, tanıtım yazısı, yaş ve veri formları, yayın izni başvurusu.

Kullanıcıda: geliştirici hesabı (25 dolar, kimlik doğrulama), 12 test kişisi, müziği Gemini'ye yaptırmak, telefonda denemek.
Başvurmadan önce Google'ın güncel kuralları (test şartı, hedef Android sürümü) resmî sayfadan doğrulanacak.
Açık kararlar: oyunun adı, para kazanma biçimi, hedef yaş (çocuk kitlesi seçilirse kurallar ağırlaşır).

Durum (28 Aralık): kullanıcının geliştirici hesabı yok, kişisel hesap açacak. Yani 12 kişi / kesintisiz 14 gün şartı geçerli (support.google.com/googleplay/android-developer/answer/14151465, doğrulandı).
`android/build.sh` telefon için APK üretir (0.1). Play için kalanlar: AAB, 34 olan hedef Android sürümünü güncel şarta çıkarmak, Play'e özel imza anahtarı (kaybolursa sorun: yedeği kullanıcıda dursun). Paket adı `com.renklen.oyun` Play'e ilk yüklemede kalıcı olur, isim ondan önce kesinleşmeli.

## Geliştirici hesabı
- Hesap açıldı, kimlik belgeleri yüklendi, Google inceliyor (birkaç gün sürebilir, sonuç e-postayla gelir).
- Onaydan sonra telefon numarası doğrulaması açılacak, onu kullanıcı yapacak.
- Tacir beyanı verildi ve kabul edildi. Reklam geliri düşünüldüğü için doğru taraf. Bireysel hesapta tacirin telefonu ve adresi mağazada görünür, 1 Mart 2027'den sonra her ülkede (Google yardım sayfası 17594752). **Karar (kullanıcı, 30 Aralık): adresin mağazada görünmesi sorun değil**, bir daha sorma. Adres hiçbir dosyaya yazılmaz.
- **Karar (kullanıcı):** mağaza işleri (kayıt taşıma, paket adı, mağaza paketi, görseller) geliştirici hesabı onaylanınca başlayacak. O zamana kadar başlanmaz. Reklam kararı da o zaman yeniden sorulacak.

## Gelir planı (kullanıcı onayladı, 29 Aralık 2026)
Sıra: reklamla çıkış → tek seferlik Destekçi → üç ay bedava yenilik → olursa aylık Kulüp.
1. **12 kişilik test:** reklamsız.
2. **Çıkış:** yalnız oyuncunun istediği ödüllü reklam. Önce iki yer: koşuda düşünce devam (koşu başına 1), koşu bitince boyayı ikiye katlama (günde 5). Tepkiye göre sonra: tarlada çiçek açtırma (günde 3), Kalanı göster (günde 3).
   - Reklam yok: boyarken, koşarken, canlanma anında, açılışta, ekran altı şeridi olarak ve oyuncunun ilk gününde.
3. **İlk güncelleme:** tek seferlik Destekçi paketi, Türkiye'de 100 lira civarı (kesin fiyat yayından önce benzer oyunlara bakılıp konur, öteki ülkelere ayrı fiyat). Aynı ödüller aynı sınırlarla, reklam izlemeden; bir kıyafet ve köyde küçük bayrak. Boya, can suyu, hayvan ya da güç satılmaz.
4. **Çıkıştan sonra ilk üç ay:** yeni içerik herkese bedava, tempo tutuyor mu görülür.
5. **Tutarsa:** aylık Kulüp, 50 lira civarı. Her ay 1 kıyafet, deftere 3-4 yeni şey, ara sıra büyük sürpriz. Açmadan önce üç aylık içerik deposu hazır olmalı; depo dolmuyorsa Kulüp açılmaz. Destekçi alanın hakkı aynen kalır.

## Tanıtım videosu 1 (kullanıcı onayladı: "Ohaa bu çok iyi olur")
Güç yarıştıran medeniyet seçmeli oyun reklamlarına gönderme. Marka, oyun adı ya da tanınan bir oyunun görüntüsü kullanılmaz.
- "Benim tam 1 milyon gücüm var" / "Benim 10 milyon gücüm var" / "Neee, bunu nasıl yaptın?" / "Önce Mısır'ı seçtim" (Mısır: ülke)
- Araya biri girer, elinde küçük gri bir tilki. "Senin kaç gücün var?" / "Bilmem, ben tilkimi boyuyorum"
- Tilki renklenir, gözünü açar; ötekiler susup ona bakar. Kapanış: oyundan **gerçek** görüntü, ad, "Reklamda ne gördüysen, oyun o."
- Dikey, 15-20 saniye. Oyun yayına yakınken çekilir ki son görüntü güncel olsun.
- **Yeni kurgu (kullanıcı): yalnız iki kişi.** Birincisi: "Benim [BİP] oyununda 10 milyon gücüm var, ya senin?" İkincisi elindeki tilkiyi gösterir: "Bilmem, ben tilkimi boyuyorum. Voxanima'da rekabet yok; koşu var, taşlar var, blokları boyama var." Sayılan her şeyde ekrana o anın gerçek oyun görüntüsü gelir. Bip'lenen ad gerçek bir oyunun adı olmasın (dudaktan da anlaşılmasın).
- Sesleri kullanıcı ve bir arkadaşı okur; sahneler Gemini, tilkinin renklenmesi ve oyun görüntüleri oyundan, birleştirme bizde.

**30 Aralık 2026: geliştirici hesabı onaylandı.** Mağaza işlerini bekleten sebep kalktı.
- Yeni sıra önerisi: 2 Ocak liste ve hatalar → 5-6 Ocak kapalı test (12 kişi, 14 gün) → orman ve baskın test sürerken güncelleme olarak → ay sonu başvuru. **Karar (kullanıcı): paket kimliği `com.voxanima.oyun`.**

## Mağaza paketi (30 Aralık)
- `YUKLEME=… YUKLEMEPASS=… bash arac/paket.sh <kod> <ad> <klasör>` → `.aab`. Kimlik `com.voxanima.oyun`, hedef Android 16 (API 36, yeni uygulamalar için zorunlu: support.google.com/googleplay/android-developer/answer/11926878). 3.9 ile derlendi, bundletool denetiminden geçti; Play Console'a henüz yüklenmedi.
- Yükleme anahtarı (`voxanima-yukleme.p12`) ve şifresi kullanıcıda.
- API 36 hedefinde `onBackPressed` çağrılmaz; `geriDinle` ile çözüldü. **Gerçek telefonda denenmedi**: "Voxanima Deneme" uygulamasıyla geri tuşu, ekran kenarları ve bildirim bakılacak.
- **Karar (kullanıcı): ad Voxanima kalıyor, yeniden sorma.** Bu adda oyun çıkmadı, ama voxanima.net'te VoxAnima adlı küçük, ücretli bir yapay zeka sohbet uygulaması var (Aralık 2026'da ilk üyeleri). Yayından önce marka sicillerine bakılacak; mağaza adı önerisi "Voxanima: Boya ve Canlandır". Alan adı alınmayacak, iletişim için ayrı bir Gmail.
- Aynı aramadan: Yakın yazılış: Play'de "Voxnima Technologies". Marka sicili (TÜRKPATENT, EUIPO) bakılmadı.
- **1 Ocak: mağaza metinleri, form cevapları ve gizlilik yazısı hazır** (`docs/magaza/`), görseller kullanıcıya gönderildi, gizlilik yazısı oyunun "?" penceresine de girdi (3.9.8'den sonraki sürümde). Bekleyen: kullanıcının metinlere bakması, gizlilik sayfasının konacağı herkese açık adres, sayfadaki {TARIH}, {GELISTIRICI}, {EPOSTA} yerlerinin yayınlarken doldurulması (depoya yazılmaz).
- Kalan: eski uygulamadan kayıt taşıma (cumartesi, oyunun içinde), gizlilik metni, mağaza görselleri ve yazıları, veri güvenliği ile yaş formları, yayında "Sorun bildir" kararı.
- Play Console'da uygulama kaydı ekranı doğru dolduruldu (oyun, ücretsiz, Türkçe). Form cevapları önerisi: giriş yok, reklam şimdilik hayır, hedef kitle 13+, veri toplanmıyor, kategori Gündelik. Kullanıcı akşam birlikte dolduracak; gizlilik metni, mağaza yazısı ve görseller bizde.

## Ön tanıtım (kullanıcının fikri, 30 Aralık)
- Kullanıcı Instagram'da "herkesten önce sen dene, şimdilik yalnız Android" diye paylaşacak; isteyen Play'de kullandığı Gmail'den oyunun yeni adresine (yukeyaoyun, kullanıcı 30 Aralık'ta açtı; videonun sonunda yazıyor, mağaza iletişim adresi de bu olacak) "ben varım" yazar, Console listesine eklenir, katılım bağlantısı mail ile verilir. TikTok açıldı: @voxanimagame; 30 Aralık'ta ilk video (sabit) ve tanıtım resimleri paylaşıldı, kullanıcı sayfayı böyle beğendi. Hedef 25-30 kişi. **Önce nabız (kullanıcı kararı):** ilk paylaşımda mail yok, yalnız "Çok yakında Android'de"; ilgi görürse deneme çağrısı ikinci videoyla gelir (`reklam.cjs ... dev 2 1 mail`). Adresler depoya, dosyaya yazılmaz.
- 18 saniyelik dikey video oyunun kendisinden: `node arac/reklam.cjs <klasör> boya|kos|karga|koy|dev 2 1` (dördü yan yana), sonra `python3 -I arac/reklam.py <klasör> <çıktı.mp4>`. Oyun değişince yeniden çekilir. Müzik yok, yalnız oyun sesleri.
- Tanıtım resimleri (1080x1920): `node arac/resim.cjs <klasör> boya|ev|kos|avci|dev|koy|tas|on1..on4|sirt`. Mağaza ekran görüntüleri de buradan çıkar.
- Boyama videoları (YouTube Shorts serisi, kullanıcı istedi): `bash arac/boyama.sh <hayvan no> <klasör> <çıktı.mp4> [müzik ritim]`; insan gibi dokunarak oynar (`SN` video saniyesi; `HIZLI=1` kendi dönen eski sürüm). Kullanıcı kuralı: yakınlaşıp sayıyı görsün, yanlış küpe basmasın, çok çevirmesin, **müzik konmasın, oyunun kendi sesi kalsın**. İlki fil (10). Çekerken görülen kusurlar düzeltme listesine yazılır.
- Mısır videosu büyük açılışa saklanıyor.
- **1 Ocak 2027:** kullanıcı testi yarın (2 Ocak) açmak istedi. Mağaza paketi 3.9.11 (kod 47) hazır, denetlendi. Eksikler: gizlilik sayfasının internette yeri, Play Console formları, 12 kişi. İlk üç aday videolardan geldi (2 TikTok, 1 YouTube); adları depoya yazılmaz. 14 gün, 12 kişi katıldıktan sonra sayılır.
