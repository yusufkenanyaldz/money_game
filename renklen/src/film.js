// Açılış filmleri: 1 gri dev (yalnız ilk girişte, gri ilk boyamaya bağlanır), 2 her günkü açılış (kullanıcının seçtiği ilk film). Videolar sayfada #f1, #f2 içinde durur (derle.mjs). Dokununca geçilir; açılamaz ya da takılırsa oyun beklemez.
export const filmSec = n => n <= 1 ? 1 : 2; /* n: kaçıncı giriş */
// Film sürerken, solarken ve gittikten hemen sonra başlayan hiçbir dokunuş arkadaki oyuna geçmez; filmde basılıp sonra bırakılan parmak da sayılmaz
const SONRA = 450, OLAY = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'];
function bekci(kutu) {
  const tut = new Set(); let son = 0, kotu = 0; const kapali = () => !son || performance.now() - son < SONRA;
  const f = e => { const t = e.type, ic = kutu.contains(e.target); if (t === 'pointerdown') { if (kapali()) { tut.add(e.pointerId); kotu = 1; if (son) son = Math.max(son, performance.now() - SONRA + 300); /* peş peşe dokunan parmak durana kadar */ } else { tut.delete(e.pointerId); kotu = 0; } } const en = t === 'click' ? kotu || kapali() : t.startsWith('pointer') ? tut.has(e.pointerId) : kapali();
    if (en && !ic) { e.stopImmediatePropagation(); if (e.cancelable && t !== 'pointermove') e.preventDefault(); } if (t === 'pointerup' || t === 'pointercancel') { tut.delete(e.pointerId); setTimeout(() => { if (!tut.size) kotu = 0; }, 90); } /* parmağın ardından gelen tek tıklama da yutulur, sonrası serbest */ if (son && !kapali() && !tut.size && !kotu) for (const o of OLAY) removeEventListener(o, f, true); };
  for (const o of OLAY) addEventListener(o, f, { capture: true, passive: false }); return () => { son = performance.now(); };
}
export function filmKur(kutu, no, sesli, bitti) {
  const v = document.createElement('video'), g = document.createElement('canvas'), x = g.getContext('2d'); let url = null, ser = bekci(kutu), bit = 0, son = -1, bek = 0; g.width = 20; g.height = 12; kutu.dataset.no = no; const yuk = document.getElementById('f' + no), VID = yuk ? yuk.textContent : ''; for (const e of document.querySelectorAll('.fv')) e.remove(); /* okunan da okunmayan da bellekte kalmasın */
  const kapat = e => { if (bit) return; bit = 1; clearInterval(sayac); const N = no === 1 && e?.type === 'ended' ? 24 : 10; kutu.style.transitionDuration = N * .05 + 's'; kutu.classList.add('sol'); bitti(); const v0 = v.volume; let i = 0; const s = setInterval(() => { v.volume = Math.max(0, v0 * (1 - ++i / N)); if (i >= N) { clearInterval(s); v.pause(); v.removeAttribute('src'); v.load(); if (url) URL.revokeObjectURL(url); kutu.remove(); ser(); } }, 50); };
  const cal = () => v.play().catch(e => { if (bit || document.hidden) return; if (e.name === 'NotAllowedError' && !v.muted) { v.muted = true; cal(); } else if (e.name !== 'AbortError') kapat(); });
  v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = !sesli; v.disablePictureInPicture = true; v.onended = v.onerror = kapat; v.onplaying = () => v.classList.add('oyn');
  const sayac = setInterval(() => { if (document.hidden) return; const t = v.currentTime; if (t !== son) { son = t; bek = 0; } else if (++bek > (t ? 8 : 14)) kapat(); }, 250);
  const yan = () => { if (!kutu.isConnected) return; if (kutu.clientWidth > kutu.clientHeight * .66 && v.currentTime > 0) { x.globalAlpha = .12; x.drawImage(v, 0, v.videoHeight * .2, v.videoWidth, v.videoHeight * .6, 0, 0, 20, 12); } requestAnimationFrame(yan); }; /* geniş ekranda yanlar siyah kalmasın: filmin kendi renkleri hafifçe yayılır */
  document.addEventListener('visibilitychange', () => { if (!bit) document.hidden ? v.pause() : cal(); }); kutu.addEventListener('pointerdown', e => e.stopPropagation()); kutu.addEventListener('click', e => { e.stopPropagation(); kapat(); }); /* basınca değil bırakınca kapanır: yoksa aynı dokunuş arkadaki KOŞ'a geçer */
  kutu.append(g, v); yan(); try { if (!VID) throw 0; const s = atob(VID), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); v.src = url = URL.createObjectURL(new Blob([b], { type: 'video/webm' })); cal(); } catch { setTimeout(kapat, 0); }
  return { v, kapat, get bitti() { return bit; } };
}
