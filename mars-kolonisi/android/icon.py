# Simge: açılış logosunun amblemi (src/film/logo.webp), koyu zeminde yankı taşının ışığıyla
import sys,os
from PIL import Image,ImageDraw,ImageFilter,ImageChops
out=sys.argv[1]
lg=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','film','logo.webp')).convert('RGB');lg=lg.crop(lg.convert('L').point(lambda v:255*(v>40)).getbbox())
def ciz(S,k): # k: amblem yüksekliğinin kareye oranı
    z=Image.new('RGB',(S,S),(13,20,22));g=Image.new('RGB',(S,S));ImageDraw.Draw(g).ellipse([S*(.5-.36*k*1.2),S*(.5-.36*k*1.2),S*(.5+.36*k*1.2),S*(.5+.36*k*1.2)],fill=(20,92,84));z=ImageChops.add(z,g.filter(ImageFilter.GaussianBlur(S*.09)))
    h=round(S*k);w=round(h*lg.width/lg.height);a=lg.resize((w,h),Image.LANCZOS);im=Image.new('RGB',(S,S));im.paste(a,((S-w)//2,(S-h)//2))
    m=im.convert('L').point(lambda v:min(255,int(v*5)));m=ImageChops.lighter(m,m.filter(ImageFilter.MaxFilter(5)));z.paste(im,(0,0),m);return z.convert('RGBA')
for d,s in {'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}.items():
    p=os.path.join(out,'mipmap-'+d);os.makedirs(p,exist_ok=True);S=768
    z=ciz(S,.92);m=Image.new('L',(S,S),0);ImageDraw.Draw(m).rounded_rectangle((0,0,S-1,S-1),S//5,fill=255);ic=Image.new('RGBA',(S,S));ic.paste(z,(0,0),m);ic.resize((s,s),Image.LANCZOS).save(p+'/ic_launcher.png')
    n=int(s*2.25);ciz(max(n*2,S),.62).resize((n,n),Image.LANCZOS).save(p+'/ic_on.png')
