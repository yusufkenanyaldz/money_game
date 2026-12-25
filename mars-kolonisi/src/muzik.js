// Müzik: ~12 sn'lik parçalar sırası gelince açılır, bindirilerek dikişsiz çalınır; bellekte en çok birkaç parça durur.
import { PARCA, KIRIK, BIN } from './ses/dizin.js';
const ac = (c, u) => { const s = atob(u.slice(u.indexOf(',') + 1)), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); return new Promise((o, k) => { const p = c.decodeAudioData(b.buffer, o, k); p?.catch?.(k); }); };
// kırılma örnekleri: ad -> tampon (beş kırılma, birer saniye). Açılamazsa boş kalır, hesaplanan ses çalar.
export function kirikAc(c, K) { for (const a in KIRIK) ac(c, KIRIK[a]).then(b => { K[a] = b; }, () => { }); }
export function muzikKur(c, cikis) {
  const G = c.createGain(); G.gain.value = .8; const P = c.createBiquadFilter(); P.type = 'highshelf'; P.frequency.value = 380; P.gain.value = 8; G.connect(P); P.connect(cikis); /* küçük hoparlörde melodi duyulsun */ const yer = {}, ger = {}; let ad = null, su = null, bozuk = 0, acik = 1;
  const birak = (s, sn) => { const t = c.currentTime; s.g.gain.cancelScheduledValues(t); s.g.gain.setValueAtTime(s.g.gain.value, t); s.g.gain.linearRampToValueAtTime(0, t + sn); s.bitti = 1; for (const k of s.kay) try { k.stop(t + sn + .1); } catch { } setTimeout(() => s.g.disconnect(), sn * 1000 + 400); };
  const hat = a => { const g = c.createGain(), t = c.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 3); g.connect(G); return { ad: a, g, i: yer[a] || 0, son: 0, kay: [], mes: 0, bitti: 0 }; };
  const besle = s => { if (s.mes || bozuk || s.son - c.currentTime > 5) return; s.mes = 1; const L = PARCA[s.ad], i = s.i; ac(c, L[i]).then(b => { s.mes = 0; if (s.bitti) return; const t = Math.max(s.son, c.currentTime + .06), n = c.createBufferSource(), e = c.createGain(), d = b.duration; n.buffer = b; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + BIN); e.gain.setValueAtTime(1, t + d - BIN); e.gain.linearRampToValueAtTime(0, t + d); n.connect(e); e.connect(s.g); n.start(t); s.kay.push(n); n.onended = () => { e.disconnect(); s.kay = s.kay.filter(k => k !== n); }; s.son = t + d - BIN; s.i = (i + 1) % L.length; yer[s.ad] = i; ger[s.ad] = (ger[s.ad] || 0) + 1; }, () => { s.mes = 0; bozuk = 1; }); };
  return { get var() { return !bozuk; }, get ad() { return ad; }, get acik() { return acik; }, ger, get hat() { return su; }, ayar(v) { acik = v; }, // istenen parça; sus: müzik sönsün
    adim(yeni, sus) { const h = sus || !acik || bozuk ? null : yeni; if (h !== ad) { if (su) birak(su, sus ? 1.2 : 2.6); su = h ? hat(h) : null; ad = h; } if (su) besle(su); } };
}
