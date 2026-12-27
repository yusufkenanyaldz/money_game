// Macera: dört bölge, her bölgede beş yol. Yirminci yoldan sonra da sürer, yollar gittikçe hızlanır.
import { yeniKosu, planla } from './kosu.js';
const TIP = ['var', 'boya', 'kac', 'tek', 'dev'];
const AD = { var: 'Yol açık', boya: 'Boya avı', kac: 'Gri geliyor', tek: 'Tek can', dev: 'Gri dev' };
const bel = new Map(), sureD = i => 22 + i;
export function yol(i) {
  if (bel.has(i)) return bel.get(i);
  const j = i % 5, tip = TIP[j], no = i + 1, g = { i, no, tip, ad: AD[tip], bolge: Math.floor(i / 5) % 4, tohum: 1000 + i * 77, zor: Math.min(2600, i * 62), hedef: Math.min(1100, 340 + i * 26) };
  if (tip === 'tek') g.hedef = Math.round(g.hedef * .8); if (tip === 'kac') g.hedef = Math.round(g.hedef * .95);
  g.hedef = Math.round(g.hedef / 10) * 10;
  if (tip !== 'dev') { const K = yeniKosu({ zip: 9, can: 3, renk: [1, 2, 3] }, g.tohum, g); planla(K, 1e6); g.toplam = K.damla.length; }
  g.boya = tip === 'dev' ? 0 : Math.round(g.toplam * (tip === 'boya' ? .6 : .75) / 5) * 5;
  g.anlat = { var: `${g.hedef} metre sonraki kapıya var.`, boya: `Kapıya varana kadar ${g.boya} boya topla.`, kac: `Arkandan gri geliyor. ${g.hedef} metre kaç, çarparsan yaklaşır.`, tek: `Tek canın var. ${g.hedef} metre hiç çarpma.`, dev: 'Dev önüne kaya atıyor. Boya topladıkça onu renklendir.' }[tip];
  // yıldızlar: 1 bitir, 2 ve 3 ek hedef
  g.yil = [{ var: 'Kapıya var', boya: `${g.boya} boyayla var`, kac: 'Griden kaç', tek: 'Çarpmadan var', dev: 'Devi renklendir' }[tip], tip === 'tek' ? `${Math.round(g.boya * .8 / 5) * 5} boya topla` : i < 5 ? 'En çok bir kez çarp' : 'Hiç çarpma', tip === 'boya' ? `${Math.round(g.toplam * .85 / 5) * 5} boya topla` : tip === 'dev' ? `${sureD(i)} saniyede bitir` : `${g.boya} boya topla`];
  g.yilB = tip === 'tek' ? [Math.round(g.boya * .8 / 5) * 5, g.boya] : [0, tip === 'boya' ? Math.round(g.toplam * .85 / 5) * 5 : g.boya];
  bel.set(i, g); return g;
}
export function yildiz(K) { if (!K.kazandi) return 0; const g = K.g; return 1 | (g.tip === 'tek' ? (K.boya >= g.yilB[0] ? 2 : 0) : K.vurS <= (g.i < 5 ? 1 : 0) ? 2 : 0) | (g.tip === 'dev' ? (K.t <= sureD(g.i) ? 4 : 0) : K.boya >= g.yilB[1] ? 4 : 0); }
export const yilSay = m => (m & 1) + (m >> 1 & 1) + (m >> 2 & 1);
