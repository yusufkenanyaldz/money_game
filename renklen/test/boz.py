# Testlerin testi: oyunu geçici kopyada bilerek bozar, testler fark ediyor mu diye bakar. python3 test/boz.py [sıra numaraları]. Oyunun kendisine dokunmaz
import os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); X=tempfile.mkdtemp(prefix='boz')
B=[
('çarpma can götürmez','src/kosu.js','  K.can--; K.vurS++;','  K.vurS++;',['kosu.test.mjs','anlar.cjs']),
('kalp dolu canı da artırır','src/kosu.js','if (K.can < K.enCan) { K.can++;','if (1) { K.can++;',['kosu.test.mjs','anlar.cjs','teknik.cjs a']),
('kalanı göster bedava','src/oyun.js','S.boya -= f; h.ipu =','h.ipu =',['ipucu.cjs a','ipucu.cjs b','ipucu.cjs c']),
('hayvan alınca boya düşmez','src/oyun.js','S.boya -= fiyat(S.sec); ','',['kurallar.cjs']),
('iz sürmeden hayvan açılır','src/oyun.js','function kilit(i) { if (S.acik.includes(i)) return null;','function kilit(i) { if (S.acik.includes(i) || S.boya > fiyat(i)) return S.acik.includes(i) ? null : { tip: "al" };',['kurallar.cjs']),
('son renk bitince göz beklemeden biter','src/oyun.js','if (ilerleme() >= 1) { gozAc(); return; }','if (ilerleme() >= 1) { bitir(); return; }',['oyku.cjs a','oyku.cjs b','can.cjs','oyna.cjs 0']),
('yanlış küp iz bırakmaz','src/oyun.js','if (!h.ben && cur < NH) {','if (0) {',['kurallar.cjs']),
('çevirme ters yöne','src/oyun.js','CH.ya -= dx * hz;','CH.ya += dx * hz;',['his.cjs','oyna.cjs 0','ekran.cjs']),
('koşu boyası cüzdana girmez','src/oyun.js','S.boya += K.boya + ek; if (yeni)','if (yeni)',['kurallar.cjs']),
('macera yolu açılmaz','src/oyun.js','if (K.kazandi && g.i === S.mac.ac) S.mac.ac++;','',['macera.cjs a','macera.cjs b']),
('hediye günde çok kez','src/oyun.js','gunYok().hd = 1; S.boya += hdyB()','S.boya += hdyB()',['oyku.cjs a','oyku.cjs b','kayit.cjs','can.cjs']),
('yarım boyama kaydolmaz','src/oyun.js',"const yazB = () => { hay().b = H.m.kup.map(q => q.boya ? 1 : 0).join('');","const yazB = () => { hay().b = '';",['kayit.cjs','oyku.cjs a','oyku.cjs b']),
('kuyu boş verir','src/oyun.js','S.boya += k; S.koy.kb = b - k;','S.koy.kb = b - k;',['koy.cjs a','koy.cjs b','koy.cjs g']),
('üç yıldız hedefi alınamaz','src/macera.js','return tb(K.boya * .95 / 5) * 5;','return 1e9;',['macera.test.mjs']),
('gece bildirim','src/hatir.js','t.getDate() + g); t.setHours(18, 40, 0, 0);','t.getDate() + g); t.setHours(3, 40, 0, 0);',['gunluk.test.mjs']),
('görev ödülü verilmez','src/oyun.js','q.al = 1; S.boya += gunOdul();','q.al = 1;',['kurallar.cjs']),
('boyarken cisim döner','src/oyun.js',"if (t.is === 'boya' && mod === 'boya') { const px =","if (t.is === 'boya' && mod === 'boya' && Math.random() < .5) { const px =",['his.cjs','oyna.cjs 0']),
('trambolin zıplatmaz','src/kosu.js','p.al = 1; K.vy = TRV;','p.al = 1; K.vy = 1;',['macera.test.mjs']),
('reklamla sürünce iki kez sayar','src/oyun.js','K.sayd || [0, 0]','[0, 0]',['kurallar.cjs']),
('yıldız her seferinde öder','src/oyun.js','yilSay(m | once) - yilSay(once)','yilSay(m)',['kurallar.cjs']),
('kart dönünce gölge gelmez','src/oyun.js','=> { golgeZ = 3; });','=> { golgeZ = 0; });',['teknik.cjs a']),
('bozuk kayıtta yedek okunmaz','src/oyun.js',"for (const k of [ANH, ANH + '-y']) try","for (const k of [ANH]) try",['teknik.cjs b','kayit.cjs']),
('renkler üçüncü satıra taşar','src/sablon.html','grid-template-rows:48px 48px;grid-auto-columns','grid-template-rows:48px 48px 48px;grid-auto-columns',['oyku.cjs a','oyku.cjs b','his.cjs','ekran.cjs','kurallar.cjs']),
('ipucu düğmesi hep on boya','src/oyun.js','10 * 2 ** (hay().ipu || 0)','10',['ipucu.cjs a']),
('sinema rengi kapanır','src/oyun.js','rd.toneMapping = T.NeutralToneMapping;','',['kurallar.cjs']),
('gömülü küp boyatılır','src/modeller.js','q.acik = n > 10 && [','q.acik = n > 10 || 0 && [',['parca.test.mjs']),
('gömülü küp aradan sızar','src/oyun.js','gomDol(yb, j => pop.set(j, -.08));','',['kurallar.cjs']),
('sürerken başka sayı görmezden gelinir','src/oyun.js','t.dur = 1; yanlis(j);','',['dokun.cjs']),
('sürerken kızarır ama fırça kalkmaz','src/oyun.js','t.dur = 1; yanlis(j);','yanlis(j);',['dokun.cjs']),
('kavisli kaydırma iki hamle olur','src/kaydir.js','u > v * 2.2','u > v * .2',['kaydir.test.mjs']),
('kaldırmadan ikinci hamle işlemez','src/kaydir.js',"  const iz = k.iz, s = iz.at(-1);","  return null; const iz = k.iz, s = iz.at(-1);",['kaydir.test.mjs']),
('sorun mesajı hataları yazmaz','src/oyun.js','...L.slice(-3).map(','...[].map(',['dokun.cjs']),
('kapalı kalması gereken çalı açılır', 'src/dunya.js', 'b1 = t < 0 || !ac ? 0 :', 'b1 = t < 0 ? 0 :', ['yergor.cjs']),
('sal hayvanı izlemez', 'src/dunya.js', 'z.x += (K.x - z.x) * (bin ? 1 : .12);', 'z.x += (K.x - z.x) * .02;', ['yergor.cjs']),
('sarkıt geç düşer', 'src/dunya.js', '5.4 - w * w * 60', '5.4 - w * w * 4', ['yergor.cjs']),
('mağara karanlığı evde de kalır', 'src/oyun.js', "const z = (mod === 'kos' || mod === 'son') && yerde(K, 'mgr')", "const z = yerde(K, 'mgr')", ['yergor.cjs']),
('çamurda kuru yer yok', 'src/kosu.js', 'pay = v * .3; K.yer', 'pay = -v * .3; K.yer', ['yerler.test.mjs']),
('yerler ilk koşuda hepsi birden gelir', 'src/kosu.js', 'bat: 230, nhr: 440, mgr: 800, dik: 820, buz: 1190', 'bat: 0, nhr: 0, mgr: 0, dik: 0, buz: 0', ['yerler.test.mjs']),
('küçük küpte boyama anı görünmez', 'src/oyun.js', 'const pg = pop.size ?', 'const pg = 0 ?', ['pat.cjs']),
('çiçek şişe vermez', 'src/tarla.js', 'T.a[q.k]++; T.s[q.k]++;', 'T.a[q.k]++;', ['tarla.test.mjs']),
('saat geri alınınca çiçek günlerce bekler', 'src/tarla.js', 'Math.min(q.s, q.b + q.s - an)', '(q.b + q.s - an)', ['tarla.test.mjs']),
('tohum her yerde', 'src/kosu.js', 'TOHA = [700, 600]', 'TOHA = [60, 60]', ['tarla.test.mjs']),
('özel boya bedava', 'src/oyun.js', 'S.tar.s[oz - 1]--;', '', ['tarla.cjs a']),
('değişen rengin şişesi yanar', 'src/oyun.js', 'if (o) S.tar.s[o - 1]++;', '', ['tarla.cjs a']),
('özel boya düz çizilir', 'src/hayvan.js', ': ozNo(renkler[mod[i].c - 1])', ': 0', ['tarla.cjs a']),
('tarla kaydolmaz', 'src/oyun.js', 'S.tar = tarOku(S.tar);', 'S.tar = tarOku(null);', ['tarla.cjs b']),
('defterde bekleyen azalır', 'src/defter.js', 'for (let i = 0; i < HEP && ', 'for (let i = 0; i < 1 && ', ['ufak.test.mjs']),
('biten şey yeniden gelir', 'src/defter.js', "if (!L.has(t + '/' + v) && !B.has(t + '/' + v)) V.push(v);", "if (!L.has(t + '/' + v)) V.push(v);", ['ufak.test.mjs']),
('işaret kaydolmaz', 'src/oyun.js', 'S.uf.m = m; kaydet();', 'kaydet();', ['defter.cjs a']),
('iki renk birbirine benzer', 'src/cicek.js', "'#3f6e38'", "'#7f9f45'", ['tarla.test.mjs']),
('buzdaki başka diyardan', 'src/defter.js', 'D = diyarT(k), Y', 'D = HT, Y', ['ufak.test.mjs']),
('günün boyaması görülmeyen diyardan', 'src/defter.js', 'gunun(gunNo(d), acikT(u))', 'gunun(gunNo(d))', ['ufak.test.mjs']),
('görülen diyar kaydolmaz', 'src/defter.js', 'tam(u.k) & 15 | 1)', '1)', ['ufak.test.mjs']),
('yolda başka diyarın şeyi', 'src/canli.js', 'Y = KB[k].filter(su)', 'Y = B.filter(su)', ['diyar.cjs b']),
('büyük şey yola taşar', 'src/canli.js', 'e.u.yolX || Math.max(5.2, 4.2 + yan(e.k) * e.b)', '3.4', ['diyar.cjs b']),
('gezen duranın içinden geçer', 'src/canli.js', [('ko.esya(eng);', 'ko.esya([]);'), ('KO.it(...KO.it(...gez(e.x, e.z)))', '[3 + Math.random() * 6, 1 + Math.random() * 6]')], None, ['diyar.cjs c']),
('kayık ile yüzenler aynı gölette', 'src/canli.js', "c === 'yz' && (su === 2 || su && w.kay)", '0', ['diyar.cjs c']),
('deve ters kalkar', 'src/ufakkor.js', 'Math.atan2((a - b) * 6.4, 10)', 'Math.atan2((b - a) * 6.4, 10)', ['diyar.cjs a']),
('yeni diyarın sayfası açılmaz', 'src/oyun.js', 'S.uf.k |= 1 << iklimS;', '', ['diyar.cjs d']),
('parlayan renk parlamaz', 'src/ufak.js', 'if (u.isik) m.isik', 'if (0) m.isik', ['ufak.test.mjs']),
# 1.8: köy açık kalması, tarlada yanlış tür, can suyu. a bir listeyse [(eski,yeni),…] hepsi birden uygulanır
('çiçeğe dokununca köy açık kalır', 'src/oyun.js', [("if (KO.acik) koyKap();", ""), ("if (mod !== 'koy' && KO.acik) koyKap();", "")], None, ['cansuyu.cjs']),
('köy açık kalır, maymun da görür', 'src/oyun.js', [("if (KO.acik) koyKap();", ""), ("if (mod !== 'koy' && KO.acik) koyKap();", "")], None, ['maymun.cjs 33 50 2', 'maymun.cjs 35 50 1']),
('tarlada çiçek yerine ördek büyür', 'src/tarlasahne.js', 'NT + q.k, v: 0 }', '10 + q.k, v: 0 }', ['cansuyu.cjs']),
('koşuda kalkmak bedava', 'src/oyun.js', 'S.cs -= BED.kos;', '', ['cansuyu.cjs']),
('hayvan uyanınca can suyu gelmez', 'src/oyun.js', 'S.cs += KAZ.hayvan;', '', ['cansuyu.cjs']),
('tohuma can suyu bedava', 'src/oyun.js', 'S.cs -= BED.cicek;', '', ['cansuyu.cjs']),
 ('dersten sonra zaman ağır kalır','src/oyun.js',"if (h === 1 && yavas > .97) yavas = 1; if (ok)","if (h === 1) yavas = Math.min(yavas, .3); if (ok)",['karsila.cjs a']),
 ('ders ortasında çıkınca parmak kalır','src/oyun.js',"if (mod !== 'kos' && kdN) dersSifir();","",['karsila.cjs a']),
 ('derste yanlış hareket de sayılır','src/oyun.js',"if (!dur && mod === 'kos' && !(kdN && yavas < .5 && ","if (!dur && mod === 'kos' && !(kdN && yavas < -1 && ",['karsila.cjs a']),
 ('defter baştan gelen şeylerle açılır','src/karsila.js',".filter(q => q.c === 1).length",".length",['karsila.test.mjs']),
 ('balon düğmeyi örter','src/oyun.js',"if (s) { e.classList.add('ic'); s.before(e);","if (s) { e.classList.add('ic'); e.style.position = 'absolute'; e.style.bottom = '60px'; ui.append(e);",['karsila.cjs b']),
 ('eski oyuncuya balon çıkar','src/karsila.js',"if (k >= COK) return null;","",['karsila.test.mjs']),
 ('gri dev filmi her girişte oynar','src/film.js',"n <= 1 ? 1 : 2","n <= 9 ? 1 : 2",['film.cjs a']),
 ('tablette filmin adı kesilir','src/sablon.html',"video{width:46.15vh;","video{",['film.cjs c']),
 ('dal dersi çok geç başlar','src/karsila.js',": .3); // zaman",": .02); // zaman",['karsila.test.mjs']),
 ('eğilen dört ayaklı yarı yolda kalır','src/hayvan.js',"- kay * (kab ? 1.8 : kg);","- kay * (kab ? 1.8 : 2.6);",['egil.cjs 0 5']),
 ('geyik boynuzunu yatırmaz','src/hayvan.js',"H.m.ozel === 'boynuz' ? 1.12 : .1","H.m.ozel === 'boynuz' ? .1 : .1",['egil.cjs 4 4']),
 ('boyananlar yola uzak ve küçük kalır','src/canli.js',"if (uz < 15 && !e.bas) e.bas = .001; if (e.bas && e.bas < 3.1)","if (e.bas && e.bas < 3.1)",['bulunan.cjs c']),
 ('yürüyen dost nehrin üstünde koşar','src/canli.js',"* (1 - yum(2.3, 3.1, u)) * su,","* (1 - yum(2.3, 3.1, u)),",['bulunan.cjs c']),
 ('kaçırılan buz koşu sonunda yazmaz','src/oyun.js',"p.ks = 1; kacL.push(p.q);","p.ks = 1;",['bulunan.cjs a']),
 ('koşu sonunda resimler boş kalır','src/bulunan.js',"kok.querySelectorAll('.bk canvas')","kok.querySelectorAll('.bk canvaz')",['bulunan.cjs a']),
 ('yatay ekranda koşu sonu taşar','src/sablon.html',"bottom:10px;max-height:calc(100% - 20px)}","bottom:10px}",['bulunan.cjs b']),
 ('büyüyünce bütün hayvan yeniden boyanır','src/buyu.js',"yn && yn !== 'd' ? q => ye.has(q.k.join()) : null","null",['buyu.test.mjs 0 1']),
 ('eski oyuncunun hayvanları yavruya döner','src/buyu.js',"return yeniBy(eski ? 3 : 1);","return yeniBy(1);",['buyu.cjs f']),
 ('yarım büyüme boyaması kapanınca silinir','src/oyun.js',"if ((B.b || dg) && h && typeof h.b === 'string')","if (0)",['buyu.cjs a']),
 ('kostüm ve dönüşüm renkleri kayıttan düşer','src/oyun.js',"i < NH ? tamR(i) : m, h.renk","detRenk(m), h.renk",['buyu.cjs f']),
 ('yediğine dönüşmez','src/buyu.js',"if (a === 'o') B.bo = oKod(B.ye);","if (a === 'o') B.bo = 5;",['buyu.test.mjs 0 1']),
 ('dönüşüm önceden söylenir','src/oyun.js',"'Tüylerinde bir şeyler kıpırdıyor. Boya, ne olduğunu gör.'","`${donAd(B.bo)} oluyor.`",['buyu.cjs a']),
 ('özel boya yavruya bedava geçer','src/aile.js',"export const duz = h => { if (!ozNo(h))","export const duz = h => { if (1)",['buyu.test.mjs 0 1']),
 ('yavru yalnız annesine çeker','src/aile.js',"(s[G[j]] ? a : b)[j]","a[j]",['buyu.test.mjs 0 1']),
 ('büyüğü yavru doğunca kaybolur','src/oyun.js',"perde(); aileKoy(i); aileAl(i, { ...d, r });","perde(); aileAl(i, { ...d, r });",['buyu.cjs a']),
 ('çiçek yem vermez','src/oyun.js',"S.yem[tarK] += bereket(S.tar);","",['buyu.cjs d']),
 ('genişleyen tarlaya ekilmez','src/tarla.js',"i < yatSay(T) && tohumlar(T)","i < 6 && tohumlar(T)",['buyu.cjs d']),
 ('içte kalan küp istenir','src/buyu.js',"const son = k > 1 && (","const son = (",['buyu.cjs e 0 0 d']),
 ('yarım yükseltmeyle defter çizilmez','src/oyun.js',"m, renk: [...(h?.renk || m.renk), ...es]","m, renk: h?.renk || m.renk",['buyu.cjs f']),
 ('zincir başka renge taşar','src/akis.js',"if (w.c !== c || w.goz || !w.acik) continue;","if (w.goz || !w.acik) continue;",['akis.test.mjs','akis.cjs']),
 ('zincir hiç sıçramaz','src/oyun.js',"seri += n; if (!BOS","seri = n; if (!BOS",['akis.cjs']),
 ('yenilgi sayılmaz','src/oyun.js',"n: yenSay(S.mac.k, g.i) + 1 }","n: 1 }",['akis.cjs']),
 ('iki kalkan birden kırılır','src/kosu.js',"K.kalkan--; K.dok","K.kalkan = 0; K.dok",['akis.test.mjs']),
 ('kalan mesafe uydurulur','src/akis.js',"Math.ceil(g.hedef - K.d)","Math.ceil((g.hedef - K.d) / 4)",['akis.test.mjs']),
 ('balık vurulunca yol açılmaz','src/kosu.js',"q.cnv.hal = 1; q.L = [0, 0, 0];","q.cnv.hal = 1;",['yay.test.mjs']),
 ('ok boyasız da atılır','src/kosu.js',"if (bed) K.yay = 0;","",['yay.test.mjs','yay.cjs a']),
 ('nişanda zaman yavaşlamaz','src/avci.js',"sn = YAVAS; return YAVAS;","sn = 1; return 1;",['yay.cjs a']),
 ('kaçan ok da vurur','src/avci.js',"i: h.u < vr,","i: true,",['yay.cjs b']),
 ('balık evde de görünür','src/oyun.js',"if (b && !b.gz) { b.gizle(1);","if (0) { b.gizle(1);",['yay.cjs c']),
 ('ilk macera yolunda da yay açılır','src/avci.js',"(k.g ? k.g.cnv : k.f.cnv)","(k.g?.cnv || k.f.cnv)",['yay.cjs b']),
 ('her vuruş tam isabet','src/avci.js',"tam: h.u < vr * TAM","tam: true",['yay.cjs d']),
 ('normal koşuda canlı çıkmaz','src/oyun.js',"cnv: uyanik(0) && S.kosu >= 3 ? 1 : 0","cnv: 0",['yay.cjs d']),
 ('3B düğme çizici ayarını bozuk bırakır','src/dugme.js',"rd.setScissorTest(false);","",['yay.cjs d']),
 ('kendi dolan küpte sayı yazar','src/hayvan.js',"q.goz || !q.acik ? 0","q.goz ? 0",['sayi.cjs']),
 ('görünen küp gömülü sayılır','src/modeller.js',"q.acik = n > 1 &&","q.acik = n > 10 &&",['sayi.cjs']),
 ('eksik renk defteri bozar','src/defterui.js'," || m.renk[q.c - 1] || '#b0a8a4')",")",['sayi.cjs']),
 ('karga yay boşken de gelir','src/kosu.js',"K.d < K.krgD || K.yay < YAYB ||","K.d < K.krgD ||",['karga.test.mjs']),
 ('karga hiç gitmez','src/kosu.js',"k.hal === 1 && k.t >= KRG.SURE","k.hal === 1 && k.t >= 1e9",['karga.test.mjs']),
 ('çalınan renk eve de gri döner','src/karga.js',"for (const i of sira) Hv.cal.delete(i); Hv.renkle();","",['karga.cjs']),
 ('vurulunca renk dönmez','src/karga.js',"vt = 0; ist = 0; top","vt = 0; top",['karga.cjs']),
 ('kapı sırayı umursamaz','src/kosu.js',"if (r === k.renk[k.n]) {","if (1) {",['kapi.test.mjs']),
 ('kapıda süre işler','src/kosu.js',"K.kap && kapAdim(K, dt)) return; K.t += dt;","(K.t += dt, K.kap && kapAdim(K, dt))) return;",['kapi.test.mjs']),
 ('yanlışta ödül küçülmez','src/kosu.js',"K.ekB = KAP.ODUL[k.hata];","K.ekB = KAP.ODUL[0];",['kapi.test.mjs']),
 ('kapı ödülü cebe girmez','src/oyun.js',"fayda().boya) + K.ekB, b","fayda().boya), b",['kapi.cjs']),
 ('ıskalayan ok da sayılır','src/avci.js',"i: h.u < vr, tam","i: h.u < 99, tam",['kapi.cjs']),
 ('kapıda nişan süresi biter','src/avci.js',"if (nis.s > SURE && !c.kap) {","if (nis.s > SURE) {",['kapi.cjs']),
 ('devin sırtında mühür önü temizlenmez','src/kosu.js',"uyTemiz(K, a, b); };","};",['uyuyan.test.mjs']),
 ('ıskalayınca mühür kırılır','src/kosu.js',"if (i) { u.n++; K.olay.push(['muhurVur'","if (1) { u.n++; K.olay.push(['muhurVur'",['uyuyan.test.mjs']),
 ('üçüncü yıldızın süresi sırtta da işler','src/kosu.js',"K.devT = K.t; K.uy","K.uy",['uyuyan.test.mjs']),
 ('yolun yanları eve dönünce de çökük kalır','src/uyuyan.js',"uz = 80; renkU.uDv.value = 0;","uz = 80;",['uyuyan.cjs']),
 ('dev gözünü açmaz','src/uyuyan.js',"oz = son && dn > .9 ? oz + dt : 0;","oz = 0;",['uyuyan.cjs']),
 ('uyanınca kamera devi göstermez','src/uyuyan.js',"w = a; sen.className","a = 0; w = a; sen.className".replace("a = 0; w = a","w = 0"),['uyuyan.cjs'])
]
def bir(no):
    ad,f,a,b,T=B[no]
    if a==b: return ''
    d=f'{X}/{no}'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
    for k in ('src','test','arac'): shutil.copytree(f'{R}/{k}',f'{d}/{k}',ignore=shutil.ignore_patterns('*.png'))
    for k in ('derle.mjs','package.json'): shutil.copy(f'{R}/{k}',d)
    os.symlink(f'{R}/node_modules',f'{d}/node_modules'); os.makedirs(d+'/dist',exist_ok=True)
    s=open(f'{d}/{f}',encoding='utf-8').read()
    for p,q in (a if isinstance(a,list) else [(a,b)]): assert s.count(p)==1,(ad,s.count(p)); s=s.replace(p,q)
    open(f'{d}/{f}','w',encoding='utf-8').write(s)
    r=subprocess.run(['node','derle.mjs'],cwd=d,capture_output=True,text=True)
    if r.returncode: return f'{no} {ad}: DERLENMEDİ {r.stderr[:200]}'
    for t in T:
        try: r=subprocess.run(['node','test/'+t.split()[0],*t.split()[1:]],cwd=d,capture_output=True,text=True,timeout=105)
        except subprocess.TimeoutExpired: continue
        if r.returncode or 'HATA' in r.stdout: shutil.rmtree(d,ignore_errors=True); return f'{no} {ad}: yakalandı ({t}) ' + next((q for q in r.stdout.split('\n') if 'HATA' in q),'')[:110]
    shutil.rmtree(d,ignore_errors=True); return f'{no} {ad}: *** KAÇTI *** ({", ".join(T)})'
kac=0
with ThreadPoolExecutor(4) as e:
    for q in e.map(bir,map(int,sys.argv[1:]) if len(sys.argv)>1 else range(len(B))):
        if q: print(q,flush=True); kac+='KAÇTI' in q or 'DERLEN' in q
shutil.rmtree(X,ignore_errors=True); print('kötü:',kac); sys.exit(1 if kac else 0)
