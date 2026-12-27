# tek komutla derle, resim çek, birleştir
cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g); node derle.mjs; timeout 90 node test/bak.cjs $1 | grep -v ReadPixels; python3 -c "
from PIL import Image
c=Image.new('RGB',(6*390,844))
for i in range(6): c.paste(Image.open('test/b_%d.png'%(i+1)).convert('RGB'),(i*390,0))
c.save('/tmp/claude-0/s/700570774976/scratchpad/r.png')"
