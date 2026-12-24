# Mars Kolonisi: Uzun Soluklu Geliştirme İçin Araştırma ve Yol Haritası (Claude Code'a verilecek)

Oyunun asıl sorunu içerik azlığı değil, **ilk 45 dakikadan sonra yeni karar kalmaması**. Bu yüzden en yüksek getiriyi dört şey sağlar: (1) her yeni gezegene yeni bir kural, (2) biriken buzu ve titanyumu yakan anlamlı kaynak giderleri, (3) durakların kısa oynanışa dönüşmesi, (4) gerçek Mars biliminden türetilmiş hafif bir koloni katmanı. Bunlara geçmeden önce kaynak düzeni, kayıt güvenliği ve denge botu kurulmalı (Aşama 0).

## TL;DR
- **Ne yapılmalı:** Prestiji "aynı oyun, büyük sayılar" olmaktan çıkarıp "yeni gezegen = yeni kural + yeni durak oynanışı + yeni hikâye bölümü" yapısına çevirin. Buz ve titanyum fazlasını Sabatier/elektroliz yakıtı, radyasyon kalkanı ve koloni yaşamı gibi giderlerle tüketin. Hedef, yapay bekletme olmadan 15-20 saatlik içerik.
- **Önce ne gelmeli:** Aşama 0'da tek HTML'i Vite + TypeScript + vite-plugin-singlefile ile modüllere bölün. Çoklu dokunma hatasını Pointer Events `pointerId` ile düzeltin. Sürümlü kayıt göçü ve dışa aktarma kodu ekleyin, başsız denge botunu CI'a bağlayın. WebKit'in "Tracking Prevention in WebKit" sayfasına göre Safari, Ana Ekran'a eklenmemiş sitelerde localStorage dahil tüm betik depolamasını 7 gün etkileşim olmazsa siliyor; WebKit'in Mart 2020 duyurusuna göre bu süre takvim günüyle değil, "7 günlük Safari kullanımı" ile sayılıyor. Bu yüzden dışa aktarma kodu bir lüks değil, zorunluluk.
- **Ne yapılmamalı:** Günlük giriş ödülü, FOMO, reklam ya da enerji/bekleme duvarı eklemeyin. WebGPU'ya geçmeyin. Koloniyi "her şey azalıyor, sürekli yönet" türünde bir hayatta kalma oyununa çevirmeyin. Bina yerleştirme gibi dikey tek parmak kimliğini bozacak büyük sistemleri en sona bırakın.

---

## 1. Yönetici Özeti

### En yüksek etkili 7 değişiklik
| # | Değişiklik | Neden (kanıt / çıkarım) |
|---|---|---|
| 1 | **Gezegen kuralları:** her prestijde bir yeni kural (düşük yerçekimi, toz fırtınası, radyasyon, buz katmanı vb.) | Bot ölçümü: 2. ve 3. gezegen 31-49 dk sürüyor ve hiç yeni içerik getirmiyor. Pecorella "The Math of Idle Games, Part III" yazısında büyük sayıların tek başına yeniliğinin "büyük ölçüde tükendiğini" yazıyor ve tasarımcıya eğlencenin nerede olduğunu sormasını öneriyor: "yeni özelliklerin açılması mı?" |
| 2 | **Kaynak giderleri (sink)** | Kapı'ya varıldığında 2.000-14.000 buz ve 18.000-24.000 titanyum harcanmadan duruyor. Kaynağın değer taşıması için gider gerekiyor. Gerçek ISRU zinciri (buz → su → H₂+O₂; CO₂+4H₂ → CH₄+2H₂O) buzun nasıl harcanacağını doğal biçimde veriyor. [ntrs.nasa.gov](https://ntrs.nasa.gov/api/citations/20120001775/downloads/20120001775.pdf) |
| 3 | **Durak oynanışı** (her durağa 30-60 sn'lik bir mini görev) | Duraklar şu an yalnızca geçiliyor. Dome Keeper'ın yapımcısı, sistemlerin birbirini beslemesi gerektiğini ve "sırf kazmak için kazma" yapısını sevmediğini söylüyor. [gamedeveloper](https://www.gamedeveloper.com/business/how-dome-keeper-focuses-on-systems-that-feed-into-one-another) |
| 4 | **Matkap ve roket uzmanlaşması** (birbirini dışlayan 2-3 dal) | 20-45. dakikalarda yalnız sayı artıyor. Seçim yoksa strateji de yok. FTL'de her gemi düzeni farklı bir oynanışa (gizlenme, çıkarma, drone) odaklanıyor. [Wikipedia](https://en.wikipedia.org/wiki/FTL:_Faster_Than_Light) |
| 5 | **Hafif koloni katmanı:** Enerji, Hava, Moral + 6-10 adlı kolonist + olay kartları | Oyunun "koloni" vaadi şu an yalnızca çevrimdışı üretimden ibaret. Olay kartları FTL tarzında 2-3 seçenekli ve kısa olmalı. |
| 6 | **Parça parça hikâye** ("her tur sayılır") | Supergiant yaratıcı yönetmeni Greg Kasavin, Tom's Guide'a ekibin baştan beri mottosunun "every run counts" olduğunu ve Hades'in hiçbir zaman ilerlemeyi siliyormuş gibi hissettirmemesini istediklerini söylüyor. Bu ilke sizin prestij döngünüze birebir uyuyor. |
| 7 | **Aşama 0 altyapısı:** modüler kaynak, kayıt göçü ve dışa aktarma, denge botu, çoklu dokunma düzeltmesi | Bunlar olmadan Claude Code'un büyük değişiklikleri güvenle yapması mümkün değil. Anthropic'in "Best practices for Claude Code" sayfası, Claude'un kendi işini doğrulayabildiğinde "çok daha iyi" çalıştığını yazıyor ve ona bir doğrulama yolu vermeyi öneriyor. |

### Yapılmaması gerekenler
- Günlük görev zorunluluğu, seri (streak) cezası, zamanlı teklif, reklam izleyerek hızlandırma.
- Enerji/oksijen değerlerinin sürekli düşüp oyuncuyu cezalandırması. Koloni kaynakları **çarpan ve kilit** olarak çalışmalı, ölüm sayacı olarak değil.
- Three.js WebGPURenderer'a geçiş. API her sürümde değişiyor ve oyununuz düşük poligonlu; kazancı yok. [threejsresources](https://threejsresources.com/state-of-threejs)
- Bina yerleştirme sistemi (en azından Aşama 7'den önce). Dikey ekranda, tek parmakla ve 3B kamerayla dokunma hassasiyeti sorunları çıkarır.
- Markalı karakterler ya da başka oyunlardan metin ve varlık kopyalamak.

### Öneriye karşı en güçlü itirazlar ve riskler
1. **"Oyun zaten güzel, genişletme onu bozar."** Risk gerçek. Sakin ve gizemli ton fazla sistemle kaybolabilir. Önlem: her aşama tek başına oynanabilir bir sürüm olsun ve oyuncuya yeni bir şey öğretme süresi aşama başına 60 saniyeyi geçmesin.
2. **Tek dosya, büyüyen kod ve ajan bağlamı.** 750 KB'lık tek dosya Claude Code'un bağlam penceresini hızla doldurur. Anthropic'in "Best practices for Claude Code" sayfasına göre bağlam penceresi "hızla doluyor ve doldukça performans düşüyor". Modülerleşme bu yüzden ilk iş.
3. **Denge kayması.** Her yeni sistem ekonomiyi bozar. Botla ölçülmeyen hiçbir sayı değişikliği birleştirilmemeli.
4. **Kapsam şişmesi.** 15-20 saat hedefi, tek geliştirici ve ajan için büyük bir hedef. Aşama 4 sonunda (yaklaşık 8-10 saatlik içerik) durup "yeterince iyi mi?" diye sorun.

---

## 2. Kaynak Kalitesi ve Okuma Notu
- **[Bulgu]** ile işaretli cümleler bu araştırmada okunan kaynaklara dayanıyor: NASA/JPL/ESA, hakemli makaleler, Anthropic belgeleri, MDN/W3C, WebKit, Game Developer/GDC.
- **[Öneri]** ve **[Çıkarım]** işaretli cümleler benim tasarım yorumum. Tablolardaki **tüm sayılar başlangıç önerisidir** ve botla ayarlanmalıdır.
- Karşılaştırma tablosundaki oyunların bir kısmı için (Motherload, SteamWorld Dig, Wall World, Mr. Mine, Deep Rock Galactic, Surviving Mars, Terraforming Mars, Per Aspera, KSP, Spaceflight Simulator, Learn to Fly, Jetpack Joyride, Kittens Game, Universal Paperclips, A Dark Room) bu araştırmada birincil geliştirici kaynağı okunamadı. O satırlar genel tür bilgisine dayanıyor ve "doğrulanmadı" olarak işaretli.
- Three.js sürüm bilgisi ikincil kaynaklardan geliyor (Kasım 2026 itibarıyla r187 "son sürüm" olarak yazılmış). [utsubo](https://www.utsubo.com/blog/threejs-2026-what-changed) [utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide) Oyununuzda r188 olması, aylık sürüm takvimiyle tutarlı. Kesin sürümü GitHub releases sayfasından kontrol edin.

---

## 3. Karşılaştırma Tablosu

| Oyun | Oyuncuyu tutan somut sistem | Mars Kolonisi'ne uyarlama | Alınmaması gereken | Kaynak durumu |
|---|---|---|---|---|
| Dome Keeper | Kazı ve savunma fazları birbirini besliyor; savaş, kazının "vitrini" [gamedeveloper](https://www.gamedeveloper.com/business/how-dome-keeper-focuses-on-systems-that-feed-into-one-another) | Uçuş ve duraklar kazının vitrini olsun: kazılan maden durakta doğrudan işe yarasın | Zaman baskılı canavar dalgaları (sakin tonu bozar) | [Bulgu] Game Developer röportajı (Habermann) |
| FTL | Kısa metin olayları, 2-3 seçenek, gemi düzenine göre farklı oynanış | Olay kartları; roket gövdesi seçimi | Kalıcı ölüm sertliği | [Bulgu] GDC 2013 postmortem; FTL yazarı Tom Jubert'in olay tasarımı konuşması [gdcvault](https://gdcvault.com/play/1018034/Designing-Without-a-Pitch-FTL) [subsetgames](https://subsetgames.com/forum/viewtopic.php?t=23374) |
| Hades | "Her tur sayılır": tur sonu hikâye ilerler, çok kanallı kalıcı ilerleme [tomsguide](https://www.tomsguide.com/features/hades-exclusive-interview-supergiant) | Her Kapı geçişi ve her başarısız uçuş bir diyalog/kayıt açsın | Seslendirme ve devasa metin hacmi | [Bulgu] Kasavin röportajları (Tom's Guide, VICE, GameDaily) |
| Egg, Inc. | Turdan bağımsız prestij formülü, 2 saatlik çevrimdışı sınır [kongregate](https://www.kongregate.com/en/pages/the-math-of-idle-games-part-iii) | Koloni deposu zaten 60-180 dk; prestij para birimini "bu turdaki kazanç" üzerinden hesaplayın | Mikro ödeme ve reklam ödülleri | [Bulgu] Pecorella, Part III |
| Cookie Clicker / AdVenture Capitalist | Prestij birimi, ömür boyu kazancın kök fonksiyonu (küp ve kare kök) [kongregate](https://www.kongregate.com/en/pages/the-math-of-idle-games-part-iii) | Prestij biriminin formülü için referans | Sonsuz sayı şişmesi | [Bulgu] Pecorella, Part III |
| Burrito Bison / fırlatma oyunları | "Git, yükselt, tekrar fırlat" merdiveni [kongregate](https://www.kongregate.com/en/pages/the-math-of-idle-games-part-iii) | Uçuşunuz zaten bu yapıda; her fırlatma yeni bir mesafe rekoru göstersin | Tek tuşla sonsuz tekrar | [Bulgu] Pecorella bu türü prestij merdivenine benzetiyor |
| Motherload / SteamWorld Dig | Derinlik = keşif; yakıt/kargo sınırı yüzeye dönme kararı doğurur | Kazıda "dön ya da devam et" kararı (kargo dolu iken pil riski) | Uzun geri dönüş yürüyüşü | Doğrulanmadı (tür bilgisi) |
| Wall World / Mr. Mine | Kazı + yavaş artan otomasyon katmanları | Otomatik matkap dronu (çevrimdışı derin katman) | Sınırsız bekleme sayaçları | Doğrulanmadı |
| Deep Rock Galactic (+Survivor) | Görev çeşitliliği, ikincil hedefler | Kazıda isteğe bağlı ikincil hedef (ör. "3 fosil çıkar") | Çok oyunculu bağımlılık | Doğrulanmadı |
| Surviving Mars / Per Aspera / Terraforming Mars | Kaynak zincirleri, olay ve kriz anları, kalıcı dünya dönüşümü | Görsel terraform (her gezegende zemin rengi ve gökyüzü değişimi kazanılsın) | Mikro yönetim, karmaşık lojistik | Doğrulanmadı |
| KSP / Spaceflight Simulator | Roket tasarımının fiziksel sonucu | 3 parçalı roket seçimi (gövde, motor, kademe) | Tam fizik ve yörünge mekaniği | Doğrulanmadı |
| Learn to Fly | Her uçuş sonrası mesafe karşılaştırması | Uçuş sonunda "önceki en iyi" çizgisi | — | Doğrulanmadı |
| Jetpack Joyride | Kısa tur, görev üçlüleri | Aynı anda 3 görev göstermek | Rastgele ödül kutuları | Doğrulanmadı |
| Kittens Game / Universal Paperclips / A Dark Room | Arayüzün kendisinin açılması; sırlı anlatı | Ekranın parça parça açılması, sinyal metinlerinin bozuk başlayıp netleşmesi | Uzun idle bekleme | Doğrulanmadı |

---

## 4. Uzun Ömürlü İlerleme: Matematik ve İçerik Bütçesi

### 4.1 Bulgular
- **[Bulgu]** Pecorella'ya göre prestij iki iş görür: "merdiven tırmanma" hissi yaratır ve büyümeyi yönetilebilir sayılara geri çeker. Prestij birimi ya ömür boyu ya da yalnızca bu tur kazancına göre hesaplanır. Realm Grinder'da kazancın karekökü kullanılıyor; birimi ikiye katlamak için önceki turun 4 katı kazanmak gerekiyor. Cookie Clicker'da küp kök kullanılıyor, 8 kat gerekiyor. Egg, Inc.'te formül Δp = (c_R/10⁶)^0,14, yani üs kabaca 1/7; ikiye katlamak 128 kat kazanç istiyor. Bu tasarım, 2 saatlik çevrimdışı sınırı olan bir oyunda zamana bağımlılığı azaltıyor.
- **[Bulgu]** Pecorella'nın genel dersi: ilerleme "inişli çıkışlı" olmalı, yani hızlı ve yavaş bölümler sırayla gelmeli. Ayrıca modeller oyuncuyu kesin olarak öngöremez, yalnızca kaba bir his verir. [kongregate](https://www.kongregate.com/en/pages/the-math-of-idle-games-part-iii)

### 4.2 Mevcut formülün sorunu [Çıkarım]
Şu an maden 1,5ⁿ, maliyet 1,35ⁿ ve itiş +%6·n artıyor. Gelir maliyetten hızlı büyüdüğü için her gezegen biraz daha kısa ve **aynı** oluyor. Botun ölçtüğü 31-49 dakikalık tekrar bunun sonucu.

### 4.3 Önerilen ekonomi [Öneri]
- **Prestij birimi "Sinyal Parçası" (SP):** `ΔSP = floor( (bu turda Kapı'ya taşınan toplam maden değeri / 10⁴)^0,4 ) + gezegen kuralı bonusu`. Turdan bağımsız olduğu için oyuncu aynı gezegeni tekrar oynayarak da ilerleyebilir.
- SP ile **Kalıcı Araştırma Ağacı** açılır (Bölüm 5.6). Ağaç, çarpan değil **yeni araç ve seçenek** verir.
- Gezegen zorluğu çarpanı yerine **kural** verilir; sayı çarpanı (1,35ⁿ) yalnızca hafifçe kalır (1,15ⁿ).
- **Yumuşak tavan:** tek bir yükseltmenin seviyesi 8'i geçince maliyet çarpanı 2,1'den 2,6'ya çıkar. Böylece oyuncu uzmanlaşmaya yönlenir.

### 4.4 İçerik bütçesi (yapay bekletmesiz 15-20 saat) [Öneri]
| Blok | Süre hedefi | Yeni içerik |
|---|---|---|
| Gezegen 1 (Mars, öğretici) | 45-60 dk | Mevcut oyun + koloni temel + 1. uzmanlaşma seçimi |
| Gezegen 2-4 | 1,5-2 saat × 3 | Her biri 1 kural, 1 yeni durak oynanışı, 1 olay destesi, 1 hikâye bölümü |
| Gezegen 5-7 | 2-2,5 saat × 3 | Kural birleşimleri, ikinci uzmanlaşma katmanı, kolonist hikâyeleri |
| Gezegen 8 (Kaynak/Final) | 1,5 saat | Hikâye kapanışı, tüm kuralların kısa tekrarı |
| Sonrası (isteğe bağlı) | Sınırsız | "Meydan okuma gezegenleri" (tohumlu, rastgele kural birleşimleri) |
| **Toplam** | **~15-20 saat** | |

Kural: **Bot hiçbir 8 dakikalık pencerede "yeni karar yok" durumuna düşmemeli.** (Tanım: yeni yükseltme dalı, yeni olay, yeni durak ya da yeni hikâye parçası.)

---

## 5. Kimliği Koruyan Genişletme Tasarımı
Korunacak kimlik: kaz → kur → fırlat döngüsü, sakin ama gizemli ton, tek parmak, dikey ekran, dış varlık yok.

### 5.1 Gezegen kuralları [Öneri; bilim bağlantıları Bölüm 7'de]
| # | Gezegen (kurgusal ad) | Yeni kural | Mekanik etki | Açılma |
|---|---|---|---|---|
| 1 | Mars | Temel kurallar + **mevsimlik toz** | Her 3. uçuşta kısa toz: güneş enerjisi −%50 | Başlangıç |
| 2 | Kırağı | **Sığ buz tabakası** | İlk 0-60 m buz bol, derinde buz yok; buz eritmek enerji ister | 1. Kapı |
| 3 | Demir Ova | **Küresel fırtına** | Gezegende bir kez, 3 tur sürer: güneş −%90, nükleer/RTG binası değer kazanır | 2. Kapı |
| 4 | Çatlak | **Depremler** (InSight esinli) | Kazıda periyodik sarsıntı; kaya düşer ve yeni mağara açar (risk + fırsat) | 3. Kapı |
| 5 | Mağara Dünyası | **Lav tüpleri** | Kazıda büyük boşluklar; koloni burada radyasyonsuz genişler | 4. Kapı |
| 6 | Çıplak Kaya | **Yüksek radyasyon** | Yüzey binaları Moral kaybeder; regolit kalkanı (titanyum + kaya) zorunlu | 5. Kapı |
| 7 | Hafif Ay | **Düşük yerçekimi** | Roket çok kolay kalkar ama kontrol "kaygan"; matkap yavaş iner | 6. Kapı |
| 8 | Kaynak | **Hepsinden birer parça** + hikâye finali | Seçilmiş 3 kural | 7. Kapı |

### 5.2 Durak oynanışları (30-60 sn, tek parmak) [Öneri]
| Durak | Oynanış | Ödül | Bilim dokusu |
|---|---|---|---|
| Uzay sınırı | Atmosfer çıkış açısını parmakla tutturmak | Yakıt geri kazanımı | — |
| Eski uydu | Hurdaya yanaşıp parçaları kaydırarak sökmek | Kalıntı parçası | — |
| Phobos | Çok düşük yerçekimi: "zıplayarak" 3 numune topla | Phobos regoliti (araştırma) | Phobos 27×22×18 km, kaçış hızı ~11 m/s [Wikipedia](https://en.wikipedia.org/wiki/Phobos_%28moon%29) [sciencesensei](https://sciencesensei.com/on-this-day-in-space-aug-17-1877-asaph-hall-discovers-the-martian-moon-phobos/) |
| Deimos | Uzaktan sinyal anteni hizalama (yavaş yörünge) | Hikâye kaydı | Deimos 15×12×11 km, yörünge ~30,3 saat [universeandplanets](https://universeandplanets.com/moons/deimos) [science.nasa.gov](https://science.nasa.gov/?p=107741) |
| Asteroit kuşağı | **Seyrek** alan: sensörle tek bir hedef asteroit bul, yanaş, kaz | Nadir maden | Ortalama aralık ~1 milyon km [starwalk](https://starwalk.space/en/news/asteroid-belt-facts) |
| Jüpiter | Radyasyon kuşağında zamanlı geçiş: kalkan enerjisini aç-kapa | Büyük SP bonusu | Juno'nun titanyum kasası radyasyonu 800 kat azaltıyor [jpl.nasa.gov](https://www.jpl.nasa.gov/news/nasas-juno-spacecraft-to-risk-jupiters-fireworks-for-science/) |
| Kapı | Sinyal bulmacası (3 sembolü doğru sıraya kaydır) | Prestij + hikâye | — |

Not: Bütün duraklar **atlanabilir** olmalı (otomatik yap, ödülün %50'si). Böylece tekrar turlarında oyuncu sıkılmaz.

### 5.3 Matkap uzmanlaşması (Laboratuvar 3 ve 6'da seçim) [Öneri]
| Dal | Etki | Bedel | Açılma |
|---|---|---|---|
| Sondaj (Derin) | İniş hızı +%30, sert kayayı deler | Yönlendirme −%20 | Lab 3 |
| Avcı (Geniş) | Toplama yarıçapı +%50, madenler mıknatısla çekilir | Pil −%15 | Lab 3 |
| Bilim | Kalıntı ve fosil görünür, numune toplama | Maden geliri −%10 | Lab 3 |
| (2. katman) Termal | Lav ve buzdan enerji kazanır | Matkap ısınır, soğuma molası | Lab 6 |
| (2. katman) Sismik | Depremleri önceden gösterir, mağara bulur | — | Lab 6 |
Seçim gezegen başına sıfırlanır; Araştırma Ağacı ile bir dal kalıcı açık tutulabilir.

### 5.4 Roket tasarımı (3 yuva) [Öneri]
| Yuva | Seçenekler | Etki |
|---|---|---|
| Gövde | Hafif / Zırhlı / Kargo | Hız, darbe dayanımı, durak ödülü |
| Motor | Kimyasal (CH₄/O₂) / İyon / Hibrit | Kimyasal: güçlü ama yakıt ister (buz giderinin ana kanalı); İyon: yavaş, sürekli |
| Kademe | 2 kademe / 3 kademe | Zamanlama oyununu zorlaştırır, menzili artırır |

### 5.5 Koloni sistemi (boğmadan) [Öneri]
İlke: **3 gösterge + adlı insanlar + olaylar.** Hiçbir gösterge oyuncu yokken sıfıra düşüp ceza vermez.
| Gösterge | Kaynağı | Gider | Etkisi |
|---|---|---|---|
| Enerji | Güneş paneli (toz fırtınasında düşer), RTG, termal | Bina başına sabit | Yetersizse çevrimdışı üretim yavaşlar (durmaz) |
| Hava/Su | Buz → elektroliz; MOXIE tipi CO₂ ayrıştırıcı | Nüfus başına | Nüfus tavanını belirler |
| Moral | Sera, ortak alan, olay seçimleri, radyasyon kalkanı | Radyasyon, yalnızlık olayları | Üretim çarpanı ×0,8-×1,2 |

- **Nüfus:** 2 kişiyle başlar, en çok 12 kişi. Her kolonistin adı, mesleği (jeolog, pilot, botanikçi, mühendis, doktor, iletişimci) ve tek cümlelik bir merakı var. Kolonist ölmez, yalnızca "yorgun" ya da "ilhamlı" olur.
- **Kaynak giderleri (ana amaç):**
  - Yakıt Rafinerisi: 100 buz + enerji → 1 CH₄/O₂ birimi (roketin Kimyasal motoru ve turbo bunu harcar).
  - Regolit Kalkanı: bina başına 500-5.000 titanyum.
  - Sera: buz + enerji → Moral.
  - Kolonist alımı: titanyum + hava kapasitesi.
- **Olay kartları (FTL tarzı, 2-3 seçenek, 1 ekran):**

| Olay | Tetik | Seçenekler (örnek) |
|---|---|---|
| Toz fırtınası yaklaşıyor | Mevsim | Panelleri kapat (enerji −, hasar yok) / Açık bırak (risk) / Jeolog dışarı çıksın (numune +, Moral −) |
| Perklorat uyarısı | Serada ilk hasat | Su ile yıka (buz −200) / Bekle (Moral −) |
| Sarsıntı | Kazı sonrası | Mağarayı araştır (yeni kazı bölgesi) / Güçlendir (titanyum −) |
| Güneş patlaması | Rastgele, nadir | Herkes kalkanlı modüle (üretim −1 tur) / Devam (Moral −−) |
| Bozuk sinyal parçası | Durak sonrası | İletişimci çözsün (hikâye +) / Arşivle |
| Fırlatma penceresi | Her ~26 "koloni günü" | Erken fırlat (ödül −) / Pencereyi bekle (bonus) |

### 5.6 Kalıcı Araştırma Ağacı (SP ile) [Öneri]
| Düğüm | Etki | Maliyet (SP) | Koşul |
|---|---|---|---|
| Sabatier Reaktörü | Yakıt Rafinerisi açılır | 3 | 1. Kapı |
| Toz Tahmini | Fırtınalar 1 tur önce görünür | 4 | Gezegen 3'e varmak |
| Uzmanlık Hafızası | 1 matkap dalı kalıcı açık | 6 | 2 dal denemiş olmak |
| Sismograf | Deprem kuralında mağaralar işaretli | 5 | Gezegen 4 |
| Tüp Mimarisi | Lav tüpünde koloni yuvası +4 | 8 | Gezegen 5 |
| Regolit Kalıpları | Kalkan maliyeti −%40 | 8 | Gezegen 6 |
| Sinyal Çözücü | Hikâye kayıtları için ipucu | 2 | Her zaman |

### 5.7 Hikâye bölümleri [Öneri]
Yapı: "Gelecekteki koloni sinyal gönderiyor" fikri, her gezegende **bir bölüm** halinde açılır. Her bölüm 4-6 parçadan oluşur: durak kayıtları, olay seçimleri, kolonist sözleri. Sinyal metni ilk gezegende %70 bozuk başlar ve her bölümde netleşir (A Dark Room / Paperclips tarzı "arayüzün açılması"). Hades'teki gibi **başarısız uçuş ve dönüşler de** yeni bir satır açar ("her tur sayılır"). [inlander](https://www.inlander.com/culture/hades-writer-greg-kasavin-on-how-he-made-video-game-deaths-drive-a-feel-good-story-22725237) [GameSpot](https://www.gamespot.com/articles/hades-writer-explains-script-philosophy-after-player-discovers-incredible-detail/1100-6482650/)
| Bölüm | Başlık | Ana sır | Açan olay |
|---|---|---|---|
| 1 | İlk Yankı | Sinyal Mars'tan geliyor ama "gelecek tarihli" | 1. Kapı |
| 2 | Buzdaki Ses | Buzda donmuş bir kayıt cihazı | Kırağı kazısı 60 m |
| 3 | Kara Gökyüzü | Fırtınada koloniyi kurtaran ses: kendi kolonistinizin sesi | Küresel fırtına |
| 4 | Çatlak | Depremler bir yapı tarafından üretiliyor olabilir | 3 mağara |
| 5 | Tüpler | Lav tüpünde terk edilmiş bir yuva: sizin tasarımınız | Tüp Mimarisi |
| 6 | Kalkan | Gelecekteki koloni radyasyon yüzünden mesaj gönderiyor | Jüpiter geçişi |
| 7 | Hafiflik | Kapı'nın zaman döngüsü olduğu anlaşılır | 6. Kapı |
| 8 | Kaynak | Mesajı **siz** gönderirsiniz; final seçimi | Final |

---

## 6. Etik Elde Tutma ve Kısa Oturum
- **[Bulgu]** Kasavin VICE'a Hades'te tekrar tekrar girmeyi körükleyen hiçbir sistem olmadığını, yani günlük giriş bonusu bulunmadığını söylüyor; GameDaily'ye göre hikâyede birkaç doğal "durma noktası" da bırakılmış.
- **[Bulgu]** Egg, Inc. çevrimdışı kazancı 2 saatle sınırlıyor; Pecorella prestij formülünün bu sınırı dengelemek için seçildiğini düşünüyor. [kongregate](https://www.kongregate.com/en/pages/the-math-of-idle-games-part-iii)
- **[Öneri]** Geri dönme isteği şu şekilde kurulsun:
  - Koloni deposu dolduğunda (60-180 dk) **yalnızca isteğe bağlı** bir bildirim gelsin. PWA'da da varsayılan kapalı olsun.
  - Dönüşte 1 ekranlık "Koloni Günlüğü" gösterilsin: ne üretildi, hangi olay bekliyor.
  - Bir oturum 3-7 dakikalık bir döngüye sığsın: 1 kazı + 1 yükseltme + 1 uçuş.
  - Duraklat/turdan çık her zaman açık olsun. Kazı ya da uçuş yarıda bırakılırsa toplanan madenin %50'si korunsun.
- **İlk 5 dakika [Öneri]:**
  - Metinsiz öğretim: parmak ikonu ile 3 sn'lik gösterim.
  - İlk kazı 20 sn.
  - İlk 3 dakikada 10'dan fazla yükseltme açılıyor; bunu 4-5'e indirin ve geri kalanı 10-20. dakikalara yayın. Böylece 20-45. dakika boşluğu da kısmen kapanır.

---

## 7. Mars Bilimi Tablosu (gerçek + kaynak + mekanik)
| Konu | Doğrulanmış bilgi [Bulgu] | Kaynak | Mekanik önerisi [Öneri] |
|---|---|---|---|
| MOXIE (O₂ üretimi) | 16 çalıştırmada toplam 122 g O₂; en iyi 12 g/saat (hedefin iki katı), saflık ≥%98; son çalıştırma 7 Ağustos 2023'te 9,8 g [nasa](https://www.nasa.gov/missions/mars-2020-perseverance/perseverance-rover/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/) | NASA | "Hava Ayrıştırıcı" binası: küçük, yavaş, sürekli; erken oyunun hava kaynağı |
| Sabatier / ISRU | CO₂ + 4H₂ → CH₄ + 2H₂O; su elektroliziyle birlikte O₂ ve CH₄ yakıt üretir; NASA tırmanış aracı için 7,0 t metan + 22,7 t oksijen [rascal.nianet.org](https://rascal.nianet.org/wp-content/uploads/2020/07/An-ISRU-Propellant-Production-System-to-Fully-Fuel-a-Mars-Ascent-Vehicle.pdf) [ntrs.nasa.gov](https://ntrs.nasa.gov/api/citations/20120001775/downloads/20120001775.pdf) | NASA NTRS raporları | Buz giderinin ana kanalı: Yakıt Rafinerisi |
| Yer altı buzu | SWIM haritaları orta enlemlerde 0-1 m ve 1-5 m derinlikte buz olasılığını gösteriyor; en yüksek değerler ~40° enlemin kutba yakın tarafında [iopscience.iop.org](https://iopscience.iop.org/article/10.3847/PSJ/ad9b24) [pubs.usgs.gov](https://pubs.usgs.gov/publication/70257663) | NASA / PSI / USGS, Nature Astronomy [swim.psi.edu](https://swim.psi.edu/) [nature](https://www.nature.com/articles/s41550-020-01290-z) | Kırağı gezegeni: buz sığda; Mars'ta buz derinliği enleme göre değişsin |
| Küresel toz fırtınası | Ortalama her 3 Mars yılında bir (~5 Dünya yılı), aylarca sürer; 2018 fırtınası Opportunity'nin sonunu getirdi [onlinelibrary.wiley.com](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2019JE006106) | JGR Planets (Gillespie 2020), Smithsonian | Gezegen 3 kuralı; güneş −%90 |
| Panel tozlanması | Sojourner gün başına güneş çıkışının ~%0,25'ini kaybetti; toz şeytanları panelleri temizledi [airandspace.si.edu](https://airandspace.si.edu/air-and-space-quarterly/spring-2022/attack-martian-dust-storms) | Smithsonian Air & Space | Paneller yavaş tozlansın; nadir "toz şeytanı" olayı temizlesin |
| Radyasyon | Yüzeyde ortalama 0,67 mSv/gün GCR; yolculukta 1,8 mSv/gün; 500 gün yüzey + gidiş-dönüş ≈ 1 Sv [sciencedaily](https://www.sciencedaily.com/releases/2013/12/131209181133.htm) [swri](https://www.swri.org/newsroom/press-releases/swri-scientists-publish-first-radiation-measurements-the-surface-of-mars) | Hassler ve ark., Science 2013 (SwRI) | Uçuş süresi ve yüzey binaları Moral'i etkilesin; kalkan = titanyum gideri |
| Lav tüpleri / mağaralar | Arsia Mons'ta 100-225 m çaplı, en az 68-130 m derinlikte olası mağara tavan delikleri [jpl.nasa.gov](https://www.jpl.nasa.gov/images/pia09929-seven-possible-cave-skylights-on-mars/) [onlinelibrary.wiley.com](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2007GL030709) | JPL PIA09929; Cushing ve ark. 2007 (GRL) | Gezegen 5: dev boşluklar, korunaklı koloni yuvası |
| Perklorat | Phoenix toprağında kütlece %0,4-0,6 perklorat; tiroid için toksik [NBC News](https://www.nbcnews.com/news/all/toxic-hazards-await-astronauts-who-explore-mars-flna6c10316133) [science.sciencemag.org](https://science.sciencemag.org/content/325/5936/64?sid=53ebe85f-bace-41ac-ac83-78ba96425b8f) | Hecht ve ark., Science 2009; NASA HRP sunumu | Sera ilk hasat olayı: yıkama = buz gideri |
| Depremler | InSight 1.319 deprem kaydetti; en büyüğü M4,7 (4 Mayıs 2022), tektonik kökenli [devdiscourse](https://www.devdiscourse.com/article/science-environment/2654311-scientists-surprised-by-source-of-largest-quake-detected-on-mars) [theepochtimes](https://www.theepochtimes.com/science/scientists-surprised-by-source-of-largest-quake-detected-on-mars-5512635) | NASA JPL | Gezegen 4 kuralı: sarsıntı → mağara açar |
| Sol ve yerçekimi | Sol (güneş günü) ≈ 24 sa 39 dk 35 sn (dönme 24 sa 37 dk); yerçekimi 3,71 m/s² ≈ Dünya'nın %38'i [esa](https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Facts_about_Mars) [Wikipedia](https://en.wikipedia.org/wiki/Mars_sol) | NASA NSSDC, ESA | Gün/gece döngüsü güneş enerjisini gerçekten etkilesin |
| Fırlatma penceresi | Yaklaşık her 26 ayda bir (sinodik dönem 779,94 gün) [gsfc.nasa.gov](https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html) [jpl.nasa.gov](https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/) | JPL, NASA NSSDC | "Pencere" olayı: beklemek bonus verir (zorunlu değil) |
| Güneş ışınımı | Mars'ta 586 W/m², Dünya'da 1.361 W/m² (oran 0,431) [gsfc.nasa.gov](https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html) | NASA NSSDC | Güneş paneli verimi Dünya referansının ~%43'ü |
| Phobos | 7 sa 39 dk'da bir tur atar (Mars'ın dönüşünden hızlı); yüzyılda ~1,8 m yaklaşıyor; ~50 milyon yılda çarpacak ya da parçalanacak [science.nasa.gov](https://science.nasa.gov/mars/facts/) [science.nasa.gov](https://science.nasa.gov/mars/moons/facts/) [science.nasa.gov](https://science.nasa.gov/resource/phobos-in-orbit-around-mars/) | NASA Science | Phobos durağı: hızlı yörünge, zamanlama oyunu; hikâye satırı |
| Deimos | 15×12×11 km; ~30 saatte bir tur [esa](https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Facts_about_Mars) [science.nasa.gov](https://science.nasa.gov/?p=107741) | NASA, ESA | Yavaş, sakin anten durağı |
| Asteroit kuşağı | Ortalama aralık ~1 milyon km; dokuz uzay aracı sorunsuz geçti [skyatnightmagazine](https://www.skyatnightmagazine.com/space-missions/spaceship-flying-through-asteroid-belt) | Astronomy.com, Smithsonian | **Yoğun kaya yağmuru yanlış**; "seyrek alanda hedef bulma" oynanışı |
| Jüpiter | Güneş dışında NASA'nın araç gönderdiği en yoğun radyasyon ortamı; Juno'nun titanyum kasası maruziyeti 800 kat azaltıyor [jpl.nasa.gov](https://www.jpl.nasa.gov/news/juno-armored-up-to-go-to-jupiter/) [jpl.nasa.gov](https://www.jpl.nasa.gov/news/nasas-juno-spacecraft-to-risk-jupiters-fireworks-for-science/) | NASA JPL | Kalkan zamanlama durağı |

**Oyundaki bilimsel yanlışlar ve düzeltme önerileri:**
1. **Asteroit kuşağı kaya yağmuru:** Gerçekte kuşak neredeyse boş. [astronomy](https://www.astronomy.com/science/how-do-spacecraft-safely-navigate-the-asteroid-belt/) Kurgu olarak tutulabilir, ama yükleme ekranında bir "gerçek bilgi" notu ve seyreklik oynanışı daha özgün olur.
2. **Kazıda lav:** Mars'ta yüzeye yakın etkin lav gözlenmedi. InSight bölgesinde Cerberus Fossae'nin "son birkaç milyon yılda lav akıntısı görmüş olabileceği" belirtiliyor [Bulgu, JPL]. [jpl.nasa.gov](https://www.jpl.nasa.gov/edu/resources/teachable-moment/how-insight-revealed-the-heart-of-mars/) [Öneri] "Lav" yerine "sıcak magma cebi / jeotermal bölge" deyin ya da yalnızca Çatlak gezegeninde kullanın.
3. **Gün/gece yalnız görsel:** Gerçekte güneş enerjisi geceleri sıfır. Mekanik etki ekleyin.
4. **Buz her derinlikte:** Gerçekte buz sığda ve orta enlemlerde. Derinde azalan buz daha doğru. [pubs.usgs.gov](https://pubs.usgs.gov/publication/70257663)
5. **Tek durak cümleleri:** Phobos'un içe doğru spirali ve Deimos'un yavaşlığı gibi gerçek bilgiler hikâye satırlarına eklenebilir.

---

## 8. Oyun Hissi, Kontrol ve Erişilebilirlik
- **Çoklu dokunma hatası (Aşama 0) [Bulgu, MDN/W3C]:**
  - Her `PointerEvent`'in benzersiz bir `pointerId`'si var. [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
  - `setPointerCapture(pointerId)` sonraki olayları o öğeye yönlendiriyor; yakalama `pointerup` ya da `pointercancel` geldiğinde otomatik bırakılıyor. [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture)
  - `touch-action: none` tarayıcının kaydırma/yakınlaştırma davranışını kapatıyor; tarayıcı hareketi pan/zoom olarak yorumlarsa `pointercancel` gönderiyor. [vpn.yonyou.com](https://vpn.yonyou.com/prx/000/https/developer.mozilla.org/en-US/docs/Web/API/Pointer_events) [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
  - [Öneri] Çözüm şu: yönlendirmeyi yalnızca ilk `pointerId`'ye bağlayın (`steerId`). Dinamit/Turbo düğmesi kendi `pointerId`'sini yakalasın ve `stopPropagation` çağırsın. `pointerup/cancel` olayında yalnızca eşleşen kimliği bırakın. Playwright'ta iki parmaklı test yazın.
- **Titreşim [Bulgu]:** `navigator.vibrate` iOS Safari'de hiçbir sürümde desteklenmiyor (caniuse). Android Chromium'da çalışıyor; Firefox 129 ile desteği bıraktı. [caniuse](https://caniuse.com/mdn-api_navigator_vibrate) [il](https://il.ly/blog/vibrate-mobile-phone-web-vibration-api) [testmuai](https://www.testmuai.com/learning-hub/vibration-api-browser-support/) [Öneri] Titreşim yalnız "ek" olsun; aynı bilgi ses ve görselle de verilsin; özellik yoksa ayar gizlensin. [github](https://github.com/auremoo/moose-race/issues/8) [math.kilowatto.com](https://math.kilowatto.com/en/research/mc-42-audio-haptics-game-feel/)
- **Juice [Öneri]:**
  - Maden toplamada 80 ms ölçek "pop" efekti.
  - Kamera sarsıntısı yalnız büyük olaylarda ve "azaltılmış hareket" açıkken kapalı.
  - Kademe ayırmada 100 ms yavaşlatma.
  - Prosedürel müzik: gezegen başına bir gam ve tempo; derinlik arttıkça filtre kapanır. Mevcut WebAudio sentezi üzerine kurulur.
- **Erişilebilirlik [Öneri; Game Accessibility Guidelines ve Xbox Accessibility Guidelines bu araştırmada ayrıntılı okunmadı, temel ilkeler]:**
  - Renk körlüğü için madenler biçimle de ayrılsın (Demir küp, Buz altıgen, Titanyum çubuk, Kristal yıldız).
  - `prefers-reduced-motion` desteği.
  - Metin boyutu ayarı (%100 / %125 / %150).
  - Tek elle oynama: tüm düğmeler alt yarıda.
  - Oyun hızı %75 seçeneği.
  - Ses için ayrı efekt ve müzik kaydırıcıları.

---

## 9. Teknik Mimari (2026)
| Konu | Bulgu | Öneri |
|---|---|---|
| Three.js | [Bulgu] WebGPURenderer, WebGPU yoksa otomatik olarak WebGL 2'ye düşüyor; ancak r181'den beri neredeyse her sürüm WebGPU/TSL katmanında değişiklik yaptı. Kaynaklar sürümü sabitlemeyi öneriyor. [threejsresources](https://threejsresources.com/state-of-threejs) [threejsresources](https://threejsresources.com/webgpu/browser-support) | WebGLRenderer'da kalın, r188'e sabitleyin. Kayalar ve madenler için `InstancedMesh` kullanın. Hedef: mobilde sahne başına ≤100 draw call ve 60 fps; ısınmaya karşı 30 fps "pil modu" ekleyin. [Çıkarım: bütçeler deneyim kuralıdır, ölçerek doğrulayın] |
| Tek HTML + modüler kaynak | [Bulgu] vite-plugin-singlefile tüm JS ve CSS'i `dist/index.html` içine gömüyor ve tek dosya üretiyor [npmjs](https://www.npmjs.com/package/vite-plugin-singlefile) [app.unpkg.com](https://app.unpkg.com/vite-plugin-singlefile@2.0.0/files/README.md) | `src/` altında TypeScript modülleri; derleme çıktısı yine tek HTML |
| Veri odaklı içerik | — | `src/data/*.ts`: gezegenler, binalar, olaylar, hikâye, görevler tablolar halinde; kod yalnızca yorumlasın |
| Zaman adımı ve RNG | — | Sabit 1/60 sn mantık adımı + birikimli çizim; tohumlu PRNG (ör. 32 bit), botun tekrarlanabilir olması için şart |
| Kayıt | [Bulgu] WebKit'in "Tracking Prevention in WebKit" sayfasına göre Safari, 7 gün etkileşim olmayan sitenin tüm betik depolamasını (localStorage, IndexedDB) siliyor; WebKit'in Mart 2020 duyurusu bu süreyi "7 günlük Safari kullanımı" olarak sayıyor. Ana Ekran web uygulamaları bu kuraldan muaf. `navigator.storage.persist()` Safari'de sezgisel olarak veriliyor ve Ana Ekran uygulamaları kayırılıyor. | localStorage yeterli (kayıt küçük). `{v: 3, ...}` sürüm alanı ve `migrations[v]` zinciri ekleyin. Base64 "kayıt kodu" ile dışa/içe aktarma, ayrıca .json indirme. Safari sekmesinde "Ana Ekrana ekle" ipucu gösterin. |
| PWA | [Bulgu] Safari 26 ile Ana Ekran'a eklenen her site varsayılan olarak web uygulaması gibi açılıyor (ikincil kaynak) [progressivewebapps](https://progressivewebapps.com/blog/pwa-myths-debunked-12-misconceptions-checked/) | İki çıktı: `index.html` (tek dosya, itch.io) + `pwa/` (manifest + service worker). Service worker ayrı bir dosya gerektirir [Çıkarım]. |
| Test | — | Vitest: ekonomi ve kayıt göçü birim testleri. Playwright: başsız denge botu (`#test` kancası genişletilir) + ekran görüntüsü karşılaştırma + iki parmak testi |
| Yayın | Doğrulanmadı | itch.io HTML5 (tek dosya uygun); Android için Capacitor ya da TWA, ancak Aşama 8 sonrası |

---

## 10. Aşamalı Yol Haritası
Her aşama tek başına oynanabilir bir sürümdür. "Kabul" ölçütleri botla ölçülür.

**Aşama 0: Temel (yeni içerik yok)**
- Amaç: güvenli geliştirme zemini.
- Kapsam:
  - Vite + TS + vite-plugin-singlefile.
  - Modüller: `core/loop`, `core/rng`, `save/`, `scenes/base|dig|flight`, `data/`, `audio/`, `ui/`.
  - Çoklu dokunma düzeltmesi.
  - Kayıt v1→v2 göçü ve dışa/içe aktarma.
  - Duraklat menüsü.
  - Başsız bot ve metrik raporu.
- Kapsam dışı: oynanış değişikliği.
- Kabul:
  - Derlenmiş tek HTML, mevcut oyunla botta ±%5 aynı süre ve görev sonuçlarını veriyor.
  - Eski kayıt yükleniyor.
  - İki parmak testi geçiyor.
  - Dosya boyutu ≤ 800 KB.
- Riskler: davranış kayması (önce "altın" bot çıktısı alın).
- Bağımlılık: yok.

**Aşama 1: Ekonomi ve giderler**
- Kapsam: Yakıt Rafinerisi (Sabatier), Regolit Kalkanı, CH₄/O₂ yakıt birimi; yükseltme açılışının yayılması; yumuşak tavan.
- Kabul:
  - Kapı'da harcanmamış buz < bir sonraki büyük yükseltme maliyetinin 2 katı.
  - İlk 3 dk'da ≤ 5 yükseltme.
  - Hiçbir 8 dk penceresinde yeni karar sıfır değil.
- Etkilenen modüller: `data/buildings`, `economy`, `ui/upgrades`.
- Risk: oyunun yavaş hissettirmesi (Gezegen 1 süresini ≤ 60 dk tutun).

**Aşama 2: Koloni katmanı**
- Kapsam: Enerji/Hava/Moral, 6 kolonist, Koloni Günlüğü, 12 olay kartı, gün/gece enerjisi.
- Kapsam dışı: bina yerleştirme.
- Kabul:
  - Bot her gezegende ≥ 6 olay görüyor.
  - Hiçbir gösterge oyuncu yokken çöküş yaratmıyor (24 saatlik çevrimdışı simülasyon testi).

**Aşama 3: Durak oynanışları**
- Kapsam: 7 mini oynanış + atla seçeneği.
- Kabul:
  - Her durak 30-60 sn.
  - Atlama ödülü %50.
  - Bot başarı oranı orta beceride %60-85.

**Aşama 4: Uzmanlaşma**
- Kapsam: matkap dalları (Lab 3), roket 3 yuva.
- Kabul:
  - 3 farklı yapıyla oynayan botların gezegen süreleri birbirinin ±%20'si içinde (tek baskın strateji yok).

**Aşama 5: Prestij yenileme + Gezegen 2-4 kuralları + Araştırma Ağacı**
- Kabul:
  - Gezegen 2-4 her biri 1,5-2 saat.
  - Her birinde ≥ 1 yeni mekanik.
  - SP formülü bot verisiyle ayarlandı.

**Aşama 6: Hikâye sistemi**
- Kapsam: bölümler 1-4, bozuk metin netleşmesi, başarısız turdan satır açma.
- Kabul:
  - Her gezegende ≥ 4 yeni hikâye parçası.
  - Metinler `data/story.ts` içinde ve test tüm anahtarların kullanıldığını doğruluyor.

**Aşama 7: Gezegen 5-8 + final**
- Kabul:
  - Toplam süre (orta bot) 15-20 saat.
  - Final açılıyor.

**Aşama 8: Cila, erişilebilirlik, PWA, yayın**
- Kapsam: ayarlar menüsü, renk körlüğü biçimleri, azaltılmış hareket, titreşim (Android), PWA, itch.io paketi.
- Kabul:
  - Orta seviye bir Android cihazda 10 dk boyunca ≥ 50 fps.
  - Lighthouse PWA kontrolleri geçiyor.

---

## 11. Denge Hedefleri ve Bot Metrikleri
| Metrik | Hedef |
|---|---|
| Gezegen 1 süresi (orta bot) | 45-60 dk |
| Gezegen 2-8 süresi | 1,5-2,5 saat |
| Toplam | 15-20 saat |
| "Yeni karar yok" en uzun pencere | ≤ 8 dk |
| İlk 3 dakikadaki yükseltme sayısı | 4-5 |
| Kapı'da kullanılmayan kaynak / sonraki büyük maliyet | < 2,0 |
| Yapılar arası süre farkı | ±%20 |
| Durak süresi | 30-60 sn |
| Olay sıklığı | 6-10 / gezegen |
| Becerili ve becerisiz bot süre oranı | ≤ 1,6 |
| Kalıntı/görev tamamlama (ilk gezegen) | %60-80 (şu an %90+ fazla kolay) |
Bot çıktısı `reports/balance-<tarih>.json`; her PR'da önceki raporla fark tablosu üretilsin.

---

## 12. Claude Code ile Çalışma Yöntemi
- **[Bulgu, Anthropic belgeleri]** Anthropic'in "Best practices for Claude Code" sayfasına göre uygulamaların çoğu tek bir kısıta dayanıyor: bağlam penceresi "hızla doluyor ve doldukça performans düşüyor". Resmi öneriler şunlar:
  - Claude'a işini doğrulayacak bir yol verin (test, derleme, ekran görüntüsü). [dev](https://dev.to/abdullah_almania_be4b69d4/claude-code-best-practices-from-anthropics-own-docs-2n04)
  - "Keşfet → planla → kodla → commit" sırasını izleyin; plan modu Shift+Tab ile açılır. [dev](https://dev.to/abdullah_almania_be4b69d4/claude-code-best-practices-from-anthropics-own-docs-2n04) [munderdiffl](https://munderdiffl.in/blog/claude-code-best-practices/)
  - CLAUDE.md kısa olsun: Anthropic'in bellek belgesi dosya başına 200 satırın altını hedeflemeyi öneriyor, çünkü uzun dosyalar daha çok bağlam tüketiyor ve talimatlara uyumu azaltıyor; şişkin CLAUDE.md talimatların yok sayılmasına yol açar.
  - İlgisiz görevler arasında `/clear` kullanın. [code.claude.com](https://code.claude.com/docs/en/best-practices?amp=&amp=)
  - Araştırmayı alt ajanlara verin. [munderdiffl](https://munderdiffl.in/blog/claude-code-best-practices/)
  - Hook'lar deterministiktir ve CLAUDE.md'den farklı olarak eylemin gerçekleşmesini garanti eder. [munderdiffl](https://munderdiffl.in/blog/claude-code-best-practices/) [masterprompting](https://masterprompting.net/blog/claude-code-best-practices-claude-md-hooks-subagents-permissions)
  - Skill'ler `.claude/skills/<ad>/SKILL.md` içinde, alt ajanlar `.claude/agents/` içinde durur. [dev](https://dev.to/abdullah_almania_be4b69d4/claude-code-best-practices-from-anthropics-own-docs-2n04)
- **[Öneri]** Oturum düzeni:
  - Her aşama = ayrı bir dal + 3-8 küçük commit.
  - Her oturum tek bir alt görev.
  - Bitince `npm test && npm run bot` çalışsın.
  - Bir `Stop` hook'u testleri çalıştırsın. [pubnub](https://www.pubnub.com/blog/best-practices-for-claude-code-sub-agents/) [fastero](https://fastero.com/blog/claude-code-best-practices)
  - Bir alt ajan "denge analisti" olarak bot raporunu yorumlasın.

### 12.1 CLAUDE.md taslağı (yapıştırmaya hazır)
```markdown
# Mars Kolonisi — Proje Kuralları

## Kimlik (bozma)
- Döngü: Üs → Kazı → Yükseltme → Uçuş → Durak → Kapı (prestij).
- Ton: sakin, gizemli. Türkçe arayüz. Dikey telefon, tek parmak.
- Dış varlık yok: prosedürel geometri, WebAudio sentezi, gömülü font. CDN yok.
- Çıktı: tek dosya dist/index.html (vite-plugin-singlefile). Ayrı PWA çıktısı pwa/.

## Komutlar
- npm run dev | npm run build | npm test (Vitest) | npm run e2e (Playwright)
- npm run bot -- --skill=low|mid|high --planets=3 --seed=42  → reports/*.json

## Mimari
- src/core: sabit adım döngüsü (1/60), tohumlu RNG (Math.random YASAK, core/rng kullan).
- src/data: TÜM içerik tablo olarak (planets, buildings, events, story, missions). Sayı koda gömülmez.
- src/save: kayıt anahtarı "mars-kolonisi-1"; şema sürümü `v`; her değişiklikte migrations[v] ekle + test.
- src/input: Pointer Events; her parmak pointerId ile izlenir; yönlendirme yalnızca steerId.
- Three.js r188 WebGLRenderer, sürüm sabit. WebGPU'ya geçme.

## Çalışma kuralları
- Büyük değişiklikten önce plan modu; planı docs/plans/<aşama>.md'ye yaz.
- Her commit küçük ve tek amaçlı; mesaj Türkçe, "aşamaN: ..." önekli.
- Ekonomi/denge sayısı değiştiyse bot çalıştır, rapor farkını PR açıklamasına koy.
- Kabul ölçütü sağlanmadan aşama "bitti" sayılmaz.
- Metinler data/story.ts ve data/strings.ts'de; telifli metin, markalı karakter yok.
- Erişilebilirlik: yeni renk bilgisi = biçim/simge de; yeni hareket efekti = reducedMotion kontrolü.
- Mobil bütçe: ≤100 draw call, tekrar eden nesne InstancedMesh.

## Yapma
- Günlük ödül, FOMO, reklam, bekleme duvarı.
- navigator.vibrate'i tek geri bildirim kanalı yapma (iOS'ta yok).
- Kayıt şemasını göçsüz değiştirme.
```

### 12.2 Aşama başlangıç komutları (her birini plan modunda yeni oturumda verin)
- **Aşama 0:** "CLAUDE.md'yi oku. Önce mevcut index.html'i değiştirmeden botla 3 tohumda 'altın rapor' üret. Sonra Vite+TypeScript+vite-plugin-singlefile yapısına taşı; modülleri CLAUDE.md'deki mimariye göre ayır. Çoklu dokunma hatasını pointerId/setPointerCapture ile düzelt ve Playwright'ta iki parmak testi yaz. Kayda `v` alanı, göç zinciri ve dışa/içe aktarma kodu ekle. Duraklat menüsü ekle. Kabul: bot sonuçları altın raporla ±%5, eski kayıt yükleniyor, tek HTML ≤800 KB. Önce planı göster."
- **Aşama 1:** "data/buildings'e Yakıt Rafinerisi (buz+enerji→CH₄/O₂), Regolit Kalkanı (titanyum gideri) ekle; kimyasal motor ve turbo yakıt birimi harcasın. İlk 3 dk'daki yükseltmeleri 4-5'e indir, kalanını 10-20. dk'ya yay; seviye 8 sonrası maliyet çarpanı 2,6. Kabul: Kapı'da kullanılmayan kaynak oranı <2, 'yeni karar yok' penceresi ≤8 dk, Gezegen 1 45-60 dk. Bot raporu farkını göster."
- **Aşama 2:** "Koloni katmanı: Enerji/Hava/Moral (çarpan olarak, ceza değil), 6 adlı kolonist, Koloni Günlüğü ekranı, data/events.ts'de 12 FTL tarzı olay kartı (2-3 seçenek). Gün/gece güneş enerjisini etkilesin. 24 saatlik çevrimdışı simülasyon testi yaz. Kabul: gezegen başına ≥6 olay, hiçbir gösterge çöküş yaratmıyor."
- **Aşama 3:** "Rapordaki tabloya göre 7 durak mini oynanışı ekle, her biri tek parmak, 30-60 sn, 'otomatik yap (%50 ödül)' seçeneği. Asteroit kuşağını seyrek hedef bulma olarak yeniden tasarla. Kabul: orta bot başarı %60-85."
- **Aşama 4:** "Laboratuvar 3'te matkap dalı seçimi (Sondaj/Avcı/Bilim) ve roket 3 yuva (Gövde/Motor/Kademe). Bot her yapıyla oynasın. Kabul: yapılar arası gezegen süresi ±%20."
- **Aşama 5:** "Prestiji Sinyal Parçası (ΔSP = floor((taşınan değer/1e4)^0.4)) ve Araştırma Ağacı ile yenile; maliyet çarpanını 1,15ⁿ'e indir. Gezegen 2-4 kurallarını (sığ buz, küresel fırtına, deprem) data/planets.ts'e ekle. Kabul: her gezegen 1,5-2 saat, en az 1 yeni mekanik."
- **Aşama 6:** "Hikâye sistemi: data/story.ts, bölüm 1-4, bozuk metnin netleşmesi, başarısız uçuştan satır açma, kolonist sözleri. Tüm anahtarların kullanıldığını doğrulayan test yaz."
- **Aşama 7:** "Gezegen 5-8 (lav tüpleri, radyasyon, düşük yerçekimi, final) ve bölüm 5-8. Kabul: orta bot toplam 15-20 saat; final açılıyor."
- **Aşama 8:** "Ayarlar (ses kaydırıcıları, metin boyutu, azaltılmış hareket, renk körlüğü biçimleri, oyun hızı %75), Android'de titreşim (özellik yoksa gizli), PWA çıktısı (manifest+service worker, persist() isteği, Safari sekmesinde 'Ana Ekrana ekle' ipucu), itch.io paketi. Kabul: orta Android'de ≥50 fps."

---

## 13. Uyarılar
- Oyun karşılaştırma satırlarının bir kısmı doğrulanmamış tür bilgisine dayanıyor; tasarım ilhamı olarak okuyun, kanıt olarak değil.
- Lav tüplerinin radyasyonu ne kadar azalttığına dair NASA kaynaklı bir sayı bulunamadı. Dünya'daki benzer mağaralarda ölçülen %82'lik düşüş hakemsiz bir ön baskıdan geliyor; oyunda "korunaklı" demek yeterli. [arxiv](https://arxiv.org/pdf/2004.13156)
- Juno kasasının kütlesi NASA sayfalarında 172 kg ve ~200 kg olarak farklı veriliyor; oyunda sayı kullanmayın. [nasa](https://www.nasa.gov/mission_pages/juno/multimedia/pia13260.html) [jpl.nasa.gov](https://www.jpl.nasa.gov/news/nasas-juno-spacecraft-to-risk-jupiters-fireworks-for-science/)
- Three.js sürümü ve Safari'nin PWA davranışı hızlı değişiyor; Aşama 8'den önce yeniden kontrol edin.
- Bütün denge sayıları başlangıç önerisidir; tek doğru kaynak bot raporlarıdır.