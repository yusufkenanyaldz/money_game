# Kaya dokusu: src/doku/kaya.webp (1024 × 2048). Üst yarı R yükseklik, G çatlak, B geniş leke; alt yarı ince tane. Döşenir.
import numpy as np; from PIL import Image
N = 1024; y, x = np.mgrid[0:N, 0:N] / N; R = np.random.default_rng(11)
def dg(x, y, p, s):
    g = np.random.default_rng(s).random((p, p)); X = x * p; Y = y * p; i = np.floor(X).astype(int); j = np.floor(Y).astype(int); a = X - i; b = Y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b)
    G = lambda q, r: g[(j + r) % p, (i + q) % p]; return (G(0, 0) * (1 - a) + G(1, 0) * a) * (1 - b) + (G(0, 1) * (1 - a) + G(1, 1) * a) * b
def fbm(p, s, o=5): return sum(dg(x, y, p * 2 ** k, s + k) * .5 ** k for k in range(o)) / (2 - .5 ** (o - 1))
def yuz(K, s, w):  # yontulmuş yüzler: her hücre kendi eğiminde bir düzlem; kenar uzaklığı da döner
    r = np.random.default_rng(s); P = r.random((K, K, 2)); E = r.normal(0, 1, (K, K, 2)); Z = r.random((K, K)); X = x * K + (dg(x, y, 8, s + 1) - .5) * w + (dg(x, y, 24, s + 3) - .5) * w * .35; Y = y * K + (dg(x, y, 8, s + 2) - .5) * w + (dg(x, y, 24, s + 4) - .5) * w * .35
    i = np.floor(X).astype(int); j = np.floor(Y).astype(int); a = np.full(x.shape, 9.); b = a.copy(); h = np.zeros(x.shape)
    for q in (-1, 0, 1):
        for t in (-1, 0, 1):
            I, J = (i + q) % K, (j + t) % K; dx = X - (i + q + P[J, I, 0]); dy = Y - (j + t + P[J, I, 1]); d = np.hypot(dx, dy); yk = d < a; b = np.where(yk, a, np.minimum(b, d)); h = np.where(yk, Z[J, I] * .55 + (dx * E[J, I, 0] + dy * E[J, I, 1]) * .42, h); a = np.where(yk, d, a)
    return h, b - a
no = lambda v: (v - np.percentile(v, 1)) / (np.percentile(v, 99) - np.percentile(v, 1)); ss = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
h1, e1 = yuz(5, 21, .9); h2, e2 = yuz(13, 31, .9); h3, e3 = yuz(34, 41, .8); f = fbm(6, 51); in_ = fbm(48, 61, 4)
yk = no(no(h1) * .42 + no(h2) * .3 + no(h3) * .13 + no(f) * .24 + no(in_) * .1); yer = ss(dg(x, y, 5, 71) + dg(x, y, 11, 72) * .5, .72, .98)
c = 1 - (1 - ss(e1, .0, .035 + .07 * dg(x, y, 9, 73))) * yer * .95; c = np.minimum(c, 1 - (1 - ss(e2, 0, .09)) * ss(dg(x, y, 7, 74), .55, .8) * .6)
ust = np.stack([np.clip(yk, 0, 1), np.clip(c, 0, 1), np.clip(no(fbm(4, 81, 3)), 0, 1)], -1); alt = np.repeat(np.clip(no(dg(x, y, 64, 91) * .7 + dg(x, y, 200, 92) * .3), 0, 1)[..., None], 3, -1)
Image.fromarray((np.concatenate([ust, alt]) * 255).astype(np.uint8)).save('src/doku/kaya.webp', quality=92, method=6)
