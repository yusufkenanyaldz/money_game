# Simge: karanlıkta yankı taşı ve ondan yayılan dalga
import sys,os,math
from PIL import Image,ImageDraw,ImageFilter
out=sys.argv[1]
def ciz(S,k):
    im=Image.new('RGBA',(S,S));c=S/2
    isik=Image.new('RGBA',(S,S));g=ImageDraw.Draw(isik)
    for r,a,w in ((.47,120,.022),(.36,190,.028),(.255,255,.034)):
        R=r*S*k;p=[]
        for i in range(181):
            u=i/180*2*math.pi;q=R*(1+.035*math.sin(u*5+r*20)+.02*math.sin(u*9+r*7));p.append((c+math.cos(u)*q,c+math.sin(u)*q))
        g.line(p+p[:2],fill=(60,226,186,a),width=int(w*S*k),joint='curve')
    im.alpha_composite(isik.filter(ImageFilter.GaussianBlur(S*.03)));im.alpha_composite(isik.filter(ImageFilter.GaussianBlur(S*.002)))
    q=lambda x,y:(c+x*S*k,c+y*S*k);h=ImageDraw.Draw(im)
    for renk,L in (((240,255,250),[(0,-.19),(-.075,-.07),(0,-.03)]),((150,250,222),[(0,-.19),(.075,-.07),(0,-.03)]),((112,232,200),[(-.075,-.07),(0,-.03),(0,.19),(-.055,.08)]),((44,158,134),[(.075,-.07),(0,-.03),(0,.19),(.055,.08)])): h.polygon([q(*a) for a in L],fill=renk+(255,))
    return im
for d,s in {'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}.items():
    p=os.path.join(out,'mipmap-'+d);os.makedirs(p,exist_ok=True)
    S=s*4;z=Image.new('RGBA',(S,S),(11,22,20,255));z.alpha_composite(ciz(S,.98));m=Image.new('L',(S,S),0);ImageDraw.Draw(m).rounded_rectangle((0,0,S-1,S-1),S//5,fill=255);ic=Image.new('RGBA',(S,S));ic.paste(z,(0,0),m);ic.resize((s,s),Image.LANCZOS).save(p+'/ic_launcher.png')
    n=int(s*2.25);ciz(n*3,.62).resize((n,n),Image.LANCZOS).save(p+'/ic_on.png')
