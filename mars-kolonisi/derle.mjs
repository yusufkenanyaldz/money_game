// src/ → tek dosya dist/index.html (dış kaynak yok)
import { build } from 'esbuild'; import { readFileSync as oku, writeFileSync, mkdirSync, readdirSync } from 'node:fs'; import { dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const js = (await build({ entryPoints: ['src/oyun.js'], bundle: true, minify: true, format: 'iife', write: false, logLevel: 'error' })).outputFiles[0].text;
const ARA = { latin: 'U+0-FF,U+131,U+2000-206F,U+2190-21FF,U+2212', 'latin-ext': 'U+100-130,U+132-2AF' };
const font = [500, 700].flatMap(w => Object.entries(ARA).map(([a, u]) => `@font-face{font-family:'Barlow Condensed';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${oku(`src/font/${a}-${w}.woff2`, 'base64')}) format('woff2');unicode-range:${u}}`)).join('');
// ayıklanmış fontta olmayan harf kullanıldıysa dur
const harf = new Set(oku('src/font/harf.txt', 'utf8')), eksik = [...new Set(readdirSync('src').filter(f => /js$|html$/.test(f)).map(f => oku('src/' + f, 'utf8')).join(''))].filter(c => c.charCodeAt(0) > 126 && !harf.has(c)); if (eksik.length) { console.error('Fontta yok, arac/font.py çalıştır:', eksik.join(' ')); process.exit(1); }
const h = oku('src/sablon.html', 'utf8').replace('@FONT@', () => font).replace('@JS@', () => js.replaceAll('</script', '<\\/script')); mkdirSync('dist', { recursive: true }); writeFileSync('dist/index.html', h);
const kb = Math.round(Buffer.byteLength(h) / 1024); console.log(kb, 'KB'); if (kb > 800) { console.error('800 KB sınırı aşıldı'); process.exit(1); }
