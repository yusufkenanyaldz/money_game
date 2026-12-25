# Hırsızın karelerini pişirir: python arac/hirsiz.py <klasör>  (numpy, scipy, pillow, ffmpeg)
# klasörde pembe fonlu, tam üstten, başı yukarıda: yuru.mp4, cal.mp4, yakala.mp4 (1280x720). Çıktı: src/doku/hirsiz.webp + hirsiz.js
import sys, os, subprocess, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import label, binary_dilation, binary_erosion, distance_transform_edt, gaussian_filter1d
from PIL import Image
HAM, CIK = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'doku'); W, H = 1280, 720; GOZ, SUT = 256, 10; SIRT = 98 # göz boyu, sütun, kabuğun gözdeki genişliği
def oku(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HAM}/{f}.mp4', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, 'u1').reshape(-1, H, W, 3)
def ayir(k): # pembe fon: gölge de aynı renk tonunda, o yüzden parlaklığa bölünür
    a = k.astype('f4'); m = np.minimum(a[..., 0], a[..., 2]); u = np.maximum(a[..., 0], a[..., 2]); e = (m - a[..., 1]) / np.maximum(u, 24); al = 1 - np.clip((e - .12) / .5, 0, 1); al[e > .62] = 0
    ce = binary_erosion(al > .5, iterations=2); l, _ = label(ce); s = np.bincount(l.ravel()); s[0] = 0; ana = binary_dilation(l == s.argmax(), iterations=5); al = al * ana # kopan kristaller atılır
    bg = np.median(a[:40, :60].reshape(-1, 3), 0); c = (a - (1 - al[..., None]) * bg) / np.maximum(al[..., None], .2); g = c[..., 1]; c[..., 0] = np.minimum(c[..., 0], g * 1.7 + 14); c[..., 2] = np.minimum(c[..., 2], g * 1.05 + 6); return np.clip(c, 0, 255), al
def olc(al): # kabuk: bacaklar aşındırılınca kalan gövde
    k = binary_erosion(al[::4, ::4] > .5, iterations=8); l, _ = label(k); s = np.bincount(l.ravel()); s[0] = 0; y, x = np.where(l == s.argmax()); gen = np.bincount(y, minlength=1); return x.mean() * 4 + 2, y.mean() * 4 + 2, (np.sort(gen)[-8:].mean() + 16) * 4
def pisir(q):
    (c, al), (x, y, g) = q; s = SIRT / g; ix = distance_transform_edt(al < .9, return_distances=False, return_indices=True); c = c[ix[0], ix[1]]; im = Image.fromarray(np.dstack([c, al * 255]).round().astype('u1'), 'RGBA'); r = GOZ / 2 / s; kut = (x - r, y - r, x + r, y + r)
    f = lambda i: np.array(i.transform((GOZ * 3, GOZ * 3), Image.EXTENT, kut, Image.BILINEAR).resize((GOZ, GOZ), Image.BOX)); A = f(im.getchannel('A')); A[[0, -1]] = 0; A[:, [0, -1]] = 0; return np.dstack([f(im.convert('RGB')), A])
G, D = [], {}
for ad, kr in (('yuru', None), ('cal', range(74, 119, 2)), ('yakala', range(40, 93, 2))): # cal: 122. kareden sonra kafa ters döner, kullanılmaz
    V = oku(ad)
    if kr is None: kc = V[:, ::6, ::6].astype('f4'); b = min((float(sum(np.abs(kc[a + j] - kc[a + n + j]).mean() for j in range(3))), a, n) for a in range(8, 180) for n in range(22, 31)); print('döngü', b); kr = range(b[1], b[1] + b[2])
    with ThreadPoolExecutor(4) as h: M = list(h.map(lambda i: ayir(V[i]), kr)); Y = np.array(list(h.map(lambda m: olc(m[1]), M)))
    if ad != 'yakala': Y[:] = np.median(Y, 0)
    else: j = 6; Y[j:, 2] = Y[j, 2]; Y = gaussian_filter1d(Y, 2, axis=0, mode='nearest') # kamera baştan uzaklaşıyor; kıvrılınca boy sabit
    with ThreadPoolExecutor(4) as h: R = list(h.map(pisir, zip(M, Y)))
    D[ad] = [len(G), len(R)]; G += R; print(ad, len(R), 'kabuk', Y[0].round(), Y[-1].round(), 'kenara değen', sum(bool((r[2, :, 3] > 90).any() or (r[:, 2, 3] > 90).any() or (r[:, -3, 3] > 90).any()) for r in R))
sat = -(-len(G) // SUT); A = np.zeros((sat * GOZ, SUT * GOZ, 4), 'u1')
for i, g in enumerate(G): A[i // SUT * GOZ:(i // SUT + 1) * GOZ, i % SUT * GOZ:(i % SUT + 1) * GOZ] = g
Image.fromarray(A, 'RGBA').save(f'{CIK}/hirsiz.webp', quality=84, alpha_quality=90, method=4, exact=True); open(f'{CIK}/hirsiz.js', 'w').write('// arac/hirsiz.py üretir\n' + f"export const HRS = {{ sut: {SUT}, sat: {sat}, " + ', '.join(f'{k}: {v}' for k, v in D.items()) + ' };\n'); print(A.shape, os.path.getsize(f'{CIK}/hirsiz.webp') // 1024, 'KB')
