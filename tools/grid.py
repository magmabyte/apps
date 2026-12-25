import sys
from PIL import Image
out,c,*n=sys.argv[1:];c=int(c);I=[Image.open(f'out/{x}.png') for x in n];w,h=I[0].size;s=1920/c/w;W,H=int(w*s),int(h*s)
im=Image.new('RGB',(W*c,H*-(-len(I)//c)))
for i,q in enumerate(I): im.paste(q.convert('RGB').resize((W,H),Image.NEAREST if s>=1 else Image.LANCZOS),((i%c)*W,i//c*H))
im.save(f'out/{out}.png')
