// Açılış filmi: beş sahnelik video, yazıları oyun koyar. Açılamazsa ya da takılırsa hemen biter, oyun beklemez.
import VID from './film/acilis.webm'; import LVID from './film/logo.webm'; import LOGO from './film/logo.webp';
const blobU = V => { const s = atob(V.slice(V.indexOf(',') + 1)), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); return URL.createObjectURL(new Blob([b], { type: 'video/webm' })); };
// [başlangıç sn, bitiş sn, yazı]
export const YAZI = [[.8, 3.9, 'Veyra. Kimse burada yaşamak istemez.'], [4.8, 8.2, 'Ama gemiler yolunu yalnız bu taşla bulur.'], [9.1, 12.6, 'Herkes onun peşinde.'], [13.5, 17, 'Sana eski bir ocak kaldı.'], [18, 20.9, 'Aşağıda ne var, bilen yok.']];
export const yaziNe = t => YAZI.findIndex(y => t >= y[0] && t < y[1]);
export function filmKur(kutu, sesli, bitti) {
  const v = document.createElement('video'), p = document.createElement('p'); let url = null, son = -1, bit = 0, ilk = 0, bek = 0, yz = -2;
  const kapat = () => { if (bit) return; bit = 1; v.pause(); v.removeAttribute('src'); v.load(); if (url) URL.revokeObjectURL(url); kutu.hidden = true; kutu.innerHTML = ''; bitti(); };
  v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = !sesli; v.disablePictureInPicture = true; kutu.innerHTML = ''; kutu.append(v, p); kutu.hidden = false;
  const cal = () => v.play().catch(e => { if (bit || document.hidden) return; if (e.name === 'NotAllowedError' && !v.muted) { v.muted = true; cal(); } else if (e.name !== 'AbortError') kapat(); });
  // önce bellekten, olmazsa doğrudan
  v.onerror = () => { if (bit) return; if (url) { URL.revokeObjectURL(url); url = null; v.src = VID; cal(); } else kapat(); }; v.onended = kapat; v.onplaying = () => v.classList.add('ac'); // oynamadan görünmez: bazı telefonlar yerine kocaman oynat simgesi koyar
  try { v.src = url = blobU(VID); } catch { v.src = VID; } cal();
  return { v, kapat, get bitti() { return bit; }, dur(x) { if (!bit) { if (x) v.pause(); else cal(); } },
    adim(dt) { if (bit) return; const t = v.currentTime; if (t !== son) { son = t; bek = 0; ilk = 1; } else if ((bek += dt) > (ilk ? 4 : 6)) { kapat(); return; } const n = yaziNe(t); if (n !== yz) { yz = n; if (n >= 0) p.textContent = YAZI[n][2]; p.className = n >= 0 ? 'ac' : ''; } } };
}
// Başlangıç ekranındaki logo: animasyon bir kez sesiyle oynar, bitince ya da açılamazsa duran amblem kalır, taşı yanıp söner.
export function logoKur(kutu, sesli) {
  const v = document.createElement('video'); let url = null, bit = 0, bek = 0;
  kutu.className = ''; kutu.innerHTML = '<img class="am" alt="Veyra" draggable="false"><img class="ts" alt="" draggable="false"><i></i>'; for (const i of kutu.querySelectorAll('img')) i.src = LOGO;
  const son = () => { if (bit) return; bit = 1; clearTimeout(bek); kutu.className = 'dur'; v.pause(); v.remove(); v.removeAttribute('src'); v.load(); if (url) URL.revokeObjectURL(url); };
  v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = !sesli; v.disablePictureInPicture = true; v.onended = v.onerror = son; v.onplaying = () => { clearTimeout(bek); kutu.classList.add('ac'); };
  // tarayıcı dokunmadan ses açtırmazsa sessiz oynar; 6 saniyede başlamazsa duran amblem gelir
  const cal = () => v.play().catch(e => { if (bit || document.hidden) return; if (e.name === 'NotAllowedError' && !v.muted) { v.muted = true; cal(); } else if (e.name !== 'AbortError') son(); });
  kutu.append(v); bek = setTimeout(son, 6000); try { v.src = url = blobU(LVID); } catch { son(); return { v, kapat: son, dur() { } }; } cal();
  return { v, kapat: son, get bitti() { return bit; }, dur(x) { if (!bit) { if (x) v.pause(); else cal(); } } };
}
