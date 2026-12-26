# DENEME, oyunda kullanılmıyor: her klibe dönüş videosunun çantasını ve kaskını giydirir (yürüme ve koşuda iyi, selamda yaka bozuk). Yeni videolar tutmazsa yedek yol
import cv2, numpy as np
HH, HW = 384, 236
def on(r): q = r.astype('f4').copy(); q[..., :3] *= q[..., 3:] / 255; return q
def son(q): r = q.copy(); r[..., :3] = q[..., :3] / np.maximum(q[..., 3:] / 255, 1 / 255); return r
# --- kask ve çanta her klipte aynı olsun: videolar her seferinde başka çanta uydurmuş, asıl olan dönüş videosununki (don 34)
KASK = [(80, 14), (156, 14), (156, 52), (150, 66), (143, 72), (100, 72), (88, 66), (80, 56)]
CANTA = [(70, 74), (78, 69), (95, 68), (143, 68), (151, 80), (152, 158), (147, 164), (76, 164), (68, 146), (68, 78)]
ESKI = { # ref kare, silinecek eski kask+çanta, yeni parçanın kayması, kask da değişsin mi
 'yuru': (12, [(76, 10), (162, 10), (160, 76), (154, 80), (154, 136), (148, 146), (78, 146), (74, 128), (74, 48)], (3, -4), 1),
 'kos': (15, [(76, 4), (164, 4), (162, 62), (158, 80), (156, 140), (150, 150), (78, 150), (74, 138), (76, 52)], (2, -8), 1),
 'selam': (0, [(76, 80), (90, 72), (146, 72), (153, 84), (152, 160), (146, 168), (78, 168), (75, 150)], (1, 4), 1) }
def cok(p, T=None, yum=0):
    p = np.array(p, 'f4')
    if T is not None: p = p @ T[:, :2].T + T[:, 2]
    m = np.zeros((HH * 4, HW * 4), 'u1'); cv2.fillPoly(m, [np.round(p * 4).astype('i4')], 255); m = cv2.resize(m, (HW, HH), interpolation=cv2.INTER_AREA).astype('f4') / 255
    return cv2.GaussianBlur(m, (0, 0), yum) if yum else m
def giydir(R, ad, asil, dongu):
    ref, eski, (kx, ky), kask = ESKI[ad]; n = len(R); gri = lambda z: on(z)[..., :3].mean(-1).clip(0, 255).astype('u1'); a = gri(R[ref]); me = cok([(x, y) for x, y in eski]) > .5; me[:50 if kask else 0] = 0
    pts = cv2.goodFeaturesToTrack(a, 160, .01, 3, mask=me.astype('u1')); U = [None] * n; U[ref] = np.array([[1, 0, 0], [0, 1, 0]], 'f4')
    for yon in (1, -1):
        T = U[ref]
        for s in range(1, n):
            i = ref + yon * s
            if not 0 <= i < n: break
            tah = cv2.transform(pts, T).astype('f4'); q, st, _ = cv2.calcOpticalFlowPyrLK(a, gri(R[i]), pts, tah.copy(), winSize=(15, 15), maxLevel=2, flags=cv2.OPTFLOW_USE_INITIAL_FLOW); g = st.ravel() > 0
            T2, ic = cv2.estimateAffinePartial2D(pts[g], q[g], method=cv2.RANSAC, ransacReprojThreshold=1.5); T = T if T2 is None else T2.astype('f4'); U[i] = T
    U = np.array(U); k = np.exp(-np.arange(-3, 4) ** 2 / 2 / 1.1 ** 2); k /= k.sum(); ix = np.arange(n)[:, None] + np.arange(-3, 4); ix = ix % n if dongu else ix.clip(0, n - 1); U = (U[ix] * k[None, :, None, None]).sum(1)
    A, K = on(asil) * cok(CANTA, yum=.6)[..., None], on(asil) * cok(KASK, yum=.6)[..., None]; C = []
    # baş, gövdeyle değil kendi yeriyle döner: kaskın sağ kenarı ve tepesi eski resimden ölçülür
    def bas(z): m = z[..., 3] > 128; t = int(np.where(m[:, 60:200].any(1))[0][0]); return np.median([np.where(m[y])[0].max() for y in range(t + 14, t + 30)]), t
    H = np.array([bas(z) for z in R], 'f4'); ka = np.array(bas(asil)); H = (H[ix] * k[None, :, None]).sum(1) if kask else H
    for i in range(n):
        T = U[i]; em = cok(eski, T, .7); B = on(R[i]); M = T.copy(); M[:, 2] = T[:, :2] @ np.array([kx, ky], 'f4') + T[:, 2]
        yeni = cv2.warpAffine(A, M, (HW, HH), flags=cv2.INTER_CUBIC).clip(0, 255); hx = 0
        if kask: # kask çantanın arkasında kalır; eski kask bütünüyle silinir
            hx, hy = H[i] - ka; N = T.copy(); N[:, 2] = [ka[0] - 31 + hx, ka[1] + 25 + hy] - T[:, :2] @ [ka[0] - 31, ka[1] + 25]; kz = cv2.warpAffine(K, N.astype('f4'), (HW, HH), flags=cv2.INTER_CUBIC).clip(0, 255); yeni = yeni + kz * (1 - yeni[..., 3:] / 255)
            e = H[i][0]; so = 66 if ad == 'selam' else 90 # selamda kaskın solunda kalkan kol var
            omz = float((T[:, :2] @ [120, 71 + ky + 4] + T[:, 2])[1]); em = np.maximum(em, cok([(e - so, 0), (e + 14, 0), (e + 14, omz - 14), (e + 6, omz), (e - min(so, 70), omz)], yum=.6))
        ya = yeni[..., 3:] / 255
        # eski parça silinir; omuz çizgisinin altında açılan boşluk çevresindeki kumaşla dolar, üstü saydam kalır
        bos = (em > .02) & (B[..., 3] > 128); ta = (np.array([[100, 78]], 'f4') @ T[:, :2].T + T[:, 2])[0]; t = np.clip((yy - ta[1] - (xx - ta[0]) * T[1, 0]) / 3, 0, 1)
        dol = cv2.inpaint(son(B)[..., :3].clip(0, 255).astype('u1'), ((em > .02) | (B[..., 3] < 200)).astype('u1'), 5, cv2.INPAINT_TELEA).astype('f4') if bos.any() else B[..., :3]
        z = B * (1 - em[..., None]); da = B[..., 3] / 255 * em * t; z[..., :3] += dol * da[..., None]; z[..., 3] += da * 255
        c = yeni + z * (1 - ya)
        if kask: # eski kaskın altından çıkan yaka: boyunla omuz arası kumaşla dolar, kaskın gölgesinde kalır
            y0 = float(ka[1] + 52 + hy); yk = cok([(e - 58, y0 - 6), (e - 9, y0 - 6), (e - 2, y0 + 1), (e + 7, y0 + 8), (e + 7, y0 + 34), (e - 58, y0 + 34)], yum=.7); bo = 1 - c[..., 3] / 255
            d = cv2.inpaint(son(c)[..., :3].clip(0, 255).astype('u1'), ((c[..., 3] < 235) | (em > .02) & (ya[..., 0] < .1)).astype('u1'), 4, cv2.INPAINT_TELEA).astype('f4'); d = d * .35 + np.array([128, 117, 104], 'f4') * .65; d *= (.62 + .38 * np.clip((yy - y0) / 16, 0, 1))[..., None]
            g = (yk * bo)[..., None]; c = c + np.dstack([d, np.full((HH, HW), 255, 'f4')]) * g
        C.append(son(c))
    return C, U
yy, xx = np.mgrid[0:HH, 0:HW].astype('f4')
