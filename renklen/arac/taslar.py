# Kullanıcının taş görsellerinden (üç sayfa, 4x3) oyunun taş dokusunu keser: python3 -I arac/taslar.py sayfa1 sayfa2 sayfa3 → src/doku/taslar.webp
# Sıra: sayfa 1, 2, 3; her sayfada soldan sağa, yukarıdan aşağı. Hücre 256 piksel, içerik 240; kenar, küçültünce komşu sızmasın diye uzatılır.
import sys, os; from PIL import Image; import numpy as np
X0, Y0, BOY = [173, 684, 1196, 1705], [144, 654, 1164], 426
at = Image.new('RGB', (6 * 256, 6 * 256)); n = 0
for f in sys.argv[1:4]:
    s = Image.open(f).convert('RGB')
    for r in range(3):
        for c in range(4):
            x, y = X0[c], Y0[r]; q = s.crop((x, y, x + BOY, y + BOY)).resize((240, 240), Image.LANCZOS)
            a = np.pad(np.asarray(q), ((8, 8), (8, 8), (0, 0)), mode='edge'); at.paste(Image.fromarray(a), (n % 6 * 256, n // 6 * 256)); n += 1
o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/doku/taslar.webp'); at.save(o, quality=88, method=6); print(at.size, os.path.getsize(o) // 1024, 'KB')
