# Simge: yarısı boyanmamış tilki (android/simge.png, oyunun içinden çekildi)
import sys, os
from PIL import Image, ImageDraw
out = sys.argv[1]; ac = lambda a: Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), a)).convert('RGB'); k = ac('simge.png'); on = ac('simge-on.png'); S = k.width
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    p = os.path.join(out, 'mipmap-' + d); os.makedirs(p, exist_ok=True); m = Image.new('L', (S, S)); ImageDraw.Draw(m).rounded_rectangle((0, 0, S - 1, S - 1), S // 5, fill=255)
    a = Image.new('RGBA', (S, S)); a.paste(k, (0, 0), m); a.resize((s, s), Image.LANCZOS).save(p + '/ic_launcher.png'); n = int(s * 2.25); on.resize((n, n), Image.LANCZOS).save(p + '/ic_on.png')
