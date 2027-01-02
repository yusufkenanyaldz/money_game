// Mektuplar: dünyanın gri yerlerinden gelen siparişler. Kurallar ve yazılar burada, çizim yok, testte koşar. Görüntü postasahne.js, panel oyun.js
// Kullanıcı kuralları: müşteri dışarıdandır, bizim hayvanlardan biri değildir; süre, kaçırma, ceza yok; her ürünün malzemesi topraktan gelir
export const URUN = [{ k: 'ekmek', ad: 'Ekmek', un: 10 }, { k: 'kurabiye', ad: 'Kurabiye', un: 2 }];
export const PISME = 20, ARA = 45; // PISME: fırında kalma (sn). ARA: bir paketten sonra yeni mektubun gelişi (sn)
// müşteriler: p pul resmi (pul.js), y yolladığı yer
export const MUS = [
  { ad: 'Karınca', y: 'Yuva', p: 'karinca' }, { ad: 'Kırkayak', y: 'Bahçe', p: 'kirkayak' }, { ad: 'Ahtapot', y: 'Derin su', p: 'ahtapot' }, { ad: 'Zürafa', y: 'Savan', p: 'zurafa' },
  { ad: 'Tembel hayvan', y: 'Yağmur ormanı', p: 'tembel' }, { ad: 'Köstebek', y: 'Yeraltı', p: 'kostebek' }, { ad: 'Flamingo', y: 'Tuz gölü', p: 'flamingo' }, { ad: 'Kirpi', y: 'Çalılık', p: 'kirpi' },
  { ad: 'Deve', y: 'Çöl', p: 'deve' }, { ad: 'Kunduz', y: 'Nehir', p: 'kunduz' }, { ad: 'Mors', y: 'Kuzey kıyısı', p: 'mors' }, { ad: 'Koala', y: 'Okaliptüs ormanı', p: 'koala' }, { ad: 'Yengeç', y: 'Kumsal', p: 'yengec' }, { ad: 'Papağan', y: 'Tropik ada', p: 'papagan' }];
// m müşteri, u ürün, n kaç tane, un: istediği un başkaysa, y mektup, t teşekkürü. İlk ikisi hep bu sırayla gelir
export const MEK = [
  { m: 0, u: 0, n: 2, y: 'Gece bir pencere yandı, buradan gördük. Orada biri mi var? Varsa iki ekmek yollar mısın? Kırk bin kişiyiz ama az yeriz.', t: 'Ekmeğin rengi varmış! Yuvada herkes sıraya girdi, bakmak için.' },
  { m: 1, u: 1, n: 40, y: 'Kırk kurabiye. Her ayağıma bir tane. Paylaşmam.', t: 'Kırkını da taktım. Yürüyemiyorum ama çok mutluyum.' },
  { m: 2, u: 0, n: 8, y: 'Sekiz ekmek. Hepsini aynı anda tutacağım, kimse sırasını beklemesin.', t: 'Sekiz ekmek, sekiz kol. Hayatımda ilk kez hesap tuttu.' },
  { m: 4, u: 1, n: 1, y: 'Bir kurabiye. Acelesi yok. Gerçekten yok. Bu mektubu geçen yaz yazmaya başladım.', t: 'Geldi mi? Ne güzel. Haftaya bakarım.' },
  { m: 3, u: 0, n: 1, un: 50, y: 'Bir tane çok uzun ekmek. Boğazımdan inene kadar tadı bitmesin.', t: 'Sabah yuttum, tadı akşam geldi. Tam istediğim gibi.' },
  { m: 5, u: 0, n: 3, y: 'Üç ekmek. Rengini göremem ama kokusunu bulurum. Kabuğu çıtırdasın ki yolu şaşırmayayım.', t: 'Çıtırtıyı takip ettim. Mutfak komşununmuş ama ekmek benim.' },
  { m: 6, u: 1, n: 20, y: 'Yirmi kurabiye, turuncu tarafından. Rengim yediğimden gelir, burada yıllardır gri geziyorum.', t: 'Sol kanadım pembeleşti! Sağ için tekrar yazacağım.' },
  { m: 7, u: 0, n: 2, y: 'Doğum günüm. Geçen sene balonluydu, iyi geçmedi. Bu sene ekmek kesiyoruz, iki tane.', t: 'Kimse patlamadı. En güzel doğum günümdü.' },
  { m: 8, u: 0, n: 6, y: 'Altı ekmek. Üçünü şimdi yer, üçünü hörgücüme saklarım. Yol uzun, kum gri.', t: 'Hörgücüm ekmek kokuyor. Kervan arkamdan ayrılmıyor.' },
  { m: 9, u: 1, n: 24, y: 'İki düzine kurabiye, kenarları düzgün olsun. Yemeyeceğim, barajda bir delik var.', t: 'Baraj tuttu. İki tanesini denetim için yedim.' },
  { m: 10, u: 0, n: 5, y: 'Beş ekmek, dilimlemeyin. Dişlerim var, gururum da var.', t: 'Dişimi taktım, tek hamlede ayırdım. Martılar alkışladı.' },
  { m: 11, u: 1, n: 6, y: 'Altı kurabiye. Günde yirmi saat uyurum, kalan dört saatte atıştırmalık gerekiyor.', t: 'Birini uykumda yemişim. Rüyam tarçınlıydı.' },
  { m: 12, u: 1, n: 10, y: 'On kurabiye. Kapıya düz gelmesin, yandan gelsin. Nedenini sorma.', t: 'Yandan geldi, yandan yedim. Sonunda beni anlayan biri.' },
  { m: 13, u: 0, n: 3, y: 'Üç ekmek! Üç ekmek! Üç ekmek dedim! Bir de kurabiye diyecektim ama cümle başladı bir kere.', t: 'Teşekkürler! Teşekkürler! Komşular artık bunu da biliyor.' },
  { m: 0, u: 1, n: 5, y: 'Beş kurabiye, kırıntısı bol olsun. Taşıması bize ait, kaldıramadığımızı yuvarlarız.', t: 'Biri yokuşta kaçtı. Üç gün kovaladık, destan oldu.' },
  { m: 1, u: 0, n: 4, y: 'Dört ekmek. Bu sefer takmak için değil, misafir geliyor. Onun yüz ayağı var, çok yer kaplıyor.', t: 'Misafir ayakkabılarını çıkarana kadar ekmek bayatladı. Yine de güzeldi.' },
  { m: 2, u: 1, n: 32, y: 'Otuz iki kurabiye. Çocuklara sekizer tane, kavga çıkmasın. Dört çocuk, otuz iki kol, bir ben.', t: 'Kavga çıkmadı. Mürekkep çıktı ama konumuz o değil.' },
  { m: 3, u: 1, n: 12, y: 'Bir düzine kurabiye, yüksek rafa konsun. Başka kimsenin uzanamadığı şeyleri seviyorum.', t: 'Rafa koydum. Yerini unuttum, yüksekte bir yerde.' },
  { m: 4, u: 0, n: 1, y: 'Merhaba. Kurabiye gelmiş. Şimdi de bir ekmek. Yine acelesi yok, leylek dinlensin.', t: 'Leylekle arkadaş olduk. O uyandı, ben hâlâ başlıyorum.' },
  { m: 5, u: 1, n: 15, y: 'On beş kurabiye. Tünelin duvarına dizip yolu bulacağım. Yemem, söz. Bir ikisini belki.', t: 'Yolu bulamadım ama karnım doydu. Yeni yol da güzelmiş.' },
  { m: 6, u: 0, n: 4, y: 'Dört ekmek. Tek ayak üstünde yenecek, devrilmeyen cinsten olsun.', t: 'Devrilmedi. Ben devrildim ama zarifçe.' },
  { m: 7, u: 1, n: 9, y: 'Dokuz kurabiye. Üstüme takıp pazara götüreceğim, en iyi sepet benim.', t: 'Yolda herkes bir tane çekti. Yine de gülümsediler.' },
  { m: 8, u: 1, n: 30, y: 'Otuz kurabiye. Kum gibi dağılmasın. Kumdan yeterince var, inan.', t: 'Dağılmadı. Çölde ilk kez gıcırdamayan bir şey yedik.' },
  { m: 9, u: 0, n: 7, y: 'Yedi ekmek, sert olsun. Tahta kemirmekten bıktım, dişlerime tatil veriyorum.', t: 'Dişlerim tatilden memnun. Dönmek istemiyorlar.' },
  { m: 10, u: 1, n: 18, y: 'On sekiz kurabiye. Buz gri, deniz gri, ben gri. Masada bir renk olsun istedim.', t: 'Masaya koyduk, kimse yemeye kıyamadı. Sonra ben kıydım.' },
  { m: 11, u: 0, n: 2, y: 'İki ekmek. Yastık büyüklüğünde olsun. Birini yiyeceğim.', t: 'Hangisini yediğimi hatırlamıyorum, yatak biraz sert.' },
  { m: 12, u: 0, n: 4, y: 'Dört ekmek. Martılar duymasın, kutunun üstüne "taş" yazın.', t: 'Martılar inanmadı ama geç kaldılar.' },
  { m: 13, u: 1, n: 16, y: 'On altı kurabiye! Renkli mi? Renkliyse adını bana da öğret, burada bütün kelimeler gri kaldı.', t: 'Turuncu! Turuncu! Turuncu! Bütün ada öğrendi.' }];
export const unu = q => q.un || q.n * URUN[q.u].un, odulu = q => 15 + Math.round(unu(q) * .7), sinir = P => P.n < 1 ? 1 : P.n < 3 ? 2 : 3;
export const istek = q => q.n === 1 ? `Bir ${q.un ? 'uzun ' : ''}${URUN[q.u].ad.toLocaleLowerCase('tr')}` : `${q.n} ${URUN[q.u].ad.toLocaleLowerCase('tr')}`;
const tam = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v) || 0)));
// kayıt. L: kapıdaki mektuplar { k: MEK'teki yeri, h: 0 bekler 1 fırında 2 pişti, t: pişeceği an (ms) }, n: yollanan paket, g: müşteriye göre kaç paket, e: bu turda gelenler, b: yeni mektubun en erken anı (ms)
export function postaOku(u, simdi = Date.now()) { u = u && typeof u === 'object' ? u : {}; const L = [], g = {}; let fir = 0;
  for (const q of Array.isArray(u.L) ? u.L : []) { const k = Math.floor(Number(q?.k)); if (!(k >= 0 && k < MEK.length) || L.length >= 3 || L.some(a => a.k === k)) continue; let h = tam(q.h, 0, 2); if (h === 1 && fir++) h = 0; L.push({ k, h, t: h === 1 ? Math.min(Number(q.t) || 0, simdi + PISME * 1000) : 0 }); } // telefonun saati geri alındıysa fırın takılmasın
  for (const k in (u.g && typeof u.g === 'object' ? u.g : {})) if (MUS[k]) g[+k] = tam(u.g[k], 0, 1e6);
  return { L, n: tam(u.n, 0, 1e6), g, e: (Array.isArray(u.e) ? u.e : []).filter(k => Number.isInteger(k) && MEK[k]), b: Math.min(Number(u.b) || 0, simdi + ARA * 1000) }; }
// yeni mektup: ilk ikisi sabit, sonra bu turda gelmemişlerden; kapıda aynı müşteriden iki mektup durmaz
export function sonraki(P, rnd = Math.random) { const var_ = k => P.L.some(q => q.k === k || MEK[q.k].m === MEK[k].m); for (const k of [0, 1]) if (!P.e.includes(k)) return var_(k) ? -1 : k;
  const sn = MEK[P.e.at(-1)]?.m; let L = MEK.map((_, k) => k).filter(k => !P.e.includes(k) && !var_(k)); if (!L.length) { P.e = [0, 1]; L = MEK.map((_, k) => k).filter(k => k > 1 && !var_(k)); }
  L = L.filter(k => !L.some(a => a < k && MEK[a].m === MEK[k].m)); // bir müşterinin mektupları yazıldığı sırayla gelir
  const yeni = L.filter(k => !P.g[MEK[k].m]); if (yeni.length) L = yeni; /* önce hiç yazmamış olanlar */ const bas = L.filter(k => MEK[k].m !== sn); if (bas.length) L = bas; /* az önce yazan hemen yazmaz */ return L[Math.floor(rnd() * L.length)] ?? -1; }
export const gelir = (P, simdi) => P.L.length < sinir(P) && simdi >= P.b;
export function gel(P, simdi, rnd) { const k = sonraki(P, rnd); if (k < 0) return null; const q = { k, h: 0, t: 0 }; P.L.push(q); P.e.push(k); P.b = simdi + ARA * 1000; return q; }
export const firinda = P => P.L.find(q => q.h === 1) || null;
// pişir: harcanan unu döndürür, 0 olmadı
export function pisir(P, i, un, simdi) { const q = P.L[i]; if (!q || q.h || firinda(P)) return 0; const f = unu(MEK[q.k]); if (un < f) return 0; q.h = 1; q.t = simdi + PISME * 1000; return f; }
export function bak(P, simdi) { const q = firinda(P); if (!q || simdi < q.t) return null; q.h = 2; q.t = 0; return q; }
export function yolla(P, i, simdi) { const q = P.L[i]; if (!q || q.h !== 2) return null; const m = MEK[q.k], ilk = !P.g[m.m]; P.L.splice(i, 1); P.n++; P.g[m.m] = (P.g[m.m] || 0) + 1; P.b = Math.min(P.b, simdi + 12000); return { m, boya: odulu(m), ilk }; }
export function iade(P, i, simdi) { const q = P.L[i]; if (!q || q.h || MEK[q.k] === MEK[0] || q.k === 1) return false; P.L.splice(i, 1); P.b = Math.max(P.b, simdi + 10000); return true; } // ilk iki mektup geri yollanmaz, oyuncuya ürünü onlar öğretir
export const pulSay = P => MUS.filter((_, i) => P.g[i]).length;
