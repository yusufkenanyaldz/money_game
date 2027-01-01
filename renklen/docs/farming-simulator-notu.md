# Farming Simulator notu

1 Ocak 2027, internet aramasıyla toplandı. Köy planı (`koy-plani.md`) için bakıldı.
**Kaynak uyarısı:** oyun oynanmadı, arama özetlerinden okundu. Forum ve mağaza sayfaları tek tek açılamadı. Çıkan sonuçların bir kısmı tanıtım amaçlı, birbirinin kopyası düşük nitelikli siteler; onlar elendi, yalnız oyuncu yorumları, OpenCritic'e giren eleştiriler ve birden çok kaynakta tekrar eden bilgiler alındı. Para rakamları ve ücretler doğrulanamadı.

## Oyunun döngüsü
Seriyi baştan sona aynı zincir taşır: **sür → ek → gübrele → hasat et → taşı → sat.** Her adımın kendi makinesi var, doğru makine takılmadan o adım yapılamıyor.
- Hasat edilen ürün doğrudan paraya dönmüyor: **römorka boşaltılıyor, şehre götürülüyor, orada satılıyor.** Taşıma oyunun yarısı.
- Römorkun ve biçerdöverin **kasası sınırlı**; dolunca boşaltmaya gitmek gerekiyor. Büyük makine almak bu yüzden hızlandırıyor.
- Ürün fiyatı mevsime ve talebe göre oynuyor (eski sürümlerde).
- Erken ya da geç yapılan iş verimi düşürüyor.
- **Yardımcı işçi kiralanabiliyor:** oyuncu bir işi yaparken yapay zekâ ötekini yapıyor, saatlik ücretle.
- 26. sürümde yeni: **sözleşmeler** (her yirmi dört saatte en çok üç iş alınır), **görev basamakları** (şu kadar hasat et, üst üste şu kadar gün kazanç sağla) ve genişletilmiş **üretim zincirleri**.

## Neden seviliyor
Oyuncuların kendi sözleri, tekrar tekrar aynı yere çıkıyor:
- **Dinlendiriyor.** "Gerçekten rahatlatıcı", "aksiyon oyunlarından sonra mola", kimseyi vurmuyorsun.
- **Tekrar huzur veriyor.** Bir kısmı "aynı döngüyü tekrar tekrar yapıyorsun" diye sıkılıyor, bir kısmı tam bunun için oynuyor.
- **Haz belli işlerde yoğunlaşıyor.** "Tahıl hasadı tatmin edici, ama öteki işlerin çoğu değil." Biçerdöveri kurup işletmek "hasat terapisi" deniyor.
- **Gerçek hayatta yapamadığını yapmak.** Makineleri öğrenmek, çiftçiliği öğrenmek.
- **Rekabet yok.** Karşında başka çiftlik yok.

## Neye kızılıyor
- **Uzun vadeli amaç yok:** "rekabet yok, başka çiftlik yok", oyun bir yerden sonra kendini tekrar ediyor.
- **Mobilde sürüş denetimi kötü:** FS23 için oyuncular "denetimler kötü, elverişsiz, iyileştirilmemiş" diyor, hız sabitleme istiyor. Bir yazı da sadeleştirmeyi eleştiriyor: "bilgisayarda beş tuşla yaptığın şey artık tek dokunuş", bu da özgürlüğü azaltıyor.
- **Oyunun içindeki dersler işe yaramıyor:** yeni oyuncuya yolu göstermiyor, oyun kafa karıştırıyor.
- **Kasaba ölü duruyor**, haritalar sıkıcı (26. sürüm eleştirisi).
- **Toprak çok pahalı** (bir kaynağa göre dört dönüm 900.000 dolar).
- **Çiftliği biçimlendiremiyorsun**, eklentilerin çoğu kapalı (mobil/Switch sürümü).
- **Yardımcı işçi aptal:** yalnız düz gidiyor, takılıyor, oyunu dondurabiliyor (eski sürüm şikâyetleri).

## Bize uyanlar
1. **Her makinenin tek işi olması.** Bizim planımızda da traktör sürer, biçerdöver toplar. Tek makineye her işi yükleme.
2. **Taşımanın asıl oyun olması.** Planımızdaki "İş 1 — taşımak" doğru çıktı: Farming Simulator'da da ürünün kendi kendine gitmemesi, taşımanın yarım oyun olması zincirin belkemiği. Bizde varış yeri satış değil **değirmen, fırın, sofra**; yani para yok, hayvanın karnı var. Bu bizim lehimize.
3. **Kasanın dolması.** Turun yarım dakikada bitmesi için yapay bir sınır koymaya gerek yok: **kasa dolunca boşaltmaya gidilir.** Tur kendiliğinden kısalır ve sebebi oyunun içinden gelir.
4. **Üretim zinciri.** Tahıl → değirmen → un → fırın → ekmek bizim planımızın aynısı. 26. sürümde zincirlerin genişletilmesi iyi karşılanmış, mobil yorumunda en çok övülen şey bu.
5. **Yardımcı işçi = bizim süreli otomatiğimiz.** Farming Simulator'ın dersi şu: oyuncu **sıkıcı işi** devrediyor, sevdiği işi kendi yapıyor. Bizim otomatiğimiz de tekrarı almalı, oyuncunun sevdiği anı değil. Bizde üstelik şoför oyuncunun kendi hayvanı ve süreli; kalıcı değil.
6. **Yirmi dört saatte üç sözleşme.** Bizim günlük görevlerimize (`gorev.js`, `S.gun`) ve "köy işi günde iki üç dakika" kuralına birebir oturuyor: günde iki üç köy işi, fazlası değil.
7. **Dinlendirmesi, rekabetsizliği.** Kullanıcının "rekabet yok, sıralama tablosu yok" kararıyla aynı yerde duruyor. Farming Simulator'ın en çok övülen yanı bu, bizim de öyle.
8. **Hazzın belli bir işte yoğunlaşması.** Her adımı işe çevirme. Bizde haz boyamada ve dolu kasayı götürmekte; gübreleme gibi bakılacak bir şeyi olmayan adımlar eklenmemeli.

## Bize uymayanlar (alınmayacak)
1. **Gerçekçilik.** Onların kozu makineyi öğretmek. Bizimki küp hayvan ve boya. Marka, vites, ekipman takma yok.
2. **Para ekonomisi ve pahalı toprak.** Bizde boya ve can suyu var, üçüncü birim gelmez. Toprak "al" denip satın alınmaz, **sürülerek açılır**.
3. **Zamanında yapılmayan işin verimi düşürmesi.** Ceza. Kullanıcının kuralı: ceza gibi duran şey olmaz.
4. **Gübreleme gibi ara adımlar.** Bakacak bir şey vermeyen saf tekrar.
5. **Mevsime göre oynayan fiyat.** Satış yok, fiyat da yok.
6. **Ölü kasaba.** Bizim köyde hayvanlar zaten sokaklarda geziyor (`gez`, `koyplan.js`); bu korunmalı ve traktör gelince artmalı.
7. **Beş tuşluk sürüş.** Mobilde en çok kızılan şey. Bizimki tek parmakla sürülecek; ama "tek dokunuşa indirgenince özgürlük kayboldu" eleştirisi de not: sürüş **yönlendirilebilir** olmalı, kendi giden bir şerit değil.
8. **İşe yaramayan ders.** Bizde karşılama iyi çalışıyor (`karsila.js`, balonlar, parmak). Traktör de oraya bağlanmalı, ayrı bir yazı penceresi açılmamalı.

## Plana geçen üç madde
- **Kasa sınırı** turun doğal uzunluğunu versin (3. madde).
- **Günde iki üç köy işi**, sözleşme gibi; günlük görevlere bağlansın (6. madde).
- **Toprak satın alınmaz, sürülerek açılır** (uymayanlar 2).
