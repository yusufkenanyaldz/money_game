# Sürükleyici Fikirler ve Code Komutları

Oyunun son hali (Mars_Kolonisi_2) okunup oynanarak hazırlandı. Sayılar başlangıç önerisidir, telefonda oynayarak ayarlanır.

## Tek cümlelik yön

**Aşağıda biri var. Sana cevap veriyor. Ve ışığın bitmek üzere.**

Yeni eklenen her şey bu üç duygudan birini beslemeli: merak, bağ, gerilim. Beslemiyorsa eklenmez.

## Oyunun bugünkü durumu

Elde olan güçlü parçalar: serbest kazı, dört ayrı kat, ışığı kısıp taşı dinlemek, solucan, hırsız, ışıldak, vuruşlu gizli oda, büyüyen şehir.

Sürükleyiciliği düşüren noktalar:

| Sorun | Kodda görülen |
|---|---|
| Risk küçük | Pil bitince sepetin yarısı gidiyor, gerisi geliyor. Derinde kalmayı ödüllendiren bir şey yok |
| Elçi seçimleri unutuluyor | Güven puanı yalnız ekranda yazıyor, hiçbir şeyi değiştirmiyor. 30 olaydan 6'sı oyunda |
| Sorular cevapsız kalıyor | "Bacadan ne çıkıyor?" gibi sorulara sonradan dönülmüyor |
| Kapı şehri siliyor | Yeni gezegende binalar, madenler ve mahalleler sıfırlanıyor. "Hiçbir şey yok olmasın" kuralına aykırı |
| İki hikâye çakışıyor | Eski hikâyede mesajı gönderen oyuncunun kendisi. Veyra dosyasında ise aşağıdan yukarı kazan başka madenciler |

## 1. Yük Zinciri ve Son Nefes (gerilim)

**Oyuncunun yaşadığı:** "Bir damar daha alıp döneyim." Sonra bir tane daha.

- Durağa dönmeden toplanan her 5 parça zinciri bir basamak artırır: ×1 → ×1,2 → ×1,5 → ×2 → ×3.
- Çarpan yalnız durağa varınca paraya döner. Sepet dolunca zincir durmaz, son basamak pil ile sınırlıdır.
- Pil %25'in altına inince **Son Nefes** başlar: ışık daralır, müzik susar, kalp atışı gibi bir motor sesi kalır.
- Pil biterse zincir düşer. Kaybedilen yarı yük, düştüğü yerde bir **sepet** olarak kalır. Sonraki inişte gidip alabilirsin.
- Aynı anda tek düşmüş sepet olur. Yenisi düşerse eskisi vagonla yarı değerinde eve döner; hiçbir şey tamamen silinmez.

**Görüntü:** Zincir arttıkça matkabın farı beyazdan altına döner, arkasında kıvılcım izi uzar. Düşen sepet uzaktan yanıp sönen küçük bir lambadır.

**Code komutu**
> Kazıya Yük Zinciri ekle. Durağa dönmeden toplanan her 5 parçada çarpan ×1, ×1,2, ×1,5, ×2, ×3 olarak artsın ve yalnız yük durağa boşalınca uygulansın. Pil %25 altındayken ışığı daralt, müziği kıs, pil azaldıkça hızlanan bir kalp sesi çal. Pil bitince şu an silinen yarı yükü öldüğü karede sepet olarak bırak ve kayda ekle; oyuncu yanına gidince geri alsın. Tek sepet olsun, yenisi düşerse eskisinin yarısı kasaya gelsin. Eski kayıtlar bozulmasın. Botla ölç: ortalama gelir bugüne göre en çok %25 artsın, artarsa çarpanları düşür.

## 2. Aşağıdaki (merak ve bağ)

**Oyuncunun yaşadığı:** Duvara vuruyor. Bir süre sonra biri cevap veriyor. Oyunun imzası bu olmalı.

- Her katın dibinde bir **takas oyuğu** bulunur. İçine bir maden bırakırsın.
- Sonraki inişte maden yoktur, yerinde başka bir şey vardır: bir kristal, düzeltilmiş bir alet, bir iz.
- Bıraktığın şey karşı tarafın tavrını değiştirir. Çok verirsen yol açar, hep alırsan bir süre susar.
- Vuruşlara vuruşla cevap verilir: Ekrana ritimle dokunursun. Aynı ritmi tekrarlarsan duvar açılır, değiştirirsen o da değiştirir.
- Karşı taraf hiçbir zaman görünmez. Yalnız eli değmiş şeyler görünür: sıcak bir kazma, yeni dökülmüş toz, senin madeninden yapılmış bir oyuncak.

**Hediye sırası (ilk 6):**

| Sıra | Bulunan | Metin |
|---|---|---|
| 1 | Verdiğin demirden bükülmüş küçük kanca | "Demirini almış. Yerine bunu bırakmış." |
| 2 | Kırılan matkap ucunun onarılmışı | "Bunu ben attım sanıyordum. Onarılmış." |
| 3 | Şehrin taştan yapılmış minik bir kopyası | "Senin şehrin. Çatıları eksiksiz." |
| 4 | Boş oyuk | "Bugün bir şey yok. Yalnız dört vuruş." |
| 5 | Soğuk ışıklı bir lamba | "Bu ışıktan canlılar kaçmıyor." |
| 6 | Altı parmaklı bir el izi, tozda | "İz yukarı bakıyor." |

**Code komutu**
> Her katın dibindeki durağın yakınına bir takas oyuğu koy. Oyuncu bir birim maden bırakabilsin; en az bir iniş geçince yerinde bu dosyadaki hediye sırasından bir sonraki dursun. İlk 5 hediyenin görünen modeli olsun ve üste dönünce şehirdeki bir rafta sergilensin. Mevcut vuruş odasına dokunma ritmi ekle: üç vuruş duyulur, oyuncu dokunarak tekrarlar, doğruysa oda açılır. Yanlışta ceza yok, yalnız yeni bir ritim gelsin. Hiçbir metin karşıdakinin kim olduğunu söylemesin. Metinler en çok iki kısa cümle.

## 3. İlk 60 saniye (ilk bağ)

Bugün oyun boş bir üs ekranı ve menüyle başlıyor. Oyun yerin altında, karanlıkta başlamalı.

1. Siyah ekran. Üç vuruş sesi, telefon titrer.
2. Far yanar. "Parmağını kazmak istediğin yöne sürükle."
3. On saniye içinde ilk maden, yirmi saniyede ilk küçük mağara.
4. Pil azalır, vinç yukarı çeker. Kamera kesilmeden yüzeye çıkar.
5. Gün batımında tek bir çadır ve ateş görünür. "Bu ocağı kimse istemedi. Artık senin."
6. Uzaktan dördüncü vuruş duyulur.

**Code komutu**
> Yeni oyunda açılışı kazının içinde başlat: siyah ekran, üç vuruş ve titreşim, sonra far yansın. İlk 10 saniyede maden, 20 saniyede küçük mağara garanti olsun. İlk iniş 45 saniyede kendiliğinden bitsin ve kamera kesintisiz olarak kuyudan yüzeye çıksın. Üs düğmeleri ilk inişten sonra teker teker belirsin. Eski kaydı olan oyuncu bu açılışı görmesin.

## 4. Kayıp Madenciler (şehre can)

**Oyuncunun yaşadığı:** Şehirdeki kişiler kalabalık değil, tek tek kurtardığı insanlar.

- Bazı mağaralarda göçükte kalmış bir madenci bulunur. Işığı uzaktan yanıp söner.
- Onu durağa götürürsen sepette 5 yer tutar. Yük mü, insan mı kararı doğar.
- Bırakırsan ölmez: Bekler, bir sonraki inişte hâlâ oradadır.
- Kurtulan kişinin adı ve işi olur, şehirde gerçek bir yapısı açılır. Üsse her dönüşünde sana bir cümle söyleyebilir.

| Kişi | İşi | Şehre kattığı | Sözü |
|---|---|---|---|
| Mirel | Fırıncı | Fırın: sonraki iniş pil +5 | "Orada saydım. Dokuz gün, tek ses." |
| Tovan | Lamba ustası | Lamba bedeli −%20 | "Karanlıkta yalnız değildim. Anlatmam zor." |
| Sefa | Haritacı | Bir mağarayı haritada gösterir | "Haritam yanlış değil. Yer değişmiş." |
| Osk | Çocuk çırağın dedesi | Meydana çan | "Beni bulan sen değilsin. İlk o buldu." |

**Code komutu**
> Mağaralara kurtarılacak madenci ekle. Işığı 8 kare öteden yanıp sönsün, alınınca sepette 5 yer tutsun, durağa varınca şehre taşınsın. Bırakılırsa beklesin, asla ölmesin. Tablodaki dört kişiyle başla; her birinin şehirde görünen bir yapısı ve küçük bir etkisi olsun. Kurtarılan kişiler kayıtta kalsın.

## 5. Seçimin geri dönsün (siyaset)

- Güven puanı bir şeyi değiştirsin: 30'da gücün adamları madende görünür. Sarn ölçümcüsü, Kül nöbetçisi, Ocaklar ekibi.
- Her elçi olayının açtığı soru, en geç 5 iniş sonra madende bir kanıtla karşına çıksın. Kanıt soruyu cevaplar ve yenisini açar.
- Örnek: "Ateş yokken bacadan ne çıkıyor?" → 2.000 metrede sıcak bir hava deliği bulursun, yukarısı tam Kül Evi'nin altı.

**Code komutu**
> Güven puanını işe yarar yap: 30, 60 ve 80'de o güç madende görünür bir şey kursun ve küçük bir fayda versin. Oyundaki 6 elçi sorusunun her biri için madende bir kanıt yeri ekle; soru açıldıktan sonra 3 ile 5 iniş arasında çıksın. Bulununca eski soru kapansın, yenisi açılsın. Veyra dosyasındaki kalan 24 olayı da veri tablosuna ekle, yarısını bir önceki seçime göre değiştir.

## 6. Halka uyanınca kaçış (doruk anı)

- Halkaya ilk kez ışık tuttuğunda her şey susar. İki saniye hiçbir ses yoktur.
- Sonra halka döner, aşağıdan soğuk bir ışık yükselir ve bütün canlılar yanından geçip yukarı kaçar. Solucan bile seninle ilgilenmez.
- 40 saniyelik tırmanış başlar. Yolun açtığın tünellerdir.
- Yakalanırsan bir şey kaybetmezsin: Işık içinden geçer ve kendini durakta bulursun. Sepetinde koymadığın bir taş vardır.

**Code komutu**
> Madenin dibindeki halkaya ilk ulaşmada kaçış sahnesi kur: iki saniye sessizlik, halkanın dönmesi, bütün canlıların yukarı kaçması, aşağıdan yükselen ışık ve 40 saniyelik tırmanış. Yakalanmak ceza değil: oyuncu durakta uyanır, sepetine bir yankı taşı eklenir. Sarsıntı ayarı kapalıysa sallama olmasın.

## Görüntü ve ses kuralları

- **Ölçek:** Her katta matkabın yanında dev görünen bir şey olsun: ekranı geçen bir kaburga, yarısı görünen bir gemi, duvarın ardından geçen solucan gölgesi.
- **Ölü siyah olmasın:** Kazılmamış yer bugün düz siyah. Uzakta çok soluk parıltılar, yavaş toz ve ara sıra bir çift göz görünsün.
- **Işık duygu taşısın:** Durak ve şehir sıcak, aşağıdaki taraf soğuk mavi. Başka hiçbir şey bu maviyi kullanmasın.
- **Sessizlik kullanılsın:** Büyük anlardan önce bir iki saniye bütün sesler kesilsin.
- **Yazı gözü kapatmasın:** Kazıda bilgi kutusu ekranın ortasına geliyor. Bir satıra insin ve üst çubuğun altına taşınsın.
- **Dönüş ödülü:** Vinçle çıkarken kamera, büyüyen şehri aşağıdan yukarı göstersin.

## Önce verilecek karar

**Hikâye tek olsun.** Öneri: Eski "mesajı sen gönderdin" hikâyesi kalksın, aşağıdaki madenciler kalsın. Uçuşta duyulan sinyal de aşağıdan geliyor olsun; uydu yıldızlara değil, yere dönük çıksın.

**Kapı silmesin.** Yeni gezegen, ana şehre maden yollayan bir koloni olarak açılsın.

**Code komutu**
> Kapı'dan geçince binaları, madeni ve şehri sıfırlamayı kaldır. Kapı yeni gezegeni ana şehre bağlı koloni olarak açsın; oyuncu ikisi arasında gidip gelebilsin. Eski kayıtları göç ettir. Sonra "mesajı gönderen sensin" anlamına gelen metinleri bul ve bana liste olarak göster, ben onaylamadan değiştirme.

## Sıra

1. Yük Zinciri ve Son Nefes
2. Aşağıdaki
3. İlk 60 saniye
4. Kapı ve hikâye kararı
5. Kayıp Madenciler
6. Seçimin geri dönsün
7. Kaçış

Her adımdan sonra dur ve oyna. Yeni şey seni bir iniş daha yapmaya itmiyorsa bir sonrakine geçme, önce onu düzelt.
