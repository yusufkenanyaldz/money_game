import { build } from 'esbuild'; import fs from 'fs';
const DEN = process.argv.includes('--deneme'), CIK = DEN ? 'dist/deneme.html' : 'dist/index.html'; // --deneme: boşlukta boyama denemesi, asıl oyundan ayrı dosya ve ayrı kayıt
const r = await build({ entryPoints: ['src/oyun.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022', define: { DENEME: String(DEN) }, loader: { '.webm': 'dataurl' } });
const F = 'node_modules/@fontsource/rubik/files/rubik-', f = [500, 700].flatMap(w => [['latin', 'U+0000-00FF,U+2000-206F,U+20AC,U+2212'], ['latin-ext', 'U+0100-02BA,U+1E00-1E9F']].map(([a, u]) => `@font-face{font-family:Rubik;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}${a}-${w}-normal.woff2`).toString('base64')}) format('woff2');unicode-range:${u}}`)).join('');
const kod = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'), h = fs.readFileSync('src/sablon.html', 'utf8').replace('/*FONT*/', () => f).replace('/*KOD*/', () => kod);
fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync(CIK, h); console.log(CIK, Math.round(h.length / 1024), 'KB');
