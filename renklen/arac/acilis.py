# Açılış filmini birleştirir: python3 -I arac/acilis.py <yeşil fonlu video> <yazı kareleri> <çıktı.webm>
# Yeşil fon çıkar; tilki, gölgesi ve boya patlaması oyunun dünyasına geo.json'daki yere küçültülüp konur. Cızırtı süzülür.
import sys, os, json, subprocess, tempfile, numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
V, Z, O = sys.argv[1:4]; BAS, SON = 17, 226 # kullanılan kareler (24 kare/sn)
W, H, YH = 720, 1280, 1560
G = json.load(open(f'{Z}/geo.json')); E, Y = G['eski'], G['yeni']; S = Y[2] / E[2]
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
    on = np.clip(a - (1 - al[..., None]) * B, 0, 255); on[..., 1] = np.minimum(on[..., 1], np.minimum((on[..., 0] + on[..., 2]) / 2 + np.abs(on[..., 0] - on[..., 2]) * .5, np.maximum(on[..., 0], on[..., 2])) * .985) # yeşil sızıntı
    sari = yum(.2, .55, 1 - on[..., 2] / np.maximum(on[..., 0], 1)); on[..., 1] = np.minimum(on[..., 1], on[..., 0] * (1.02 - .24 * sari))
    mx = on.max(-1); notr = 1 - yum(.13, .3, (mx - on.min(-1)) / np.maximum(mx, 1)); on += ((on.mean(-1)[..., None] * np.array([1.05, .995, .95], 'f4')) - on) * notr[..., None] # gri ve beyaz küpler yeşile çalmasın
    yy, xx = np.mgrid[0:H, 0:W]; k = yum(0, 90, xx) * yum(0, 90, W - 1 - xx) * yum(0, 120, H - 1 - yy) # patlama ve gölge videonun kenarında kesilmesin
    q4 = np.dstack([on, al * 255]) * k[..., None]
    q4 = np.dstack([np.asarray(Image.fromarray(q4[..., c].astype('f4'), 'F').resize((round(W * S), round(H * S)), Image.LANCZOS)) for c in range(4)]); h, w = q4.shape[:2]; x0, y0 = round(Y[0] - E[0] * S), round(Y[1] - E[1] * S)
    kat = np.zeros((YH, W, 4), 'f4'); u, v = max(0, -y0), max(0, -x0); hh, ww = min(h, YH - y0), min(w, W - x0); kat[y0 + u:y0 + hh, x0 + v:x0 + ww] = q4[u:hh, v:ww]; kat = np.clip(kat, 0, 255)
    y = f'{Z}/{n if n >= 144 else 0:03d}.png'; alt = np.asarray(Image.open(y).convert('RGB')).astype('f4'); t = n / 24
    gri = (1 - yum(6.3, 7.4, t)) * (1 - yum(420, 620, np.arange(YH)))[:, None, None]; alt = alt + (alt @ np.array([.3, .55, .15], 'f4'))[..., None] * gri - alt * gri # uzak dağ da gri başlar
    c = kat[..., :3] + (1 - kat[..., 3:] / 255) * alt; c *= yum(BAS - 1, BAS + 14, n)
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
    ses = f"atrim={t0}:{t0 + sn},asetpts=PTS-STARTPTS,highpass=f=32,volume='if(between(t,{2.45 - t0},{5.6 - t0}),.35,1)':eval=frame,lowpass=f=2600,lowpass=f=2600,volume=1.5,alimiter=limit=.8,volume='if(between(t,1.56,1.72),.16,.63)':eval=frame,afade=t=in:d=0.3,afade=t=out:st={sn - .7:.3f}:d=0.7"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', f'{d}/%04d.png', '-i', V, '-filter_complex', f'[1:a]{ses}[s]', '-map', '0:v', '-map', '[s]', '-c:v', 'libvpx-vp9', '-crf', '27', '-b:v', '0', '-row-mt', '1', '-threads', '4', '-cpu-used', '3', '-g', '48', '-pix_fmt', 'yuv420p', '-c:a', 'libopus', '-b:a', '96k', O], check=True)
    for f in os.listdir(d): os.unlink(f'{d}/{f}')
    os.rmdir(d); print(O, os.path.getsize(O) // 1024, 'KB', round(sn, 2), 'sn')
