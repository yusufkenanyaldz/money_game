# Kuyudaki yerlerin sesleri: python arac/yerses.py <ham klasör>  (gol.mp3: 5 damla, dev.mp3: 3 nefes, cark.mp3: tek parça)
# Çark ve dev kayıtları 30-120 Hz'de yaşar, telefon hoparlörü bunu çalamaz: doyurup üst sesleri (120-800 Hz) eklenir.
import sys, os, subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
H, SR = sys.argv[1], 48000; C = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'ses')
def oku(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{H}/{f}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').astype('f8')
def yaz(a, f): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libopus', '-b:a', '64k', '-map_metadata', '-1', f'{C}/y-{f}.ogg'], input=a.astype('f4').tobytes(), check=True)
def suz(a, x, y): return sosfiltfilt(butter(3, [x, y], 'band', fs=SR, output='sos'), a)
def telefon(a, k):
    a = a / np.abs(a).max(); u = np.tanh(a * 7); u = suz(u * np.abs(a) ** .35, 130, 800) + .35 * suz(np.abs(a) - np.abs(a).mean(), 130, 500); d = suz(a, 38, 900); return d / np.sqrt(np.mean(d ** 2)) * .55 + u / np.sqrt(np.mean(u ** 2)) * k
def parca(a, ara): # sessizlikle ayrılmış parçaların [başı, sonu]
    h = SR // 100; e = np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]); B = []
    for i in np.where(e > e.max() * 10 ** (-38 / 20))[0]:
        if B and i - B[-1][1] < ara: B[-1][1] = i
        else: B.append([i, i])
    return [(x * h, (y + 1) * h) for x, y in B]
def tepe(q, rms, ust=.92): return q * min(ust / np.abs(q).max(), rms / np.sqrt(np.mean(q ** 2)))
def uc(q, a, b): q = q.copy(); q[:a] *= np.linspace(0, 1, a); q[-b:] *= np.linspace(1, 0, b); return q
g = oku('gol'); P = parca(g, 40); assert len(P) == 5, P; T = []
for x, y in P: q = np.pad(g[max(0, x - 480):y], (0, SR))[:SR]; T.append(uc(tepe(q, .1), 200, 6000))
yaz(np.concatenate(T), 'gol')
d = telefon(oku('dev'), .75); P = parca(oku('dev'), 80); assert len(P) == 3, P; T = []
for x, y in P: q = np.pad(d[max(0, x - 960):y + 2400], (0, 4 * SR))[:4 * SR]; T.append(uc(tepe(q, .16), 4000, 12000))
yaz(np.concatenate(T), 'dev')
c = telefon(oku('cark'), .7); yaz(uc(tepe(c, .2), 1500, 14000), 'cark'); print([round(os.path.getsize(f'{C}/y-{f}.ogg') / 1024) for f in ('gol', 'dev', 'cark')], 'KB')
