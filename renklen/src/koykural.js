// Köyün kuralları (çizimsiz, node'da da çalışır). Yapı 0-3: macerada kazanılan bölge yapıları, 4: boya kuyusu. Seviyenin sonu yok.
export const KUYU = 4;
export const yFiy = (i, s) => Math.round((i === KUYU ? 100 * 1.5 ** s : [120, 130, 140, 160][i] * 1.45 ** (s - 1)) / 10) * 10; // s. seviyeden sonrakine
const yuz = v => Math.round(v * 100);
export const YF = { // seviyeye göre fayda
  boya: s => .2 + .05 * (s - 1), cubuk: s => Math.min(.92, .5 + .06 * (s - 1)), art: s => .02 * Math.max(0, s - 8), // kule ve kulübe asıl faydası dolunca boya da kazandırır
 
  patlama: s => 2 + .25 * (s - 1), can: s => 1 + Math.min(2, Math.floor((s - 1) / 4)), koru: s => 1.5 + 2 * (1 - Math.exp(-.06 * (s - 1))) };
// L: yapı seviyeleri (0 = yok)
export const faydalar = L => ({ boya: Math.round(((L[0] ? YF.boya(L[0]) : 0) + YF.art(L[1]) + YF.art(L[3])) * 100) / 100, cubuk: L[1] ? YF.cubuk(L[1]) : 0, patlama: L[2] ? YF.patlama(L[2]) : 0, can: L[3] ? YF.can(L[3]) : 0, koru: L[3] ? YF.koru(L[3]) : 1.5 });
const on = v => String(Math.round(v * 100) / 100).replace('.', ',');
export const uret = (s, hy) => s ? Math.round(20 * 1.25 ** (s - 1) * (1 + .1 * hy)) : 0, SAAT = 5, tavan = (s, hy) => uret(s, hy) * SAAT;
const ekB = s => s > 8 ? `, yüzde ${yuz(YF.art(s))} fazla boya` : '';
export const anlat = (i, s, hy = 0) => i === KUYU ? `Saatte ${uret(s, hy)} boya çıkarır, ${tavan(s, hy)} boyada dolar` : [
  () => `Koşularda yüzde ${yuz(YF.boya(s))} fazla boya`, () => `Koşu yüzde ${yuz(YF.cubuk(s))} dolu çubukla başlar${ekB(s)}`,
  () => `Renk patlaması ${on(YF.patlama(s))} saniye uzar`, () => `${YF.can(s)} can fazla, çarpınca ${on(Math.round(YF.koru(s) * 10) / 10)} saniye korunma${ekB(s)}`][i]();
// her seviyede görünüşe eklenen parça
export const EKLER = { 2: 'taş teras', 3: 'fenerler', 4: 'çiçekler', 5: 'bayraklar', 6: 'yanına küçük eşi', 7: 'altın kenar', 8: 'altın tepe', 9: 'ikinci küçük eşi' };
export const ekAd = s => EKLER[s] || (s < 26 ? 'havada dönen bir renk küpü daha' : 'bir küp daha altına döner');
// kuyuda biriken: kb = önceden ayrılan, ku = son sayım zamanı (ms). Saat geri alınırsa birikmez
export const birik = (k, s, hy, simdi) => s ? Math.min(tavan(s, hy), (k.kb || 0) + Math.max(0, simdi - k.ku) / 36e5 * uret(s, hy)) : 0;
// renk ne kadar yayılır: köy büyüdükçe gri çekilir
export const renkYari = (L, hy) => Math.min(75, 7 + hy * 1.6 + L.reduce((t, s) => t + (s ? 3.2 + (s - 1) * .7 : 0), 0));
