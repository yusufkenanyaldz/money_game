// Öykü: on iki hayvan, dört diyar. Uyanan hayvan sıradakinin izini gösterir, iz bir macera yolundadır.
export const DIYAR = [
  { ad: 'Orman', h: [0, 4, 5], guc: 'Yolda bulduğun eşyalar yarı yarıya daha uzun sürer' },
  { ad: 'Su kıyısı', h: [1, 2, 10], guc: 'Yolda daha sık kalp çıkar' },
  { ad: 'Kor diyarı', h: [6, 3, 8], guc: 'Koşularda yüzde 10 fazla boya' },
  { ad: 'Karlı dağ', h: [7, 9, 11], guc: 'Her koşuya kalkanla başlarsın' }];
export const SIRA = DIYAR.flatMap(d => d.h), YOLU = { 4: 2, 5: 4, 1: 6, 2: 8, 10: 10, 6: 11, 3: 13, 8: 15, 7: 16, 9: 18, 11: 20 }; // hayvan -> izinin bulunduğu yol
export const IYE = ['Tilkinin', 'Kurbağanın', 'Kaplumbağanın', 'Tavşanın', 'Geyiğin', 'Baykuşun', 'Kaplanın', 'Ayının', 'Ejderhanın', 'Kurdun', 'Filin', 'Penguenin', 'Aslanın'];
export const HIK = {
  0: 'Gri devden sonra dünyada hiç renk kalmadı. Uyanan tek kişi o.',
  4: 'Geyik, devin ormandan geçtiği geceyi hatırlıyor. Boynuzuna konan dostu hâlâ kayıp.',
  5: 'Baykuş her şeyi yukarıdan gördü. Dev, ormandan sonra suya inmiş.',
  1: 'Göl grileşince kurbağanın sesi de kesilmiş. Dipte çok eski bir dostu uyuyor.',
  2: 'Kaplumbağa devi ilk görenlerden. O zamanlar dev gri değilmiş.',
  10: 'Fil, kıyının son renklerini hortumunda saklamış. Kaçanlar Kor diyarına gitmiş.',
  6: 'Kaplan devin önüne tek başına çıkmış. Onu uyarmaya koşan küçük dostu da donmuş.',
  3: 'Tavşan küllerin altındaki sıcaklığı duyuyor. Orada ateşi sönmüş biri uyuyor.',
  8: 'Ejderhanın ateşi bir zamanlar devi de ısıtırmış. Dev şimdi dağda, kışın içinde.',
  7: 'Ayı kış uykusunda donmuş. Geceleri uzaktan bir uluma duyarmış.',
  9: 'Kurt sürüsünü arıyordu, artık bir sürüsü var. Son iz buzun üstünde.',
  11: 'On iki hayvan yeniden bir arada. Gri dev bunu duydu, seni bekliyor.',
  12: 'Mektuplarını leylek taşımıştı, kendisi yürüyerek geldi. Artık şehrin penceresi bir fazla yanıyor.' };
// şehre dışarıdan taşınanlar: izleri yolda değildir, mektuplaşarak gelirler (sehir.js). Devin uyanması bunları beklemez
export const SEHIR = [12], HEPSI = [...SIRA, ...SEHIR];
export const onceki = i => SIRA[SIRA.indexOf(i) - 1] ?? -1, sonraki = i => SIRA[SIRA.indexOf(i) + 1] ?? -1, diyarNo = i => DIYAR.findIndex(d => d.h.includes(i));
