// Açılış filmi: gri dünyada tilki renklenir, renk her yere yayılır, küplerden ad belirir (arac/acilis.cjs + acilis.py). Dokununca geçilir; açılamaz ya da takılırsa oyun beklemez.
import VID from './film/acilis.webm';
export function filmKur(kutu, sesli, bitti) {
  const v = document.createElement('video'); let url = null, bit = 0, son = -1, bek = 0;
  const kapat = () => { if (bit) return; bit = 1; clearInterval(sayac); kutu.classList.add('sol'); bitti(); const v0 = v.volume; let i = 0; const s = setInterval(() => { v.volume = Math.max(0, v0 * (1 - ++i / 10)); if (i >= 10) { clearInterval(s); v.pause(); v.removeAttribute('src'); v.load(); if (url) URL.revokeObjectURL(url); kutu.remove(); } }, 50); };
  const cal = () => v.play().catch(e => { if (bit || document.hidden) return; if (e.name === 'NotAllowedError' && !v.muted) { v.muted = true; cal(); } else if (e.name !== 'AbortError') kapat(); });
  v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = !sesli; v.disablePictureInPicture = true; v.onended = v.onerror = kapat; v.onplaying = () => v.classList.add('oyn');
  const sayac = setInterval(() => { if (document.hidden) return; const t = v.currentTime; if (t !== son) { son = t; bek = 0; } else if (++bek > (t ? 8 : 14)) kapat(); }, 250);
  document.addEventListener('visibilitychange', () => { if (!bit) document.hidden ? v.pause() : cal(); }); kutu.addEventListener('pointerdown', e => { e.stopPropagation(); kapat(); });
  kutu.append(v); try { const s = atob(VID.slice(VID.indexOf(',') + 1)), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); v.src = url = URL.createObjectURL(new Blob([b], { type: 'video/webm' })); } catch { v.src = VID; } cal();
  return { v, kapat, get bitti() { return bit; } };
}
