# Açılış filmlerini kurar: python arac/acilis-kurgu.py <1|2|3> <video.mp4> <acilis-ad.cjs klasörü> <çıktı.webm>   (numpy, scipy, cv2 ister)
# 1 gri dev (yalnız ilk girişte), 2 tek küp, 3 uyanış. 1 ve 3 uzun ekrana sığsın diye oyunun kendi zeminiyle aşağı uzatılır (720x1560).
import sys, os, subprocess, tempfile, wave, numpy as np, cv2
from scipy.ndimage import gaussian_filter1d, gaussian_filter
from scipy.signal import butter, sosfiltfilt
NO, V, D, O = int(sys.argv[1]), *sys.argv[2:5]; W, H, FPS = 720, 1280, 24
A = {1: dict(bas=.3, son=8.0, uz=9.5, ad=6.55, y=1012, ek=1, itis=1.6, buyu=.42, odak=(398, 690), hiz=1500), 2: dict(bas=.4, son=8.0, uz=8.2, ad=5.7, y=1118, ek=0, itis=0, kuc=.86), 3: dict(bas=1.7, son=8.0, uz=7.3, ad=4.75, y=1012, ek=1, itis=0, hiz=1300)}[NO]
YH = 1560 if A['ek'] else H; N = round(A['uz'] * FPS); n0 = round(A['bas'] * FPS); NS = round((A['son'] - A['bas']) * FPS)
yum = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
ham = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f'scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
F = np.frombuffer(ham, 'u1').reshape(-1, H, W, 3)[n0:n0 + NS]; NS = len(F); oku = lambda f: cv2.imread(f'{D}/{f}.png')[..., ::-1].astype('f4')
if A['ek']:
    R, G = oku('zemin-renkli'), oku('zemin-gri'); g = G @ np.array([.299, .587, .114], 'f4'); G = g[..., None] + (G - g[..., None]) * .16 # referans kareyle aynı soldurma
    B0, B1 = 1190, 1274; once, sonra = (R, G) if NO == 1 else (G, R)
    doy = lambda a: (a.max(-1) - a.min(-1)) / np.maximum(a.max(-1), 8); renkli = np.stack([gaussian_filter1d(np.median(doy(f[B0:B1].astype('f4')), 0), 14) > .22 for f in F]) # bandın sütunları renkli mi
    ilk = renkli[0].mean() > .5; T = np.array([next((n for n in range(NS) if (renkli[n:n + 6, x] != ilk).all()), NS) for x in range(W)], 'f4'); r = np.random.default_rng(4)
    print('geçiş kareleri', T.min(), T.max(), 'baştan', 'renkli' if ilk else 'gri'); T = gaussian_filter1d(T, 60); blok = np.repeat(r.random((14, W // 45 + 1)), 45, 1)[:, :W]
    yy = np.arange(YH)[:, None]; basla = T[None] + np.maximum(0, yy - B1) / A['hiz'] * FPS + blok[np.minimum((yy[:, 0] - B0).clip(0) // 28, 13)] * 2.4
    # kamera azıcık itiyorsa zemin de onunla kayar: önceki hâldeyken bant üzerinden homografi
    Hs = [np.eye(3, dtype='f4')] * NS
    if NO == 3:
        gri = lambda a: cv2.GaussianBlur(cv2.cvtColor(a.astype('u1'), cv2.COLOR_RGB2GRAY), (0, 0), 1.2); ref = gri(once[:H]); m = np.eye(3, dtype='f4'); mk = np.zeros((H, W), 'u1'); mk[820:H] = 255
        for n in range(int(T.min()) - 14):
            if n % 2 == 0:
                try: _, m = cv2.findTransformECC(ref, gri(F[n]), m, cv2.MOTION_HOMOGRAPHY, (3, 40, 1e-4), mk, 1)
                except cv2.error: pass
            Hs[n] = m.copy()
        k = max(0, int(T.min()) - 14); fark = m - np.eye(3)
        for n in range(k, NS): Hs[n] = m # geçişten önceki hâl hep bu kaymayla durur
        print('kayma', cv2.perspectiveTransform(np.array([[[360, 1270.]]], 'f4'), np.linalg.inv(m).astype('f4')).ravel().round(1))
    maske = yum(B0 + 26, B1 + 2, np.arange(YH))[:, None, None]; LU = np.array([.299, .587, .114], 'f4')
    ton = lambda z, q: gaussian_filter1d(np.clip(np.median((np.median(F[q].astype('f4'), 0)[B0:B1] + 4) / (z[B0:B1] + 4), 0), .6, 1.4), 60, axis=0)[None]; TO, TS = ton(once, slice(0, 6)), ton(sonra, slice(-6, None))
def zemin(n, f):
    h = Hs[n]; o = once if np.allclose(h, np.eye(3)) else cv2.warpPerspective(once, h, (W, YH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) # h: referans → kare
    k = yum(-.8, .8, n - basla)[..., None]; e = o * TO * (1 - k) + sonra * TS * k; ara = n > T.min() - 8 # renk durağan karelerden eşlenir, kare kare yalnız ışık (devin gölgesi)
    m = np.median(f[B0:B1].astype('f4') @ LU, 0) / (np.median(e[B0:B1] @ LU, 0) + 1); m = gaussian_filter1d(np.clip(m, .95 if ara else .3, 1.05 if ara else 1.1), 46); e = np.clip(e * m[None, :, None], 0, 255); u = np.zeros((YH, W, 3), 'f4'); u[:H] = f; return u * (1 - maske) + e * maske
def adKat(n):
    n = min(n, 51); s, b = oku(f's{n:02d}'), oku(f'b{n:02d}')
    if A.get('kuc'): q = A['kuc']; M = np.array([[q, 0, W / 2 * (1 - q)], [0, q, 150 * (1 - q)]], 'f4'); s, b = [cv2.warpAffine(i, M, (W, i.shape[0]), flags=cv2.INTER_AREA, borderValue=z) for i, z in ((s, (0, 0, 0)), (b, (255, 255, 255)))]
    al = np.clip(1 - (b - s).mean(-1) / 255, 0, 1); al[al < .02] = 0; return np.clip(s / np.maximum(al, .05)[..., None] * 1.28 + 6, 0, 255), al
def ses():
    w = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-ac', '2', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout; a = np.frombuffer(w, 'f4').reshape(-1, 2).astype('f8'); t = np.arange(len(a)) / 48000
    kis = lambda f, d=4: sosfiltfilt(butter(d, f, fs=48000, output='sos'), a, axis=0); gec = lambda *p: np.interp(t, [q[0] for q in p], [q[1] for q in p])[:, None] # cızırtı, hışırtı ve çınlama süzülür; vuruş ve kuş kalır
    if NO == 1: k = gec((0, 1), (2.1, 1), (2.4, 0)); y = a * k * 1.6 + kis(1300) * (1 - k); y = y * gec((0, 1), (4.6, 1), (4.75, .62), (6.2, .5), (7.4, .5), (7.75, 0), (9, 0))
    elif NO == 2: d = gec((0, 0), (2.38, 0), (2.46, 1), (3.2, 1), (3.4, 0)); c = gec((0, 0), (6.9, 0), (7.02, 1), (9, 1)); y = kis(2600) * (1 - d) * (1 - c) + kis(420) * 1.1 * d + kis(520) * .8 * c; y = y * gec((0, 1.5), (4.2, 1.5), (4.8, 1), (7.6, 1), (7.95, 0), (9, 0))
    else: k = gec((0, 0), (6.2, 0), (6.35, 1), (9, 1)); y = kis(620) * 1.9 * (1 - k) + kis(2600) * k * 1.1; y = y * gec((0, 1), (7.5, 1), (7.95, 0), (9, 0))
    y = sosfiltfilt(butter(2, 34, 'high', fs=48000, output='sos'), y, axis=0); y = y[round(A['bas'] * 48000):]; y = np.vstack([y, np.zeros((max(0, round(A['uz'] * 48000) - len(y)), 2))])[:round(A['uz'] * 48000)]; y[:9600] *= np.linspace(0, 1, 9600)[:, None]; tepe = abs(y).max(); y = np.tanh(y / tepe * 1.25) / np.tanh(1.25) * (.56 if NO == 1 else .4); z = tempfile.mktemp('.wav')
    with wave.open(z, 'wb') as q: q.setnchannels(2); q.setsampwidth(2); q.setframerate(48000); q.writeframes((y * 32767).astype('<i2').tobytes())
    return z
def kareler(sec=None): # sec: yalnız bu kareler (önizleme)
    son = None; a0 = round(A['ad'] * FPS)
    for n in range(N):
        if sec and n not in sec: continue
        i = min(n, NS - 1); f = F[i].astype('f4')
        if n < NS or son is None: son = zemin(i, f) if A['ek'] else f
        k = son
        if A['itis']:
            t = yum(N - A['itis'] * FPS, N + 6, n) * A['buyu']; cx, cy = A['odak']; k = cv2.warpAffine(son, np.array([[1 + t, 0, -cx * t], [0, 1 + t, -cy * t]], 'f4'), (W, YH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) if t > 0 else son
        if n >= a0:
            c, al = adKat(n - a0); h = al.shape[0]; y0 = A['y'] - 150; go = np.zeros((YH, W), 'f4'); u0, u1 = max(0, y0), min(YH, y0 + h); go[u0:u1] = al[u0 - y0:u1 - y0]; gl = np.clip(gaussian_filter(np.roll(go, 7, 0), 9) * .85 + gaussian_filter(go, 26) * .5, 0, .72)[..., None]; k = k * (1 - gl) + np.array([26, 16, 24], 'f4') * gl; q = al[u0 - y0:u1 - y0, :, None]; k[u0:u1] = k[u0:u1] * (1 - q) + c[u0 - y0:u1 - y0] * q
        k = k * yum(-1, 9, n); yield n, np.clip(k + np.random.default_rng(n).random(k.shape) - .5, 0, 255).astype('u1')
if __name__ == '__main__':
    if len(sys.argv) > 5: # önizleme: ... <çıktı.png> 10,20,30
        a = [cv2.resize(k, (W * 5 // 12, YH * 5 // 12), interpolation=cv2.INTER_AREA) for _, k in kareler({int(i) for i in sys.argv[5].split(',')})]; cv2.imwrite(O, np.hstack(a)[..., ::-1]); sys.exit()
    z = ses(); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{YH}', '-r', str(FPS), '-i', '-', '-i', z, '-c:v', 'libvpx-vp9', '-crf', '30', '-b:v', '0', '-row-mt', '1', '-threads', '4', '-cpu-used', '4', '-g', '48', '-pix_fmt', 'yuv420p', '-c:a', 'libopus', '-b:a', '96k', '-shortest', O], stdin=subprocess.PIPE)
    for _, k in kareler(): p.stdin.write(k.tobytes())
    p.stdin.close(); p.wait(); os.unlink(z); print(O, os.path.getsize(O) // 1024, 'KB', N / FPS, 'sn')
