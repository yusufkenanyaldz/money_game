# Teknik inceleme (1.1 -> 1.2, 28 Aralık 2026)
Kullanıcı: "oyunu baştan sona, özellikle teknik özelliklerine yoğunlaşarak incele". Görünüşe ve kurallara dokunulmadı. Ölçümler masaüstü tarayıcıda, "yavaş telefon" 6 kat yavaşlatılmış işlemci; gerçek telefonda ölçülmedi.

| Konu | 1.1 | 1.2 |
|---|---|---|
| 90 / 144 Hz ekranda çizilen kare | 45 / 48 | 90 / 72 |
| Kusursuz oyuncunun 150 km'de haksız çarpması, 20 / 24 / 45 kare | 88 / 51 / 34 | 0 / 0 / 0 |
| Karede üçgen | ~800-880 bin | 250-530 bin |
| Penguen, kare başına işlemci (yavaş telefon) | ~18 ms | ~1 ms |
| Köy, kare başına işlemci (yavaş telefon) | ~43 ms | ~3 ms |
| Koşuda her 24 metrede yeni arazi | en çok 77 ms, tek seferde | dilimlenmiş |
| Penguene ilk geçiş (yavaş telefon) | ~1,4-2,2 sn | ~1,1 sn |
| Koşuda öteki parmağın hamlesi | yok sayılıyordu | işler |
| Kalktığı haber verilmeyen parmak | boyama ve çevirme kilitleniyordu | sonraki dokunuş çözer |
| Yarım yazılmış kayıt | bütün ilerleme sıfırlanıyordu | üç kopya, okunabilen en yenisi açılır |
| İleri alınmış telefon saati | boya kuyusu donuyordu | düzelir |
| Hayvan değiştirdikçe bellek | azar azar birikiyordu | sabit |
| Dingin ekran (boyarken düşünme, durdurulmuş koşu, 20 sn dokunulmayan ev) | 60 kare + gölge | 30 kare; boyarken gölge yenilenmez |

## İkinci bakış (1.3): ilk incelemede "sağlam" deyip geçilen yerler
Kullanıcı: "Burası sağlam zaten bakmaya gerek yok dediğin yerlere bak."
- **Gömülü küp** (kullanıcı fener kulesinde yakaladı): "görünür mü" hesabı köşeden çapraz sızan bakışı da sayıyordu. Fenerde 5, değirmende 1 küpün açık yüzü yokken boyanması isteniyordu. Artık en az bir açık yüz şart; gömülü küpler çevreleri boyanınca kendiliğinden dolar (aradan beyaz çizgi sızmaz). Takılı kalmış kayıt açılınca kendini tamamlar.
- **Üçüncü yıldız** bazı yollarda çoğu hayvana kapalıydı (42. yol 12 hayvandan 1'i, 24. yol 1, 22. yol 3). Hedef artık yolu gücü olmayan hayvanla koşan kusursuz oyuncudan hesaplanır, yalnız gerekiyorsa iner. Dev yolunda süre 41 sn'yi aşmaz.
- Reklamla sürdürünce (gizli) metre ve boya görevde iki kez sayılıyordu. Bildirim izni kapalıyken düğme "açık" diyordu. Uygulama güncellenince kurulu hatırlatma siliniyordu. Katlanır telefon açılınca ekran dönmüyordu. Hediye kutusu yeni iz yazısını örtüyordu. Ekran kartı geri gelince dingin boyamada gölge çizilmiyordu.
- Sesler: kükreme ve kalp atışı telefon hoparlöründe duyulmayan kalınlıktaydı, üst tını eklendi. Açılış filmindeki vuruş kısıldı.
- **Testlerin testi:** `python3 test/boz.py [no]` oyunu geçici kopyada 27 ayrı yerden bozar, testler fark etmeli. İlk denemede altısı kaçtı, `test/kurallar.cjs` (boya defteri, kilit, gömülü küp, iki satır renk, üst üste binen yazı, görüntünün rengi) bunun için yazıldı.
- Bu incelemede satır içine yazılan bir `//` açıklaması satırın kalanını yutup sinema rengini kapatmıştı; hiçbir test görmedi, iki sürümün resmi yan yana konunca çıktı. Uzun satırlara `//` değil `/* */` yaz.

## Kurallar (bozma)
- Küplerin yeri ekran kartında hesaplanır (`hayvan.js`): küp başına `aK` yer ve parça no, `aB` boy, `uPar[16]` parça matrisleri. Bir hayvan en çok 16 parça. Küpün çizildiği yeri `H.cizilen(i, v)` verir, `instanceMatrix` yok.
- Bitkiler ve arazi yalnız görünürse çizilir (`dunya.js` `sec`). `D.tum = 1` hepsini çizer, test ikisini karşılaştırır.
- Koşu kuralları her karede en çok 1/100 sn'lik adımlarla yürür. `kAdim`'i doğrudan kare süresiyle çağırma.
- Kayıt: `renklen-1`, `renklen-1-y` ve uygulamada `RenklenAndroid.yedek`; `S.kn` en yeniyi belirler. Hiçbiri okunamazsa bozuk yazı `renklen-1-bozuk`ta kalır.
- `RenklenAndroid` metotları eksik olabilir (eski kabuk, tarayıcı): hep `?.` ve try ile çağır.
- Son beş hata `renklen-hata`da. Üst üste 45 kare hata verirse oyun dakikada en çok bir kez kendini yeniden açar.

## Açık kalanlar
- Mağaza paketi: targetSdk 34 -> 36. 36'da `onBackPressed` çalışmaz, geri tuşu OnBackInvokedCallback'e taşınacak.
- Paket kimliği yayından önce değişirse test edenlerin kaydı yeni uygulamaya geçmez; ya kimlik testten önce kesinleşsin ya da kayıt taşıma kodu eklensin.
- Öneri: `renklen-hata` için ayarlarda "Sorun bildir" düğmesi (12 kişilik test). Kullanıcı onaylamadı.
- Öneri: parmağı kaldırmadan art arda hamle (sağa kaydır, sonra yukarı). His değiştirir, kullanıcıya sorulacak.
