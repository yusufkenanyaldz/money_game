# Düzeltilecekler
Kullanıcı oynarken söylüyor, "düzelt" diyene kadar yalnız not al.

**1-10 arası 1.0 sürümünde yapıldı.** Yapılmayan artıklar: 6'nın ikinci paketi, 10'un reklam bağlantısı (hesap bekliyor, `window.RenklenOdul`) ve tanıtım videosu.

1. **Sürüyerek boyama birden çevirmeye dönüyor.** Aynı sayılı küplerin üstünde parmak sürürken cisim bir süre sonra dönmeye başlıyor. Sebep: 0.9'da eklenen kural, `oyun.js` pointermove içinde `t.bos > 46` olunca `t.is = 'don'` (boyanacak küpe rastlamadan 46 piksel). Düzeltme: boyayarak başlayan hareket parmak kalkana kadar boyama kalsın, çevirme yalnız boş yerden ya da boyanmayacak küpten başlasın; `his.cjs` içindeki "boşa giden boyama hareketi çevirmeye döner" denetimi tersine çevrilsin.
2. **Tablette yan dönmüyor.** Kullanıcı bir tablette denedi: akıcı, ama oyun yalnız dikey oynanıyor. Düzeltme: `android/AndroidManifest.xml` yön ayarına bak, tablette yatay açılabilsin; boyama, ev, köy, macera, koşu ve açılış filmi yatay tablet ekranında (ör. 1280x800) tek tek denensin (`koy.cjs e` ve `ekran.cjs` yatay telefon boyunu zaten deniyor), döndürünce oyun baştan başlamasın.
3. **Boyanan köy yapısı yere gömülüyor** (üç ekran görüntüsü, değirmenin taş terası). Büyük ihtimalle sebep: `oyun.js` `durus` gövdeyi `y = 0` tabanına göre oturtuyor, oysa teras parçasının küpleri `y = -2`den başlıyor (`kenar[1] = -2`), yani iki küp yerin altında kalıyor. Düzeltme: oturtma ve `orta()` hesabına `kenar[1]` payını kat; bütün parçalarda (özellikle 2, 5, 6, 9 ve ortası 0 olan renk küpü) dik bakışta en alt küpün yere değdiğini, çevirirken yere girmediğini ölçen denetim ekle.
4. **Renk çeşidi çok az** ("sadece 3 renkle iş bitiyor"). Köy parçalarında 1-5, çoğunda 2-3 numara var. Düzeltme: parçaları 5-8 renge çıkar (taşın tonları, desenli bayrak, farklı çiçekler, fıçı başına ayrı boya), hayvanların renk sayısına da bak. Dikkat: `#renk` satırı 320 pikselde 5 renk alıyor, sığdır; rakam dokusu 9'a kadar; renk sayısı değişince eski kayıttaki boyalı hayvanlar ve seçilen renkler bozulmasın.
5. **Koşuda hayvan yola göre çok büyük duruyor.** Kullanıcı: "ya koşu yolunu büyüt ya da hayvanı küçült, dengelenmesi lazım". Düzeltme: ikisini ekran görüntüsüyle yan yana dene, en büyük hayvanlarda da bak (geyik, ayı, ejderha), engeller ve boyalar aynı ölçüye uysun. Zorluk "şimdi iyi" dendi: şerit geçişi, çarpma payı ve tepki süresi değişmesin, `kosu.test.mjs` aynı süreleri vermeli.
6. **Koşu yolunu çeşitlendir** (eşya, tuzak, trambolin; "araştır bak neler yapabiliriz" dedi, araştırıldı, liste ona yazıldı).
   - İlk paket (önerilen): trambolin (havadaki boya yolu), mıknatıs, kalkan balonu, kanat (kısa uçuş), çöken köprü, sallanan kütük, çatal yol (kolay taraf az, zor taraf çok boya), gizemli gri kutu.
   - Sonra: rüzgâr tüneli, buzlu zemin, tekerlekli kütük üstünde kayma, sulu boya birikintisi (yavaşlatır), dikenli çalı, mağara, gri kuş sürüsü, nehirde sal.
   - Kurallar: hatasız oynayınca her yer geçilebilir kalsın; zor bölümden sonra kısa ödül bölümü; yenilikler ilk koşuda birden değil uzaklık/macera yolu ilerledikçe gelsin; ilk görülen her şey tehlikesiz yerde tanıtılsın; zorluk ortalaması aynı kalsın (kullanıcı "şimdi iyi" dedi), botlar trambolini ve eşyaları da oynasın; madde 5'teki yeni ölçüyle birlikte yapılsın.
7. **"Kalanı göster" bedelli olsun** ("ya kaldır ya da bir bedeli olsun, beleşten bulmanın anlamı yok"). Öneri: boyayla ödenir, aynı boyamada her basışta pahalanır (10, 20, 40...), düğmede fiyat yazar, boya yetmezse soluk durur. Renk seçince kendiliğinden kalan küpe dönmesi de bedava ipucu, onu da kaldır (parça ilk açılırkenki bakış kalabilir). **Kullanıcıya bedelsiz** ("ortağınım ben senin"): gizli ortak anahtarı, örneğin evde bir yere art arda 7 dokunuş; oyunculara görünmesin.
8. **Üç yeni hayvan ve hepsini bağlayan hikâye** (onaylandı: "8. maddeye bunu yaz güzel olur"). Yeni: kurt, fil, penguen (toplam 12; sıra kayıtta kullanılır, sona eklenir). Dünya gri, on iki hayvan rengi korurdu, gri dev hepsini dondurdu.
   - Diyarlar: Orman (tilki, geyik, baykuş), Su kıyısı (kurbağa, kaplumbağa, fil), Karlı dağ (ayı, kurt, penguen), Kor diyarı (kaplan, tavşan, ejderha).
   - Uyanan hayvan sıradakinin izini gösterir, macerada o yola gidilip bulunur. Diyarın üçü uyanınca rengi döner, kısa sahne ve kalıcı güç. Aynı diyarın hayvanları koşuda ara sıra yardım eder, köyde yan yana durur. On ikisi uyanınca gri devle büyük karşılaşma, sonra dev her dönüşte daha güçlü gelir (oyunun sonu yok).
   - Güçler: kurt kıl payı kaçtıkça hızlanır ve çok boya toplar; fil kütükleri ve sürpriz kutuları ezer; penguen kayınca uzun süre gider. Canlanmaları: uluma, hortumdan boya fışkırtma, yalpalayıp kayma.
   - Yazılar bir iki cümle. Açılmış hayvanlar kullanıcıda kalır. Çocuksu olmasın.
9. **"Kalanı göster" kalan küpü tam göstersin** (7 ile birlikte). Kullanıcı: "ne tarafta olduğunu gösteriyor ama oyuncu yine dikkatle bakmak zorunda kalıyor, arada bir yerde duruyor göremiyorum". Düzeltme: basınca bir küp seçilir, kamera ona yaklaşır ve ekranın ortasına alır, önünü kapatan küpler saydamlaşır, küpün çevresinde parlayan halka nabız gibi atar ve küp boyanana kadar sönmez. Hangi numaranın küpüyse o seçilir. Denetim: gösterilen küp ekranda en az parmak ucu kadar yer kaplamalı ve tek dokunuşla boyanmalı.
10. **Can yerine yolda rastgele piksel kalp.** Kullanıcı: "Yol üzerinde rastgele pixel kalp olsun denk gelirse alsın yoksa da alamasın". Şimdiki kural (`kosu.js` `carp`: çarpınca ileriye `K.parca` düşer, alınca can döner) kalkar; kalp rastgele çıkar, çarpmaya bağlı değildir, **can doluyken alınırsa boşa gider, hiçbir şey vermez** (kullanıcı kuralı). Alınınca canın dolduğu belli olsun. Zorluk "şimdi iyi" dendi: kalp sıklığı `kosu.test.mjs` ile ayarlansın, koşu süreleri aynı kalsın.
    - **Ölünce reklamla devam** ("ölürsede reklam izlesin"): isteğe bağlı, koşu başına bir kez, zorla reklam yok. Reklam hesabı kullanıcının olacak, mağaza hesabı açılınca bağlanır; o zamana kadar yeri hazır, düğme gizli.
    - Tanıtım videosu fikri: "benim 1 milyon gücüm var" reklamlarına gönderme, ama oyunda olmayan şeyi gösterme.

## Denenen cihazlar
- Samsung Galaxy S25+ (kullanıcının telefonu): akıcı.
- Huawei MatePad Air (kullanıcı "Huwai Mate air" yazdı, ofisteki bir abinin tableti): 0.7 dikeyde akıcıydı. Yan dönme 1.0'da eklendi, bu tablette henüz denenmedi. Huawei'de Google hizmetleri olmadığı için Play kapalı testine bu cihazla katılamaz, APK ile kurulur; Google reklamı da orada çalışmayabilir, düğme reklam hazır değilse zaten görünmez.
- Tecno Spark 40 (giriş seviyesi): 1.1'de tilki boyandı ve koşuldu, akıcı, takılma yok. Görüntü biraz bulanık. Küçük küplü hayvan ve ısınma orada henüz denenmedi.
  - Bulanıklık açılışta da oyunda da aynı (kullanıcı baktı), yani büyük ihtimalle ekranın kendi çözünürlüğü. Şimdilik değişiklik yok.

## Yeni liste (1.0 sonrası)
**1.2: teknik inceleme bitti**, ayrıntı `docs/teknik-inceleme.md`.
**11-17 bitti (1.1).** Ayrıca kullanıcı: renkler ne kadar çoğalırsa çoğalsın iki satırda kalsın, gerisi yana kaysın (yapıldı). Bölüm bölüm boyama fikri hâlâ beklemede. Yayın sonrası: maymun, kartal, at, anka kuşu.

11. **Hayvan fiyatları çok ucuz** (kullanıcı: "oyuncu bunu bir çırpıda bitirebilir"). Ölçüldü (`test/ekonomi.mjs iyi|usta [fiyatlar]`): bugünkü fiyatlarla iyi oyuncu on iki hayvanı 2 saatte uyandırıyor. Yeni fiyatlar (uyanma sırasıyla): geyik 200, baykuş 800, kurbağa 2000, kaplumbağa 4000, fil 7000, kaplan 11000, tavşan 16000, ejderha macerada, ayı 23000, kurt 31000, penguen 42000 (7 saatten fazla). Açılmış hayvanlar açık kalır.
12. **Her gün üç görev** ("filsiz 3 kütük geç", "2 trambolin kullan" gibi), ödülü boya. Yayından sonra düzenli yeni hayvan: maymun, kartal, at, anka kuşu.
13. **Ortak anahtarına hayvanlarda eski fiyat** (öneri, kullanıcı tek tek onaylamadı, yaparken söyle).
14. **Hayvanlar gittikçe daha detaylı olsun.** Kullanıcı: "tek bir hayvan bir çırpıda bitmesin", "ilk baştaki hayvanlar tamam bir çırpıda bitebilir ama gittikçe renk paleti artmalı, küpler küçülmeli, detaylandırılmalı". Uyanma sırasıyla küp boyu küçülür, renk 8'den 20 ve üstüne çıkar. Dikkat: iki haneli rakam dokusu, renk çubuğu kaydırmalı, küçük küpte yakınlaştırma ve parmak payı, eski kayıtta boyanmış hayvan bozulmasın, 60 kare.
    - İlk örnek fil: 12 renk, küçük küp, kırışıklı deri; kullanıcı beğenirse ötekiler aynı ölçüyle. Bölüm bölüm boyama ve bölüm ödülü **sonraya bırakıldı** (kullanıcı: "sonra düşünelim").
15. **Yarım bırakıp devam etme.** Kullanıcı: "oyuncu yarım bıraksın, daha sonra devam edeceği zaman hayvanın altında boyamaya devam et yazar". Evde yarım hayvanın düğmesi "Boyamaya devam et", yanında yüzde kaç bittiği. Açılışta yarım kalan hayvan öne gelsin.
16. **Yarım kalan hayvan için bildirim** (Android yerel bildirim, sunucu gerekmez). Kullanıcının örnekleri: "Fil hortumsuz kaldı, neredeyse susuzluktan ölecek", "Baykuşun kanatları olmadan ormanda tam bir hedef", "Bu gidişle tilki kürkçü dükkânına düşecek". Her hayvana kendi esprisi; metin gerçekten boyanmamış parçaya göre seçilsin. Günde en çok bir, gece yok, üst üste açılmayınca seyrekleşsin, ayardan kapanabilsin. Android 13+ bildirim izni ister: izin ilk yarım bırakışta, sebebi söylenerek istensin.

18. **Fener kulesinde boyanacak küp öteki küplerin arasında kalmış** (kullanıcı, ekran resmiyle). Yapıldı, 1.3: gömülü küp istenmez, `parca.test.mjs` bütün hayvan, yapı ve köy parçalarında bakar.
19. **Sürüyerek boyarken başka sayının üstünden geçilebiliyor**, rastgele karalamak işi kolaylaştırıyor (kullanıcı). Yapıldı, 1.4: başka sayıya girince küp kızarır, hata yazılır, fırça kalkar.
20. **"Sorun bildir"** düğmesi (12 kişilik test için). Yapıldı, 1.4. Yayın sürümünde kalsın mı, sorulacak.
21. **Koşuda parmağı kaldırmadan art arda hamle.** Yapıldı, 1.4.
22. **Koşu yolunun ikinci paketi:** çamur, dikenli çalı, nehirde sal, mağara, buz. Yapıldı, 1.5. Yeni oyuncuya sırayla açılır (çamur, nehir, mağara, çalı, buz); ustalaşınca sonsuz koşuda diyarların sırası her seferinde değişir.
23. **Birbirine çok benzeyen renkler:** detaylı hayvanlarda ayrı numaralar neredeyse aynı renkte (Lab farkı 10'un altı; ejderhada ekrandaki 1, 8 ve 10 numara 3,5 ile 6,3; en kötüleri ayı 26 çift, penguen 18, kurt 14, tavşan 11). Tonlar açılacak, hayvanın genel rengi ve kayıt aynı kalacak. Yapıldı, 1.6: `renk.test.mjs` her modelde renk farkını ölçer; yarım boyanmış hayvan yeni tonlara kendiliğinden geçer.
24. **Her girişte boyanacak çok şey olsun** (kullanıcı: en çok boyamaya dalıyor; "Pixel Art'ın en iyi özelliği bu, oyuncu her girdiğinde boyanacak birçok şeyi oluyor, bu konuya yoğunlaşmamız lazım"). Bugün: 12 hayvan (22 bin küp), 4 yapı, kuyu ve köy parçaları; hepsi boya ya da macera yolu istiyor, biri bitince elde boyanacak şey kalmayabiliyor. Yapıldı, 1.6 (orman; öteki diyarlar kullanıcı beğenirse):
   - Koşuda yol kenarında donmuş gri küçük şeyler bulunur (kirpi, kelebek, balık, ağaç, kayık...), eve gelir, parasız boyanır. Boyanan şey koşu yolunda ve köyde renkli hâliyle yaşar.
   - **Boya defteri:** bekleyenler bir arada, kısa (1-2 dk), orta, uzun; en az beş şey hep bekler; yarım kalanlar yüzdesiyle.
   - **Günün boyaması:** her gün yeni bir şey, kaçıran sonra da boyayabilir.
   - Önce ormana on küçük şeyle dene, kullanıcı beğenirse öteki diyarlara yay.
   - **Kullanıcı onayladı:** küçük şeyler hem koşuda bulunur hem günde biri hediye gelir. "Oyuncu o boyadığı kelebeği, mantarı sonra yine görebilsin, üzerinde bir işaret olsun hatta." Oyuncu kendi işaretini 5'e 5 küple bir kez çizer, boyadığı her şey onu taşır.
25. **Boya tarlası** (kullanıcının fikri, "nasıl bağlanır bilemedim"). Yapıldı, 1.6: köyün yanında tarla; koşuda tohum bulunur, ekilir, birkaç saatte gri çiçek olur, oyuncu boyar, açınca özel boya verir (altın, kor, buz, gece). Özel boya "Rengi değiştir"de kullanılır, hayvan koşuda öyle görünür. Kuyudan farkı: kuyu sayı verir, tarla renk verir. Boyanan kelebek ve arılar tarlaya konar, çiçek çabuk büyür. Çiçek solmaz, bekler. İlk tohum bir dakikada, sonrakiler dört saatte büyür.
26. **Küçük küplerde boyama animasyonu görünmüyor** (kullanıcı, 1.5, ejderha: "düz boyanıyor"). Yapıldı, 1.6: küp ekranda küçükse daha çok büyür ve parlar; büyük küplerde eskisi gibi. Testi `pat.cjs`.
27. **Ejderhanın kuyruk ucunda tek kalmış "1" küpü** (kullanıcı önce "arada kalmış" dedi, sonra "arada değilse karışma, ben bulamamışım"). Küp görünür ve dokunulur; **bilerek dokunulmadı.**
28. **Defterdeki küçük şeyler çoğaltılsın** (kullanıcı, 1.6: "Defterdekiler çoğaltılmalı"; onay: "Başla gülüm, 30 yeni şeyi yap"). Yapıldı, 1.7: 10 türden 40 türe, her diyarda on tür.
    - Su kıyısı: yengeç, ördek, denizatı, deniz kabuğu, nilüfer, karetta, olta, şamandıra, yusufçuk, yunus. Kor diyarı: semender, akrep, kaktüs, kor taşı, fener, çöl tilkisi, testi, deve, yanardağ, ateş böceği. Karlı dağ: kardan adam, kızak, fok yavrusu, kar baykuşu, çam ağacı, kardelen, eldiven, kutup ayısı, kulübe, kupa.
    - Bir diyarın şeyleri yalnız o diyarda koşarken bulunur ve boyanınca orada yaşar; diyara ilk varışta defterde sayfası açılır. Bulunmayanlar defterde siluet.
    - Dört uzun boyama ("Çok uzun"): deve, yanardağ, kutup ayısı, kulübe (yaklaşık 600-1000 küp).
    - Modeller evdeyken hazırlanır ki koşuda ilk göründüğünde kare düşmesin.
29. **Çiçeğin büyüme süresi** sonra ayarlanacak (kullanıcı: "çiçek zamanını ayarlarız sonra"; şimdi ilki 75 sn, sonrakiler 4 saat).
30. **Boşlukta boyama** (karar, kullanıcı: "şimdilik kalsın, sakla kodları, oyunumuzun içinde ayrı bir mod olarak kullanalım"; **rafta, kodu silme**, sırası gelince ayrı mod olarak eklenecek) (kullanıcının fikri): gri gövde yok; numara seçince yalnız o numaranın küpleri boşlukta belirir, boyananlar havada kalır, şekil boyadıkça ortaya çıkar. Önce ayrı deneme, asıl oyuna dokunmadan. Yapıldı: `node derle.mjs --deneme` → `dist/deneme.html` (`DENEME` tanımı, `oyun.js` "boşlukta boyama denemesi", kayıt `renklen-deneme`), testi `bosluk.cjs`; APK'sı ayrı paket adıyla (`com.renklen.deneme`) kurulur.
   - Kullanıcının gördüğü eksik: yalnız doğru numara göründüğü için "insanlar dümdüz rastgele boyayıp geçer, fikri güçlendirecek bir fikir lazım". Mod yapılırken konuşulacak öneri: **yabancı küpler** (gri dev araya kendi küplerini karıştırmış; şekle uymayan, eşi olmayan küp boyanırsa kızarır, fırça kalkar) ve **bil bakalım** (ne olduğunu erken bilene çok boya). Şekiller simetrik (ölçüldü: kaplan %93, ötekiler %96-100), eşi olmayan küp kuralı adil olur; büyük hayvanların desenleri simetrik değil (%56-73), onlarda yabancı küp gövdenin dışında durmalı.

31. **Köy dağınık** (kullanıcı, 1.7).
   - **Yapıldı (1.8):** köyün yerleri tek dosyada, `src/koyplan.js`: ortada cadde ve meydan, iki yanda sokaklar, çitli tarla, çiçeklik ve sergi bahçesi, gölet. Hayvanlar sokaklarda yürüyor.
32. **Köyde tarladaki çiçeğe dokununca köy kapanmıyordu**, ev ve boyama köyün içinde açılıyordu; tarlada çiçek yerine ördek ve yengeç büyüyordu (kullanıcı, 1.7, ekran görüntüsü). İlki 1.6'dan beri, ikincisi 1.7'de tür sayısı 40 olunca.
   - **Yapıldı (1.8):** köy her yerden çıkınca kapanıyor (`getir` ve `kare` içinde iki ayrı koruma), tarla çiçek türlerini `NT + k` ile buluyor. Test: `test/cansuyu.cjs`.
33. **İkinci, kıymetli bir birim** (kullanıcı: "tek boya birimi var, değerli boya gibi bir şey hoş olur, adını öyle koyma").
   - **Yapıldı (1.8):** adı **can suyu** (yeni dikilen fidana verilen ilk su). Bir şeye can verdikçe gelir: hayvan 5, küçük şey 1-4, bitmiş görevler 2, dev 5, dolan defter sayfası 10. Harcanır: koşuda düşeni kaldırmak 3 (koşu başına bir kez), tohumu büyütmek 2, defterdeki gölgeyi getirmek 6. Eski kayda en çok 30 verilir. Kurallar `src/cansuyu.js`.
34. **Baştan sona hata taraması yeniden** (kullanıcı).
   - **Yapıldı (1.8):** `test/maymun.cjs` her düğmeye rastgele basan, saati ileri alan, uygulamayı kapatıp açan ve dört ekran boyunda sahneyle ekranın tutup tutmadığına bakan deneyici. Bulduğu: koşuda 6-7 canla üst sıra ekrandan taşıyordu, düzeldi. Bütün testler ve yeni bozma sınavları geçti.
35. **Oyuncu karşılaması** (kullanıcı: "ilk indiren adam neyin ne işe yaradığını bilmezse üff der kapatır"). Bulunan: tilki uyanınca tek pencerede beş şey birden anlatılıyor, evde altı düğme aynı anda açılıyor.
    - Yapıldı (1.9): `src/karsila.js` kurallar, `src/el.js` işaret eden parmak. İlk boyamada dokun, sürü, çevir; ilk koşuda ilk üç engelde zaman ağırlaşıp hareketi bekler; evdeki düğmeler koşu sayısına ya da bulunan şeye göre açılır, her biri bir kez balonla tanıtılır; evde "?" sayfası. Eski kayıtlarda hiçbir şey kapanmaz. `karsila.test.mjs`, `karsila.cjs a|b`, boz 66-72.
    - Baştan denemek için ayrı paket: android klasörünün kopyasında `com.renklen.oyun` yerine `com.renklen.yeni`, adı "Voxanima Baştan".
36. **Açılış animasyonuna başka seçenekler**, Gemini'ye yaptırılacak (kullanıcı).
    - Üç seçenek verildi, video bekleniyor: 1 Gri dev geçiyor (öneri: yalnız ilk girişte oynar, oyunun ilk gri ekranına bağlanır), 2 Tek küp, 3 Uyanış (sonraki girişler için). Referans kareler `arac/acilis-kareleri.cjs` ile oyundan alınır; başlık küplerini `arac/acilis.cjs` ekler.
    - **Yapıldı (2.0):** üçü de kullanılıyor. 1 Gri dev yalnız ilk girişte (eski oyuncular da bir kez görür), sonu ilk gri boyama ekranına yumuşak geçer. Sonraki girişlerde 2 ve 3 sırayla; tilki uyanmadan 3 oynamaz. Sayaç `S.fl`. 1 ve 3 uzun ekrana sığsın diye oyunun kendi zeminiyle aşağı uzatıldı, ad küpleri oyundan, hışırtı ve çınlama süzüldü. Tablette yanlar filmin renkleriyle dolar. Test `test/film.cjs a|b|c`, boz 72-73.
    - **Değişti (2.1), kullanıcı: "Genel açılışta ilki daha iyiydi".** Her günkü açılış yine ilk film (`2-acilis.webm`), gri dev yalnız ilk girişte. Tek küp ve Uyanış oyundan çıktı; hazır hâlleri git'te `ca89a4d` içinde (`src/film/2-kup.webm`, `3-uyanis.webm`), tanıtım videosunda işe yarar.
37. ✅ 2.1: on iki hayvan da karnının üstünde kayar, dalın altına sığar (test/egil.cjs). **Eğilme belli olmuyor** (kullanıcı): bazı hayvanlar engelin altından geçerken sanki hiç eğilmiyor. On iki hayvanın eğilmesine tek tek bakılacak.
38. ✅ 2.1: yol %22 genişledi (kosu.js GEN), zorluk aynı, kamera biraz geride. **Yol biraz daha büyüsün** (kullanıcı).
39. ✅ 2.1: resimli kartlar, kaçırılanlar gölge (src/bulunan.js). **Yolda bulduklarımı koşu sonunda göremiyorum** (kullanıcı).
40. ✅ 2.1: başında oyuncunun işareti, yürüyenler yanında koşar, daha sık çıkarlar. **Yola konan (boyanmış) şeyleri de göremiyorum** (kullanıcı).
41. ✅ 2.2: **Yanlış verilen renk geri alınamıyordu** (kullanıcı, fil 1 numara ayçiçeği rengi). Renk panelinin başında "Eski rengine döndür"; özel boyanın şişesi geri gelir (test/eskirenk.cjs).
42. **Hayvan büyüsün** (kullanıcı fikri). 2.3'te yalnız TİLKİ denemesi yapıldı: yavru, genç, yetişkin, atkı, pelerin; her açan çiçek bir yem; yavru da koşar (kullanıcı kararı). Atkı ve pelerini kullanıcı seçmedi, beğenmezse değişecek. Öteki on bir hayvan kullanıcı tilkiyi beğenince. Fikrin aslı: 1. seviye yavru; boya tarlasından beslenir, her seviyede büyür, üst seviyelerde kostüm gelir, hepsi yine boyanır.
43. **Ne yedirirsen ona dönüşsün + aile** (kullanıcı kararı, 29 Aralık 2026 gecesi; tilki denemesini beğendi: "Çok tatlı oldu"). BÜTÜN hayvanlara yapılacak. Beceri önerisi (çift zıplama vb.) reddedildi.
    - [x] a. Büyüme on iki hayvanda (yavru, genç, yetişkin, iki kıyafet)
    - [x] b. Dört özel çiçekle beslenince ona çeker (kor, buz, gece, altın), karışığı da var, büyüyene kadar söylenmez
    - [x] c. Aile: eş, yavru, anne babanın renkleri karışık
    - [x] d. Tarla genişler, yem bütün hayvanlara yeter
    - [x] e. Oyuna oturan ayrıntılar (kullanıcı geceyi bana bıraktı), sonra baştan sona oynayıp düzeltme
    - **Yapıldı (2.4).** Kurallar buyu.js ve aile.js, kıyafetler kiyafet.js. Adımlar: genç 2, yetişkin 3, dönüşüm 3, kıyafetler 3 ve 4, yuva 5 yem. On dönüşüm var (dördü katışıksız, altısı karışım), her ilk görülen 3 can suyu. Huylar: kor yerinde duramaz, buz ağır durur, gece gündüzleri uyuklar, altın kasılır. Tarla 900, 2600 ve 6000 boyaya genişler: 8 yatak, 10 yatak, çiçek başına iki yem. Adını oyuncu koyar. Aile sayfasından büyüklerine geri dönülür.
    - Kıyafetleri ben seçtim, kullanıcı beğenmezse değişecek. Fiyat ve yem sayıları da kullanıcının denemesine göre ayarlanacak.
    - Yolda bulunan eski hata: yarım boyanmış bina yükseltmesi varken defterin resimleri çizilmiyordu, düzeldi.
    - Sıra: önce 35 ve 36 bitecek, kullanıcının başka notları da var, sonra 37-40 birlikte.

44. **Yorum araştırması ve Candy Crush** (28 Aralık 2026, sürüm 2.5). Yorum sayfaları açılamadı, arama özetlerinden okundu; yalnız birden çok oyunda tekrar eden sonuç alındı.
    - En çok kızılan: iş ortasına giren reklam (boyama, koşu, evcil hayvan, hepsinde). **Kural: boyarken, koşarken ve banner olarak reklam yok.** Yalnız isteğe bağlı "Reklam izle, devam et".
    - Boyamada küçük ya da okunmayan sayı ve bulunamayan küp; koşuda tekrar; evcil hayvanda bekleme ve reklamla kısaltma. Bizde yaklaştırma, Kalanı göster, diyarlar ve özel yerler, can suyu karşılığı var. Çiçek süresi (29) yine sonraya bırakıldı.
    - Sevilen: dinlendirmesi, zengin içerik, birleştirme/büyütme, kolay başlaması.
    - Candy Crush'tan alınan: zincirleme sıçrama (`sicra`), kısa ve tek hedefli yol, kolay-zor dalgası (zaten vardı), "ne kadar kalmıştı" (gerçek değer, `yakinlik`), beceriye denk zorluk (`yardim`: aynı yolda 3 yenilgiden sonra kalkan, geçince sıfırlanır).
    - Alınmayan: can bitince bekletme, sahte yakınlık, paralı geçiş, seri bozulunca ceza. Kaynak: Larche, Musielak, Dixon 2016 (PMC5445157) az kalan yenilginin oynama isteğini en çok artırdığını, ama istenenden uzun oynatabileceğini de yazıyor.

45. **Macera genişlesin** (kullanıcı, 29 Aralık 2026): dört bölümün her birinde farklı şeyler olsun: bazı yollarda şart, bazılarında canavar, bazılarında başka tuzaklar, bazılarında bulmaca (örnek: dört karo, "gizemini çöz").
    - Öneri (onay bekliyor): canavarlar öldürülmez, boyanınca renklenip dost olur. Karo bulmacasının ipucu yol boyunca görünür, kapıda dört karoya sırayla dokunulur. Her bölümün kendi canavarı, tuzağı, bulmacası ve şartı olur. Önce yalnız Orman yapılıp denenir.
    - **Boya yayı** (kullanıcının fikri): canavar çıkınca yaya basılır, oyun ağır çekime girer, boya oku canavara atılır, vurulan canavar canlanır. Canavarın öldürülmeyip canlanması böylece kullanıcının da isteği.
    - Yay önerisi (onay bekliyor): ok yolda toplanan boyayla dolar; parmak çekilip bırakılarak nişan alınır; ağır çekim kısa sürer; ıskalarsa canavar engel olarak gelir, kaçmak gerekir; canlanan canavar yolda yardım eder ve köye gelir. İlk deneme su kıyısındaki balıkla.
    - Var olan yirmi yolun geçilmiş yıldızları ve hayvan izleri bozulmasın.
    - **İlk parça yapıldı (2.6):** Su kıyısının "Yol açık" ve "Boya avı" yollarında (6, 7, 26, 27…) gri balık sıçrar. Hayvan iki ayağı üstüne kalkıp yayı gerer (kullanıcının isteği, okçu duruşunu beğendi), zaman yavaşlar, sapan gibi çekip bırakınca boya oku gider. Vurulan balık canlanır, yolda eşlik eder, köy göletinde sıçrar. Vurulmayan balıktan kaçılır. Yay 20 boyayla dolar.
    - **2.7 (kullanıcı isteği):** yay düğmesi 3B küplerden oldu, boya topladıkça küp küp dolar. Balık küçüldü (çok büyüktü), nişan alınırken kaçar, kaçırılabilir. Her diyarın kendi gri canlısı var: Orman uçan sincap, Su balık, Kor yarasa, Kar fok yavrusu. Yolda 1-3 tane çıkar, normal koşuda da çıkar (ilk üç koşudan sonra). Ortadan vurmak "Tam isabet": daha çok boya. Kurtarılanlar yanında gelir (en çok 3) ve köyde yaşar. Yay 16 boyayla dolar.
    - Sırada (beğenilirse): Orman kütük devi, Kor akrep, dağ yeti, sonra diyar tuzakları ve dört karo bulmacası.

46. **5'i boyarken 15 de boyandı** (kullanıcının sorun bildirimi, 29 Aralık 2026, Ayı): yapıldı (2.7). Görünen birçok küp "gömülü" sayılıp çevresi boyanınca kendiliğinden doluyordu (Ayı'da 376). Artık dokunulabilen her küpü oyuncu boyar, kendiliğinden dolanlarda sayı yazmaz. Kural: **üstünde sayı varsa onu yalnız oyuncu boyar.** Sınav: `sayi.cjs`.
    - Aynı bildirimdeki üç gizli hata: defterdeki resim, kaydında rengi eksik olan şeyde takılıyordu. Eksik renk artık modelin renginden tamamlanır.

47. **2.7 geri bildirimi** (kullanıcı, 29 Aralık 2026): vuruş zorluğu tam kıvamında, dokunma. Normal koşuda canlılar biraz sık, araları açılacak. Yanında gelenler güzel ama kalabalık olmasın (sınır şu an 3). En sevdiği yarasa.
48. **Beğenilen üç fikir** (kullanıcı: "2,3,4 muazzam"):
    - Renk hırsızı: gri karga hayvanın bir parçasının rengini kapar, okla vurulunca renk geri gelir. **Karga dost olmaz, gri devin yaveridir, hep gri kalır (kullanıcı kuralı).** Kaçırılırsa renk eve dönünce kendisi gelir, emek silinmez.
      **2.8'de yapıldı** (karga.js, kosu.js kargaAdim): yay doluyken dalar, arka yarının rengini kapar, 9 saniye önde kaçar; macerada 7. yoldan sonraki 'var' ve 'boya' yollarında, normal koşuda 460-720 metreden sonra. Devli yollarda devin başında döner. Gri canlıların arası da açıldı.
    - Dört karo kapısı (kullanıcının fikri): yol boyunca taşlarda renk sırası görünür, kapıda dört karo aynı sırayla okla vurulur.
      **2.9'da yapıldı** (kapi.js, kosu.js kapAdim): 7, 11, 17, 21... yolların sonunda. İlk denemede 40, ikincide 15 boya; iki yanlışta ödülsüz açılır. Iskalamak yanlış sayılmaz, beklerken süre işlemez.
      **Reklam yeri (kullanıcı fikri):** sırayı unutan, isterse reklam izleyip dört taşı sırayla yeniden görür. Düğme yalnız ilk yanlıştan sonra çıkar, kapı başına 1. Reklam sistemi bağlanınca eklenecek; izlemeyen de kapıyı geçer.
    - **Uyuyan dev 3.0'da yapıldı** (uyuyan.js, kosu.js uyAdim): 5, 10, 15, 20... yollarda gri dev renklenince yer sarsılır, yol bir devin sırtı çıkar. Üç mühür okla vurulur, dev gözünü açar, 60 boya. Iskalayınca mühür geri gelir. Büyük karşılaşma eskisi gibi. Uyanan devlerin köyün arkasında durması **istenmedi** (kullanıcı), yapma.
      **3.1:** kullanıcı "devin sırtında olduğumu hissetmedim" dedi. Uyanınca kamera uzaklaşıp bütün devi ve üstünde "Sen" yazısını gösterir; koşarken kürek kemikleri inip kalkar, dikenler akar, altta bulut var, yol adımla sallanır. Ders: hissi yazı değil görüntü anlatmalı.
    - 2.8 geri bildirimi: kargayı kaçırınca önünde uçarken yeniden boya toplayıp kovalamak çok sevildi, bozma. Gaklama duyulmuyordu, 2.9'da güçlendi. Gri canlılar ve karga daha da seyrekleşti (canlı 600-960, karga 1500-2400 metrede bir).
    - Uyuyan dev: dağ sanılan gri dev kıpırdar, sırtında koşulur, üç mühür okla boyanır, dev uyanıp oyuncuyu yolun sonuna bırakır. Diyar sonunun büyük anı.
    - Yarasayla mağara fikri (kurtarılan canlı yolda işe yarar) seçilmedi, dursun.

49. **Taş eşleştirme (kullanıcı fikri):** oyunun içinde Candy Crush gibi ayrı bir bölüm. Taşlar baştan gri, rengi belli değil; aynı tip taşlar bir araya gelince renklenir. Her bölümün sonunda 1 can suyu, ekstra zor bölümlerde 3 can suyu. Şeker görünüşü ve o oyunun adı kullanılmaz, kendi küp dilimizde olur.
    **3.2'de yapıldı.** Her bölümün tepesinde gri bir küçük canlı var, birleşen taşlar onu boyar, bitince canlanır (kullanıcı çok beğendi). Halka: taş, can suyu, çiçek, yem, büyüyen hayvan, koşu.
    - **Canlılar hep gerçek hayvanlardan gelir (kullanıcı kararı):** "Allah'ın yarattıkları bize yeter". Uydurma yaratık, uydurma diyar yok. Kırk canlı bitince başa dönmesin diye gerçek türler çoğaltılacak.
    - Reklam gelince: hamle bitince isteyene "+5 hamle" (öneri, sorulmadı).

50. **Koşuya maymun (kullanıcı fikri) — 3.3'te yapıldı:** sarmaşıkta sallanır, oyuncunun şeridine iki muz kabuğu atar. Basan kayar, yaydan 6 boya dökülür, can gitmez. Vurulunca dost olur, dört kez yola boya atar. Ormanda sincapla sırayla, sonsuz koşuda su kıyısında da çıkar (`canavar.js`, `kosu.js muzAdim`).

51. **3B ev ekranı (kullanıcının çizdirdiği resim) — 3.4:** düğmelerin yazısı ve dokunması sayfada, eşyaları `evsahne.js` tek geçişte çizer. Yeni eşya ilk gelişinde yukarıdan düşer (`S.gor.e_*`). İsim Voxanima kalır (kullanıcı kararı).

    - 3.4 ile teslim edildi (kullanıcı onayladı: "Sindi gülüm"). Yerleşim ve ışık kullanıcının resminden ölçüldü: gerçek cam, güneşle aynı yöne düşen gölge, içten yanan KOŞ. Beyaz tel çizgiye ve yuvarlak lekeli gölgeye dönülmesin. Köyde hayvanların 50 sn çakılıp kalması da düzeltildi.

52. **Girişte kendiliğinden koşu başlıyordu** (3.4.1'de düzeltildi). Açılış filmi basınca kapanıyor, aynı dokunuş arkadaki KOŞ'a geçiyordu. Film artık dokunuş tamamlanınca kapanır; `test/gec.cjs` gerçek dokunuşla sınar. Tam ekran bir şeyi kapatan dokunuş hep `click` ile dinlensin.

53. **Taşlar yeniden** (kullanıcı: "taşlar çok klasik, o renklenmenin tadını heyecanını vermiyor"):
    - Renk tahtada kalır: birleşmenin yeri boyanır, büyük birleşme ve zincir dalga gibi yayılır; gri başlar, rengârenk biter.
    - Taşlar klasik şekil değil, oyma şeyler (tüy, pati, yaprak, kabuk, balık...); birleşince çatlar, içinden renklisi çıkar.
    - Zeminsiz boyama (madde 30) buraya geldi: tepede sayı ve şeffaf küp yok, küpler havaya tek tek dizilir, ne olduğu sonda belli olur, gözler en son.
    - Bölümler sıralı haritada (kullanıcının resmi: basamaklı küp yamaç, cam küp duraklar, geçilen yer renkli, ilerisi gri ve kilitli). Resimdeki yazılara takılma. Canlanan hayvan basamağında yaşar (öneri). İlk üçü beğenilince yapılacak.
    - 1-3 yapıldı (3.5). 4 yapıldı (3.6): `src/tasharita.js`, sınavı `test/tasharita.cjs`. Resimdeki yıldızlar yok, oyunda taş bölümü yıldızı tutulmuyor.
    - "Bu taş oyunu akmıyor": hamle başına bekleme ortalama 1,5 sn idi. Tahta kuralca durulunca taşlar düşerken de hamle alınır, erken çekilen hamle sıraya girer (3.7). Ortanca bekleme 0,28 sn.
    - "Oyunun kendisi de sıkıyor" (3.8): kullanıcının 36 taş görseli `src/doku/taslar.webp` (kesen `arac/taslar.py`). Her on bölümde yeni altılı takım ve hayvanı (`TAKIM`): tilki, arı, baykuş, kurbağa, kaplumbağa. Hayvan taşından 12 toplanınca düğmesi dolar, dokununca tahtaya atlar, hamle yemez. Kareden yıldırım, güç birleşimleri, taşlar ilk eşleşmede hep birlikte renklenir, kalan hamleler patlar. Denge `arac/tashamle.mjs` ile yeniden ölçüldü.
    - **Bölümler birbirine benzemeyecek** (kullanıcı kuralı): ilk 20 elle tek tek kurulur, art arda iki bölüm aynı kural ve aynı amaçla gelmez. Diyar kuralları: tilki sandık, arı yayılan bal, baykuş karanlık, kurbağa akıntı, kaplumbağa kök ve kilit. Amaçlar: topla, yavruyu alta indir, zemini boya, buzdaki canlıyı kurtar, kökleri temizle, onuncu bölümde gri dev. Önce 1-20, beğenilince 21-50.
    - **Tilkinin elli seviyesi (3.9):** kullanıcı "tamamen sana bıraktım, 1 bölüm 50 seviye olsun mu" dedi, 50 seçildi. Bir bölüm = bir hayvan = 50 seviye, her onda bir boss. Hepsi `src/tasbolum.js` içinde elle: kaya, sandık, yavru geyik, zemin boyama, buz, yayılan kök, solgun taş, az hamleli güç seviyeleri. Bosslar: 10 karga, 20 dev, 30 karga sürüsü, 40 dev ve kökler, 50 dev ve iki karga. Kural `tur1` (tahtanın sırası), denge `arac/tashamle.mjs elle`. 51 ve sonrası şimdilik üreteçten (arı, baykuş, kurbağa, kaplumbağa).
    - Geçilmiş seviye haritadan yeniden oynanır, ödül vermez. Tilki ve öbür hayvanlar artık eklemli koşar (`src/kukla.js`).
    - Sıradaki hayvan bölümleri: arı (bal), baykuş (karanlık), kurbağa (akıntı), kaplumbağa (kilit); kullanıcı kaplanı da saydı.
    - Sırada engeller: sandık, bal, yayılan kök, kilit (dokuda hazır: 11, 23, 34, 35). Kullanılmayan güç görselleri: 8, 20, 32.
    - Tepede çıkanlar yalnız hayvan olmasın: ağaç, olta, şamandıra gibiler de kalsın (kullanıcı: "Yok yok orda farkta olsun").

54. **Köy ormana dönüşsün** (kullanıcı fikri, konuşuluyor): taşlarda canlananların köye taşınması yetmez; köy gittikçe büyümeli, ileride Amazon ormanı gibi olmalı, ağaçlar, bitkiler, böcekler de boyanmalı.
    - Kararlar (kullanıcı): orman **kendi büyür**, oyuncu yalnız **ne ekeceğini** seçer, yer seçmek yok ("Clash of Clans mı oynuyoruz"). Orman "şu türün kilidini aç" der (ör. bir böcek); oyuncu onu boyar, o da artık ormanda gezer. Aşamalar: köy, çayır, koru, orman, Amazon. İlk iş 1 ve 2, önce telefon yükü ölçülür.
    - Her ağacın, bitkinin yeri baştan kayda yazılsın (x, z): kullanıcı ileride taşımayı isterse yalnız sürükleme eklenir, eski ormanlar bozulmaz.
    - Durum değerlendirmesi (kullanıcı katıldı): zayıf yerler boyamanın kendisi ve uyanış anı, ilk beş dakika, ses. Abartılanlar taşların ağırlığı, koşudaki olay sayısı. Amacı az olanlar köy, taşlarda canlananlar, defter. Yeni bölüm (kaplan) bekliyor.

55. **Sıfırdan oynama denemesi:** kullanıcı 3.9'u baştan 3-4 gün kendi oynayacak, nerede bırakmak istediğini görecek, listeyi cumartesi (2 Ocak 2027) verecek. O zamana kadar yeni sürüm gönderilmez ki deneme bozulmasın. Sonra sıra: orman, uyanış anı, ilk beş dakika.

56. **Cumartesi listesi** (kullanıcı sıfırdan oynarken yazıyor, maddeler geldikçe eklenir; cumartesi konuşulacak, o zamana kadar **kod değişmez**):
    1. Boyarken bir sayı bitince kendiliğinden sıradaki sayıya geçsin.
       - Fikir: hemen değil, son küpün kutlaması görülünce (yarım saniye kadar) geçsin; yeni renk çubukta parlasın. Parmak hâlâ ekrandaysa kalkmasını beklesin, yoksa sürerken yanlış küp kırmızı olur.
    2. Bulamadığı sayıyı yarım bırakıp sonra dönüp bitirince, yine en sondaki açık sayıya kendiliğinden dönsün.
       - Fikir: oyun "kaldığım sayı"yı aklında tutsun (en ileride boyanmaya başlanmış, bitmemiş sayı). Eksiği kapatınca oraya döner; o da bittiyse sıradaki açık sayıya. Yarım kalan sayının düğmesinde kaç küp kaldığı küçük yazsın.
    3. Koşuda çok fazla yardım ve can var.
       - Koddaki kaynaklar: yolda kalp, kalkan, kanat, mıknatıs, sürpriz kutu, dost (420-680 metrede bir, bir çarpmayı yutar), kulübenin ek canı, renk patlaması, hayvanın kendi gücü. Hepsi üst üste biniyor.
       - Fikir: kalp seyrelsin; koruyucular (kalkan, dost, kanat) aynı anda en çok bir tane olsun, biri bitmeden öteki çıkmasın; ilk 500 metrede yardım gelmesin. Boya veren eşyalara dokunulmasın. Kıvam bot denemesiyle ölçülür.
    4. Bazı engellere çarpınca can gitmiyor.
       - Koddaki sebepler: çarptıktan sonra 1,5 saniye dokunulmazlık (içinden geçer), kalkan ve dost çarpmayı yutar, patlamadayken kırar, bazı hayvanlar kendi engelini kırar (ör. boynuzlu, güçlü, kabuklu). Hata mı kural mı, kullanıcıya hangi engel olduğu sorulacak.
       - Kullanıcının örneği: tilkiyle **sallanan kütük**, içinden geçti, can gitmedi. Ölçüldü: ortadan çarpınca can hep gidiyor, ama kenarda **gerçek hata** var. Kütüğün görünen yarı eni 1,65, tilkininki 0,24, yani 1,89'a kadar değiyor; kural (`kosu.js`, `q.sal`) 1,59'dan sonrasını saymıyor. 1,6-1,9 arasında 20 değmenin 1'inde can gitti. Çarpma sonrası dokunulmazlık da aynı görüntüyü verebilir.
         - Düzeltme: çarpma payı görünen kütük + hayvanın kendi enine göre hesaplansın (geniş hayvanlar da), öbür engeller de aynı ölçümden geçsin. Bot yolu ve zorluk yeniden denenir.
       - Fikir: kural bile olsa oyuncu anlamıyorsa hatadır. Dokunulmazken hayvan belirgin yanıp sönsün, süre 1 saniyeye insin; kalkan ve dost yuttuğunda kocaman görünsün ve sesi olsun; canı götürmeyen her çarpma "seni bu korudu" desin.
    5. Havada uçarken (kanat) de yay kullanılabilsin.
       - Fikir: uçuş şu an yalnız boya toplanan rahat bir an; yay gelince heyecanı olur. Havada hedefler de havadan gelsin: karga, yarasa, uçan canlılar. Nişan kıvamı ("tam kıvamında") aynen kalsın, ağır çekim boyunca uçuş süresi eksilmesin. Uçuş başına en çok bir av olsun ki 3. maddedeki "yardım çok" yeniden büyümesin.
       - Kullanıcı: bu baştan verilmesin, **sonradan açılan bir özellik** olabilir. Fikir: macerada bir yolun sonunda karga havadan kaçar, ilk hava atışı orada öğrenilir ve o yol geçilince her koşuda açılır. Öbür seçenek: baykuşu canlandırınca açılması. Yolu cumartesi seçilecek.
       - **YAPILDI (1 Ocak):** baykuş canlanınca açılır (`f.ucy`), yay uçuşta dolunca bir gri yarasa ya da uçan sincap gelir (`havaAvi`), uçuş başına bir av, kaçarsa çarpmaz. Nişan kıvamı aynı. Açılma yolunu Claude seçti, kullanıcı isterse değişir. Sınav `ucyay.cjs`.
    6. Taş oyununda hamle bitince **reklam izleyip devam etme** (kullanıcı istedi; daha önce yazılan "+5 hamle" önerisi artık onaylı fikir).
       - Fikir: tahta aynen kalsın, 5 hamle gelsin; seviye başına 1 kez; isteyene. Reklam istemeyen can suyuyla da devam edebilsin. Hedefe az kalmışsa ("3 kök kaldı") bu yazsın. Reklam hesabı bağlanana kadar yalnız can suyu düğmesi görünür. Seviyeler reklamsız da geçilebilir kalsın, zorluk bunun için artırılmasın.
    7. **Oyundan oyuna nazik davet** (kullanıcı taşlara çok daldı, "oyuncu burada sıkılırsa" diye): kaybedince ya da bitirince ana ekrana dönüş düğmesi ve sıradaki işe davet. Taş bitince "Biraz da boya yapmak ister misin?", boya bitince "Biraz da koşmak ister misin?", koşu bitince "Köyüne göz at".
       - Şu an: taşta kazanınca "Eve dön" düğmesi var, ama yalnız eve götürüyor.
       - Fikir: davet gerçek bir sebep söylesin (yarım kalan hayvan, koşuyu bekleyen yeni canlanan, köyde açan çiçek); sebep yoksa çıkmasın. Dokununca doğrudan oraya götürsün. Asıl düğme (Sıradaki seviye) büyük kalsın, davet küçük dursun. Her seferinde değil: üst üste 3-4 seviye oynanınca ya da iki kez kaybedince. Akan oyuncunun önünü kesmesin.
       - **YAPILDI (1 Ocak), reklamsız kısmı:** 6: hamle bitince 3 can suyuna 5 hamle daha, aynı tahta, seviyede bir kez (`BED.tas`, `TASH`). 7: `davet()`, üç kazanmada ya da iki yenilgide bir, yalnız sebep varsa: yarım kalan hayvan, açan çiçek, sıradaki hayvana eksik boya. Koşu sonunda çiçek açtıysa "Köyde çiçek açtı". Reklam düğmeleri reklam hesabı bağlanınca. Sınav `davet.cjs`.
    8. Taş oyunu bitince **reklam izleyip 2 can suyu** kazanma (kullanıcı istedi).
       - Fikir: yalnız kazanınca, isteyene, küçük düğme "Reklam izle, +2 can suyu"; olağan seviye 1, zor ve boss 3 verdiği için 2 iyi bir ek. Günde en çok 5 (koşudaki boya ikiye katlama ile aynı sınır), yoksa can suyu değersizleşir. Canlanma anı bitmeden düğme çıkmaz. Yeniden oynanan eski seviyede çıkmaz. 6 ile aynı seviyede ikisi üst üste gelmesin: devam için reklam izleyene bitişte sunulmaz.
    - 8. maddenin sınırları onaylandı (yalnız kazanınca, canlanmadan sonra, günde 5, davetle aynı anda çıkmaz).
    9. **Aylık reklamsız üyelik** (kullanıcı): reklamlar oturduktan bir süre sonra, aylık 50 ya da 100 lira. Aynı haklar reklam izlemeden: taşta +5 hamle, bitişte +2 can suyu, koşuda bir hak daha.
       - **Karar (kullanıcı): 50 lira, sonradan yükseltilmeyecek.** Hedefi 2000 oyuncu, "yeter benim için".
       - Yurt dışı fiyatı (kullanıcı): 2-3 dolar. Fikir: Amerika ve Avrupa'da 2,99 dolar, alım gücü düşük ülkelerde daha az; fiyat ülke ülke konur. Bunun için oyunun İngilizcesi yayından önce hazır olmalı.
       - Fikir: Aynı günlük sınırlar üyeye de geçerli, yalnız reklam yok; böylece güç satılmaz ve her ay yeni içerik üretme borcu doğmaz. Tek seferlik Destekçi paketiyle ilişkisi cumartesi konuşulacak (ikisi birden mi, yalnız biri mi). Bkz. `play-store-plani.md`.
    10. **Dört dil:** Türkçe, İngilizce, İspanyolca, Korece (kullanıcı kararı; Çince vazgeçildi). İleride en fazla Fransızca ve İtalyanca eklenir (kullanıcı). Öneri, sorulacak: İtalyancadan önce Portekizce (Brezilya) ya da Almanca; hangi ülkeden oyuncu geldiğine bakılarak seçilsin.
       - Fikir: yazılar tek dosyada toplanır, telefonun diline göre açılır, elle değiştirilir. Önce İngilizce, sonra ötekiler. Korece harfler şimdiki yazı tipinde yok, telefonun kendi yazı tipi kullanılır. Türkçe ekler (Tilki'nin) her dilde ayrı cümle ister. Çevirileri yayından önce dili bilen biri okumalı. Ormandan ve listeden sonra, yazılar oturunca.
    11. **Can suyunun kullanım yerleri çoğalsın**, yoksa taşların eğlenceden başka amacı olmaz (kullanıcı).
       - Ölçü: kullanıcı ilk gün 18 can suyu biriktirdi, **hiç harcama ihtiyacı duymadı**. Sebep yalnız yer azlığı değil, 3. madde de: koşuda yardım çok olunca kaldırmaya gerek kalmıyor.
       - Şu an yalnız üç yer (`BED`, `src/cansuyu.js`): koşuda kaldırma 3, çiçeği hemen açtırma 2, defterde gölgeyi açma 6. Üçü de kurtarma ya da kısayol, hiçbiri kalıcı bir şey bırakmıyor.
       - Fikir: asıl yeri **orman** olsun. Tohum can suyuyla filizlenir, tür kilidi can suyuyla açılır, ağaç can suyuyla bir boy büyür, kuruyan dere canlanır. Yanına: canlanan hayvana ikinci uyku/oyun hareketi, taşta devam (6). Boya = renk, can suyu = hayat diye ayrılsın; aynı işi ikisi yapmasın. Denge: günde kazanılan can suyunun bir büyük işe yetmesi, hiç birikip kalmaması; botla ölçülür.
    12. **HATA: oyunu açar açmaz yine koşuya daldı** (sorun bildirimi: 3.9, S25+, Geyik, 256 m, 5. koşu). 52. maddenin düzeltmesi (3.4.1) yetmemiş; kullanıcı "not al, sonra düzelt" dedi.
       - Henüz tekrarlanmadı. İlk şüphe: film ilk dokunuşta kapanmaya başlıyor, ikinci (hızlı) dokunuş solarken arkadaki KOŞ'a geçiyor. `test/gec.cjs` yalnız tek dokunuşu sınıyor.
       - Kullanıcının denemesi: ilk girişte filme dokundu, doğrudan koşuya girdi. Sonra dokunmadan bekledi: ev. Sonra yine dokundu: ev. Yani **ara sıra** oluyor, tek dokunuşla da. İkinci şüphe: parmak ekrandayken film kendisi bitip dokunuşları geçirmeye başlıyor, kalkan parmak KOŞ'a sayılıyor. İki şüpheyi de aşağıdaki düzeltme kapatır; sınavda film biterken ve bitişten hemen sonra dokunma zamanları tek tek denensin.
       - Fikir: film tam kaybolana ve ev ekranı oturana kadar (yarım saniye kadar) hiçbir düğme dokunuş almasın; o sürede başlayan dokunuş sayılmasın. Sınava çift ve art arda dokunuş eklensin.
       - Aynı resimde: koşuda durdurunca **bayrak düğmesi renk çubuğunun üstüne biniyor** (384x832). Durdurma ekranında yeri değişsin.
    13. **Değirmenin altında "zaten boyalı küp 4'ün rengine boyandı"** (sorun bildirimi: 3.9, boyama yüzde 60).
       - Bakıldı: resimdeki koyu 6 küp **kapının tabanı**, modelde gerçekten 4 numara; çevresi 1 numara. Aynı görüntü temiz boyamada da çıkıyor, yanlış boyanan küp bulunamadı.
       - Asıl sorun görünüş: 1 numara çubukta gri (#8f8378), modelin altında gölgede **kahverengi** görünüyor, 4 ile karışıyor. Bu tekrarlandı.
       - **Açık kalan hata:** kullanıcı "boyanan kısım zaten boyanmış ve sayısızdı" dedi. Temiz boyamada (1, 2, 3 boyalı, 4 boyasız) o 6 küp gri ve üstünde 4 yazıyor, yani bu tekrarlanamadı. Aranacak yerler: parmakla sürerek boyama, sayı bitince iç küplerin kendiliğinden dolması, yarım bırakıp geri açınca görüntünün kayıttan kurulması. Her adımda ekrandaki renk ile `q.boya` karşılaştırılsın.
       - Fikir: boyarken alttan bakınca ışık renkleri bozmasın (alt yüze düz, renksiz dolgu ışığı); taban küpleri tek renk olsun, kapı tabana taşmasın. Bütün modellerin altı bu gözle taransın.
    14. **HATA (hisse ters): değirmen boyandı, köyde hâlâ gri duruyor** (sorun bildirimi: 3.9, 2/12 uyanık).
       - Sebep: köyde renk meydandan bir daire kadar yayılır; değirmen (YER[0], ortadan 14 uzak) dairenin dışında kalıyor, gölgelendirici (`kup.js`, uR) orayı gri çiziyor. Boya kayıtta duruyor, kaybolmadı.
       - Fikir: her boyanan yapı **kendi çevresini de renklendirsin**: yapıdan küçük bir renk halkası yayılsın, komşu ot ve ağaçlar da canlansın. Boyanan hiçbir şey hiçbir yerde gri görünmesin (kural). Ormanın (54) büyüme biçimi de bu olsun: renk, oyuncunun can verdiği her yerden yayılır. Sınav: her yapı boyanınca ekrandaki rengi ölçülür.
    - **DOKUNMA (beğenildi):** 10. seviyedeki gri karga bossu. "Kargaya sövdüm içimden, sövüyorsam beni zorlamıştır ve oyun umurumdadır." Kuralı, canı (20) ve hamlesi (20) aynen kalsın; öbür bosslar için ölçü bu his.
       - Yalnız görünüş (fikir): dururken karga olduğu anlaşılmıyor, can çubuğu gövdesini kesiyor. Gagası ve başı belli olsun, çubuk altına insin.
    - Değirmen sorusu: bir oturuşta mı boyadı, hatırlamıyor; bütün ihtimaller denenecek.
    15. **HATA: dev yolundan kazanılan yapı boyanınca köyün ortasında gri dev duruyor** (kullanıcı feneri boyadı; "Dev bize bir mesaj mı vermek istedi 😅").
       - **Tekrarlandı, aynısı çıktı:** 10. yolu kazan, "yapı"ya bas, feneri bitir. Sebep: bitince `getir(S.sec)` → `hazirKos()`, `gorev` hâlâ dev yolu olduğu için devi (0,0,0)'da yeniden kuruyor; köy karesi (`koyKare`) devi gizlemiyor. Köyden çıkıp girince kalkar.
       - Düzeltme: köye geçmeden `gorev = null`, `koyAc` DV ve YV'yi de gizlesin. Sınav: dört yapının her biri dev yolundan boyanıp köyde görünür model sayılsın.
       - Fikir (kullanıcı anı "çok epik" buldu, **sorulacak**): bunu bilerek yapmak. İlk yapı kurulunca gri dev köyün ucunda belirir, bir süre bakar, yer titrer, sonra sise yürüyüp gider. Bir kez olsun, hikâyeye bağlansın. (Uyanan devlerin köyde durması reddedilmişti; bu ondan ayrı, yalnız bir anlık ziyaret.)
    16. **Gri devin tehditleri** (kullanıcı): dev ara sıra tehdit etsin, bir yerlerden adamları çıksın, kendisi bir şeyler yapsın, yapımızı bozsun. 15'teki "dev köyün ucunda belirir" sahnesi bunun başlangıcı olur.
       - Fikir, üç basamak: **uyarı** (yer titrer, dev ufukta görünür) → **adamları** (gri karga ve küçük gri taş yaratıklar köye iner, okla ya da dokunarak kovalanır) → **bozma** (yetişilemezse bir yapının bir kısmı griye döner).
       - **Kararlar (kullanıcı):** yapı yıkılmaz, yalnız rengi çalınır. Baskın **bildirimle** gelir: ör. koşarken üstten "Taş kuşları geldi, köyü savun" düşer, koşu olduğu yerde duraklar, oyuncu köyü savunmak için **hayvan seçer**.
       - Fikir: bildirimde "Savun" ve "Koşuya devam"; devam derse köyün bir parçası grileşir, koşu bozulmaz. Savunma 30-40 saniye, bitince koşu 3-2-1 ile aynı yerden sürer. Nişan, karo kapısı, dev yolu, boss ve boyamanın son küpleri sırasında gelmez; koşu başına en çok 1. Her hayvan kendi gücüyle savunur, yorulan hayvan o baskında bir daha seçilemez: çok hayvan uyandırmanın sebebi olur. Yalnız oyun açıkken; telefon bildirimi olarak gönderilmez.
       - **Karar (kullanıcı):** kısmen savunulduysa savunma sonunda iki düğme: "Koşuya devam et" (3-2-1 ile sürer) ve "Düzelt ve koşuya devam et" (çalınan renkler toparlanır, sonra koşu sürer).
       - **Karar (kullanıcı):** hızlı düzeltmek isteyen can suyu verir, istemeyen ya da suyu olmayan elle düzeltir (köyde, bedava). Bedel önerisi: çalınan kadar, 2, 4 ya da 6; düğmede yazar. Suyu yetmeyene düğme sönük değil, "köyde elle düzeltirsin" der. Tam savunulduysa düğme sorulmaz, ödül verilir ve koşu sürer.
       - Eski kararla uyum: "yapılan hiçbir şey elinden alınmaz". Bozulan yer yıkılmaz, seviye düşmez, yalnız **bir parçası grileşir**; 10-20 küp boyayınca ya da can suyuyla düzelir (11. madde için yeni kullanım). Gücü o sürede yarıya iner.
       - Oyuncu yokken asla olmaz, geri dönünce ceza bulunmaz. Haftada bir iki kez, ilk günlerde hiç. Kovalayan ödül alır, köy koruyucusu hayvan seçilebilir (sonra). Adamları gerçek hayvan değil, taştan yaratık ve karga olur ("dost olmaz, gri kalır").
    17. **Tarladan gelen boya: tilkiyi büyütmek mi, gözünü boyamak mı?** Kullanıcı arada kaldı, buna çok güldü ("oyun oturuyor").
       - **Gerçekte seçim yok:** açan çiçek hem bir şişe boya (`T.s`) hem yem (`S.yem`) verir, ikisi ayrı sayılır (`acti`, `ufBitir`). Çiçek açınca çıkan yazı yalnız şişeyi söylüyor, yemi söylemiyor; kullanıcı bu yüzden tek hak sandı.
       - İki yol, **sorulacak**: (a) olduğu gibi kalsın, yazı ikisini de söylesin; (b) seçim gerçek olsun: çiçek açınca "şişeye koy" ya da "yem yap". Benim önerim (b), çünkü keyif veren arada kalmaktı; büyüme yavaşlayacağı için denge yeniden ölçülür, eldeki yem ve şişelere dokunulmaz.
    18. **Karganın kişiliği gri olsun** (kullanıcı): rengi çaldı, kovalıyorsun, okla vuramadın, üstüne bir engele çarptın. Karga bunu ve dökülen bloklarını görür, sağına soluna bakar, çaldığı rengi yoluna **geri bırakıp gider**. Hep değil, arada: "100'de bir gibi falan".
       - Kuralla uyum: yine gri kalır, yine dost olmaz, bir sonraki koşuda yine çalar.
       - Fikir: yazı çıkmaz, oyun hiçbir yerde açıklamaz; yalnız bakış, kısa bir duraksama ve düşen renk. Oran: şart zaten seyrek (çalma + ıska + çarpma), 100'de bir olursa çoğu oyuncu hiç görmez. Öneri: bu şart oluştuğunda 10'da bir, görülen ilk seferden sonra uzun ara. **Oran sorulacak.** Son canda çarpınca olmaz (koşu biter).
       - **Karar (kullanıcı, "bayıldım"):** ara sıra köyde bir çitin üstünde durup yalnız bakar, dokununca uçar; baskından önce gelen haberci de odur (16).
       - **Karar (kullanıcı): neden böyle yaptığı sır.** Oyunda, "?" sayfasında, mağaza yazısında açıklanmaz.
       - Kullanıcı "bunları da not al" dedi: çite her konuşu baskın demek olmasın, bazen yalnız bakıp gider; oyuncu emin olamasın. Yanına yazı, işaret, ünlem konmaz.
       - Karakter ölçüsü (kullanıcı): **Sefiller'deki Javert**. Kötü değil, görevine bağlı; bir an gelir, görevine rağmen bırakır. Karganın yeni bir davranışı yazılırken buna bakılır. Oyunda adı geçmez.
       - His: rengi geri bırakan karga sonra çitte görününce oyuncu "tehdit etmeye mi geldi, uyarmaya mı?" diye kalsın. Devden mi korkuyor, bizi mi seviyor, hiç söylenmez.
       - Fikir (onaysız): ıskalayınca dönüp gaklar.
       - Sınav: renk geri gelince hayvanın rengi tam, bırakılan renk ulaşılabilir şeritte, kayda hiçbir şey yazılmaz.
       - **YAPILDI (1 Ocak):** ıska + aynı ziyarette çarpma olunca 10'da bir durur, sağına soluna bakar, rengi boş bir şeride bırakır (`kosu.js` hal 4, `KRG.ACI` .1). Köye girişlerin beşte birinde çitte durur, yazısız (`src/haberci.js`). Baskın gelince haberci olacak. Oranı Claude seçti. Sınav `haberci.cjs`, `karga.test.mjs`.
    19. **Uyuyan devin sonu değişsin** (kullanıcı): "Dev artık dostun" kısmını sevmedi. **Devin sırtında olmak güzel, o kalır**; yalnız son değişecek.
       - Karar (kullanıcı): devin bir kişiliği yok. Dost olması bununla çelişiyor. Fikir: dev kötü değil, kış gibidir; kızmaz, konuşmaz, sebep söylemez (16'daki baskında da böyle).
       - Yeni son için fikir (onaysız): üç mühür kırılınca dev dost olmaz, **durur**. Yavaşça diz çöker, sırtı yeniden tepe olur; bu kez üstünde hayvanın geçtiği yerler renkli kalır, ot ve çiçek biter. Hayvan omzundan yere atlar, arkasına bakar, dev uyuyordur. Yazı kısa: "Dev yeniden uyudu".
       - Aynı sözün geçtiği her yer birlikte değişir (yol sonu, macera haritası, ders yazıları).
       - **YAPILDI (1 Ocak):** üçüncü mühürden sonra dev durur, başını indirir, bulut yükselir, sırtında ağaç ve çiçek biter; kamera uzaktan gösterir, yazı "Dev yeniden uyudu". Gülümseme, göz açma, el sallama kalktı. Hayvanın omuzdan atlaması yapılmadı. Sınav `uyuyan.cjs`.
       - **HATA bulundu, düzeldi (3.9.7'de vardı):** 14. yolda (Kızgın zemin) zemin ısınınca oyun donuyordu; `ses.kalp()` şiddetsiz çağrılıyordu. Macera sınavlarında ses kapalı olduğu için kaçmıştı. Yeni sınav `seslikos.cjs` kırk yolu ses açıkken koşar.
    20. **Sayılı (boyanmamış) küpler hafif renkli duruyor** (sorun bildirimi: 3.9, S25+, Kurbağa, yüzde 6, renk 1; "Görüntü bozuk").
       - Bozulma değil, kuraldan: seçili numaranın küplerine boyanacağı renkten pay karışıyor ve yanıp sönüyor (`hayvan.js` 20. satır, `vC,.72-.3*uKe`). Resimde 1'ler ölçüldü: (129,128,110), belirgin yeşilimsi. Seçili olmayanlar da sıcak ışıkta gri değil kahverengi görünüyor (91,78,70); 13'teki karışıklıkla aynı kök.
       - **Karar (kullanıcı): boyanmamış küpler düz gri olsun.** Yapılışı: boyanmamış küpte hiç renk olmaz. Hepsi nötr gri, seçili numaranınkiler yalnız daha açık ve parlak. Renk ilk kez dokununca gelsin: "can veren" an güçlenir. Işığın sarısı da bu küplerde dengelenir. Bütün hayvanlarda ve açık/koyu renklerde seçilinin ayırt edildiği ekranda ölçülür.
       - Ek (fil boyanırken bulundu): küçük küplü hayvanlarda (kurt, fil, penguen, ejderha) seçili olmayan küpler `uKo` ile bilerek %36 karartılıyor (hayvan.js), sarı ışıkla çamur kahverengisi oluyor. Bu karartma da kalkacak; `arac/boyama.cjs` videoda `uKo = 0` ile çekiyor, istenen görünüş o.
    21. **Filin kuytudaki sayılı küpleri** (`arac/insan.cjs` ile gerçek dokunuşla boyanırken bulundu): altı yandan bakıp boyadıktan sonra bacak araları ve kulak arkalarında yüzden çok sayılı küp kalıyor; en sondaki 11'i neredeyse hiçbir açıdan görünmüyor.
       - Fikir: dışarıdan yeterince görünmeyen küpte sayı olmasın, kendiliğinden dolsun (`detay.js` bölünce ortaya çıkan iç yüzler). Bütün küçük küplü hayvanlarda (fil, kurt, penguen, ejderha) ölçülecek. 2. ve 14. maddelerdeki "sayıyı bulamıyorum" derdinin bir parçası olabilir.
    22. **Boyanan küp, boyanmamıştan koyu kalıyor** (fil videosunda görüldü): fil gölgedeyken 1 numara (düğmede gri mavi #8b8f9e) gövdede neredeyse siyah mor duruyor, boyanmamış küp ondan açık. Renk vermek yerine karartmak gibi hissettiriyor.
       - Fikir: 20. madde (düz gri) yapılırken boyanmamış gri biraz koyulaşsın, boyanan küp düğmedeki rengine yakın aydınlansın. Bütün hayvanlarda yan yana resimle bakılacak.
    23. **Kurbağa kayaların üstünden atlayamıyor** (kullanıcı): kartında "Kayaların üstünden atlar, çamura batmaz" yazıyor ama oynayınca olmuyor.
       - Ölçüldü (`kosu.js` kurallarıyla): özellik çalışıyor ama pay çok dar. En yüksek 2,4 m zıplıyor, kaya 2,05 m. Tuşa basılabilecek süre başlangıç hızında yalnız 160 ms (hız 9), sonra 220-280 ms; erken basınca da çarpıyor. Oyuncunun gözünde "atlayamıyor" demek.
       - Fikir: kurbağada kayanın çarpma boyu kısalsın (`BOY[2]` 2,05 yerine 1,5 kadar) ya da zıplaması yükselsin; hedef pay, tilkinin kütükten atlayışı kadar rahat olsun. Kayanın üstüne değerse çarpmasın, üstüne basıp bir daha sıçrasın: kurbağaya yakışır.
       - İlk kayada bir kez "Kurbağa bunu atlar" ipucu ve kaya üstünde boya yayı olsun. Sınav: her hızda pay en az 350 ms, öteki hayvanlar kayayı atlayamaz.
    24. **Bütün hayvanların özellikleri ölçüldü** (kullanıcı istedi; `node arac/ozellik.mjs`). Kural: kartta ne yazıyorsa oyunda o olsun.
       - **Tilki BOZUK:** "Kuyruğu boyaları kendine çeker" neredeyse hiç çalışmıyor. Çekim 3,17 m (`cek` 2.6 × GEN), yan şerit 3,29 m uzakta: yan şeritteki 40 boyadan 0 topluyor. Gerçek koşuda özelliksize göre yalnız %2 fazla. Düzeltme: 2.6 yerine 2.9; denendi, %14 fazla topluyor. Yol büyütülünce de bozulmasın diye çekim şerit genişliğine bağlansın.
       - **Kurbağa BOZUK:** 23. madde. Üstelik tavşan çift zıplayıp kayayı kurbağadan rahat aşıyor (0,32 sn'ye karşı 0,16). Çamura batmaması çalışıyor.
       - **Baykuş zayıf:** "Uzun süre havada kalır" doğru (0,95 sn, tilki 0,65) ama ejderha ondan uzun süzülüyor (0,98). Fikir: baykuş 1,2 sn dolayı olsun, uçmanın ustası o.
       - **Ayı çalışıyor, belli olmuyor:** on saniyede bir kaya kırıyor ama ekranda gücünün hazır olup olmadığı yazmıyor. Kör şansa kalıyor. Fikir: hazırken pençesi/omuzları parlasın ya da küçük bir işaret dolsun.
       - **Kurt çalışıyor, yazısı eksik:** kayaya 0,1-0,6 sn kala kaçınca +3 boya ve hız. Fikir: ilk seferinde "Kıl payı!" ile öğretilsin.
       - **Penguen yazısı yanıltıyor:** boyası yalnız kayarken iki sayılıyor (40 yerine 80), koşarken 1. Yazı "Karnında uzun kayar, kayarken boya iki sayılır, buzda savrulmaz" olsun.
       - **Fil:** kütük ezmesi tam. Kutudan 24 boya (ötekiler 12) doğru, ama kutuların yarısından boya değil eşya çıkıyor.
       - **Sağlam:** kaplumbağa (kabukla kütük), tavşan (çift zıplama), geyik (dal), kaplan (çubuk 20 boyada, tilki 40), ejderha (süzülme, patlama 8 sn, ötekiler 5).
       - **Yapılar ve diyarlar sağlam:** değirmen +%20 boya, fener yarı dolu çubuk, taş kapı +2 sn, kulübe +1 can, orman eşya süresi 1,5 kat, su kıyısında kalp %17 sık, karlı dağ kalkanla başlatıyor. Kor diyarının +%10'u koddan okundu, koşuda ölçülmedi.
       - Yapılırken 3. maddeyle (yardım çok) birlikte dengelensin: tilki güçlenince boya artar.
    25. **Baştan sona kontrol, 31 Aralık** (kullanıcı istedi, 3.9). 79 sınav, 10 kural sınavı, 4 rastgele deneyici ve yeni oyuncu gezisi (`arac/yenigezi.cjs`, 390x844 ve 320x568): çökme, kilitlenme, bozuk yazı yok. Görülen kusurlar:
       - **Evdeki tanıtma balonu hayvanın üstünü örtüyor** ("Küçük şeyler burada", "Geyiğin izi burada"). Dokunulmazsa üç koşu boyunca kalıyor; küçük ekranda oklarla birlikte tilki neredeyse hiç görünmüyor. Fikir: balon düğmenin hemen üstünde daha küçük dursun ya da birkaç saniye sonra çekilsin, düğme parlamaya devam etsin.
       - **Küçük ekranda koşu sonucu:** sıradaki hayvanın ilerleme çubuğu bir çizgi kadar ezilmiş, dolusu boşu ayırt edilmiyor. Çubuk ezilmesin.
       - **Küçük ekranda can suyu listesi:** "Defterindeki gölgeyi getirir" yazısı damlaya yapışıyor, araya boşluk.
       - **Taşlar haritası:** üstteki "Parlayan küpe dokun" yazısı 5. küpün üstüne biniyor, 6. küp üst düğmelerin altında kalıyor.
       - Ders: sınavlar yalnız düşünülen şeyi yakalıyor (tilkinin çekimi, köydeki dev, gri kalan değirmen hepsinden geçmişti). Düzeltilen her madde için sınavı da yazılacak.
    26. **Elle, an an oynama, 31 Aralık** (kullanıcı: "Kabaları bırak ve bir insan gibi oyna detayları gör"). Gezilen: ilk boyama, uyanış, ilk koşu, uzun koşu, dev yolu, köy, tarla penceresi, defter, büyüme, taşlar girişi. Gezilmeyen: diyarlar, dev sırtı, taşların ilerisi, tarlada ekim ve çiçek boyama, yayla elle nişan. Fikirler onaysız.
       - **HATA, kafa kopuyor:** ikinci çarpmadan sonra tilkinin boyun küpleri dökülüyor, kafa gövdeden ayrı havada koşuyor (koşuda da macerada da; ölçen `arac/elle/kafa.cjs`). Yer: `oyun.js` `dusur`. Fikir: boyundan küp düşmesin, kuyruk, sırt ve kulaktan düşsün; kalan küpler gövdeye bağlı mı diye sınav. Öteki 11 hayvanda bakılmadı.
       - **HATA, ders "Güzel" deyip çarptırıyor:** ilk koşuda kütük dersinde yazıdan 1,1-1,3 sn sonra zıplayan (53-56. m) "Güzel" görüyor, kütüğe (63. m) çarpıp can kaybediyor. 1,0 ve altı ile 1,4 ve üstü sağlam (`arac/elle/ders.cjs 1.2`). Fikir: "Güzel" engel geçilince çıksın; erken zıplayan derste can kaybetmesin.
       - **Gözler canlı değil:** tilkinin gözü tek sarı küp, göz bebeği yok; kaplanınki yeşil leke gibi; geyiğin gözü önden görünmüyor. Kaplumbağa, ayı, fil iyi. "Gözünü açıp bana baktı" oyunun kalbi, o yüzden önemli. Fikir: üçüne koyu göz bebeği ve beyaz parıltı.
       - **Göz boyama anı:** kamera iki gözü ortalamıyor, tilkinin kafası sola kayıyor; bir göz boyanınca öteki yana geçerken tilki kadrajın kenarında kesiliyor.
       - **İlk uyanış:** göz boyandıktan sonra tilki üç saniye kadar yalnız kafasını çeviriyor, dünyanın renklenmesi en sona kalıyor ve kart hemen üstüne geliyor. Çömelmede ön ayaklar gövdenin içine giriyor. "Uyanış anı büyüsün" işiyle birlikte yapılır.
       - **Boyama dersi:** 1 bitince "Sıradakini sen seç" yazısı hemen "Boş yerden çevir"e dönüyor, el de "Kalanı göster" düğmesinin üstünde duruyor; oyuncu düğmeye bas sanır. Çevirmezse yüzde 80'de bile aynı ders. Fikir: el önce sıradaki sayıyı göstersin (madde 1'deki kendiliğinden geçişle çoğu çözülür), çevirme eli boş alanda dursun.
       - "Kalanı göster 10 boya" daha hiç boyası olmayan ilk oyuncuya sönük çıkıyor. Fikir: ilk hayvanda hiç görünmesin.
       - **İşaret penceresi:** defterden ilk nesne bitince "Altına işaretini koy" gelip boyanan nesneyi kapatıyor, oyuncu emeğini göremiyor. Fikir: nesne önce bir iki saniye görünsün, pencere sonra gelsin.
       - Tarla penceresi: boş yataklar boş gri kutu, ne oldukları belli değil. Fikir: toprak ya da tohum resmi.
       - Yardım penceresi: son başlık ("Büyüt") düğmenin hemen üstünde kesiliyor, aşağısı olduğu belli değil.
       - Yanlış alarm: "ders beklemiyor" sanılmıştı, ölçüm aracının hatasıydı; ders engelin önünde oyuncuyu bekliyor.
    27. **Elle oynamanın devamı, 31 Aralık** (kullanıcı: "Detaylara devam et"). Gezilen: yay, tarla, diyarlar, dev sırtı, "Gri geliyor" yolu, taşların 2, 5, 9, 10, 14, 20, 30, 40, 49. seviyeleri. Fikirler onaysız. Araçlar `arac/elle/`.
       - **Kafa kopması (26'nın eki):** on iki hayvan denendi; tilki, tavşan ve kurtta kafa gövdeden belirgin kopuk. Altı hayvanda kare yanıp sönmeye denk geldi, görülemedi. Düzeltince on ikisine birden bakılsın.
       - **HATA, tarla sırası ters:** penceredeki sıra soldan sağa altın, kor, buz; tarlada aynı yataklar buz, kor, altın (kamera arkadan bakıyor; `tarlasahne.js` `yatakYeri`). Alt ve üst sıra da ters. Fikir: pencere ekrandaki yerine göre dizilsin.
       - **HATA, taşlarda sağ kenardaki karga:** 10. ve 30. seviyede karga son sütuna konunca gövdesi ve can çubuğu ekrandan taşıyor. Fikir: son sütunda biraz sola çizilsin.
       - Taşlarda devin (20 ve 40) başı ve gözleri sayaç kutusunun altında kalıyor, boss'un yüzü görünmüyor. Fikir: bu seviyelerde sayaç biraz yukarı.
       - **"Gri geliyor" yolunda gri yetişince** iri gri küpler ekranın altını kaplıyor, hayvan tamamen görünmez oluyor; tam kaçılacak anda oyuncu kendini göremiyor. Fikir: küpler yanlardan sarsın, hayvanın çevresi açık kalsın.
       - **Macera kendini tekrar ediyor:** 25 yolun hepsi aynı beşli, aynı adlarla: Yol açık, Boya avı, Gri geliyor, Tek can, Gri dev. Kullanıcının "hepsinde farklı farklı şeyler olsun" isteğine tam uymuyor; canlı, karga, karo ve dev sırtı eklendi ama ad ve iskelet aynı. Fikir: önce her yola kendi adı, sonra bölge başına bir yeni kural.
       - Okla ıskalayınca "Kaçırdın, Halkadan uzaklaş" yazıyor. Yerdeki halkayı kastediyor ama az önce nişan halkasına bakan oyuncu şaşırır. Fikir: "Yoldan çekil, geliyor".
       - Diyar sahnesi: oyuncunun o anki hayvanı o diyardan değilse iki hayvan iç içe duruyor (kaplumbağa filin, tavşan ejderhanın, penguen kurdun içinde). Olağan akışta olmaz; sahneyi görmeden kapatıp başka hayvanla girende olur. Yer: `oyun.js` `diyarAc`, üçüncüye ayrı yer.
       - Sağlam bulunanlar: yay nişanı ve isabet anı, dev sırtına geçiş, ekim ve çiçek boyama, taş güçleri.
    28. **Üçüncü elle geçiş, 31 Aralık** (kullanıcı: "Detaylara devam et"). Gezilen: on bir hayvanın uyanışı (`arac/elle/uyanis.cjs`), hasarlı hayvanlar yakından (`arac/elle/kafayakin.cjs`), taşta kazanma ve kaybetme, koşu sonucu, dört hayvanın büyüme halleri, 25 yolu bitmiş oyuncunun evi, köyü, defteri. Fikirler onaysız.
       - **Kafa kopması, tam liste:** tilki, tavşan, kurt, geyik, ayı, ejderhada kopuyor. Kurbağa, kaplumbağa, baykuş, penguen ve fil derli toplu kalıyor; kaplan uzaktan sağlam göründü, yakından bakılmadı.
       - **Hayvanların boyu:** köyde ve koşuda fil tilkiyle, kurtla neredeyse aynı boyda. Fikir: köyde fil ve ayı belirgin iri, kurbağa ufak dursun. Koşuda çarpma payı değişmesin diye yalnız köyde.
       - **Koşu sonucu umut kırıyor:** 88 boya toplayana "Fil için 6012 boya kaldı" yazıyor. Fikir: uzak hedef yerine en yakın ulaşılabilir şey ("Defterindeki mantara 10 boya yeter") ya da ilerleme çubuğu.
       - **Yapılar gri bekliyor:** 25 yolu bitirip hiç yapı boyamayanın köyünde beş gri yapı duruyor. Köyde o yapıya dokunmak yetiyor ama ekranda bunu söyleyen yok. Fikir: boyanmayı bekleyen yapının üstünde küçük fırça işareti.
       - **25 yoldan sonrası:** altıncı bölge yine "Su kıyısı" adıyla ve aynı beş yolla başlıyor; oyuncu geri döndüğünü sanabilir. 27'deki macera işiyle birlikte.
       - Evde fil ve büyümüş kaplan, yan oklarının altına giriyor. Fikir: iri hayvanda kamera biraz geri.
       - Sağlam bulunanlar: her hayvanın kendine ait uyanış hareketi, taşta canlanan şeyin sahnesi, büyüme halleri, büyük sayılar ekrana sığıyor, ertesi günkü hediye karşılaması (koddan bakıldı).
    29. **DÜZELTMELER BAŞLADI, 31 Aralık** (kullanıcı: "şimdiden düzeltmeye başlayalım mı? Parça parça olur daha sağlıklı olur"). Cumartesi beklenmedi; "yalnız not al" kuralı kalktı. Sürüm parçalar birikince çıkar.
       - **1. parça, koşu hataları, BİTTİ:**
         - Kafa kopması (26, 27, 28): `src/dokul.js`. Küpler gövdeden dışa bir ağacın ucundan düşer, kafa ve boyun en sona kalır. Sınav `test/dokul.test.mjs`: 12 hayvan, her yaş.
         - Derste yalancı "Güzel" (26): erken zıplama ve eğilme derste uzar, "Güzel" engel geçilince çıkar (`karsila.js` `dersKolla`).
         - Sallanan kütük (4): gözle değen artık çarpıyor (1,59 yerine 1,89).
         - Kurbağa ve kaya (23): pay 160 ms'den 500 ms'ye çıktı; kayanın üstüne basıp bir daha sıçrıyor.
         - Tilkinin çekimi (24): yan şeridi çekiyor, çekim şerit genişliğine bağlı. Yandan çekilen boya **renk çubuğunu doldurmaz**, yoksa koşu kolaylaşıyordu (ölçüldü: orta oyuncu 969 m'den 1272 m'ye çıkmıştı, şimdi 973).
         - Geri gelmesin diye `test/kosuhata.test.mjs`.
       - **2. parça, gözler ve uyanış, BİTTİ:**
         - Göz bebeği ve parıltı: tilki, baykuş, geyik, kaplan, kurt, ejderha (`hayvan.js` `BEBEK`). Küp değil, göz boyanınca beliren ince parça; kayıt ve küp sayısı değişmez. Geyiğin gözü yüzün önüne alındı.
         - Göz boyarken yüz kadrajda kalıyor (`gozBoya`).
         - Uyanış: gözünü açarken kamera yüzüne sokulur, her kalp atışında renk biraz yayılır, patlamadan sonra kart en az 2 sn bekler (`uySon`). Esnerken patiler öne uzanır.
         - Sınav `test/goz.test.mjs`, bakmak için `arac/elle/yuz.cjs` ve `gozadim.cjs`.
       - **Kullanıcı kararı:** "Benden komut bekleme sırayla hepsini yap", "Ama hepsini bir yapma sağlıklı bir şekilde ilerle". Parçalar sormadan, tek tek: bitir, sına, kaydet, sonrakine geç.
       - **3. parça, boyama, BİTTİ:**
         - Sayı bitince yarım saniye sonra sıradakine geçer, parmak kalkmadan geçmez (1). Geride kalan sayı kapanınca en ileride kalınan sayıya döner (2). Yarım kalan sayının düğmesinde kaç küp kaldığı yazar. Kapatıp açınca kaldığı sayıda açılır. `sonrakiSayi`, `gecT`, sınav `test/sayigec.cjs`.
         - Boyanmamış küp düz gri, renkten pay almaz (20); küçük küpteki karartma kalktı; boyalı küp gölgede düğmedeki rengine yakın (22, 13'ün görünüş kısmı). `uKo` artık "boyama ışığı": yalnız boyarken 1.
         - Küçük küplü hayvanlarda en zor görünen küplere sayı yazılmaz (21): `EY`. Hepsi değil: eşik daha yükselirse görünen küpler de numarasız kalıyor. Kalanlar için "Kalanı göster" var.
         - İlk boyamada "Kalanı göster" yok, çevirme eli düğmeden uzak. İlk işaret penceresi iki saniye kadar bekler.
       - Sıradaki parçalar: 4) köy, tarla, taşlar (14, 15, 27, 28), 5) açılışta koşuya dalma (12), 6) yardım çok (3). Macera ayrı konuşulacak.
    - Bildirimden ölçü (3 için): 15 koşuda **rekor 7503 m**. Hedef bir koşunun bir dakika kadar sürmesiydi; koşunun kolay olduğunu sayı da doğruluyor.
       - **4. parça, köy, tarla, taşlar, BİTTİ:**
         - Gri kalan değirmen (14): boyanan her yapı kendi çevresine renk yayar (`kup.js` `uYp`, `koy.js` `kare`). Dev köyde durmaz (15). Boyanmayı bekleyen yapının üstünde dönen fırça (28). Köyde fil, ayı iri; kurbağa, baykuş ufak (`KOYBOY`, koşuda ölçü aynı).
         - Tarla penceresi ekrandaki sırada (`TARSIRA`), boş yatakta "Boş" yazar. Taşlarda devin yüzü sayacın altında kalmaz, kenardaki karga taşmaz. Gri yetişince küpler hayvanın yanlarını sarar, üstünü örtmez. Okla ıskalayınca "Yoldan çekil, geliyor". Diyar sahnesinde hayvanlar iç içe geçmez.
         - Sınav `test/koyrenk.cjs`. 84 sınav geçti.
       - **5. parça, kendiliğinden koşuya dalma (12), BİTTİ:** sebep bulundu ve sınavda tekrarlandı: film solarken dokunuşlar arkadaki KOŞ'a geçiyordu (çift dokunuş ya da film biterken basılı parmak). `film.js` `bekci`: filmden 0,45 saniye sonrasına kadar başlayan hiçbir dokunuş oyuna geçmez. Sınav `test/gec2.cjs`. Durdurunca bayrak düğmesi renk çubuğunun altına indi.
       - **6. parça, koşuda yardım (3, 4) ve hayvan güçleri (24), BİTTİ:** sonsuz koşunun ilk 500 metresinde kalp, kalkan, kanat, dost yok. Aynı anda tek koruyucu. Dost 420 yerine 700 metrede bir. Çarpma sonrası korunma 1,5 yerine 1 saniye (köydeki ev yapısı uzatır). Ölçüm (bot, 1000 metrede): dost 1,76'dan 1,00'a, kanat 0,17'den 0,07'ye; ilk 500 metrede koşu başına 1,2 yardımdan 0'a. Koşu süresi kıvamı aynı kaldı (orta oyuncu 52 sn).
         - Kalkan ve dost koruyunca yazı bunu söyler. Baykuş havada 1,20 sn (en uzunu o). Ayıda üstte "Pençe hazır". Kurtta ilk kıl payı öğretilir. Penguenin yazısı doğrulandı. Macera yolları aynı ölçüde bırakıldı. Sınav `test/kosuhata.test.mjs`.
       - **7. parça, arayüz ayrıntıları (25, 26, 28), BİTTİ:** tanıtma balonu 7 saniye sonra çekilir; iri hayvanda ev kamerası geride; koşu sonunda uzak hedefte "… için 88 boya daha biriktirdin" ve çubuk; can suyu listesinde boşluk; taş haritasının yazısı koyu kutuda; yardım sayfasının altı yumuşak biter (kayar); evde haber yazısı hayvanın adının üstüne binmez.
       - **Ek, sayısız küpler (sorun bildirimi, 3.9, Yıldızlı turuncu deniz kabuğu), BİTTİ:** defterdeki küçük şeylerde "az görünen küpe sayı yazma" kuralı hayvanlardakinden sertti; 124 modelin 112'sinde toplam 2781 görünen küp sayısızdı. Kural hayvanlarınkiyle aynı oldu (`modeller.js`), şimdi 0. Uzayan dokuz kadar şeyin boy etiketi ve ödülü güncellendi. Sınav `test/ufak.test.mjs`.
       - **Ek, ters sayılar (kullanıcı, resimle), BİTTİ:** küpün yalnız alt yüzünde sayı aynalı çiziliyordu (`kup.js` `pahli`). Şimdi düz, hayvana önden bakınca da ayakta. Sınav `test/yazi.test.mjs`.
       - **8. parça, maceranın çeşitlenmesi (26-28, 45).** Kullanıcı 1 Ocak: "Komut vermeme gerek gelmesin sırayla hepsini yap". Bölge bölge gidilir, her yolun kendi adı ve olayı olur (`macera.js` `ORMAN`, `OZ`).
         - **Orman, BİTTİ** (yol 1-5 ve 21-25, sonra 41-45): Ormanın girişi; Ateşböcekleri (gece, topladıkça aydınlanır, `gece`); Devrilen ağaçlar (atla ya da altından geç, `agc`); Uyurgezer karga (önde uykusunda uçar, kuru dal ya da çarpma ses çıkarır, üçüncüde uyanır, `sus`; maymun da bu yolda); Ormanın devi. Dönüşte Fırtınadan sonra, Kör karanlık, Karanlıkta kaçış, Karganın düşü, Ormanın devi döndü. Karga hep gri, dost olmaz. Sınav `orman.test.mjs`, resim `arac/elle/yollar.cjs`.
         - **Su kıyısı, çizildi ve kuralları sınandı** (yol 6-10 ve 26-30): Sal yolu (`sal`); Nilüferler (hayvan kendi sıçrar, oyuncu konacağı yaprağı seçer, `nil`); Kabaran su (arkadan dalga, `kab`); Bir kova can suyu (her hamle döker, çarpma çok döker, biterse yol biter, `kova`); Suyun devi. Dönüşte Coşkun nehir, Nilüfer dansı, Sel, Uzaktaki fidan, Suyun devi döndü. Sınav `kiyi.test.mjs`, resim `arac/elle/yollar.cjs`.
         - **Kor diyarı, çizildi ve kuralları sınandı** (yol 11-15 ve 31-35): Kor yağmuru (düşeceği yer önce parlar, `kyg`); Buhar delikleri (duvarı ancak buhara basan aşar, `buh`); Çöken yer (arkadan lav, `cok` ve `kab: 2`); Kızgın zemin (aynı şeritte 2,6 sn duran yanar, `kzg`); Korun devi. Dönüşte Kor fırtınası, Buhar tarlası, Yer yarılıyor, Tabanların yansın, Korun devi döndü. Sınav `kor.test.mjs`.
         - **Karlı dağ, çizildi ve kuralları sınandı** (yol 16-20 ve 36-40): Donmuş göl (`buz`); Tipi (rüzgâr önce uğuldar sonra bir şerit iter, engel yakınken itmez, oyuncunun kaydırması hiç yutulmaz, `tipi`); Çığ (`kab: 3`, kartopu `ktp`); Ocaktan ocağa (13 sn'de donar, ocak ısıtır, `usu`); Karın devi. Dönüşte Gölde fırtına, Kartopu savaşı, Dağ uyandı, Son ocak, Karın devi döndü. Sınav `kar.test.mjs`. İlk kırk yolun adı ayrı, 41'den sonra zor haller tekrar döner.
       - **Kalanlar:** 6-9 ve 11 (reklam, üyelik, can suyu yerleri), 10 (diller), 13 (değirmen sorusu tekrarlanamadı), 16 (baskın), 17 (tarla ikilemi), 18 (karganın kişiliği), 19 (devin sonu).

    30. **Tarla: aynı çiçeği tekrar tekrar boyamak sıkıyor** (kullanıcı, 1 Ocak, oynarken). İsteği: ya çiçek kalksın yerine başka şey gelsin (tarla kalsın) ya da tekrar boyamaya çözüm bulunsun. Sebep: yalnız dört tür var, her açılışta aynı model yeniden boyanıyor.
       - **Karar (kullanıcı, 1 Ocak): olur.** Önce 1. parça (bir kez boyama ve boya/yem seçimi), melezler 2. parça. Kullanıcının haftalık hakkı bitmek üzere: büyük işe başlama.
       - **1. parça yapıldı (3.9.9):** türün ilk çiçeği boyanır (şişe ve yem birlikte), sonrakiler renkli açar, toplarken boya ya da yem seçilir (`topla`, `toplaAc`, `bilinen`; sınav `tarla.cjs d`). Madde 17 de bununla kapandı. **2. parça bekliyor: melezler** (altı melez, birkaç nadir, kendi boyaları, deftere girer).
       - Öneri: her tür yalnız ilk kez boyanır, sonra renkli yetişir, tek dokunuşla toplanır. Yan yana ekilen iki farklı tür bazen yeni, hiç görülmemiş gri bir melez verir; o bir kez boyanır, deftere girer. Toplarken boya mı yem mi seçimi (17) buna bağlanır.
       - Gizlilik sayfasının internete konması: kullanıcı "sonra ayarlayalım" dedi, o açmadan sorma.

    31. **Boyama yardımları can suyuyla** (kullanıcı, 1 Ocak; **yalnız not, o söyleyince yapılır**). 11. maddenin (can suyuna iş) cevabı olur.
       - Kusursuz boyayınca gelen renk sıçraması kendiliğinden olmasın; oyuncu o boyama için 2 can suyuna açsın, geçici olsun: yalnız o boyamada geçerli.
       - "Kalanı göster" 1 can suyu olsun (bugün boyayla, 10 boya).
       - Yapmadan önce bakılacak: can suyu henüz açılmamış yeni oyuncu ne görecek, ilk hayvanda sıçrama bir kez bedava tanıtılsın mı (fikir, onaysız).

    32. **Koşunun zorluğu oturdu** (kullanıcı, 3.9.9: "zorluğu da güzel olmuş", ölünce eli kendiliğinden can suyuyla kaldırmaya gitti). **DOKUNMA:** koşu zorluğu, düşünce can suyuyla devam ve bedeli.

    33. **Köyde küp traktör ve biçerdöver** (kullanıcı, 1 Ocak; **büyük iş, yalnız not**). Sözü: "Köy boş duruyor, işlevsiz. Küp bir traktörümüz, eker biçerimiz olsa, tohumlarımızı onlarla eksek, biçsek, toplasak, sulasak." Köy ve orman (54) ile birlikte düşünülecek.
       - Fikirler (onaysız): makineler hurda ve gri bulunur, oyuncu boyayınca motoru çalışır. Traktörü oyuncu parmağıyla sürer; geçtiği yer sürülür, ekilir, sulanır. Biçerdöver açan çiçekleri toplar. Her tur kısa olsun (yarım dakika), yoksa çiçek boyama gibi sıkar. İlk adım: yalnız traktör, bugünkü tarlada.
       - **Otomatik çalışma can suyuyla kiralanır** (kullanıcı): makine başına 50 ya da 500 can suyu, örneğin 1 aylığına 500; "oyuncu gerçek para veriyormuş gibi" hissetsin.
       - **Karar (kullanıcı):** otomatik hiçbir zaman kalıcı olmaz, hep sürelidir ("oyuncu sıkılır, yaptım otomatik işte der"). Gün/hafta/ay kirası, şoförün hayvan olması ve süre bitince makinenin kalması onaylandı; rakamlar yapılırken ölçülür.
       - Ayrıntı: 500 bugünkü kazançla (seviye başına 1, zorlarda 3) ulaşılmaz; gün, hafta, ay seçeneği olsun (5 / 25 / 80 gibi), fiyat kazanç ölçülüp konsun. Otomatikte makineyi oyuncunun bir hayvanı sürsün. Süre bitince makine oyuncuda kalır, yalnız şoför iner.

    34. **Üyelik paketinin içi** (kullanıcı, 1 Ocak; 9. maddenin devamı, yalnız not). Aylık **100 lira** dedi (önceki kararı 50 liraydı, hangisi olacağı netleşmedi): reklamsız ödüller, her gün 3 renk sıçraması, her gün 5 Kalanı göster, bütün araçlar otomatik.
       - **Karar (kullanıcı): reklamsız ödüller günde 3 koşuda kalkma, günde 3 taşlarda +5 hamle.** Ayrıntı (önerim, itiraz etmedi): koşu ve deneme başına en çok 1; üye olmayan aynı sayıda hakkı reklam izleyerek alır; hak bitince can suyuyla sürer.
       - **Karar (kullanıcı): üyeye her gün kendi seçtiği bir araç otomatik.** Öteki araçlar herkeste can suyuyla, kısa sürelerle otomatik olur: 3 saat, 7 saat, 1 gün (33'teki hafta ve ay seçeneğinin yerine). Sebebi: "3 saatlik otomatiğim var, kullanayım der, aklı oyunda kalır".
       - Ayrıntı (onaysız): örnek bedel 1 / 2 / 5 can suyu, yapılırken ölçülür. Süre bitince ürün tarlada bekler, kaybolmaz. Fiyat tek, 100 lira; üyelik araçlar hazır olunca açılır. Günlük haklar ertesi güne birikmez.

    - **Köyün planı `docs/koy-plani.md` dosyasına yazıldı (1 Ocak):** amaç zinciri, dört parça (traktör, biçerdöver ve süreli otomatik, fırın-ambar-sofra, orman), dokunulmayacaklar ve kullanıcıya sorulacak dört soru. 33, 34, 35 ve 54 oradan yürür.

    35. **Köyün bir amacı olsun** (kullanıcı, 1 Ocak: "amaç olmadan köy kendi içinde kopuk duruyor"; büyük iş, yalnız not). 33 ve 54 ile birlikte.
       - Onaylanan yön: binalar birbirine bağlansın. Zincir önerisi: tarla → değirmen → fırın (yeni gri bina) → hayvanların akşam sofrası; karnı tok hayvan koşuya küçük bir iyilikle çıkar. Hayvanların köyde işi olur. Gri devin baskını (16) ambara göz diker.
       - **Karar (kullanıcı):** köyün hissi ikisi birden: hem seyretmek ("tavşan nasıl da sürüyor aracı") hem yapmak ("bir araca ben atlayıp gezmeliyim, en azından kontrol etmeliyim").
       - Fikirler (onaysız): araç tarlayla sınırlı değil, köyün yollarında da sürülür; hayvanlar kasaya atlar. Köy işi günde iki üç dakikayı geçmez.
    36. **Taşlarda şekil sonda oyuncunun eliyle kurulsun** (kullanıcı, 1 Ocak; yalnız not). Sebep: oyuncu taşları eşlerken yukarıya bakmıyor, canlının dolduğunu kaçırıyor. İstediği: yukarıda şeffaf küpler dizili durur, kazanılan boyalar üstte yığılır. Seviye bitince oyuncu parmağını şeffaf küplerin üstünde gezdirir, boyalar uçup küplere yapışır, asıl şekil ortaya çıkar ve canlanır.
       - Fikirler (onaysız): oynarken şekil belli olmasın, ne çıkacağı sürpriz kalsın. Süpürme birkaç saniye sürsün, sayı aratmasın; parmağı kaldırıp bekleyen için kendiliğinden tamamlansın. Kaybedince yığın görünür ama şekil açılmaz.

       - 36 YAPILDI (3.9.10): cam küme + iki yanda yığın (`tassahne.js` camKur, yigYer, surBas, surVur, surKare). Ödül boyamadan önce yazılır; 4 sn dokunulmazsa kendi tamamlar. Sınav: `test/tassur.cjs`.
       - 36 geliştirildi (3.9.11): canlı yuvarlak cam kabuğun içinde saklı (`kabKir`, `kabKare`), parmak kabuğu kırar; ses tamamlandıkça tizleşir; yığın tepeden eksilir; son küpte kendi renklerinden konfeti (`kutla`).
    37. Uçarken yay (kullanıcı: "ok açılmıyor sanki", BİTTİ 3.9.12): havada yerdeki gri canlıya ve kargaya da nişan alınır. Özel hava avı baykuşa bağlı değil, altıncı koşudan sonra açılır; kalkanların yarısı kanat olur, yardım çoğalmaz.
    38. İnce küpler iri küplerden farklı duruyordu (kullanıcı, çam ve fil resmi, BİTTİ 3.9.12): gölgelendiricide kenar pahı (`hayvan.js` uKe), köşe sayısı artmadı.
    39. Filde kendiliğinden sarı küpler (kullanıcı resmi, BİTTİ 3.9.13): numarasız küp seçili renkle işaretlenince göz sarısı alıyordu. Sınav `test/sari.cjs`.
    40. Filin 1 ve 2 numarası lavanta-mavi (kullanıcı onayı, BİTTİ 3.9.13); eski kayıt kendiliğinden geçer.
    41. Kullanıcı fikri: küplerin üstünde sayı olmasın, boyanacak yer zaten beyaz. Üç hali resimle gösterildi (hepsi / yalnız beyazda / hiç), karar: sayısız açılsın, "?" penceresinde "Sayıları göster" ayarı olsun, düğmede kalan küp yazsın. YAPILDI 3.9.13 (`S.sy`, `say1`, sınav `test/sayisiz.cjs`). Kullanıcı oynayınca: "iyi fikir ama destekleyen başka şeyler lazım"; sonra "kalsın böyle" dedi, varsayılan sayısız kalır.
       - Destek fikirleri (onaysız): boyanmamış küpün grisi kendi renginin koyuluğuna göre olsun (siyah beyaz fotoğraf gibi; "düz gri" kararına dokunur, önce sor); renk seçilince beyazlık dalga gibi yayılsın; beyazlar seçilen renkten hafif pay alsın. Gri küpe dokununca rengini seçmek olmaz (kullanıcı kuralı).
    42. **Aslan** — YAPILDI (3.9.29, şehre taşınarak gelir; boyama videosu sonra) (kullanıcı sordu, YouTube'da bir izleyici de "aslan boyar mısın" diye istedi): oyunda aslan yok. Zamanı kullanıcıya soruldu; öneri: kapalı test açıldıktan sonraki ilk güncelleme, ardından boyama videosu.
       - Fikirler (onaysız): uyanınca yelesini silkeler, kükrer, gri dünya halka halka renklenir; koşuda kükreyip önündeki engeli devirir; yavrunun yelesi yok, büyüdükçe çıkar.
    43. **Geri tuşu ana ekranda anında çıkarıyor** (kullanıcı, deneme uygulamasını denedi, 1 Ocak): "eli değse anında gider". İsteği: ya iki kez basılsın ya da emin misiniz diye sorulsun.
       - **YAPILDI (3.9.14):** ana ekranda ilk basış çıkarmaz, "Çıkmak için bir daha bas" yazar; ikinci basış iki saniye içinde gelirse çıkar, gelmezse uyarı baştan başlar. Öteki ekranlarda geri eskisi gibi bir adım geri götürür. Pencere yerine iki basış seçildi: oyunun akışını kesmiyor, dokunulacak düğme yok. Kullanıcı pencere isterse değişir. `oyun.js` `RenklenGeri` (`cikT`), sınav `test/geri.cjs`.

57. **Voxanima 2: Diğer Diyar** (kullanıcı): bu oyun tutarsa ikinci oyun olarak kurulacak. Hayali canlılar oraya kalır; birinci oyunda yalnız gerçek hayvanlar kararı değişmez. Şimdi iş yapılmaz.

58. **Online (kullanıcı: "çok sonra için sordum").** Şimdi iş yapılmaz, cumartesi listesine girmez. Fikirler: kaydın buluta yedeklenmesi; arkadaşın köyünü gezmek, hediye bırakmak, baskında hayvan göndermek (aynı anda oyunda olmak gerekmez). Sohbet yok, sıralama tablosu yok ("rekabet yok"), oyun internetsiz de çalışır. Aynı anda birlikte oynamak en zoru, Voxanima 2'ye kalabilir.

## Oyunun hissi (her kararın ölçüsü)
Kullanıcı: "Bir oyunun en büyük kozu hislere hitap etmesidir", oyuncu her girişte o hissi yaşasın. Kış ve sıcak renk örneği **Pixel Art'ın hissi**, bizimki değil: "bizim oyunumuz daha başka hisleri inkişaf ettirmeli". Soğuk/sıcak önerisi reddedildi, ona dönme.
**"Ona ben can verdim."** Emek, sahiplik, bağ (kullanıcı: "bunları not al").
17. a) Son boyanan küp her zaman göz: boyanınca göz açılır ve ilk sana bakar. b) Hayvan boyayanın izini taşır: ilk yanlış dokunulan küp teninde küçük bir ben olarak kalır, iki oyuncunun tilkisi aynı olmaz. c) Yaşadıkları üstünde kalır: ilk koşu, en uzun yol, dev karşılaşması gövdesinde küçük işaretler bırakır. d) Girişte seni tanır, her seferinde başka bir şey yapar, bazen yoldan bulduğu bir şeyi önüne bırakır.
    - Kullanıcı fili yalnız ekran görüntüsünde görüp "minnoş duruyordu, yerim" dedi: sevgi daha boyamadan, duruştan başlıyor. Madde 14'te detay artarken filin tombul oranları, kısa bacakları ve iri kulakları korunsun; gri hâli de sevimli dursun.

## Piyasa notu (28 Aralık 2026, web araması)
- 3B küp boyama oyunu çok: Voxly, Animals 3D Color by Number, Painting 3D Models by Number (Google Play), Wild Voxels (App Store). Hepsi boya, bitir, sıradakine geç.
- Boyanan hayvanın canlanıp koştuğu, köy kurulan bir oyuna rastlanmadı. En yakını Pixelwoods (boyadıkça konak onarma, düz resim). "Voxanima" adlı oyun çıkmadı.
- Sonuç: tanıtımda "3B boyama oyunu" denmesin; ilk saniyede gri hayvanın gözünü açıp koşması görünsün.

