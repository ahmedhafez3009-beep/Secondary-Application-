#!/bin/bash
# usage: L8B_cs.sh name fromId toId → contact sheet of every cell's final state
cd /home/claude/out/L8B_work && rm -f c_*.png && export BOARD=/home/claude/out/khutwa_hist_board_L8B.html NODE_PATH=$(npm root -g)
node ../tools/L8B_cells.js $2 $3
python3 -c "
import glob,sys
from PIL import Image
fs=sorted(glob.glob('c_*.png'),key=lambda f:int(f[2:-4]));ims=[Image.open(f) for f in fs]
cols=3;w,h=ims[0].size;s=.5;w2,h2=int(w*s),int(h*s);rows=(len(ims)+cols-1)//cols
sh=Image.new('RGB',(w2*cols,h2*rows),'white')
for k,im in enumerate(ims): sh.paste(im.resize((w2,h2)),((k%cols)*w2,(k//cols)*h2))
sh.save('$1.png');print(sh.size)"
