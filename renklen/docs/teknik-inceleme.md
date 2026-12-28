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
