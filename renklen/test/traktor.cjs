// Traktör: köyde hurda durur, dokununca boyanır, bitince çalışır, sürülür. node test/traktor.cjs [a|b|c]
// a: dokunma ve boyama akışı (gerçek dokunuşlarla), b: ekran görüntüsü ve çizim yükü, c: sürüş
const { chromium } = require('playwright'); const g = process.argv[2] || 'a';
(async () => { let k = 0; const T = (a, v, e = '') => { if (!v) k++; console.log(v ? ' ✓' : ' ✗ HATA', a, typeof e === 'string' ? e : JSON.stringify(e)); };
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ac = async (w = 390, h = 844) => { const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true }); p.on('pageerror', e => { k++; console.log('HATA', e.stack.slice(0, 300)); });
    await p.goto('file://' + __dirname + '/../dist/index.html#test'); await p.waitForFunction(() => window.__r);
    await p.evaluate(() => { __r.el = 1; window.il = (sn, ad = .05) => { const q = __r.rd.render; __r.rd.render = () => {}; for (let t = 0; t < sn; t += ad) __r.kare(ad); __r.rd.render = q; __r.kare(1e-4); };
      window.kur = (n, L, kuyu, mac) => { __r.S.kosu = 20; for (let i = 0; i < n; i++) __r.hay(i).bitti = 1; L.forEach((s, i) => { if (s) { __r.S.hay['y' + i] = { b: '', renk: [...__r.YAPI[i].renk], bitti: 1, hata: 0 }; __r.S.koy.s[i] = s; } }); __r.S.koy.s[4] = kuyu; __r.S.koy.ku = Date.now(); __r.S.mac.y = mac; __r.S.mac.ac = 20; __r.S.boya = 5000; __r.getir(0); __r.ev(); il(1); };
      window.nok = (x, y, z) => { const v = new __r.cam.position.constructor(x, y, z).project(__r.cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }; });
    return p; };
  const bas = async (p, ad) => { await p.click(`[data-i=${ad}]`); await p.evaluate(() => il(.4)); };
  // traktörün ekrandaki yeri
  const trNok = p => p.evaluate(() => nok(__r.TRAKTOR[0], .6, __r.TRAKTOR[1]));

  if (g === 'a') { const p = await ac(); await p.evaluate(() => kur(3, [2, 2, 2, 2], 1, { 4: 1, 9: 1 }));
    await bas(p, 'koy'); await p.evaluate(() => il(3));
    T('köye girildi', await p.evaluate(() => __r.mod === 'koy'));
    T('traktör hurda ve gri durur', await p.evaluate(() => !__r.S.koy.tr.b && !!__r.TRM && !__r.TRM.gz));
    T('hurda yana yatar ve ön tekerleği çıkmıştır', await p.evaluate(() => { il(.3); return Math.abs(__r.TRM.par.govde.rotation.z) > .05 && Math.abs(__r.TRM.par.on.position.x) > 1; }), await p.evaluate(() => [+__r.TRM.par.govde.rotation.z.toFixed(3), +__r.TRM.par.on.position.x.toFixed(2)]));
    // traktörün yeri köyün yolunda değil, kapalı alanın içinde
    const yer = await p.evaluate(() => { const [x, z] = __r.TRAKTOR; return { yol: __r.yolKoy ? __r.yolKoy(x, z) : 0, x, z }; });
    T('traktör köyün içinde duruyor', Math.abs(yer.x) < 10.4 && yer.z > -15 && yer.z < 15.6, yer);
    // dokun: boyama açılır
    await p.touchscreen.tap(...await trNok(p)); await p.evaluate(() => il(1));
    T('dokununca boyama açılır', await p.evaluate(() => __r.mod === 'boya' && __r.cur === __r.NTR), await p.evaluate(() => [__r.mod, __r.cur, __r.NTR]));
    const m0 = await p.evaluate(() => ({ kup: __r.H.m.kup.length, renk: __r.H.m.renk.length, ad: __r.H.m.ad }));
    T('boyanan şey traktör', m0.ad === 'Traktör' && m0.renk === 9 && m0.kup > 300, m0);
    // yarım bırakılan boyama geri gelir: dokuzda sekizi boyalı kayıttan devam, kalanı gerçek dokunuşlarla
    { const n = await p.evaluate(() => { const R = __r, K = R.H.m.kup; R.S.hay.t = { b: K.map((_, j) => j % 9 ? '1' : '0').join(''), bitti: 0, hata: 0, renk: [...R.S.hay.t.renk] }; R.getir(R.NTR); R.boyaAc(); il(1); return [K.filter(q => q.boya).length, K.length]; }); T('yarım boyama kaldığı yerden sürer', n[0] > n[1] * .6 && n[0] < n[1], n); }
    // gerçek dokunuşlarla boya
    let tur = 0; while (tur++ < 320 && await p.evaluate(() => __r.mod === 'boya')) {
      const c = await p.evaluate(() => { for (let c = 1; c <= __r.H.m.renk.length; c++) if (__r.kalan(c)) return c; return 0; }); if (!c) break;
      await p.click(`[data-r="${c}"]`); await bas(p, 'goster'); await p.evaluate(() => il(1.2));
      const L = await p.evaluate(c => { const L = []; for (let y = 90; y < 700; y += 5) for (let x = 6; x < 385; x += 5) { const i = __r.vur(x, y), q = __r.H.m.kup[i]; if (q && q.c === c && !q.boya && !L.some(w => Math.hypot(w[0] - x, w[1] - y) < 13)) L.push([x, y]); } return L; }, c);
      for (const [x, y] of L) { if (!await p.evaluate(([x, y, c]) => { const q = __r.H.m.kup[__r.vur(x, y)]; return __r.mod === 'boya' && q && !q.boya && q.c === c; }, [x, y, c])) continue; await p.touchscreen.tap(x, y); } }
    T('traktör dokunarak boyandı', await p.evaluate(() => __r.mod === 'uyan'), tur + ' tur, hata ' + await p.evaluate(() => __r.hay().hata) + ', kalan ' + await p.evaluate(() => __r.mod === 'boya' ? __r.H.m.kup.filter(q => !q.boya).length : 0));
    await p.evaluate(() => il(8));
    T('boyanınca köye dönülür', await p.evaluate(() => __r.mod === 'koy'), await p.evaluate(() => __r.mod));
    T('traktör artık boyalı', await p.evaluate(() => !!__r.S.koy.tr.b && __r.S.koy.tr.r.length === 9));
    T('boyanınca doğrulur, tekerleği yerine oturur', await p.evaluate(() => { il(1); return Math.abs(__r.TRM.par.govde.rotation.z) < .01 && Math.abs(__r.TRM.par.on.position.x) < .01; }), await p.evaluate(() => [+__r.TRM.par.govde.rotation.z.toFixed(3), +__r.TRM.par.on.position.x.toFixed(2)]));
    // kayıt: kapatıp açınca boyalı kalır
    const kt = await p.evaluate(() => { const v = JSON.stringify(__r.S.koy.tr); __r.kaydet(); return v; });
    T('kaydedilen renkler duruyor', /#/.test(kt), kt.slice(0, 60));
    // ikinci dokunuş boyamaya girmez
    await p.evaluate(() => il(1)); await p.touchscreen.tap(...await trNok(p)); await p.evaluate(() => il(.8));
    T('boyalı traktöre dokunmak boyamayı açmaz, binilir', await p.evaluate(() => __r.mod === 'koy' && !!__r.trS));
    await p.evaluate(() => { __r.trIn(); il(.6); });
    T('inince köy ekranı geri gelir', await p.evaluate(() => !__r.trS) && !!await p.$('[data-i=koyCik]'));
    // köyden çıkınca gizlenir
    await bas(p, 'koyCik'); await p.evaluate(() => il(1));
    T('köyden çıkınca traktör gizlenir', await p.evaluate(() => __r.mod === 'ev' && !!__r.TRM.gz));
    await p.close(); }

  else if (g === 'b') { const p = await ac(); await p.evaluate(() => kur(6, [3, 3, 3, 3], 2, { 4: 1, 9: 1, 14: 1 }));
    await bas(p, 'koy'); await p.evaluate(() => il(4)); await p.waitForTimeout(500);
    const h = await p.evaluate(() => { __r.kare(1e-4); const r = { ucgen: __r.rd.info.render.triangles, cizim: __r.rd.info.render.calls }, M = [__r.TRM.mesh, __r.TRM.kapak].filter(m => m && m.visible);
      r.traktor = M.reduce((t, m) => t + (m.geometry.instanceCount || m.count || 1) * Math.round((m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3), 0); r.cizimT = M.length; return r; });
    const pay = +(h.traktor / h.ucgen * 100).toFixed(1);
    console.log('   köy:', h.ucgen, 'üçgen /', h.cizim, 'çizim · traktörün payı:', h.traktor, 'üçgen (' + pay + '%),', h.cizimT, 'çizim');
    T('traktör köyün yükünü belirgin artırmaz', pay < 8 && h.cizimT <= 2, { pay, cizimT: h.cizimT });
    await p.screenshot({ path: __dirname + '/traktor_hurda.png' });
    await p.evaluate(() => { __r.S.koy.tr.b = 1; __r.trKur(); il(2); }); await p.waitForTimeout(400);
    await p.screenshot({ path: __dirname + '/traktor_boyali.png' });
    T('boyalı traktör de çizilir', await p.evaluate(() => !!__r.TRM && !__r.TRM.gz));
    await p.close(); }


  else if (g === 'c') { const p = await ac();
  await p.evaluate(() => { const R = __r; R.S.kosu = 20; for (let i = 0; i < 4; i++) R.hay(i).bitti = 1;
    [2,2,2,2].forEach((s,i)=>{ R.S.hay['y'+i]={b:'',renk:[...R.YAPI[i].renk],bitti:1,hata:0}; R.S.koy.s[i]=s; });
    R.S.koy.s[4]=1; R.S.boya=5000; R.S.koy.tr.b = 1; R.getir(0); R.ev(); il(1); R.IS.koy(); il(3); R.trKur(); il(.3); });
  // traktöre dokun: binilir
  const q = await p.evaluate(() => nok(__r.TRAKTOR[0], .6, __r.TRAKTOR[1]));
  await p.touchscreen.tap(...q); await p.evaluate(() => il(.6));
  T('dokununca binilir', await p.evaluate(() => !!__r.trS));
  T('direksiyona hayvan oturur', await p.evaluate(() => !!__r.KO.surucu && !!__r.KO.surPoz));
  T('İn düğmesi ve sürüş kolu çıkar', !!await p.$('[data-i=trIn]') && !!await p.$('#kol'));
  // dönerken kamera araca kilitli (kullanıcı: "sağa dönerken yalpalıyor"): araç ekranda yana kaymaz, sıçramaz. Eskiden 20 piksel kayıp geri geliyordu
  const kay = await p.evaluate(() => { const R = __r, t = R.trS, es = { x: t.x, z: t.z, ya: t.ya }, q0 = R.rd.render, out = []; R.rd.render = () => {}; for (const y of [1, -1]) { Object.assign(t, { x: 0, z: -20, ya: Math.PI, v: 0, gk: 0, q: null, qs: null, bak: Math.PI, kl: {} }); R.C.ya = 2 * Math.PI; for (let i = 0; i < 60; i++) R.kare(.033); let en = 0, yan = 0; for (let s = 0; s < 2.6; s += 1 / 60) { const a = s < .5 || s > 1.5 ? 0 : 1.4 * y; t.q = R.kolCoz(Math.sin(a) * 52, -Math.cos(a) * 52); R.kare(.008 + (Math.round(s * 60) % 3) * .008); R.cam.updateMatrixWorld(true); const p = new R.cam.position.constructor(t.x, .6, t.z).project(R.cam); en = Math.max(en, Math.abs(p.x) * innerWidth / 2); yan = Math.max(yan, Math.abs(Math.atan2(Math.sin(t.ya + Math.PI - R.C.ya), Math.cos(t.ya + Math.PI - R.C.ya)))); } out.push(+en.toFixed(1), +(yan * 57.3).toFixed(0), +t.ya.toFixed(1)); } Object.assign(t, es, { v: 0, q: null, qs: null, bak: es.ya, kl: {}, gk: 0 }); for (let i = 0; i < 60; i++) R.kare(.033); R.rd.render = q0; return out; });
  T('dönerken araç ekranda yana kaymaz, burnu savrulmaz', kay[0] < 2 && kay[3] < 2 && kay[1] < 48 && kay[4] < 48 && Math.abs(kay[2] - Math.PI) > 1, kay);
  const bas = await p.evaluate(() => ({ x: +__r.trS.x.toFixed(2), z: +__r.trS.z.toFixed(2) }));
  // kolu gerçek parmakla ileri it: ilerler
  const kol = await p.evaluate(() => { const r = document.querySelector('#kol').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width / 2 - 14]; });
  const cd = await p.context().newCDPSession(p), D = async (type, x, y) => { await cd.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await p.waitForTimeout(60); }; // dokunuş olayı sayfada işlensin, sonra kare döndürülsün
  await D('touchStart', kol[0], kol[1]); await D('touchMove', kol[0], kol[1] - kol[2]); await p.evaluate(() => il(.1));
  T('kol ileri itilince gaz açılır', await p.evaluate(() => __r.trS.bk > .7), await p.evaluate(() => +__r.trS.bk.toFixed(2)));
  await p.evaluate(() => il(2));
  const ileri = await p.evaluate(() => ({ x: +__r.trS.x.toFixed(2), z: +__r.trS.z.toFixed(2), v: +__r.trS.v.toFixed(2) }));
  T('basılı tutunca ilerler', Math.hypot(ileri.x - bas.x, ileri.z - bas.z) > 2, [bas, ileri]);
  // kolu yana yatır: döner
  await p.evaluate(() => { window.__y0 = __r.trS.ya; });
  await D('touchMove', kol[0] + kol[2], kol[1] - kol[2] * .5); await p.evaluate(() => il(1.5));
  T('kol yana yatınca döner', await p.evaluate(() => Math.abs(__r.trS.ya - __y0) > .4), await p.evaluate(() => +Math.abs(__r.trS.ya - __y0).toFixed(2)));
  // parmak kalkınca kol ortalanır, araç yumuşakça durur
  await D('touchEnd'); await p.evaluate(() => il(2));
  T('parmak kalkınca kol ortalanır', await p.evaluate(() => __r.trS.g === 0 && __r.trS.bas === 0 && !document.querySelector('#kol').classList.contains('bas')));
  T('bırakınca durur', await p.evaluate(() => __r.trS.v === 0), await p.evaluate(() => +__r.trS.v.toFixed(2)));
  await D('touchStart', kol[0] + 4, kol[1] + 3); await p.evaluate(() => il(.1));
  T('ölü bölge: kolun ortası araca işlemez', await p.evaluate(() => __r.trS.g === 0 && __r.trS.bas === 0));
  await D('touchEnd'); await p.evaluate(() => { __r.trS.bas = 1; il(.5); });
  // köyün dışına çıkamaz
  await p.evaluate(() => { const ciz = __r.rd.render; __r.rd.render = () => {}; __r.trS.g = 0; for (let i = 0; i < 520; i++) { __r.trS.bas = 1; __r.trS.g = i % 110 < 36 ? 1 : 0; __r.kare(.033); } __r.rd.render = ciz; }); // çizmeden sürer, yazılımsal çizim sınavı yavaşlatır
  const son = await p.evaluate(() => ({ x: +__r.trS.x.toFixed(2), z: +__r.trS.z.toFixed(2), ic: __r.surulur(__r.trS.x, __r.trS.z) }));
  T('uzun sürüşte köyün dışına çıkmaz', son.ic, son);
  await p.evaluate(() => { __r.trS.bas = 0; il(1); });
  await p.screenshot({ path: __dirname + '/traktor_surus.png' });
  { const q = await p.evaluate(() => { const h = v => { Object.assign(__r.trS, { x: 0, z: -18, ya: Math.PI, v: 0, g: 0, bas: v }); for (let i = 0; i < 40; i++) __r.kare(.033); return __r.trS.v; }, r = [h(.35), h(1)]; __r.trS.bas = 0; il(1); return r; }); T('az itince yavaş, çok itince hızlı', q[0] > .8 && q[0] < q[1] * .5, q); }
  await p.setViewportSize({ width: 844, height: 390 }); await p.evaluate(() => il(.3)); { const r = await p.evaluate(() => { const k = document.querySelector('#kol').getBoundingClientRect(), n = document.querySelector('.srk[data-i=trIn]').getBoundingClientRect(); return [k.left, 844 - n.right, 390 - k.bottom]; }); T('yan ekranda kol solda, İn sağda', r[0] < 40 && r[1] < 40 && r[2] >= 0, r); }
  await p.setViewportSize({ width: 390, height: 844 }); await p.evaluate(() => { window.yonL = []; window.RenklenAndroid = { titre() {}, yon: v => yonL.push(v) }; il(.3); });
  { const yon = async dx => { await p.evaluate(() => { Object.assign(__r.trS, { x: 0, z: -22, ya: Math.PI, v: 0, g: 0, bas: 0 }); __r.trKam.ya = 0; il(2.5); }); const r = await p.evaluate(() => { const r = document.querySelector('#kol').getBoundingClientRect(), v = __r.trS; window.nokt = nok(v.x, .6, v.z); return [r.left + r.width / 2, r.top + r.height / 2]; }); await p.mouse.move(...r); await p.mouse.down(); await p.mouse.move(r[0] + dx, r[1] - 25, { steps: 3 }); const w = await p.evaluate(() => { for (let i = 0; i < 18; i++) __r.trSurKare(1 / 30); const v = __r.trS, q = nok(v.x + Math.sin(v.ya) * 2, .6, v.z + Math.cos(v.ya) * 2); return q[0] - nokt[0]; }); await p.mouse.up(); return w; }; const a = await yon(35), b2 = await yon(-35); T('kol sağa: araç ekranda sağa, sola: sola', a > 15 && b2 < -15, [a | 0, b2 | 0]); }
  { // sağ başparmak: yukarı sürükle yaklaş, aşağı sürükle uzaklaş (kullanıcı isteği); yana sürükle bak. Gerçek dokunuşla
    const sur = async (x, y, dx, dy) => { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i < 9; i++) await p.mouse.move(x + dx * i / 8, y + dy * i / 8); await p.mouse.up(); return p.evaluate(() => { const c = __r.trKam; for (let i = 0; i < 30; i++) c.kare(1 / 30); __r.kare(.001); return [c.z, c.ya]; }); }, E = await p.evaluate(() => [innerWidth, innerHeight]), X = E[0] * .75, Y = E[1] * .5; await p.evaluate(() => { const c = __r.trKam; c.z = c.zh = 1; c.ya = 0; __r.trS.v = 0; });
    const a = await sur(X, Y, 8, -70), b2 = await sur(X, Y, -8, 140), c2 = await sur(X, Y, 90, 12); T('sağda yukarı sürükleyince kamera yaklaşır', a[0] < .75 && Math.abs(a[1]) < .01, a); T('aşağı sürükleyince uzaklaşır, bakış kaymaz', b2[0] > 1.3 && Math.abs(b2[1]) < .01, b2); T('yana sürükleyince bakış döner, yakınlık kalır', Math.abs(c2[1]) > .4 && Math.abs(c2[0] - b2[0]) < .01, c2);
    const q = await p.evaluate(() => { const v = __r.trS, c = __r.trKam, y0 = Math.PI; Object.assign(v, { x: 0, z: -3, ya: y0, bak: y0, v: 0, gk: 0 }); v.q = { ac: 0, guc: 1, geri: false }; v.kl = { y: y0 }; for (let i = 0; i < 115; i++) c.kare(1 / 30), __r.trSurKare(1 / 30); const r = [c.ya, v.ya - y0]; v.q = null; v.v = 0; return r; }); T('yana bakarken düz giden araç yolundan şaşmaz, bakış arkaya döner', Math.abs(q[0]) < .1 && Math.abs(q[1]) < .11, q);
    const w = await p.evaluate(() => { const L = [...yonL]; __r.trIn(); const kz = __r.S.koy.tr.kz; __r.trKam.z = __r.trKam.zh = 1; __r.trBin(); const r = [kz, __r.trKam.z]; __r.trKam.z = __r.trKam.zh = 1; yonL.splice(0, 99, ...L); return r; }); T('inip binince kameranın uzaklığı kalır', w[0] > 1.3 && w[1] === w[0], w); }
  { const q = await p.evaluate(() => { Object.assign(__r.trS, { x: 0, z: -22, ya: Math.PI, v: 0, g: 0, bas: 0 }); const r = document.querySelector('#kolz').getBoundingClientRect(); return [r.left + r.width * .7, r.top + r.height * .4]; }); await p.mouse.move(...q); await p.mouse.down(); const kb = await p.evaluate(() => { const r = document.querySelector('#kol').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await p.mouse.move(q[0] + 58, q[1], { steps: 3 }); const w = await p.evaluate(() => { for (let i = 0; i < 40; i++) __r.trSurKare(1 / 30); return [__r.trS.v, __r.trS.bas]; }); await p.mouse.up(); T('kol parmağın bastığı yere gelir', Math.hypot(kb[0] - q[0], kb[1] - q[1]) < 3, [kb, q]); T('tam yana itince yavaşlar ama dönerek gitmeye devam eder', w[0] > 1.6, w); await p.evaluate(() => il(1)); }
  // geri tuşu indirir
  await p.evaluate(() => { RenklenGeri(); il(.6); });
  T('geri tuşu indirir', await p.evaluate(() => !__r.trS && !__r.KO.surucu && __r.mod === 'koy'));
  T('indiği yer kaydedilir', await p.evaluate(() => Number.isFinite(__r.S.koy.tr.x) && Number.isFinite(__r.S.koy.tr.z)), await p.evaluate(() => [__r.S.koy.tr.x, __r.S.koy.tr.z].map(v => +v.toFixed(1))));
  { await p.evaluate(() => { Object.assign(__r.S.koy.tr, { x: 4.5, z: -7.5, ya: 0 }); il(2); }); const [x, y] = await p.evaluate(() => nok(4.5, .6, -7.5)); await p.touchscreen.tap(x, y); await p.evaluate(() => il(.4)); T('bırakıldığı yerde dokununca yine binilir', await p.evaluate(() => !!__r.trS), [x | 0, y | 0]); T('ekran binince yan, inince dik', await p.evaluate(() => JSON.stringify(yonL)) === '[0,1]', await p.evaluate(() => yonL)); }
    await p.close(); }

  await b.close(); console.log(k ? k + ' HATA' : 'hepsi geçti'); process.exit(k ? 1 : 0); })();
