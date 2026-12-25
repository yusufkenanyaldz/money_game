// src/ → tek dosya dist/index.html (dış kaynak yok)
import { build } from 'esbuild'; import { readFileSync as oku, writeFileSync, mkdirSync, readdirSync } from 'node:fs'; import { dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const ARA = { latin: 'U+0-FF,U+131,U+2000-206F,U+2190-21FF,U+2212', 'latin-ext': 'U+100-130,U+132-2AF' };
const font = [500, 700].flatMap(w => Object.entries(ARA).map(([a, u]) => `@font-face{font-family:'Barlow Condensed';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${oku(`src/font/${a}-${w}.woff2`, 'base64')}) format('woff2');unicode-range:${u}}`)).join('');
// ayıklanmış fontta olmayan harf kullanıldıysa dur
const harf = new Set(oku('src/font/harf.txt', 'utf8')), eksik = [...new Set(readdirSync('src', { recursive: true }).filter(f => /\.(js|html)$/.test(f) && !f.startsWith('ses/') && !f.startsWith('film/')).map(f => oku('src/' + f, 'utf8')).join(''))].filter(c => c.charCodeAt(0) > 126 && !harf.has(c)); if (eksik.length) { console.error('Fontta yok, arac/font.py çalıştır:', eksik.join(' ')); process.exit(1); }
mkdirSync('dist', { recursive: true }); let kotu = 0;
for (const [giris, sablon, cikti] of [['src/oyun.js', 'src/sablon.html', 'dist/index.html']]) { const js = (await build({ entryPoints: [giris], bundle: true, minify: true, format: 'iife', loader: { '.webp': 'dataurl', '.ogg': 'dataurl', '.webm': 'dataurl' }, write: false, logLevel: 'error' })).outputFiles[0].text, h = oku(sablon, 'utf8').replace('@FONT@', () => font).replace('@JS@', () => js.replaceAll('</script', '<\\/script')); writeFileSync(cikti, h); const kb = Math.round(Buffer.byteLength(h) / 1024); console.log(cikti, kb, 'KB'); if (kb > 30000) { console.error('30 MB sınırı aşıldı'); kotu = 1; } }
process.exit(kotu);
