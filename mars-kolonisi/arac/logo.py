# Logo animasyonu (yeşil perdeli mp4) → src/film/logo.webm + logo.webp (son kare). Kullanım: python3 arac/logo.py girdi.mp4
# Yeşil, siyah zemine ışık olarak indirgenir. Sondaki parlamadan sonra taş kaybolmaz: taşlı net kareye (DUR) geçilir.
import sys, subprocess, numpy as np
from PIL import Image
G = sys.argv[1]; C = __file__.rsplit('/', 2)[0] + '/src/film/' if __file__.count('/') > 1 else 'src/film/'
W, H, Y0, FPS, DUR, GEC, BIT = 1080, 1500, 210, 24, 6.45, (7.0, 7.5), 8.0
ham = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', G, '-vf', f'crop={W}:{H}:0:{Y0}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
y, x = np.mgrid[0:H, 0:W].astype('f4'); ken = (np.minimum(y, H - 1 - y) / 260).clip(0, 1)[..., None]; ken = ken * ken * (3 - 2 * ken)
def temiz(a):
    a = a.astype('f4'); m = np.maximum(a[..., 0], a[..., 2]); k = ((a[..., 1] - m) / BG[3]).clip(0, 1)
    a[..., 0] -= k * BG[0]; a[..., 2] -= k * BG[2]; a[..., 1] = np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2]) * 1.1)
    return ((a - 27).clip(0) * 255 / 228 * ken).clip(0, 255)
K = []
while len(b := ham.stdout.read(W * H * 3)) == W * H * 3: K.append(np.frombuffer(b, 'u1').reshape(H, W, 3))
z = np.median(K[int(5 * FPS)][60:160, 100:300].reshape(-1, 3), 0); BG = (*z, z[1] - max(z[0], z[2])); print('perde', z, len(K), 'kare')
net = temiz(K[int(DUR * FPS)]); Image.fromarray(net.astype('u1')).save(C + 'logo.webp', quality=90)
cik = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', G, '-map', '0:v', '-map', '1:a', '-t', str(BIT),
    '-af', f'afade=in:d=0.15,volume=-3dB,alimiter=limit=0.45:level=0,afade=out:st={BIT - .9}:d=0.9', '-pix_fmt', 'yuv420p', '-c:v', 'libvpx-vp9', '-crf', '33', '-b:v', '0', '-deadline', 'good', '-cpu-used', '4', '-row-mt', '1', '-tile-columns', '2', '-threads', '4', '-c:a', 'libopus', '-b:a', '96k', C + 'logo.webm'], stdin=subprocess.PIPE)
for i, a in enumerate(K[:int(BIT * FPS)]):
    t = i / FPS; k = min(1, max(0, (t - GEC[0]) / (GEC[1] - GEC[0]))); f = temiz(a) if k < 1 else net
    if 0 < k < 1: f = np.maximum((f - k * np.array([640, 280, 300], 'f4')).clip(0), net)  # beyaz parlama önce turkuaza döner, sonra söner
    cik.stdin.write((f * min(1, t / .4)).astype('u1').tobytes())
cik.stdin.close(); sys.exit(cik.wait())
