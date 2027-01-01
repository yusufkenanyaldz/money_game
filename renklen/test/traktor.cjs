// Traktör: köyde hurda durur, dokununca boyanır, bitince çalışır. node test/traktor.cjs [a|b]
// a: dokunma ve boyama akışı (gerçek dokunuşlarla), b: ekran görüntüsü ve çizim yükü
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
    T('boyanan şey traktör', m0.ad === 'Traktör' && m0.renk === 7 && m0.kup > 300, m0);
    // gerçek dokunuşlarla boya
    let tur = 0; while (tur++ < 150 && await p.evaluate(() => __r.mod === 'boya')) {
      const c = await p.evaluate(() => { for (let c = 1; c <= __r.H.m.renk.length; c++) if (__r.kalan(c)) return c; return 0; }); if (!c) break;
      await p.click(`[data-r="${c}"]`); await bas(p, 'goster'); await p.evaluate(() => il(1.2));
      const L = await p.evaluate(c => { const L = []; for (let y = 90; y < 700; y += 5) for (let x = 6; x < 385; x += 5) { const i = __r.vur(x, y), q = __r.H.m.kup[i]; if (q && q.c === c && !q.boya && !L.some(w => Math.hypot(w[0] - x, w[1] - y) < 13)) L.push([x, y]); } return L; }, c);
      for (const [x, y] of L) { if (!await p.evaluate(([x, y, c]) => { const q = __r.H.m.kup[__r.vur(x, y)]; return __r.mod === 'boya' && q && !q.boya && q.c === c; }, [x, y, c])) continue; await p.touchscreen.tap(x, y); } }
    T('traktör dokunarak boyandı', await p.evaluate(() => __r.mod === 'uyan'), tur + ' tur, hata ' + await p.evaluate(() => __r.hay().hata) + ', kalan ' + await p.evaluate(() => __r.mod === 'boya' ? __r.H.m.kup.filter(q => !q.boya).length : 0));
    await p.evaluate(() => il(8));
    T('boyanınca köye dönülür', await p.evaluate(() => __r.mod === 'koy'), await p.evaluate(() => __r.mod));
    T('traktör artık boyalı', await p.evaluate(() => !!__r.S.koy.tr.b && __r.S.koy.tr.r.length === 7));
    T('boyanınca doğrulur, tekerleği yerine oturur', await p.evaluate(() => { il(1); return Math.abs(__r.TRM.par.govde.rotation.z) < .01 && Math.abs(__r.TRM.par.on.position.x) < .01; }), await p.evaluate(() => [+__r.TRM.par.govde.rotation.z.toFixed(3), +__r.TRM.par.on.position.x.toFixed(2)]));
    // kayıt: kapatıp açınca boyalı kalır
    const kt = await p.evaluate(() => { const v = JSON.stringify(__r.S.koy.tr); __r.kaydet(); return v; });
    T('kaydedilen renkler duruyor', /#/.test(kt), kt.slice(0, 60));
    // ikinci dokunuş boyamaya girmez
    await p.evaluate(() => il(1)); await p.touchscreen.tap(...await trNok(p)); await p.evaluate(() => il(.8));
    T('boyalı traktöre dokunmak boyamayı açmaz', await p.evaluate(() => __r.mod === 'koy'));
    // köyden çıkınca gizlenir
    await bas(p, 'koyCik'); await p.evaluate(() => il(1));
    T('köyden çıkınca traktör gizlenir', await p.evaluate(() => __r.mod === 'ev' && !!__r.TRM.gz));
    await p.close(); }

  else { const p = await ac(); await p.evaluate(() => kur(6, [3, 3, 3, 3], 2, { 4: 1, 9: 1, 14: 1 }));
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

  await b.close(); console.log(k ? k + ' HATA' : 'hepsi geçti'); process.exit(k ? 1 : 0); })();
