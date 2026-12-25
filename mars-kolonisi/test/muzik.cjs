// Müzik ve kayıtlı kırılma sesleri: parçalar açılır, dikişte boşluk yok, yere göre değişir, nefeste ve halkada susar
const { chromium } = require('playwright'); (async () => { let kotu = 0; const T = (a, b, c = '') => { if (!b) kotu++; console.log(b ? ' ✓' : ' ✗ HATA', a, c); };
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }); p.on('pageerror', e => { kotu++; console.log('HATA', e.message); });
  await p.addInitScript(() => { const D = AudioContext.prototype.createDynamicsCompressor; AudioContext.prototype.createDynamicsCompressor = function () { const k = D.call(this), a = window.__an = this.createAnalyser(); window.__c = this; a.fftSize = 8192; k.connect(a); return k; }; });
  await p.goto('file://' + __dirname + '/../dist/index.html#test'); await p.waitForFunction(() => window.__mr); await p.evaluate(() => { __mr.dur(1); __mr.sesBasla(); });
  await p.waitForFunction(() => __mr.kirikVar().length === 7, null, { timeout: 20000 }).catch(() => { }); const K = await p.evaluate(() => __mr.kirikVar()); T('yedi maddenin kaydı açıldı', K.length === 7 && K.every(k => Math.abs(k[1] - 5) < .05), JSON.stringify(K));
  // sayfa donduruldu: ortamı biz yürütürüz
  await p.evaluate(() => { window.__dz = () => { const a = new Float32Array(8192); __an.getFloatTimeDomainData(a); return Math.sqrt(a.reduce((t, v) => t + v * v, 0) / a.length); }; window.__or = ['us', 0, 0]; window.__enaz = 9; window.__olc = 0; setInterval(() => { __mr.ortamSes(...__or); if (__olc) __enaz = Math.min(__enaz, __dz()); }, 50); });
  const bek = s => p.waitForTimeout(s * 1000), ad = () => p.evaluate(() => __mr.muzik().ad), dz = () => p.evaluate(() => __dz());
  await bek(5); T('üste üs müziği çalar', await ad() === 'us' && await dz() > .004, String(await dz()));
  await p.evaluate(() => { __olc = 1; }); await bek(11); const e = await p.evaluate(() => { __olc = 0; return [__enaz, __mr.muzik().ger.us]; }); T('parça dikişinde boşluk yok', e[0] > .002 && e[1] >= 2, JSON.stringify(e));
  for (const [o, m] of [[['kazi', 0, 0], 'maden'], [['kazi', 0, 3], 'derin'], [['ucus', 0, 0], 'ucus']]) { await p.evaluate(o => { __or = o; }, o); await bek(1.2); T(o.join() + ' → ' + m, await ad() === m && await p.evaluate(m => __mr.muzik().ger[m] >= 1, m)); }
  await p.evaluate(() => { __or = ['kazi', 0, 4]; }); await bek(.3); T('halkada susar', await ad() === null); await p.evaluate(() => { __or = ['kazi', 0, 1]; }); await bek(.3); T('halkadan çıkınca döner', await ad() === 'maden');
  await p.evaluate(() => __mr.sesNefes(.6)); await bek(.3); T('son nefeste susar', await ad() === null); await p.evaluate(() => __mr.sesNefes(0));
  await p.evaluate(() => { for (const a of ['demir', 'titanyum', 'kristal', 'altin', 'buz', 'jeot', 'tas', 'toprak0', 'toprak3']) { __mr.ses.kir(a); __mr.ses.ufala(a); } __mr.ses.carp(); }); await bek(.15); T('kırılmalar duyulur', await dz() > .02, String(await dz()));
  await p.locator('#menub').click(); await p.locator('#muzb').click(); await bek(.3); T('menüden kapanır', await ad() === null && await p.evaluate(() => localStorage.getItem('mars-muzik')) === '0'); await p.locator('#muzb').click(); await bek(.3); T('menüden açılır', await ad() === 'maden');
  console.log('kötü:', kotu); await b.close(); process.exitCode = kotu ? 1 : 0; })();
