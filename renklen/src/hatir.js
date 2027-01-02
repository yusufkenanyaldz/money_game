// Yarım kalan hayvanın hatırlatmaları: espri gerçekten boyanmamış yere göre seçilir. [parça kalıbı, metin], sonuncusu her zaman uyar
const M = {
  Tilki: [[/kuy/, 'Kuyruğu hâlâ gri. Tilki onunla hava atacaktı, evden çıkamıyor.'], [/kafa|kulak/, 'Burnu gri, tavuk kokusunu bile alamıyor.'], [/./, 'Bu gidişle tilki kürkçü dükkânına düşecek.']],
  Geyik: [[/kafa/, 'Boynuzları yarım. Karşıdan gelen onu keçi sanıyor.'], [/on|ark/, 'Ayakları boyasız. Ormanda en son o kaçıyor.'], [/./, 'Geyik yarım kaldı, avcılar dedikoduya başladı.']],
  Baykuş: [[/kanat/, 'Baykuş kanatları olmadan ormanda tam bir hedef.'], [/kafa/, 'Gece bekçisinin yüzü yok. Kimse nöbeti devralmıyor.'], [/./, 'Baykuş bütün gece seni bekledi. Zaten uyumuyor ama olsun.']],
  Kurbağa: [[/ark/, 'Bacakları gri. Zıplayamıyor, sinekler tur atıyor.'], [/kafa/, 'Ağzı boyasız, vıraklayamıyor. Göl çok sessiz.'], [/./, 'Kurbağa yarım kaldı, prenses gelirse mahcup olacak.']],
  Kaplumbağa: [[/govde/, 'Kabuğu yarım kaldı. Evsiz sayılır, kira da malum.'], [/on|ark/, 'Ayakları yok. Tavşan bu yarışı uyuyarak kazanır.'], [/./, 'Kaplumbağa acele etmez ama bu kadarı da fazla.']],
  Fil: [[/hort/, 'Fil hortumsuz kaldı, neredeyse susuzluktan ölecek.'], [/kulak/, 'Kulakları gri. Ona seslendik, duymadı.'], [/on|ark/, 'Ayakları yarım. Koca fil parmak ucunda bekliyor.'], [/./, 'Fil unutmaz. Yarım bıraktığını da unutmadı.']],
  Kaplan: [[/govde/, 'Çizgileri eksik. Ormanda ona büyük kedi diyorlar, çok bozuldu.'], [/kafa/, 'Kaplanın dişleri boyasız. Kimse ciddiye almıyor.'], [/./, 'Kaplan yarım kaldı, kükremeyi miyavla idare ediyor.']],
  Tavşan: [[/kulak/, 'Kulakları yarım. Kaplanın geldiğini duymayabilir.'], [/ark/, 'Arka ayakları gri. Kaplumbağa onu geçti.'], [/./, 'Tavşan havucu gördü, rengi olmadığı için gidemedi.']],
  Ejderha: [[/kanat/, 'Ejderhanın kanatları yarım. Uçan sürüngen değil, sürünen sürüngen.'], [/kafa/, 'Ateşi var, rengi yok. Çakmak sanıyorlar.'], [/./, 'Ejderha yarım kaldı, efsanesi de.']],
  Ayı: [[/govde/, 'Ayının postu yarım, kış yaklaşıyor.'], [/on|ark/, 'Pençesi gri. Balıklar ona el sallıyor.'], [/./, 'Ayı kış uykusuna yatacaktı, yarım yarım uyku tutmadı.']],
  Kurt: [[/kafa|kulak/, 'Ağzı hâlâ gri. Dolunay geldi, uluyamıyor.'], [/kuy/, 'Kuyruğu boyasız. Sürü onu en arkaya koydu.'], [/./, 'Yalnız kurt derler ama bu kadar da yalnız bırakılmaz.']],
  Penguen: [[/govde/, 'Penguenin smokini yarım, davete gidemiyor.'], [/ark/, 'Ayakları boyasız. Buzda üşüyor, ayıp oluyor.'], [/./, 'Penguen buzun üstünde tek başına duruyor, yarım.']],
  Aslan: [[/yele/, 'Aslanın yelesi yarım, berberden kaçmış gibi.'], [/kafa/, 'Aslan kükremek istiyor ama ağzı daha gri.'], [/./, 'Aslan kapında bekliyor. Yarısı taşınmış, yarısı gri.']] };
// o: parça -> [boyanacak, kalan]. Sonuç: zaman, başlık, metin. Aralar açılır, gece yok
export function hatirList(ad, o, simdi) { const L = M[ad]; if (!L) return []; const bos = L.map(([k], i) => { let a = 0, b = 0; for (const p in o) if (k.test(p.replace(/^kanat/, 'kanat').replace(/^kuy/, 'kuy')) && !(k.source === 'on|ark' && !/^(on|ark)/.test(p))) { a += o[p][0]; b += o[p][1]; } return [i === L.length - 1 ? .45 : a ? b / a : 0, L[i][1]]; }).filter(q => q[0] > .4).sort((a, b) => b[0] - a[0]);
  return [1, 3, 8, 18].map((g, i) => { const t = new Date(simdi); t.setDate(t.getDate() + g); t.setHours(18, 40, 0, 0); return { t: t.getTime(), b: `${ad} seni bekliyor`, m: bos[i % bos.length][1] }; }); }

// yarım kalan hayvan yoksa tarladaki çiçek: ilk büyüyen, ertesi akşam haber verir. Tek satır, tekrarlamaz
export function cicekHatir(T, simdi) { const L = T.y.filter(Boolean).map(q => q.b + q.s); if (!L.length) return []; const t = new Date(Math.max(simdi, Math.min(...L)) + 3600e3); if (t.getHours() > 18 || t.getHours() === 18 && t.getMinutes() > 40) t.setDate(t.getDate() + 1); t.setHours(18, 40, 0, 0); return [{ t: t.getTime(), b: 'Tarlanda bir çiçek büyüdü', m: 'Hâlâ gri. Boyasını senden bekliyor.' }]; }
