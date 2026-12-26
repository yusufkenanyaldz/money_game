# Üste gezen astronotu pişirir: python arac/gezinen.py <klasör>  (numpy, scipy, pillow, opencv, ffmpeg ister)
# klasörde yeşil perdeli don (sağ yan → arka → sol yan → ön) ve hepsi don'un arka karesiyle (34) başlayan yuru, kos, gok (.mp4): dur → hareket → dur. Çıktı: src/doku/gezinen.webp + gezinen.js
import sys, os, subprocess, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
from scipy.ndimage import label, binary_dilation, distance_transform_edt, gaussian_filter1d
from PIL import Image
HAM, CIK = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'doku')
BOY, HW, HH, AY, SUT = 360, 236, 384, 376, 30; AX = HW // 2
def oku(ad, kat, a, b, kes='crop=1080:1428:0:246,scale=720:952'): # kat 2: ara kareler hareket tahminiyle üretilir (48 kare/sn)
    s = f'trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS,{kes}:flags=lanczos' + (f',minterpolate=fps={24 * kat}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none' if kat > 1 else ''); w, h = map(int, kes.split('scale=')[1].split(':'))
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HAM}/{ad}.mp4', '-vf', s, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, 'u1').reshape(-1, h, w, 3)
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
def koy(q): # bir kareyi levha gözüne oturtur: başın ortası AX'te, ayak altı AY'de
    (c, al, _), fx, fy, s = q; ix = distance_transform_edt(al < .9, return_distances=False, return_indices=True); c = c[ix[0], ix[1]]; im = Image.fromarray(np.dstack([c, al * 255]).round().astype('u1'), 'RGBA'); kut = (fx - AX / s, fy - AY / s, fx + (HW - AX) / s, fy + (HH - AY) / s)
    f = lambda z: np.array(z.transform((HW * 3, HH * 3), Image.EXTENT, kut, Image.BICUBIC).resize((HW, HH), Image.BOX)).astype('f4'); A = f(im.getchannel('A')); A[[0, -1]] = 0; A[:, [0, -1]] = 0; return np.dstack([f(im.convert('RGB')), A])
hep = lambda f, L: list(ThreadPoolExecutor(4).map(f, L)); tam = lambda r: np.clip(r, 0, 255).round().astype('u1')
def renk(r): m = r[60:200]; return np.median(m[m[..., 3] > 250][:, :3], 0)
def donus():
    V = oku('don', 1, 5, 189); L = list(range(3, 175, 2)); L = L[:62] + list(range(L[62], L[74])) + L[74:]; P = hep(lambda i: ayir(V[i]), L); O = np.array([olcu(p[2]) for p in P], 'f8'); s = BOY / (np.percentile(O[:, 2], 85) - np.median(O[:, 1])); x = gaussian_filter1d(O[:, 0], 1.2, mode='nearest'); y = np.median(O[:, 2])
    R = [tam(koy((p, a, y, s))) for p, a in zip(P, x)]; return R[:68] + [z for i in range(68, 77) for z in (R[i], gecis(R[i], R[i + 1], 3)[1])] + R[77:] # videoda dönüşün hızlandığı yer sık örneklenir, birer ara kare alır
def video(ad, kat, parca): # parca: ad -> (ilk, son, döngü mü). Boy, zemin ve renk iki uçtaki duruştan ölçülür, arada kayar
    K = 'scale=720:1280'; uc = [oku(ad, 1, a, a + 6, K) for a in (0, 234)]; U = [[ayir(f) for f in u] for u in uc]; O = [np.median([olcu(p[2]) for p in u], 0) for u in U]; R = {}
    for k, (a, b, don) in parca.items():
        ek = 8 if don else 0; V = oku(ad, kat, max(0, a - 3), min(240, b + 9), K); n0 = (a - max(0, a - 3)) * kat; n = (b - a) * kat; L = list(range(n0, n0 + n + ek)); P = hep(lambda i: ayir(V[min(i, len(V) - 1)]), L); x = gaussian_filter1d([olcu(p[2])[0] for p in P], 1.2 * kat, mode='nearest')
        t = [(a + j / kat) / 237 for j in range(len(L))]; al = lambda i, z: O[0][i] * (1 - z) + O[1][i] * z; Q = hep(koy, [(p, q, al(2, z), BOY / (al(2, z) - al(1, z))) for p, q, z in zip(P, x, t)])
        if don: # sonu başına bükülerek bağlanır
            for j in range(ek): Q[j] = buk(Q[n + j], Q[j], (j + 1) / (ek + 1))
            Q = Q[:n]
        R[k] = np.array(Q)
    return R, renk(koy((U[0][3], O[0][0], O[0][2], BOY / (O[0][2] - O[0][1]))))
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as h:
        d = h.submit(donus); v = [h.submit(video, *q) for q in (('yuru', 2, dict(yuru=(94, 126, 1), kalk=(28, 61, 0), dur=(154, 214, 0))), ('kos', 2, dict(kos=(106, 130, 1), kdur=(150, 212, 0))), ('gok', 2, dict(selam=(26, 62, 0))))]; DN = d.result(); K = {}
        for q in v:
            R, m = q.result(); kz = renk(DN[34].astype('f4')) / m; print('renk', kz.round(3))
            for k, r in R.items(): r[..., :3] *= kz; K[k] = [tam(z) for z in r]; print(' ', k, len(r), 'kenar', sum(bool((z[:, 1, 3] > 90).any() or (z[:, -2, 3] > 90).any()) for z in r))
    # iki kare arası uzaklık: küçültülmüş resim; hız da uysun diye komşularıyla birlikte
    kuc = lambda r: cv2.resize(on(r.astype('f4')), (59, 96), interpolation=cv2.INTER_AREA) / 255; F = {k: np.array([kuc(z) for z in r]) for k, r in K.items()}
    def uz(a, i, b, j): na, nb = len(F[a]), len(F[b]); return float(np.mean([np.abs(F[a][(i + t) % na] - F[b][min(max(j + t, 0), nb - 1)]).mean() for t in (-2, 0, 2)]) * 100)
    # koşu yürüyüşle aynı adım evresinden başlasın: bacak biçimi en çok uyan kayma
    bc = lambda q: np.array([F[q][int(i * len(F[q]) / 32)][57:, :, 3] for i in range(32)]); ya, ka = bc('yuru'), bc('kos'); j = int(np.argmin([np.abs(ya - np.roll(ka, -j, 0)).mean() for j in range(32)])); kay = round(j * len(K['kos']) / 32); K['kos'] = K['kos'][kay:] + K['kos'][:kay]; F['kos'] = np.roll(F['kos'], -kay, 0); print('evre', j)
    # hangi adımda bırakılırsa duruş videosunun neresinden girilir (32 evre); sonraya girmek küçük bir farkla yeğlenir
    T = {}
    for don, dur, en, ceza in (('yuru', 'dur', 92, .025), ('kos', 'kdur', 56, .02)): # -1: bu evreden girilmez, bir sonraki beklenir
        n = len(K[don]); X = np.array([[uz(don, round(i * n / 32), dur, j) for j in range(en)] for i in range(32)]); T[dur] = [int(np.argmin(x + (en - np.arange(en)) * ceza)) for x in X]; m = [float(X[i][T[dur][i]]) for i in range(32)]; ol = float(np.mean([uz(don, i, don, (i + 2) % n) for i in range(4, n - 6)])); print(dur, T[dur], np.round(m, 1).tolist(), 'olağan adım', round(ol, 2)); T[dur] = [q if a < ol * 2.05 else -1 for q, a in zip(T[dur], m)]
    T['kalk'] = int(np.argmin([uz('yuru', i, 'kalk', len(K['kalk']) - 3) for i in range(len(K['yuru']))])) + 2; print('kalk', T['kalk'])
    K['don'] = DN
    for ad, a, b in (('gec3', 16, 66), ('gec4', 103, 103)): K[ad] = gecis(DN[a], DN[b][:, ::-1].copy(), 10) # yan ve ön: aynalanan yarıya bağlanır (açıları gezinen.js kareYon'da)
    G, D = [], {}
    for k, r in K.items(): D[k] = [len(G), len(r)]; G += r
    sat = -(-len(G) // SUT); A = np.zeros((sat * HH, SUT * HW, 4), 'u1')
    for i, g in enumerate(G): y, x = i // SUT * HH, i % SUT * HW; A[y:y + HH, x:x + HW] = g
    Image.fromarray(A, 'RGBA').save(f'{CIK}/gezinen.webp', quality=84, alpha_quality=92, method=4, exact=True)
    open(f'{CIK}/gezinen.js', 'w').write('// arac/gezinen.py üretir\n' + f"export const GZN = {{ w: {HW}, h: {HH}, sut: {SUT}, sat: {sat}, boy: {BOY}, ax: {AX}, ay: {AY}, " + ', '.join(f'{k}: {v}' for k, v in D.items()) + f", TD: {T['dur']}, TK: {T['kdur']}, TB: {T['kalk'] / len(K['yuru']):.4f} }};\n"); print(A.shape, len(G), os.path.getsize(f'{CIK}/gezinen.webp') // 1024, 'KB')
