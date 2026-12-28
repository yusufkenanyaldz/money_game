// Koşuda parmağın izinden hamle çıkarır (çizimsiz, node'da da çalışır). Parmak kalkmadan art arda hamle yapılabilir:
// yön belirgin biçimde değişince ya da parmak bir an durup yeniden kayınca yeni hamle sayılır. Kavisli tek kaydırma tek hamledir.
const ILK = 22, YAN = 30, TERS = 46, DURUP = 30, ters = { sol: 'sag', sag: 'sol', yukari: 'asagi', asagi: 'yukari' };
const yonu = (X, Y) => Math.abs(X) > Math.abs(Y) ? X < 0 ? 'sol' : 'sag' : Y < 0 ? 'yukari' : 'asagi';
export const parmak = (x, y, t) => ({ x, y, t, yapti: 0, son: null, sonT: 0, iz: [] });
export function ilerle(k, x, y, t) {
  const ver = h => { k.yapti++; k.son = h; k.sonT = t; k.iz = [[x, y, t]]; return h; };
  if (!k.yapti) return Math.max(Math.abs(x - k.x), Math.abs(y - k.y)) > ILK ? ver(yonu(x - k.x, y - k.y)) : null;
  const iz = k.iz, s = iz.at(-1); if (t - s[2] > 80) { k.son = null; iz.length = 0; iz.push(s); k.x = s[0]; k.y = s[1]; } // parmak durmuştu
  iz.push([x, y, t]); while (iz.length > 2 && t - iz[1][2] > 170) iz.shift();
  const e = iz.find(q => t - q[2] <= 100) || s; if (t - iz[0][2] > 90 && Math.hypot(x - e[0], y - e[1]) < 6 && t - e[2] > 70) { k.son = null; k.x = x; k.y = y; return null; } // çok yavaş: duruyor sayılır, başlangıç onunla gelir
  if (!k.son) { const X = x - k.x, Y = y - k.y; return Math.max(Math.abs(X), Math.abs(Y)) > DURUP ? ver(yonu(X, Y)) : null; }
  if (t - k.sonT < 50) return null;
  for (const [a, b] of iz) { const X = x - a, Y = y - b, h = yonu(X, Y); if (h === k.son) continue; const u = Math.max(Math.abs(X), Math.abs(Y)), v = Math.min(Math.abs(X), Math.abs(Y)); if (u > (h === ters[k.son] ? TERS : YAN) && u > v * 2.2) return ver(h); }
  return null;
}
