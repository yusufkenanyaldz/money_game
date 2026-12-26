# Solucan ve ışıldak karelerini pişirir: python arac/canli.py <klasör>  (numpy, scipy, pillow, ffmpeg)
# klasörde yeşil fonlu saldir.mp4, carp.mp4; siyah fonlu uc.mp4, buldu.mp4 (720x1280, baş yukarıda). Çıktı: src/doku/solucan.webp, isildak.webp, canli.js
import sys, os, subprocess, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import label, distance_transform_edt
from PIL import Image
HAM, CIK = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'doku'); W, H = 720, 1280
def oku(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HAM}/{f}.mp4', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, 'u1').reshape(-1, H, W, 3)
def dongu(V, a0, a1, n0, n1): # başı sonuna uyan döngülerden en hareketlisi
    k = V[:, ::8, ::8].astype('f4'); R = []
    for a in range(a0, a1):
        for n in range(n0, n1):
            if a + n + 3 < len(k): d = float(sum(np.abs(k[a + j] - k[a + n + j]).mean() for j in range(3))) / 3; h = float(np.abs(k[a:a + n] - k[a]).mean()); R.append((d / max(h, .3), -h, a, n))
    iyi = [r for r in R if r[0] < .42] or sorted(R)[:5]; b = min(iyi, key=lambda r: r[1] * (1 - r[0])); print('döngü', [round(v, 2) for v in b]); return range(b[2], b[2] + b[3])
def yesil(k):
    a = k.astype('f4'); u = np.maximum(a[..., 0], a[..., 2]); al = 1 - np.clip(((a[..., 1] - u) / np.maximum(a[..., 1], 30) - .1) / .45, 0, 1); l, _ = label(al > .5); s = np.bincount(l.ravel()); s[0] = 0; ana = distance_transform_edt(l != s.argmax()) < 4; al *= ana
    ix = distance_transform_edt(al < .92, return_distances=False, return_indices=True); c = a[ix[0], ix[1]]; c[..., 1] = np.minimum(c[..., 1], (c[..., 0] + c[..., 2]) / 2 * 1.04 + 2); return np.dstack([c, al * 255]).clip(0, 255).round().astype('u1')
def dose(G, gw, gh, sut, ad, mod, **k):
    sat = -(-len(G) // sut); A = Image.new(mod, (gw * sut, gh * sat)); [A.paste(g, (i % sut * gw, i // sut * gh)) for i, g in enumerate(G)]; f = f'{CIK}/{ad}.webp'; A.save(f, method=4, **k); print(ad, A.size, os.path.getsize(f) // 1024, 'KB'); return sat
with ThreadPoolExecutor(4) as h:
    V = oku('saldir'); C = oku('carp'); L = dongu(V, 4, 190, 20, 44)[::2]; kc = range(12, 46, 2); kut = (210, 20, 510, 1260); GW, GH = 160, 660
    def s(k): im = Image.fromarray(yesil(k), 'RGBA').crop(kut); p = np.array(im, 'f4'); p[..., :3] *= p[..., 3:] / 255; q = np.dstack([np.array(Image.fromarray(p[..., i]).resize((GW, GH), Image.LANCZOS)) for i in range(4)]).clip(0, 255); al = np.maximum(q[..., 3:], 1) / 255; q[..., :3] = (q[..., :3] / al).clip(0, 255); q[..., 3][:, [0, -1]] = 0; q[..., 3][[0, -1]] = 0; return Image.fromarray(q.round().astype('u1'), 'RGBA')
    G = list(h.map(s, [V[i] for i in L])) + list(h.map(s, [C[i] for i in kc])); ss = dose(G, GW, GH, 12, 'solucan', 'RGBA', quality=82, alpha_quality=88); SL = f'sut: 12, sat: {ss}, saldir: [0, {len(L)}], carp: [{len(L)}, {len(kc)}]'
    V = oku('uc'); C = oku('buldu'); L = dongu(V, 0, 200, 10, 40); kc = range(88, 124, 2); orta = 640; GI = 256
    x = np.minimum(np.arange(720) + .5, 719.5 - np.arange(720)); ken = np.clip(x / 34, 0, 1) ** .8 # kanat ucu kadraja değiyor: kenar yumuşar
    def m(k): a = np.clip(k[orta - 360:orta + 360].astype('f4') - 7, 0, 255) * 255 / 248 * ken[None, :, None] * ken[:, None, None]; return Image.fromarray(a.round().astype('u1')).resize((GI, GI), Image.LANCZOS)
    G = list(h.map(m, [V[i] for i in L])) + list(h.map(m, [C[i] for i in kc])); si = dose(G, GI, GI, 10, 'isildak', 'RGB', quality=80); IS = f'sut: 10, sat: {si}, uc: [0, {len(L)}], buldu: [{len(L)}, {len(kc)}]'
open(f'{CIK}/canli.js', 'w').write(f'// arac/canli.py üretir\nexport const SOL = {{ {SL} }}, ISL = {{ {IS} }};\n'); print(SL, '|', IS)
