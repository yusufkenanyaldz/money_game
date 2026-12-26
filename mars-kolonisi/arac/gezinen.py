# Üste gezen astronotu pişirir: python arac/gezinen.py <klasör>  (numpy, scipy, pillow, opencv, ffmpeg ister)
# klasörde yeşil perdeli arka-yuru, arka-kos, don (sağ yan → arka → sol yan → ön), selam (.mp4). Çıktı: src/doku/gezinen.webp + gezinen.js
import sys, os, subprocess, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import label, binary_dilation, distance_transform_edt, gaussian_filter1d
from PIL import Image
HAM, CIK = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'doku'); W, H = 720, 952
BOY, HW, HH, AY, SUT = 360, 236, 384, 376, 17; AX = HW // 2
# don'un 62-86. kareleri sık örneklenir: videoda dönüş orada hızlanıyor
# ad: (ilk kare, son kare, kat, döngü mü, adım). Kat 2: ara kareler hareket tahminiyle üretilir (48 kare/sn)
KLIP = { 'yuru': ('arka-yuru', 123, 154, 2, 1, 1), 'kos': ('arka-kos', 115, 137, 2, 1, 1), 'don': ('don', 8, 180, 1, 0, 2), 'selam': ('selam', 48, 104, 1, 0, 2) }
def oku(ad, kat, a, b): # videonun üstü altı siyah bantlı: kesilir
    s = f'trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS,crop=1080:1428:0:246,scale={W}:{H}:flags=lanczos' + (f',minterpolate=fps={24 * kat}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none' if kat > 1 else '')
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HAM}/{ad}.mp4', '-vf', s, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, 'u1').reshape(-1, H, W, 3)
def ayir(k):
    a = k.astype('f4'); bg = np.median(a[10:60, 5:60].reshape(-1, 3), 0); e = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); eb = bg[1] - max(bg[0], bg[2]); al = 1 - np.clip((e - 12) / (eb * .8 - 12), 0, 1)
    l, _ = label(al > .5); s = np.bincount(l.ravel()); s[0] = 0; ana = l == s.argmax(); al = al * binary_dilation(ana, iterations=3); c = (a - (1 - al[..., None]) * bg) / np.maximum(al[..., None], .15); c[..., 1] = np.minimum(c[..., 1], c[..., 0] * .55 + c[..., 2] * .45 + 3); return np.clip(c, 0, 255), al, ana
def on(r): q = r.copy(); q[..., :3] *= q[..., 3:] / 255; return q
def son(q): r = q.copy(); r[..., :3] = q[..., :3] / np.maximum(q[..., 3:] / 255, 1 / 255); return r
yy, xx = np.mgrid[0:HH, 0:HW].astype('f4')
def buk(p, q, w): # iki kare arası: her parça kendi yolunda yürütülür, kopya görünmez
    P, Q = on(p), on(q); gri = lambda z: np.clip(z[..., :3].mean(-1) * .75 + z[..., 3] * .25, 0, 255).astype('u1'); d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); d.setFinestScale(0); a, b = gri(P), gri(Q); f, g = d.calc(a, b, None), d.calc(b, a, None)
    al = lambda z, u: cv2.remap(z, xx - u[..., 0], yy - u[..., 1], cv2.INTER_LINEAR); A, B = al(P, f * w), al(Q, g * (1 - w)); h = np.clip(w * 3 - 1, 0, 1); return son(A * (1 - h) + B * h)
def olcu(m): # kafanın ortası, tepesi, ayak altı
    y, x = np.where(m); t, d = y.min(), y.max() + 1; q = x[y < t + (d - t) * .13]; return (q.min() + q.max()) / 2, t, d
# duruştan adıma ve el siperine geçiş: gerçek duruş (don 34) ile hedef kare arasındaki hareket üretilir, resimler üst üste solmaz
def gecis(p, q, n):
    P, Q = on(p.astype('f4')), on(q.astype('f4')); gri = lambda z: np.clip(z[..., :3].mean(-1) * .75 + z[..., 3] * .25, 0, 255).astype('u1'); d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); d.setFinestScale(0); a, b = gri(P), gri(Q); f, g = [cv2.GaussianBlur(z, (0, 0), 5) for z in (d.calc(a, b, None), d.calc(b, a, None))]; al = lambda z, u: cv2.remap(z, xx - u[..., 0], yy - u[..., 1], cv2.INTER_LINEAR); R = []
    for j in range(n):
        v = j / (n - 1); h = np.clip(v * 2 - .5, 0, 1); R.append(np.clip(son(al(P, f * v) * (1 - h) + al(Q, g * (1 - v)) * h), 0, 255).round().astype('u1'))
    R[0], R[-1] = p, q; return R
G, D, hedef = [], {}, None
for ad, (dos, a, b, kat, dongu, adim) in KLIP.items():
    a0 = max(0, a - 3); V = oku(dos, kat, a0, min(192, b + 9)); n0 = (a - a0) * kat; ek = 8 if dongu else 0; L = list(range(n0, n0 + (b - a) * kat + ek, adim)); L = L[:62] + list(range(L[62], L[74])) + L[74:] if ad == 'don' else L; print(ad, len(V), 'kare', L[0], L[-1]); L = [min(i, len(V) - 1) for i in L]
    with ThreadPoolExecutor(4) as h: P = list(h.map(lambda i: ayir(V[i]), L))
    O = np.array([olcu(p[2]) for p in P], 'f8'); n = len(L) - ek; boy = np.percentile(O[:, 2], 85) - np.median(O[:, 1]); s = BOY / boy
    x = gaussian_filter1d(O[:, 0], 1.2, mode='nearest'); tp = O[:, 1]; k = (tp[n + ek - 1] - tp[ek - 1]) / n if dongu else 0; y = np.percentile(O[:, 2], 85) + (np.arange(len(L)) - len(L) / 2) * k # kayma giderilir, adımın iniş çıkışı kalır
    if ad == 'don': y = np.full(len(L), np.median(O[:, 2]))
    def koy(q):
        (c, al, _), fx, fy = q; ix = distance_transform_edt(al < .9, return_distances=False, return_indices=True); c = c[ix[0], ix[1]]; im = Image.fromarray(np.dstack([c, al * 255]).round().astype('u1'), 'RGBA'); kut = (fx - AX / s, fy - AY / s, fx + (HW - AX) / s, fy + (HH - AY) / s)
        f = lambda z: np.array(z.transform((HW * 3, HH * 3), Image.EXTENT, kut, Image.BICUBIC).resize((HW, HH), Image.BOX)).astype('f4'); A = f(im.getchannel('A')); A[[0, -1]] = 0; A[:, [0, -1]] = 0; return np.dstack([f(im.convert('RGB')), A])
    with ThreadPoolExecutor(4) as h: R = list(h.map(koy, zip(P, x, y)))
    if dongu: # sonu başına bükülerek bağlanır
        for j in range(ek):
            R[j] = buk(R[n + j].astype('f4'), R[j].astype('f4'), (j + 1) / (ek + 1))
        R = R[:n]
    orn = R if ad != 'don' else R[28:44]; m = np.array([np.median(r[60:200][r[60:200, :, 3] > 250][:, :3], 0) for r in orn]).mean(0); hedef = m if hedef is None else hedef; kz = (hedef / m)[None, None]; print('  boy', round(boy), 'renk', kz.ravel().round(3), 'kafa oynaması', round(float(np.std(O[:, 0] - x) * s), 2), 'kenar', sum(bool((r[:, 1, 3] > 90).any() or (r[:, -2, 3] > 90).any() or (r[1, :, 3] > 90).any()) for r in R))
    for r in R: r[..., :3] *= kz
    if ad == 'yuru': yr = R
    if ad == 'kos': # koşu, yürüyüşle aynı adım evresinden başlasın: bacak biçimi en çok uyan kayma
        bc = lambda q: (np.array([q[int(i * len(q) / 32)][230:, :, 3] for i in range(32)]) > 128).astype('f4'); ya, ka = bc(yr), bc(R); u = [float(np.abs(ya - np.roll(ka, -j, 0)).mean()) for j in range(32)]; j = int(np.argmin(u)); kay = round(j * len(R) / 32); print('  evre', j, np.round(u, 3).tolist()); R = R[kay:] + R[:kay]
    R = [np.clip(r, 0, 255).round().astype('u1') for r in R]
    if ad == 'don': R = R[:68] + [z for i in range(68, 77) for z in (R[i], gecis(R[i], R[i + 1], 3)[1])] + R[77:] # en hızlı yere birer ara kare
    D[ad] = [len(G), len(R)]; G += R
dur = G[D['don'][0] + 34]
for ad, q, n in (('gec0', G[D['yuru'][0] + 12], 14), ('gec1', G[D['yuru'][0] + 43], 14), ('gec2', G[D['selam'][0]], 10)): D[ad] = [len(G), n]; G += gecis(dur, q, n)
for ad, a, b in (('gec3', 16, 66), ('gec4', 103, 103)): D[ad] = [len(G), 10]; G += gecis(G[D['don'][0] + a], G[D['don'][0] + b][:, ::-1].copy(), 10) # yan ve ön: aynalanan yarıya bağlanır (açıları gezinen.js kareYon'da)
sat = -(-len(G) // SUT); A = np.zeros((sat * HH, SUT * HW, 4), 'u1')
for i, g in enumerate(G): y, x = i // SUT * HH, i % SUT * HW; A[y:y + HH, x:x + HW] = g
Image.fromarray(A, 'RGBA').save(f'{CIK}/gezinen.webp', quality=84, alpha_quality=92, method=4, exact=True)
open(f'{CIK}/gezinen.js', 'w').write('// arac/gezinen.py üretir\n' + f"export const GZN = {{ w: {HW}, h: {HH}, sut: {SUT}, sat: {sat}, boy: {BOY}, ax: {AX}, ay: {AY}, " + ', '.join(f'{k}: {v}' for k, v in D.items()) + ' };\n'); print(A.shape, len(G), os.path.getsize(f'{CIK}/gezinen.webp') // 1024, 'KB')
