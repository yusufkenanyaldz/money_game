# Mağaza görselleri: üst görsel (1024x500), simge (512), sekiz ekran resmi (1080x1920). python3 -I arac/magaza.py <ham klasör> <çıktı klasörü>
# ham klasörde: ust.png (arac/magaza.cjs), s51.png ile b51.png (arac/acilis-ad.cjs <ham> ad) ve arac/resim.cjs çıktıları
import sys, os
import numpy as np
from PIL import Image
H, C = sys.argv[1:3]; os.makedirs(C, exist_ok=True)
a = np.asarray(Image.open(H + '/ust.png').convert('RGB')).astype(float); h, w = a.shape[:2]; B = 40
# renk tilkiden yayılır: sağ renkli, sol gri, sınır küp küp
yy, xx = np.mgrid[0:h, 0:w]; bx, by = xx // B, yy // B; r = ((bx * 73856093 ^ by * 19349663) % 97) / 97
k = np.clip((bx * B / w - .36 - .06 * np.sin(by * .55)) / .16, 0, 1); renk = (k > r * .999).astype(float)[..., None]
g = a @ [.3, .59, .11]; gri = np.stack([g * .93, g * .93, g * .98], -1) * .86
o = Image.fromarray(np.clip(a * renk + gri * (1 - renk), 0, 255).astype('u1'))
S, Z = [np.asarray(Image.open(f'{H}/{q}51.png').convert('RGB')).astype(float) for q in 'sb']; al = np.clip(1 - (Z - S).mean(-1) / 255, 0, 1); al[al < .02] = 0
ad = Image.fromarray(np.dstack([np.clip(S / np.maximum(al, .02)[..., None], 0, 255), al * 255]).astype('u1')); ad = ad.crop(ad.getchannel('A').getbbox()); gen = int(w * .5); ad = ad.resize((gen, ad.height * gen // ad.width), Image.LANCZOS)
gl = Image.new('RGBA', ad.size, (20, 10, 14, 0)); gl.putalpha(ad.getchannel('A').point(lambda v: v * 6 // 10)); o.paste(gl, (int(w * .05) + 6, int(h * .36) + 9), gl); o.paste(ad, (int(w * .05), int(h * .36)), ad)
o.resize((1024, 500), Image.LANCZOS).save(C + '/ust-gorsel-1024x500.png')
Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../android/simge.png')).convert('RGBA').resize((512, 512), Image.LANCZOS).save(C + '/simge-512.png', optimize=True)
for i, f in enumerate(['boya-2-yarim-tilki', 'boya-6-gozunu-acti', 'kosu-kaplan', 'karga-2-kaciyor', 'yay-tilki', 'dev-4-sirtinda', 'koy-1', 'taslar-1'], 1): Image.open(f'{H}/{f}.png').convert('RGB').save(f'{C}/ekran-{i}.jpg', quality=93)
for f in sorted(os.listdir(C)): print(f, Image.open(C + '/' + f).size, os.path.getsize(C + '/' + f) // 1024, 'KB')
