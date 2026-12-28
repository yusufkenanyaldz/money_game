# Açılış filmini birleştirir: python3 -I arac/acilis.py <yeşil fonlu video> <yazı kareleri> <çıktı.webm>
# Yeşil fon çıkar, siyah kalır; ayağın altında hafif ışık, küplerden yazı üstte. Cızırtı süzülür.
import sys, os, subprocess, tempfile, numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
V, Z, O = sys.argv[1:4]; BAS, SON = 17, 226 # kullanılan kareler (24 kare/sn)
W, H = 720, 1280
def tema():
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', 'select=eq(n\\,0)', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    a = np.frombuffer(p, 'u1').reshape(H, W, 3).astype('f4'); s = np.median(a[:, 610:], 1); k = np.ones(25) / 25 # sağ şerit boş: fon satır satır
    s = np.stack([np.convolve(np.pad(s[:, c], 12, 'edge'), k, 'valid') for c in range(3)], 1); return s[:, None, :]
B = None
def yum(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def kare(q):
    global B
    n, ham, d = q
    if B is None: B = tema()
    a = np.frombuffer(ham, 'u1').reshape(H, W, 3).astype('f4'); g = lambda c: c[..., 1] - np.maximum(c[..., 0], c[..., 2])
    fon = np.clip(g(a) / g(B), 0, 1.2); al = np.clip((1 - fon - .07) / .86, 0, 1) # al: ne kadarı ön
    on = np.clip(a - (1 - al[..., None]) * B, 0, 255); m = np.maximum(on[..., 0], on[..., 2]) * 1.02; on[..., 1] = np.minimum(on[..., 1], np.maximum(m, 0)) # yeşil sızıntı
    sari = yum(.25, .6, 1 - on[..., 2] / np.maximum(on[..., 0], 1)); on[..., 1] = np.minimum(on[..., 1], on[..., 0] * (1.02 - .17 * sari) + 255 * (1 - sari)) # sarı ışıktaki yeşil
    parlak = on.max(-1); on *= yum(4, 26, parlak)[..., None] # gürültü ve gölge siyaha iner
    yy, xx = np.mgrid[0:H, 0:W]; r = np.sqrt(((xx - 350) / 330) ** 2 + ((yy - 915) / 120) ** 2); golge = np.clip(a.sum(-1) / np.maximum(B.sum(-1), 1), 0, 1) ** 2
    zem = (np.array([34, 30, 29], 'f4') + np.array([46, 22, 4], 'f4') * yum(146, 160, n)) * (np.clip(1 - r, 0, 1) ** 1.5 * golge)[..., None] * yum(BAS, BAS + 14, n)
    y = f'{Z}/{n}.png'; alt = zem
    if os.path.exists(y): alt = np.maximum(alt, np.minimum(255, np.asarray(Image.open(y).convert('RGB')).astype('f4') * 1.3))
    c = on + (1 - al[..., None]) * alt; c *= yum(BAS - 1, BAS + 10, n)
    Image.fromarray(np.clip(c + np.random.default_rng(n).random(c.shape) - .5, 0, 255).astype('u1')).save(f'{d}/{n - BAS:04d}.png', compress_level=1); return n
if __name__ == '__main__':
    d = tempfile.mkdtemp(dir=os.path.dirname(os.path.abspath(O)) if len(sys.argv) < 5 else sys.argv[4]); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', V, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    def oku():
        for n in range(SON):
            h = p.stdout.read(W * H * 3)
            if len(h) < W * H * 3: return
            if n >= BAS: yield n, h, d
    with ProcessPoolExecutor(4) as e: print(len(list(e.map(kare, oku(), chunksize=2))), 'kare')
    p.stdout.close(); t0, sn = BAS / 24, (SON - BAS) / 24
    ses = f"atrim={t0}:{t0 + sn},asetpts=PTS-STARTPTS,highpass=f=32,volume='if(between(t,{2.45 - t0},{5.6 - t0}),.35,1)':eval=frame,lowpass=f=2600,lowpass=f=2600,volume=1.5,alimiter=limit=.8,afade=t=in:d=0.3,afade=t=out:st={sn - .7:.3f}:d=0.7"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', f'{d}/%04d.png', '-i', V, '-filter_complex', f'[1:a]{ses}[s]', '-map', '0:v', '-map', '[s]', '-c:v', 'libvpx-vp9', '-crf', '27', '-b:v', '0', '-row-mt', '1', '-threads', '4', '-cpu-used', '3', '-g', '48', '-pix_fmt', 'yuv420p', '-c:a', 'libopus', '-b:a', '96k', O], check=True)
    for f in os.listdir(d): os.unlink(f'{d}/{f}')
    os.rmdir(d); print(O, os.path.getsize(O) // 1024, 'KB', round(sn, 2), 'sn')
