# Sesleri pişirir: python arac/ses.py <ham klasör>  (numpy, scipy, ffmpeg/libopus ister)
# ham: us, maden, derin, ucus (müzik, mp3) ve demir, titanyum, kristal, altin, buz, tas, toprak (sessizlikle ayrılmış beş kırılma, wav/mp3)
# Müzik: vurmalı kısım ayıklanır (yalnız derin), düzeyi dengelenir, sonu başına bağlanır, 12 sn'lik üst üste binen parçalara bölünür.
import sys, os, subprocess, glob, numpy as np
from scipy.signal import stft, istft
from scipy.ndimage import median_filter, uniform_filter1d
HAM, SR, PARCA, BIN, BAG = sys.argv[1], 48000, 12, .08, 5.0
CIK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'ses'); os.makedirs(CIK, exist_ok=True)
def oku(f, k): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(k), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').reshape(-1, k).astype('f8')
def yaz(a, f, kb): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(a.shape[1]), '-i', '-', '-c:a', 'libopus', '-b:a', f'{kb}k', '-map_metadata', '-1', f], input=a.astype('f4').tobytes(), check=True)
def vursuz(a):
    o = []
    for c in a.T:
        _, _, Z = stft(c, SR, nperseg=4096, noverlap=3072); S = np.abs(Z); H = median_filter(S, (1, 41)); V = median_filter(S, (41, 1)); o.append(istft(Z * (H ** 2 / (H ** 2 + (1.6 * V) ** 2 + 1e-12)), SR, nperseg=4096, noverlap=3072)[1][:len(c)])
    return np.stack(o, 1)
def denge(a, hedef=-20.0, koru=.3): # yavaş kazanç: iniş çıkışın onda üçü kalır
    g = SR // 10; n = len(a) // g; e = 10 * np.log10(np.array([np.mean(a[i * g:(i + 1) * g] ** 2) for i in range(n)]) + 1e-9); y = 10 * np.log10(uniform_filter1d(10 ** (e / 10), 80, mode='nearest')); k = np.clip((hedef - y) * (1 - koru) + (hedef - np.median(y)) * koru, -24, 14); k = uniform_filter1d(k, 40, mode='nearest'); return a * (10 ** (np.interp(np.arange(len(a)), (np.arange(n) + .5) * g, k) / 20))[:, None]
for ad in [] if 'kirik' in sys.argv[2:] else ['gezinti'] if 'gezinti' in sys.argv[2:] else ['us', 'maden', 'derin', 'ucus', 'gezinti']: # 'kirik' eklenirse yalnız kırılmalar, 'gezinti' eklenirse yalnız o müzik pişer
    a = oku(f'{HAM}/{ad}.mp3', 2)
    if ad == 'derin': a = vursuz(a)
    e = np.array([np.sqrt(np.mean(a[i:i + SR // 10] ** 2)) for i in range(0, len(a) - SR // 10, SR // 10)]); iyi = np.where(e > np.median(e) * 10 ** (-20 / 20))[0]; a = denge(a[iyi[0] * SR // 10:(iyi[-1] + 1) * SR // 10])
    b = int(BAG * SR); r = np.linspace(0, np.pi / 2, b)[:, None]; bas = a[:b] * np.sin(r) + a[-b:] * np.cos(r); d = np.concatenate([bas, a[b:-b]]) # döngü
    n = round(len(d) / SR / PARCA); L = len(d) // n; d = d[:L * n] if len(d) - L * n < 64 else d; o = int(BIN * SR); u = np.concatenate([d, d[:o + 10]]); tepe = np.abs(u).max(); u *= min(1, .89 / tepe)
    for f in glob.glob(f'{CIK}/{ad}[0-9]*.ogg'): os.remove(f)
    for i in range(n): yaz(u[i * L:(i + 1) * L + o], f'{CIK}/{ad}{i}.ogg', 72)
    print(ad, n, 'parça', round(L / SR, 3), 'sn', 'tepe', round(tepe, 2))
KIR = ['demir', 'titanyum', 'kristal', 'altin', 'buz', 'tas', 'toprak']
def parcalar(a): # sessizlikle ayrılmış kırılmaların başları
    h = SR // 100; e = np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]); on = e > e.max() * 10 ** (-34 / 20); B, son = [], -99
    for i in np.where(on)[0]:
        if i - son > 40: B.append(i * h)
        son = i
    return B
for ad in [] if 'gezinti' in sys.argv[2:] else KIR: # beş kırılma, her biri tam 1 sn, başı sıfırda
    f = next(p for p in (f'{HAM}/{ad}.wav', f'{HAM}/{ad}.mp3') if os.path.exists(p)); a = oku(f, 1)[:, 0]; T = []; B = parcalar(a); assert len(B) == 5, (ad, len(B))
    for i, s0 in enumerate(B):
        s0 = max(0, s0 - SR // 20); q = a[s0:min(s0 + int(1.1 * SR), (B[i + 1] if i < 4 else len(a)) - SR // 50)]; b = max(0, int(np.argmax(np.abs(q) > .04 * np.abs(q).max())) - 48); q = np.pad(q[b:b + SR - 2400], (0, SR))[:SR]; q[:48] *= np.linspace(0, 1, 48); q[SR - 9600:SR - 2400] *= np.linspace(1, 0, 7200); q[SR - 2400:] = 0
        T.append(q * min(.95 / np.abs(q).max(), .115 / np.sqrt(np.mean(q ** 2))))
    yaz(np.concatenate(T)[:, None], f'{CIK}/k-{ad}.ogg', 64); print(ad, 'tepe', [round(float(np.abs(t).max()), 2) for t in T])
print(sum(os.path.getsize(f) for f in glob.glob(CIK + '/*')) // 1024, 'KB')
# derlemenin gömeceği dizin
with open(CIK + '/dizin.js', 'w') as f:
    M = {ad: len(glob.glob(f'{CIK}/{ad}[0-9]*.ogg')) for ad in ['us', 'maden', 'derin', 'ucus', 'gezinti']}; K = KIR; f.write('// arac/ses.py üretir\n')
    for a, n in M.items(): f.write(''.join(f"import {a}{i} from './{a}{i}.ogg';\n" for i in range(n)))
    f.write(''.join(f"import k{a} from './k-{a}.ogg';\n" for a in K) + 'export const PARCA = { ' + ', '.join(f"{a}: [{', '.join(f'{a}{i}' for i in range(n))}]" for a, n in M.items()) + ' };\nexport const KIRIK = { ' + ', '.join(f'{a}: k{a}' for a in K) + f' }}, BIN = {BIN};\n')
