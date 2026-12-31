# Nerede kaldık

Yeni sohbet buradan başlar. Son güncelleme: 29 Aralık 2026, sürüm 3.9 (sürüm kodu 40). Cumartesi (2 Ocak) devirden önce tazelenir.

## Durum
- Kullanıcı 3.9'u sıfırdan oynuyor ve not yazdırıyor. Düzeltmeler 31 Aralık'ta parça parça başladı (kullanıcı kararı); durum madde 56'nın 29'unda.
- Liste: `docs/duzeltilecekler.md` madde **56** (altındaki 1-29; **29 düzeltmelerin durumunu tutar** ve "DOKUNMA" satırı). Her maddede kullanıcının isteği, benim fikrim, varsa bulunan sebep yazar. Fikirler onay değildir; "Karar (kullanıcı)" yazanlar onaydır.
- Orman kararları: madde **54**. Voxanima 2: madde 57 (yalnız not). Mağaza, üyelik, diller, reklam senaryosu: `docs/play-store-plani.md` ve 56'nın 6-10'u.

## Sıra (kullanıcıyla kararlaştırıldı)
1. Listeyi konuş, sonra düzelt. Hatalar önce: 4 (kütüğün kenarı), 12 (açılışta koşuya dalma), 14 (boyanan değirmen gri), 15 (köyde kalan dev), 13 (değirmenin altı, tekrarlanamadı).
2. Orman (4.0) ve köy baskını (16): hangisi önce, kullanıcı seçecek.
3. Uyanış anını büyütmek, ilk beş dakika, yazılar oturunca diller (Türkçe, İngilizce, İspanyolca, Korece).
4. Mağaza işleri: **geliştirici hesabı onaylandı (30 Aralık)**, artık başlayabilir. Kalanlar `docs/play-store-plani.md`.

Sorulmayı bekleyenler: dev köyün ucunda bir kez belirsin mi (15), taş haritasına yıldız, ikinci taş bölümünün hayvanı (örnek olarak kaplan demişti), havada yay nasıl açılsın (5), Destekçi paketi ile üyelik (9).

## Kullanıcıyla çalışma
- Türkçe, sıcak, kısa, düz cümle; şakalaşır, emoji sever. Teknik terim yok. Gemini için komut istenirse kopyalanacak İngilizce metin, açıklaması Türkçe.
- "Oyna, eksik gider, tekrar oyna" döngüsü ister; başına buyruk büyük karar istemez. Uzun sürecek işi önceden haber ver.
- Yapılmamış, denenmemiş şeyi yapıldı diye yazma. Sesi duyamadığını, gerçek telefonda deneyemediğini söyle.
- Kuru fikir sevmez. Ölçü: "ona ben can verdim". Yapılan hiçbir şey oyuncunun elinden alınmaz. Ceza gibi duran şey, bedava kolaylık, birbirine benzeyen bölüm istemez.
- Yalnız gerçek hayvanlar; karga hep gri kalır, dost olmaz; devler köyde yaşamaz. Nişanın kıvamına, 10. seviyedeki karganın gücüne, her günkü açılış filmine dokunma.
- Telefonun ısınması önemli, dosya boyutu değil.

## Yeni makinede kurulum
1. `cd renklen && npm install && node derle.mjs`
2. `export NODE_PATH=$(npm root -g)` ve `bash arac/sinav.sh` (bütün tur; tek sınav: `bash arac/sinav.sh "tas.cjs a"`). Rastgele deneyici: `node test/maymun.cjs <tohum> 45 1 0`.
3. APK: `KEYSTORE=… KEYPASS=… bash arac/paket.sh 41 4.0 <çıktı klasörü>`. Derleme araçları ilk seferde kendiliğinden iner.
   - **İmza dosyaları (telefon: `veyra.p12`, mağaza: `voxanima-yukleme.p12`) ve şifreleri kullanıcıdadır, ondan istenir.** Depoya, resme, yazıya konmaz. Yeni anahtar üretme: telefondaki oyunun üstüne kurulmaz, kaydı gider.
   - "Baştan" ayrı bir uygulamadır, kendi kaydı vardır.
4. Tarayıcıdaki oyun kullanıcının özel sayfasıdır; bağlantısını kullanıcı verir, aynı sayfa güncellenir, yenisi açılmaz.

## Depo kuralları
- Yalnız oturumun verdiği dala gönder; istenmeden PR açma. İş `ccr-7c8873ce-wbctj2` dalında; yeni oturum başka daldan başlarsa önce bu dalı alıp birleştir.
- **Depo herkese açık:** kişisel fotoğraf, videoların ham hâli, e-posta, anahtar, şifre, özel konuşma girmez.
