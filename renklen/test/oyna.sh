cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g); node derle.mjs; timeout 100 node test/oyna.cjs $1; python3 -c "
from PIL import Image
n=['u0','u1','u2','u3','u4','u5','ev','k0','k1','k2','k3','k4','k5','k6','son','ev2']
c=Image.new('RGB',(8*300,2*650))
for i,k in enumerate(n):
  try: c.paste(Image.open('test/o_%s.png'%k).convert('RGB').resize((300,650)),(i%8*300,i//8*650))
  except Exception as e: print(k,'yok')
c.save('/tmp/claude-0/s/700570774976/scratchpad/r.png')"
