// "Sorun bildir": ekranın resmini, telefonu ve son hataları tek mesajda toplar; kime gideceğini oyuncu seçer (paylaşma penceresi). Oyunun internet izni yoktur, kendiliğinden hiçbir yere bir şey gitmez
const TIP = ['Takıldı, dondu', 'Yanlış çalıştı', 'Görüntü bozuk', 'Ses garip', 'Başka bir şey'];
export function sorunKur({ bilgi, ses }) {
  const A = () => window.RenklenAndroid, d = document.createElement('button'), P = document.createElement('div'); let tip = -1, acik = 0;
  d.id = 'sorb'; d.className = 'kk'; d.setAttribute('aria-label', 'Sorun bildir'); d.hidden = true; d.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 21V4M6 5c4-3 8 3 12 0v9c-4 3-8-3-12 0"/></svg>'; P.id = 'sor'; P.hidden = true; document.body.append(d, P);
  const kapat = () => { acik = 0; P.hidden = true; P.innerHTML = ''; };
  const ac = () => { acik = 1; tip = -1; P.hidden = false; P.innerHTML = `<div class="pan hk" role="dialog" aria-label="Sorun bildir"><h1>Ne oldu?</h1><div class="tip">${TIP.map((t, i) => `<button class="ik" data-t="${i}" aria-pressed="false">${t}</button>`).join('')}</div><textarea rows="2" maxlength="400" placeholder="İstersen kısaca anlat" aria-label="Kısaca anlat"></textarea><p>Mesaja ${A()?.resimCek ? 'ekranın resmi, ' : ''}telefonun modeli ve oyundaki yerin eklenir. Kime göndereceğini sen seçersin.</p><button class="ana" data-g="1" style="flex:none">Gönder</button><button class="ik" data-g="0" style="flex:none">Vazgeç</button></div>`; };
  const gonder = async () => { const yazi = P.querySelector('textarea').value.trim(), m = ['Voxanima sorun bildirimi', tip >= 0 ? `Ne oldu: ${TIP[tip]}` : '', yazi && `Anlatım: ${yazi}`, '', bilgi()].filter((v, i) => v || i === 3).join('\n'); const b = P.querySelector('[data-g="1"]');
    if (A()?.sorun) { try { A().sorun(m); kapat(); return m; } catch { /* paylaşma açılamadı, aşağıdaki yol denenir */ } }
    try { if (navigator.share) { await navigator.share({ text: m }); kapat(); return m; } } catch (e) { if (e?.name === 'AbortError') return m; }
    try { await navigator.clipboard.writeText(m); b.textContent = 'Kopyalandı, mesaja yapıştır'; } catch { const t = P.querySelector('textarea'); t.removeAttribute('maxlength'); t.rows = 7; t.value = m; t.select(); b.textContent = 'Yazıyı kopyala'; } return m; };
  d.addEventListener('click', () => { ses(); try { A()?.resimCek?.(); } catch { /* resimsiz sürer */ } setTimeout(ac, A()?.resimCek ? 170 : 0); }); // resim, pencere açılmadan çekilir
  P.addEventListener('click', e => { if (e.target === P) { kapat(); return; } const b = e.target.closest('button'); if (!b) return; ses(); if (b.dataset.t) { tip = tip === +b.dataset.t ? -1 : +b.dataset.t; P.querySelectorAll('[data-t]').forEach((q, i) => { q.classList.toggle('sec', i === tip); q.setAttribute('aria-pressed', i === tip); }); } else if (b.dataset.g === '1') gonder(); else kapat(); });
  return { kapat, goster: v => { if (d.hidden === !v) return; d.hidden = !v; }, get acik() { return acik; }, gonder };
}
