# Astronot karelerini pişirir: python arac/astro.py <klasör>  (numpy, scipy, pillow, ffmpeg ister)
# klasörde yeşil perdeli, sağa bakan durus, comelme, sicrama, inis ve varsa sevinc (.mp4). Çıktı: src/doku/astro.webp + src/doku/astro.js
import sys, os, subprocess, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import label, binary_dilation, distance_transform_edt, gaussian_filter1d
from PIL import Image
HAM, CIK = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'doku'); W, H = 720, 1280
HW, HH, SUT = 184, 296, 22   # göz genişliği, yüksekliği, sütun
BOY, AX, AY = 262, 88, 286   # ayakta boy, ayağın gözdeki yeri (piksel)
# ad: kareler, ayaktaki boy (videoda piksel), sabitlenen yer (ayak / baş)
KLIP = { 'durus': (None, 1148, 'ayak'), 'comelme': (range(24, 121, 3), 1124, 'ayak'), 'sicrama': (None, 1022, 'bas'), 'inis': (range(50, 151, 2), 1136, 'ayak'), 'sevinc': (range(8, 35), 0, 'ayak') } # sevinc: 36. karede ışık patlar, kamera yaklaşır; boy her karede ölçülür
SUZ = { 'sevinc': 'crop=810:1440:200:240,scale=720:1280' } # siyah bantlı video
def oku(f, ad): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', SUZ.get(ad, 'null'), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, 'u1').reshape(-1, H, W, 3)
def ayir(k): # yeşil perde: saydamlık, yeşil sızıntısı, en büyük parça
    a = k.astype('f4'); bg = np.median(a[:40, :60].reshape(-1, 3), 0); e = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); eb = bg[1] - max(bg[0], bg[2]); al = 1 - np.clip((e - 14) / (eb * .8 - 14), 0, 1)
    l, _ = label(al > .5); s = np.bincount(l.ravel()); s[0] = 0; ana = l == s.argmax(); al = al * binary_dilation(ana, iterations=3); c = (a - (1 - al[..., None]) * bg) / np.maximum(al[..., None], .15); c[..., 1] = np.minimum(c[..., 1], np.maximum(c[..., 0] * .97, c[..., 2])); return np.clip(c, 0, 255), al, ana
def yerler(ana, sabit):
    y, x = np.where(ana); 
    if sabit == 'ayak': return x[y > y.max() - 28].mean(), y.max() + 1
    u = y.min(); return x[y < u + 150].mean(), u
def pisir(is_):
    k, sabit, (fx, fy, olc) = is_; c, al, ana = ayir(k); s = BOY / olc
    ox, oy = (AX, AY) if sabit == 'ayak' else (AX + 5, AY - BOY)
    ix = distance_transform_edt(al < .9, return_distances=False, return_indices=True); c = c[ix[0], ix[1]] # kenar rengi dışa taşsın
    im = Image.fromarray(np.dstack([c, al * 255]).round().astype('u1'), 'RGBA'); kut = (fx - ox / s, fy - oy / s, fx + (HW - ox) / s, fy + (HH - oy) / s)
    rgb = im.convert('RGB').transform((HW * 3, HH * 3), Image.EXTENT, kut, Image.BILINEAR).resize((HW, HH), Image.BOX); a = im.getchannel('A').transform((HW * 3, HH * 3), Image.EXTENT, kut, Image.BILINEAR).resize((HW, HH), Image.BOX); a = np.array(a); a[[0, -1]] = 0; a[:, [0, -1]] = 0; return np.dstack([np.array(rgb), a]), bool((a[1] > 90).any() or (a[:, 1] > 90).any() or (a[:, -2] > 90).any())
G, D = [], {}
for ad, (kr, olc, sabit) in KLIP.items():
    f = f'{HAM}/{ad}.mp4'
    if not os.path.exists(f): continue
    V = oku(f, ad)
    if kr is None: # başı sonuna bağlanan döngü: [ilk kare aralığı, uzunluk, adım]
        A, U, st = ((0, 110), (96, 128), 2) if ad == 'durus' else ((84, 170), (56, 100), 1); kc = V[:, ::8, ::8].astype('f4'); iyi = min(((float(np.abs(kc[a] - kc[a + n]).mean() + np.abs(kc[a + 3] - kc[a + n + 3]).mean()), a, n) for a in range(*A) for n in range(U[0], U[1], st) if a + n + 3 < len(V))); print('döngü', iyi); kr = range(iyi[1], iyi[1] + iyi[2], st)
    with ThreadPoolExecutor(4) as h: M = list(h.map(lambda i: ayir(V[i])[2], kr))
    Y = np.array([(*yerler(m, sabit), olc or np.ptp(np.where(m)[0]) + 1) for m in M], 'f8')
    if sabit == 'ayak' and olc: Y[:, :2] = np.median(Y[:, :2], 0) # ayak yerinden oynamaz
    else: Y = gaussian_filter1d(Y, 2, axis=0, mode='nearest') # ölçüm titremesi görünmesin
    with ThreadPoolExecutor(4) as h: R = list(h.map(pisir, [(V[i], sabit, y) for i, y in zip(kr, Y)]))
    D[ad] = [len(G), len(R)]; G += [r[0] for r in R]; print(ad, len(R), 'kare, kenara değen', sum(r[1] for r in R))
sat = -(-len(G) // SUT); A = np.zeros((sat * HH, SUT * HW, 4), 'u1')
for i, g in enumerate(G): y, x = i // SUT * HH, i % SUT * HW; A[y:y + HH, x:x + HW] = g
Image.fromarray(A, 'RGBA').save(f'{CIK}/astro.webp', quality=82, alpha_quality=90, method=4, exact=True)
open(f'{CIK}/astro.js', 'w').write('// arac/astro.py üretir\n' + f"export const ASTRO = {{ w: {HW}, h: {HH}, sut: {SUT}, sat: {sat}, boy: {BOY}, ax: {AX}, ay: {AY}, " + ', '.join(f'{k}: {v}' for k, v in D.items()) + ' };\n'); print(A.shape, os.path.getsize(f'{CIK}/astro.webp') // 1024, 'KB')
