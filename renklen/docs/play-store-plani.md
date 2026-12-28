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
- Tacir beyanı verildi ve kabul edildi. Reklam geliri düşünüldüğü için doğru taraf. Bireysel hesapta tacirin telefonu ve adresi mağazada görünür, 1 Mart 2027'den sonra her ülkede (Google yardım sayfası 17594752). Kullanıcı ev adresini göstermek istemezse yayından önce konuşulacak.
- **Karar (kullanıcı):** mağaza işleri (kayıt taşıma, paket adı, mağaza paketi, görseller) geliştirici hesabı onaylanınca başlayacak. O zamana kadar başlanmaz. Reklam kararı da o zaman yeniden sorulacak.
