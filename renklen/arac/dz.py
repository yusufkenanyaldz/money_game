# Güvenli metin değiştirme: aranan parça beklenen sayıda yoksa durur, dosyaya dokunmaz.
# import sys; sys.path.insert(0, "arac"); from dz import dz; dz("src/x.js", [(eski, yeni[, kaç kez]), ...])
def dz(f,L):
    s=open(f,encoding='utf-8').read()
    for q in L:
        a,b=q[0],q[1]; n=q[2] if len(q)>2 else 1
        assert s.count(a)==n,(f,a[:90],s.count(a)); s=s.replace(a,b)
    open(f,'w',encoding='utf-8').write(s)
