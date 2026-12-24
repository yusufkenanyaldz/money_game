# Oyunda geçen harfleri Barlow Condensed'den ayıklar → src/font. Gerekli: pip install fonttools brotli
import subprocess, glob, sys, os
kok=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; os.makedirs(kok+'src/font',exist_ok=True)
met=''.join(open(f,encoding='utf-8').read() for f in glob.glob(kok+'src/*.js')+[kok+'src/sablon.html'])
H=sorted(set(c for c in met if ord(c)>126)|set('çğıöşüÇĞİÖŞÜâîûÂÎÛ’‘“”–—…·×−→%')); print(''.join(H)); open(kok+'src/font/harf.txt','w',encoding='utf-8').write(''.join(H))
from fontTools.ttLib import TTFont
for w in (500,700):
    for a in ('latin','latin-ext'):
        g=f'{kok}node_modules/@fontsource/barlow-condensed/files/barlow-condensed-{a}-{w}-normal.woff2'; c=f'{kok}src/font/{a}-{w}.woff2'
        T=set(TTFont(g).getBestCmap()); U=[x for x in list(range(32,127) if a=='latin' else [])+[ord(h) for h in H] if x in T]
        subprocess.run([sys.executable,'-m','fontTools.subset',g,'--unicodes='+','.join(hex(x)[2:] for x in U),'--flavor=woff2','--layout-features=kern,mark,ccmp','--output-file='+c],check=True); print(a,w,len(U),os.path.getsize(c))
