// On iki hayvanın gözü her yaşta önden görünür, iki tarafta da göz küpü vardır
import { HAYVAN } from '../src/modeller.js'; import { gorunus } from '../src/buyu.js';
let k = 0; const T = (a, v, e = '') => { if (!v) { k++; console.log(' ✗ HATA', a, e); } };
for (let i = 0; i < HAYVAN.length; i++) for (const y of [1, 2, 3]) { const m = gorunus(i, { y, o: 0, k: 0 }), kaf = m.adlar.indexOf('kafa'); for (const s of [1, 2]) { const L = m.kup.filter(q => q.goz === s); T(`${m.ad} yaş ${y}: göz var`, L.length); const on = L.filter(q => !m.kup.some(w => w.p === kaf && Math.abs(w.x - q.x) < .1 && Math.abs(w.y - q.y) < .1 && w.z < q.z - .01)); T(`${m.ad} yaş ${y}: göz önden görünür`, on.length, s); } }
console.log('kötü:', k); process.exitCode = k ? 1 : 0;
