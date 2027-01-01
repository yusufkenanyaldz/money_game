# Mağaza metinleri

Sınırlar: ad 30, kısa açıklama 80, uzun açıklama 4000 karakter. Aynı kelimeyi yığmak, "en iyi", "ücretsiz", "1 numara", "indir" gibi sözler yasak. Yalnız oyunda bugün olan şey yazılır. Reklam ya da üyelik eklenince metin ve gizlilik yazısı önce güncellenir.

## Türkçe

**Ad:** Voxanima: Boya ve Canlandır

**Kısa açıklama:** Gri bir hayvanı küp küp boya, gözünü açsın, sonra onunla koş.

**Uzun açıklama:**

Bir gri dev dünyanın bütün rengini aldı. Karşında taş gibi duran bir tilki var. Rengini geri verecek olan sensin.

Bir renk seç, beyaz yanan küplerini bul, boya. Son küp de renklenince tilki gözünü açıyor, silkeleniyor ve sana bakıyor. Ona sen can verdin.

BOYA
Her hayvan üç boyutlu. Parmağınla çevir, yaklaş, aradaki küpü bul. İlk hayvanlar kısa sürer, sonrakilerin küpleri küçülür, renkleri çoğalır. Yarım bırakırsan kaldığın yerden sürer.

KOŞ
Boyadığın hayvanla yola çık. Kütüklerin üstünden atla, dalların altından eğil, yoldaki boyaları topla. Geçtiğin her yer renkleniyor. Her hayvanın kendi becerisi var: tavşan iki kez zıplar, kurbağa kayaların üstünden atlar.

NİŞAN AL
Yolda gri canlılar çıkar karşına. Zaman yavaşlar, yayını gerersin. Vurursan o da renklenir ve yanında koşar. Ama bir karga var ki, o senin rengini çalar.

MACERA
Dört bölge, kırk yol. Orman, su kıyısı, kor ve karlı dağ. Her birinin kendi tehlikesi, sonunda uyuyan bir dev var.

KÖY VE TARLA
Canlandırdıkların köyünde dolaşır. Evleri ve değirmeni boyarsın. Tarlanda çiçek yetiştirir, hayvanını büyütür, ona aile kurarsın.

TAŞLAR
Gri taşları eşleştir, renkleri açılsın, yukarıdaki canlı küp küp tamamlansın. Tilkinin elli seviyesi seni bekliyor.

İnternet olmadan oynanır. Üyelik istemez, senden bilgi toplamaz.

Gri dev uyanmadan önce ilk küpü boya.

## English (diller oyuna girince kullanılacak)

**Name:** Voxanima: Paint to Life

**Short:** Paint a grey animal cube by cube, watch it open its eyes, then run with it.

## Ekran resimleri
1 yarım tilki, 2 gözünü açtı, 3 koşu, 4 karga, 5 yay, 6 devin sırtı, 7 köy, 8 taşlar. Yeniden çekmek: `node arac/resim.cjs <ham> boya|ev|kos|avci|dev|koy|tas`, `node arac/magaza.cjs <ham>/ust.png`, `node arac/acilis-ad.cjs <ad klasörü> ad` (s51.png, b51.png ham klasöre), `python3 -I arac/magaza.py <ham> <çıktı>`.
Nisan 2027'den sonra katlanan telefon için 3 resim daha istenecek.

## Form cevapları (öneri, kullanıcıyla ekranda doldurulacak)
- Giriş gerekiyor mu: hayır. Reklam: hayır. Uygulama içi satın alma: yok. Kategori: Gündelik. Hedef yaş: 13-15, 16-17, 18+.
- Veri güvenliği: toplanan veri yok, paylaşılan veri yok (kayıt yalnız telefonda; "Sorun bildir"i oyuncu kendi gönderir). Veri toplanmasa da form ve gizlilik bağlantısı zorunlu.
- İçerik derecelendirme: şiddet hafif ve gerçekçi değil (boya oku, kimse ölmez), kan, korku, kumar, küfür yok; oyuncular birbiriyle konuşamaz.
- Gizlilik yazısı: `gizlilik.html`. Herkese açık, başkasının değiştiremediği bir adreste durmalı, PDF olmaz; oyunun içinde de var ("?" penceresinin sonu).
