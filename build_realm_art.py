"""Original, deterministic world materials and landscape sprite atlas for Ashen Depths v3.
No imported art; drawing primitives form shaded 3/4-view architectural and botanical assets.
"""
from PIL import Image,ImageDraw,ImageColor
import math,random,json
from pathlib import Path
OUT=Path(__file__).resolve().parent
P=[
 ('#617c45','#8eaa60','#5c6c3d','#917052','#b8aa87','#a15b3d','#57839a','#cfb15c'),
 ('#435e43','#72946b','#436050','#655643','#7d8270','#61513f','#325d65','#c1b681'),
 ('#906446','#b49b5f','#756349','#836650','#a18a74','#984f36','#596b70','#f4a761'),
 ('#4d5c71','#637a87','#536879','#77718b','#a0a5b3','#536589','#486e95','#c9b0f1'),
 ('#a3bac3','#b8cbd1','#677e8b','#8c9fa7','#a5b6c0','#536f80','#628da4','#e5f4f7'),
 ('#405c36','#6d9551','#3b623b','#5c5039','#929a79','#607a46','#426b65','#b5d575'),
 ('#5a4758','#776171','#53465d','#705a68','#756d7f','#593848','#4d405d','#ee987e'),
 ('#4a486e','#746991','#5b5178','#7a6279','#9891b1','#66658d','#455984','#c6c2ff')
]
def rgb(x):return ImageColor.getrgb(x) if isinstance(x,str) else x[:3]
def tone(x,k):return tuple(max(0,min(255,round(n*k))) for n in rgb(x))
def mix(x,y,t):return tuple(round(a*(1-t)+b*t) for a,b in zip(rgb(x),rgb(y)))
def poly(d,pts,c,edge=None):d.polygon([(int(x),int(y)) for x,y in pts],fill=c,outline=edge)
def line(d,pts,c,w=1):d.line([(int(x),int(y)) for x,y in pts],fill=c,width=w)
def ell(d,b,c,outline=None):d.ellipse(tuple(int(x) for x in b),fill=c,outline=outline)
def rand(seed):return random.Random(seed)
def shaded(im,d,pts,col,shadow=.68):
 poly(d,pts,col,tone(col,.43))
 for a,b in zip(pts,pts[1:]+pts[:1]):
  if b[0]>=a[0] and b[1]<=a[1]:line(d,[a,b],tone(col,1.35))
 return
class Atlas:
 def __init__(self,n,cols):self.n=n;self.cols=cols;self.images=[];self.index={}
 def add(self,k,im):self.index[k]=len(self.images);self.images.append(im)
 def save(self,p):
  im=Image.new('RGBA',(self.cols*self.n,math.ceil(len(self.images)/self.cols)*self.n))
  for i,x in enumerate(self.images):im.paste(x,(i%self.cols*self.n,i//self.cols*self.n))
  im.save(OUT/p,optimize=True)
def pixelnoise(im,c,r,amount=.1):
 pix=im.load();w,h=im.size
 for y in range(h):
  for x in range(w):
   wave=.06*math.sin(x*.31+y*.13)+.035*math.cos(y*.41-x*.19)
   pix[x,y]=(*tone(c,1+wave+r.uniform(-amount,amount)),255)
def tile(b,k,v):
 grass,leaf,deep,soil,stone,roof,water,accent=P[b];r=rand(556+b*117+k*43+v*7);n=32
 base=[grass,soil,water,stone,stone,soil,soil,'#9c8c4c',deep,grass,'#6c362b',stone,deep,stone,soil][k]
 if k==7:base=mix(grass,'#c5a34c',.60)
 if k==6:base=tone(soil,1.07)
 if k==10:base='#6d302b'
 if k==11:base=mix(stone,'#c5dbe6',.45)
 if k==13:base=mix(stone,deep,.30)
 im=Image.new('RGBA',(n,n));pixelnoise(im,base,r,.09);d=ImageDraw.Draw(im)
 if k in [0,8,9,12]:
  for j in range(44):
   x=r.randrange(n);y=r.randrange(n);c=tone(leaf,r.uniform(.55,1.2));d.point((x,y),fill=c)
   if j<15:line(d,[(x,y),(x-1,y-2),(x+1,y-3)],c)
  if k==8:
   for i in range(3):
    x=r.randrange(3,26);y=r.randrange(3,26);ell(d,(x-3,y-2,x+5,y+3),tone(water,.65));line(d,[(x-1,y-1),(x+3,y-1)],tone(water,1.33))
  if k==9:
   for i in range(8):
    x=r.randrange(1,31);y=r.randrange(2,31);d.point((x,y),fill=rgb(accent));d.point((x+1,y),fill=tone(accent,1.2))
  if k==12:
   for i in range(5):
    x=r.randrange(2,31);y=r.randrange(2,31);line(d,[(x-2,y+1),(x,y),(x+2,y-1)],tone(deep,.68))
 elif k in [1,6]:
  for i in range(22):
   x=r.randrange(n);y=r.randrange(n);line(d,[(x,y),(x+r.randrange(1,4),y)],tone(base,r.uniform(.66,1.25)))
  if k==6 and v%2:
   for j in range(4):line(d,[(0,j*8+3),(9,j*8+1),(21,j*8+2),(31,j*8)],tone(base,.88))
 elif k==2:
  for y in range(3,n,6):
   x=r.randrange(0,13);line(d,[(x,y),(x+5,y-1),(x+11,y),(x+19,y)],tone(water,1.28))
   if v%2==0:line(d,[(x+2,y+2),(x+8,y+2)],tone(water,.82))
  for i in range(8):d.point((r.randrange(n),r.randrange(n)),fill=tone(water,1.48))
 elif k==3:
  for j in range(5):
   x=r.randrange(-8,26);y=r.randrange(-7,30);w=r.randrange(10,19);h=r.randrange(9,18);c=tone(stone,r.uniform(.63,.96));p=[(x,y+h),(x+2,y+3),(x+w*.6,y),(x+w,y+4),(x+w,y+h-3),(x+w*.5,y+h)]
   poly(d,p,c,tone(stone,.42));poly(d,[p[0],p[1],p[2],(x+w*.55,y+5),(x+w*.2,y+h-1)],tone(c,1.20))
 elif k in [4,13,14]:
  # Irregular slabs with mortar, directional bevel and wear.
  for row in range(4):
   y=row*8;s=-r.randrange(2,8)
   while s<n:
    w=r.randrange(8,17);c=tone(base,r.uniform(.78,1.12))
    d.rectangle((s,y,s+w-1,y+7),fill=tone(base,.52));d.rectangle((s+1,y+1,s+w-2,y+5),fill=c);line(d,[(s+1,y+1),(s+w-2,y+1)],tone(c,1.2));line(d,[(s+w-2,y+2),(s+w-2,y+5)],tone(c,.72))
    if k==13 and r.random()<.5:line(d,[(s+3,y+3),(s+5,y+5),(s+8,y+4)],tone(leaf,.8))
    s+=w
 elif k==5:
  for y in range(0,32,5):
   d.rectangle((0,y,31,y+4),fill=tone(soil,r.uniform(.90,1.15)));line(d,[(0,y),(31,y)],tone(soil,.60));line(d,[(0,y+1),(31,y+1)],tone(soil,1.38));d.point((4,y+3),fill='#302b29');d.point((27,y+3),fill='#302b29')
  for x in [0,29]:d.rectangle((x,0,x+2,31),fill=tone(soil,.58))
 elif k==7:
  for x in range(2,32,7):
   line(d,[(x,0),(x,32)],tone(soil,.62),2)
   for y in range(1,32,5):
    line(d,[(x+2,y+3),(x+2,y)],tone(accent,.92));d.point((x+3,y),fill=tone(accent,1.22))
 elif k==10:
  for j in range(3):
   y=j*11+r.randrange(4);pts=[(0,y),(8,y+3),(14,y-3),(22,y+2),(31,y-1)];line(d,pts,'#4b292b',5);line(d,pts,'#b54627',3);line(d,pts,'#ed9947',1)
 elif k==11:
  for j in range(2):
   x=r.randrange(3,25);y=r.randrange(3,24);pts=[(x-4,y-4),(x+2,y),(x,y+5),(x+7,y+8)];line(d,pts,tone(water,.92));line(d,[(a+1,b-1) for a,b in pts],tone(accent,1.15))
 return im
tiles=Atlas(32,16)
kinds=['grass','road','water','mountain','plaza','bridge','sand','field','mud','flowers','lava','ice','grove','ruins','cobble']
for b in range(8):
 for k,name in enumerate(kinds):
  for v in range(4):tiles.add(f'{b}/{name}/{v}',tile(b,k,v))
tiles.save('realm-terrain.png')
# Three-quarter-view natural and architectural sprites, original palette and detail.
N=128
def shadow(d,x=64,y=100,w=100,h=19):
 for j in range(5,0,-1):ell(d,(x-w/2-j,y-h/2-j/2,x+w/2+j,y+h/2+j/2),(10,16,22,15+j*8))
def facet(d,x,y,w,h,c,r):
 pts=[(x-w*.50,y),(x-w*.38,y-h*.62),(x-w*.14,y-h),(x+w*.27,y-h*.8),(x+w*.5,y-h*.30),(x+w*.4,y),(x+w*.10,y+4)]
 poly(d,pts,tone(c,.86),tone(c,.42))
 poly(d,[pts[0],pts[1],pts[2],(x+w*.04,y-h*.64),(x-w*.1,y-h*.12)],tone(c,1.23))
 poly(d,[pts[2],pts[3],pts[4],(x+w*.04,y-h*.64)],tone(c,1.05))
 poly(d,[pts[4],pts[5],pts[6],(x-w*.1,y-h*.12),(x+w*.04,y-h*.64)],tone(c,.67))
 line(d,[pts[1],pts[2],pts[3]],tone(c,1.45))
 for _ in range(4):
  xx=x+r.uniform(-w*.2,w*.22);yy=y-r.uniform(h*.12,h*.48);d.point((int(xx),int(yy)),fill=tone(c,r.uniform(.7,1.3)))
def crown(d,x,y,radius,col,r,b=0):
 # clusters of small polygonal masses with shaded lower side, sunlit crowns, texture.
 for j in range(28):
  a=r.random()*math.tau;dist=radius*math.sqrt(r.random())*.86;cx=x+math.cos(a)*dist;cy=y+math.sin(a)*dist*.8
  rad=r.uniform(radius*.17,radius*.35);k=1.04-(cy-y)/max(1,radius)*.24+r.uniform(-.12,.12)
  c=tone(col,k);pts=[(cx+math.cos(i*math.tau/9)*rad*r.uniform(.83,1.12),cy+math.sin(i*math.tau/9)*rad*.82*r.uniform(.83,1.12)) for i in range(9)]
  poly(d,pts,c,tone(c,.75));line(d,pts[4:8],tone(c,1.12))
  for _ in range(3):d.point((int(cx+r.uniform(-rad/2,rad/2)),int(cy+r.uniform(-rad/3,rad/3))),fill=tone(c,1.35))
def natural(b,kind,v):
 grass,leaf,deep,soil,stone,roof,water,accent=P[b];r=rand(7960+b*97+v*11+sum(map(ord,kind)));im=Image.new('RGBA',(N,N));d=ImageDraw.Draw(im)
 if kind in ['tree','bush']:
  if kind=='tree':
   shadow(d,65,99,82,17);poly(d,[(53,100),(56,76),(52,44),(67,32),(71,80),(76,100),(65,104)],tone(soil,.73),tone(soil,.40));line(d,[(60,98),(60,57),(64,38)],tone(soil,1.24),3)
   for j in range(5):
    x=24+j*18;line(d,[(63,81),(x,40+r.randrange(-10,10))],tone(soil,.70),5)
   if b in [4,3] or v==2:
    col=mix(leaf,stone,.24 if b==4 else .10)
    for j in range(4):
     cy=77-j*16;w=37-j*6;pts=[(64-w,cy),(64-9,cy-29),(64,cy-36),(64+w,cy),(64+4,cy+5)];poly(d,pts,tone(col,.82+j*.10),tone(deep,.62));poly(d,[(64-w,cy),(64,cy-36),(63,cy+3)],tone(col,1.13+j*.07))
     if b==4:line(d,[(64-w+2,cy-2),(64-9,cy-26),(64,cy-32),(64+w-5,cy-2)],tone(accent,.92),3)
     else:line(d,[(64-w+4,cy-2),(64,cy-30)],tone(col,1.33))
     for k in range(18):
      yy=cy-r.randint(1,22);span=max(2,int(w*(1-(cy-yy)/36)));xx=64+r.randint(-span,span)
      line(d,[(xx-2,yy),(xx,yy-3),(xx+2,yy)],tone(col,r.uniform(.73,1.4)),1)
      if b==4 and k%4==0:line(d,[(xx-2,yy),(xx,yy-2)],tone(accent,r.uniform(.77,1.04)))

   elif b in [2,6,7]:
    for j in range(5):
     x=18+j*22;line(d,[(62,78),(x,40),(x+r.randrange(-8,9),18+r.randrange(8))],tone(soil,.75),4)
     if v%2==0:crown(d,x,38,13,tone(leaf,.86),r)
   else:
    base=leaf
    if b==0 and v==1:base=mix(leaf,'#bca353',.40)
    for x,y,rr in [(34,61,20),(84,59,23),(64,39,31),(39,37,19),(85,29,19),(63,20,18),(61,65,25)]:crown(d,x,y,rr,base,r)
    if b in [0,5] and v==1:
     for _ in range(10):x=r.randrange(29,94);y=r.randrange(27,67);ell(d,(x,y,x+3,y+3),tone(accent,1.05))
  else:
   shadow(d,64,101,65,11)
   for x,y,rr in [(43,92,16),(77,91,18),(62,77,23)]:crown(d,x,y,rr,leaf,r)
 elif kind in ['rock','ruin','crystal']:
  shadow(d,65,100,85,14)
  if kind=='crystal':
   for x,h,w in [(34,37,17),(59,70,24),(88,43,20),(73,23,14)]:
    col=mix(stone,accent,.58);y=99;pts=[(x-w/2,y),(x-w/2,y-h+13),(x+2,y-h),(x+w/2,y-h+12),(x+w/2,y),(x+2,y+4)]
    poly(d,pts,tone(col,.72),tone(deep,.55));poly(d,[pts[0],pts[1],pts[2],(x,y+1)],tone(col,1.45));poly(d,[pts[2],pts[3],pts[4],(x,y+1)],tone(col,.88));line(d,[pts[2],(x,y+1)],tone(accent,1.42),2)
  else:
   for x,y,w,h in [(39,97,45,37),(78,96,52,48),(93,101,26,25)]:facet(d,x,y,w,h,stone,r)
   if kind=='ruin':
    for x in [32,74]:
     y=92;h=47+r.randrange(15);c=tone(stone,.82);poly(d,[(x-12,y),(x-12,y-h),(x+8,y-h-3),(x+12,y-h+3),(x+12,y)],c,tone(c,.45))
     for dy in range(0,h,8):line(d,[(x-11,y-dy),(x+11,y-dy)],tone(c,.55));line(d,[(x-10,y-dy-1),(x+8,y-dy-1)],tone(c,1.15))
 elif kind in ['flower','grain','reeds','herb','fish','ore']:
  if kind=='fish':
   for i in range(4):
    d.arc((18+i*8,75+i*4,110-i*8,114-i*4),0,350,fill=tone(water,1.65),width=2)
   poly(d,[(52,91),(66,84),(83,91),(66,99),(52,91),(43,86),(43,96)],tone(accent,.92),tone(water,.60))
  elif kind=='ore':
   shadow(d,65,99,83,16);facet(d,64,98,63,47,stone,r)
   for x,y in [(45,72),(66,63),(72,84),(85,88)]:poly(d,[(x-6,y),(x,y-8),(x+6,y),(x,y+6)],accent,tone(stone,.55))
  else:
   col=mix(leaf,accent,.65 if kind=='grain' else .05)
   for i in range(20 if kind!='reeds' else 15):
    x=r.randrange(29,99);y=r.randrange(82,107);h=r.randrange(12,33) if kind in ['grain','reeds'] else r.randrange(7,22)
    line(d,[(x,y),(x+r.randrange(-4,5),y-h)],tone(col,r.uniform(.70,1.32)),2)
    if kind in ['grain','flower','herb']:
     c=tone(accent,r.uniform(.85,1.18));ell(d,(x-3,y-h-3,x+3,y-h+3),c);d.point((x,y-h),fill='#e8d5a0')
 return im
# Building architecture with regional roof shapes, windows, masonry, timber, snow, balconies and signs.
def wall(d,x,y,w,h,col,r,wood=False):
 d.rectangle((x,y,x+w,y+h),fill=tone(col,.90),outline=tone(col,.46))
 if wood:
  for a in range(x+4,x+w,9):line(d,[(a,y),(a,y+h)],tone(col,.61));line(d,[(a+1,y),(a+1,y+h)],tone(col,1.15))
 else:
  for j,yy in enumerate(range(y+2,y+h,7)):
   line(d,[(x+1,yy),(x+w-1,yy)],tone(col,.62))
   for xx in range(x+3+(j%2)*5,x+w,12):line(d,[(xx,yy),(xx,yy+5)],tone(col,.65))
  for i in range(28):
   xx=r.randint(x+2,x+w-2);yy=r.randint(y+2,y+h-2);d.point((xx,yy),fill=tone(col,r.uniform(.70,1.3)))
def window(d,x,y,w,h,col,glow):
 d.rounded_rectangle((x-1,y-1,x+w+1,y+h+1),radius=1,fill=tone(col,.44));d.rectangle((x+1,y+1,x+w-1,y+h-1),fill=glow);line(d,[(x+w//2,y+1),(x+w//2,y+h-1)],tone(col,.50));line(d,[(x+1,y+h//2),(x+w-1,y+h//2)],tone(col,.65));line(d,[(x-2,y+h+2),(x+w+2,y+h+2)],tone(col,1.34),2)
def arch(d,x,y,w,h,c):
 poly(d,[(x,y),(x,y-h+15),(x+w*.17,y-h+4),(x+w*.5,y-h),(x+w*.83,y-h+4),(x+w,y-h+15),(x+w,y),(x+w-10,y),(x+w-10,y-h+17),(x+w*.75,y-h+10),(x+w*.5,y-h+8),(x+w*.25,y-h+10),(x+10,y-h+17),(x+10,y)],c,tone(c,.40))
 line(d,[(x+1,y),(x+1,y-h+15),(x+w*.17,y-h+4),(x+w*.5,y-h)],tone(c,1.35),2)
 for yy in range(y-8,y-h+12,-9):line(d,[(x+1,yy),(x+9,yy)],tone(c,.55));line(d,[(x+w-9,yy),(x+w-1,yy)],tone(c,.55))
def building(b,kind,v):
 grass,leaf,deep,soil,stone,roof,water,accent=P[b];r=rand(290+b*83+v*11+sum(map(ord,kind)));im=Image.new('RGBA',(N,N));d=ImageDraw.Draw(im);shadow(d,66,100,110,21);stone=tone(stone,1.04);dark=tone(stone,.53);glow=mix(accent,'#e9c980',.60)
 if kind in ['house','inn','forge','hall','bank','tower','market','well','wall','portal','arch','obelisk','lantern','banner','crate','tent','wagon']:
  if kind in ['arch','portal']:
   if kind=='portal':
    for i in range(16,1,-2):ell(d,(64-i*2,58-i*1.5,64+i*2,58+i*1.5),(*tone(accent,.44+(17-i)*.025),180))
    for i in range(3):d.arc((31+i*6,26+i*6,97-i*6,91-i*6),10+v*30,330,fill=tone(accent,1.22),width=2)
   arch(d,23,101,82,78,stone);d.rectangle((16,92,39,102),fill=tone(stone,.72),outline=dark);d.rectangle((89,92,112,102),fill=tone(stone,.72),outline=dark)
   if kind=='portal':poly(d,[(64,16),(73,24),(64,31),(55,24)],accent,dark)
  elif kind=='obelisk':
   facet(d,64,103,47,75,stone,r);poly(d,[(64,24),(70,48),(64,56),(58,48)],accent,dark);line(d,[(64,57),(64,86)],tone(accent,.9),2);d.rectangle((40,93,88,101),fill=tone(stone,.7),outline=dark)
  elif kind=='lantern':
   line(d,[(64,105),(64,40)],tone(soil,.56),4);line(d,[(64,41),(79,41),(79,51)],tone(soil,1.31),2)
   d.rectangle((70,50,89,72),fill=dark,outline=tone(soil,1.20));d.rectangle((74,54,85,68),fill=glow);poly(d,[(68,50),(80,43),(91,50)],roof,dark)
  elif kind=='banner':
   line(d,[(47,105),(47,28),(82,28)],tone(stone,.75),4);poly(d,[(50,30),(83,30),(83,63),(66,75),(50,63)],roof,dark);line(d,[(52,32),(52,60),(66,71),(81,60),(81,32)],tone(accent,.92),2);poly(d,[(66,37),(75,49),(66,60),(57,49)],accent,dark)
  elif kind=='well':
   ell(d,(28,67,101,103),dark);ell(d,(29,61,99,95),stone,dark);ell(d,(38,69,91,88),tone(water,.66),dark);line(d,[(39,73),(87,73)],tone(water,1.22),2)
   line(d,[(36,90),(36,44),(93,44),(93,90)],tone(soil,.65),4);poly(d,[(27,45),(45,24),(85,24),(100,45),(92,50),(34,50)],roof,dark)
  elif kind=='wall':
   wall(d,12,58,104,42,stone,r);d.rectangle((10,50,118,60),fill=tone(stone,1.18),outline=dark)
   for x in range(10,113,21):d.rectangle((x,38,x+10,53),fill=stone,outline=dark);line(d,[(x+1,39),(x+9,39)],tone(stone,1.35))
  elif kind=='crate':
   for x,y,w in [(28,84,28),(70,74,32),(54,93,26)]:
    poly(d,[(x,y),(x+6,y-12),(x+w,y-12),(x+w+4,y),(x+w+4,y+15),(x,y+15)],soil,dark);line(d,[(x+2,y+1),(x+w+2,y+13)],tone(soil,1.35),2);line(d,[(x+w+2,y+1),(x+2,y+13)],tone(soil,1.24),2)
  elif kind=='tent':
   col=roof;poly(d,[(14,94),(39,43),(86,38),(113,94),(85,103),(39,96)],col,dark);poly(d,[(14,94),(39,43),(62,97)],tone(col,1.23),dark);poly(d,[(39,43),(86,38),(113,94),(62,97)],tone(col,.83),dark);poly(d,[(26,93),(39,65),(49,94)],tone(soil,.40));line(d,[(39,43),(62,97),(86,38)],tone(accent,.85),2)
  elif kind in ['market','wagon']:
   if kind=='wagon':
    for x in [35,93]:ell(d,(x-13,81,x+13,107),tone(soil,.56),dark);ell(d,(x-8,86,x+8,102),tone(stone,.72),dark)
   wall(d,27,64,74,33,soil,r,True);d.rectangle((22,80,107,88),fill=tone(soil,1.32),outline=dark);poly(d,[(12,55),(24,31),(104,31),(116,55),(107,66),(21,66)],roof,dark)
   for x in range(22,110,15):poly(d,[(x,55),(x+7,32),(x+13,32),(x+11,55),(x+8,64),(x,64)],tone(accent,.87),None)
   for x in [34,54,75]:d.rectangle((x,69,x+11,78),fill=tone(accent,r.uniform(.72,1.08)),outline=dark)
  elif kind=='tower':
   w=54;x=37;y=26;wall(d,x,y,w,76,stone,r);poly(d,[(91,26),(105,35),(105,96),(91,102)],tone(stone,.65),dark);d.rectangle((32,20,98,32),fill=tone(stone,1.15),outline=dark)
   if b in [3,7]:poly(d,[(31,24),(64,0),(99,24)],roof,dark);line(d,[(34,23),(64,1),(98,24)],tone(accent,1.15),2)
   else:
    for x in [33,54,77]:d.rectangle((x,12,x+12,23),fill=stone,outline=dark)
   for yy in [42,68]:window(d,57,yy,9,12,stone,glow)
   d.rectangle((54,86,73,100),fill=tone(soil,.52),outline=dark)
  else:
   # roof ridge + sunlit stone/timber facade. Distinct silhouettes per region.
   large=kind=='hall';x=13 if large else 22;w=102 if large else 84;y=54;bottom=101
   wood=b in [0,1,5];wall(d,x,y,w,bottom-y,soil if wood else stone,r,wood)
   poly(d,[(x+w,y),(x+w+9,y-7),(x+w+9,bottom-9),(x+w,bottom)],tone(stone if not wood else soil,.63),dark)
   if b==1:
    for xx in [x+6,x+w-8]:line(d,[(xx,bottom),(xx,112)],tone(soil,.62),5)
   if b in [3,7] and kind in ['hall','bank','inn']:
    # Observatory and desert sanctuaries have faceted copper/stone domes and rounded windows.
    ell(d,(x-2,9,x+w+3,68),tone(roof,.87),dark)
    for xx in range(x+6,x+w,11):d.arc((xx-25,11,xx+25,69),235,305,fill=tone(roof,1.28),width=2)
    d.rectangle((x-5,57,x+w+6,64),fill=tone(stone,1.23),outline=dark);poly(d,[(64,5),(68,13),(64,20),(60,13)],accent,dark)
   else:
    peak=9 if b==4 else 22 if b in [2,6] else 15
    pts=[(x-8,55),(x+12,peak+6),(x+w*.50,peak),(x+w-3,peak+8),(x+w+12,55),(x+w+3,66),(x-2,65)]
    poly(d,pts,roof,dark);poly(d,[pts[0],pts[1],pts[2],(64,53),(x-2,65)],tone(roof,1.24),dark);poly(d,[pts[2],pts[3],pts[4],pts[5],(64,53)],tone(roof,.73),dark)
    for yy in range(peak+9,61,7):
     margin=max(0,int((57-yy)*.37));xx=x-4+margin;xx2=x+w+5-margin
     line(d,[(xx,yy),(xx2,yy+1)],tone(roof,.62));line(d,[(xx,yy+1),(xx2,yy+2)],tone(roof,1.28))
     for a in range(xx+7+(yy%2)*4,xx2,12):line(d,[(a,yy+2),(a-1,yy+6)],tone(roof,.78))
    if b==4:poly(d,[(x-7,54),(x+13,peak+4),(64,peak),(x+w-4,peak+7),(x+w+9,54),(x+w-2,52),(64,peak+12),(x+14,peak+13)],tone(accent,.93),None)
   # detailed facade
   for xx in [x+9,x+w-21]:window(d,xx,73,12,13,stone,glow)
   if large:window(d,53,65,20,16,stone,glow)
   d.rounded_rectangle((54,79,75,101),radius=5,fill=tone(soil,.58),outline=dark);line(d,[(63,82),(63,99)],tone(soil,1.20));d.point((69,91),fill=glow)
   if wood:
    for xx in [x+2,x+w-3]:line(d,[(xx,65),(xx,100)],tone(soil,.48),3)
    line(d,[(x+2,66),(x+w-2,66)],tone(soil,.56),3)
   if kind=='forge':
    wall(d,92,12,15,43,stone,r);d.rectangle((89,10,109,15),fill=tone(stone,1.20),outline=dark)
    for j in range(3):ell(d,(95+j*3,2-j*2,110+j*4,15-j*3),(88,82,87,90))
    d.rectangle((17,91,40,101),fill='#514e47',outline=dark);d.rectangle((22,87,37,91),fill='#b5a396')
   if kind=='inn':d.rectangle((83,63,104,69),fill=tone(soil,.5),outline=dark);d.rectangle((91,57,106,71),fill=accent,outline=dark);line(d,[(98,59),(98,68)],dark)
   if kind=='bank':poly(d,[(64,65),(75,71),(64,77),(53,71)],glow,dark)
   if large:line(d,[(18,80),(18,48)],tone(stone,.65),3);poly(d,[(19,50),(37,54),(19,63)],accent,dark)
 # Second detail pass: carved trim, weathered roof materials, individual civic silhouettes,
 # layered stairs and raised architectural features. These remain original painted pixels.
 if kind in ['house','inn','forge','hall','bank']:
  large=kind=='hall';x=13 if large else 22;w=102 if large else 84
  # Larger timber-and-stone foundations, carved pilasters and a projecting base course.
  for j in range(3):
   yy=101+j*2;left=x-3-j;right=x+w+3+j
   line(d,[(left,yy),(right,yy)],tone(stone,.66+j*.06),2)
   line(d,[(left+2,yy-1),(right-2,yy-1)],tone(stone,1.23-j*.12),1)
  for xx in [x+3,x+w-7]:
   d.rectangle((xx,69,xx+4,99),fill=tone(stone,.7 if b not in [0,1,5] else .55),outline=dark)
   line(d,[(xx+1,71),(xx+1,97)],tone(stone,1.15))
   d.rectangle((xx-1,70,xx+5,75),fill=tone(stone,1.04),outline=dark)
   d.rectangle((xx-1,95,xx+5,99),fill=tone(stone,.94),outline=dark)
  # Windows have individual shutters or pointed stone surrounds. Lantern pairs flank doors.
  for xx in [x+10,x+w-20]:
   if b in [0,1,5]:
    for a in [xx-5,xx+11]:
     d.rectangle((a,72,a+3,86),fill=tone(roof,.62),outline=dark);line(d,[(a+1,75),(a+1,83)],tone(roof,1.29))
   elif b!=2:
    poly(d,[(xx-2,73),(xx+5,65),(xx+13,73),(xx+13,87),(xx-2,87),(xx-2,73)],tone(stone,1.06),dark)
    poly(d,[(xx,74),(xx+5,69),(xx+10,74),(xx+10,85),(xx,85)],glow,dark);line(d,[(xx+5,72),(xx+5,85)],dark);line(d,[(xx+1,79),(xx+9,79)],dark)
   line(d,[(xx-3,88),(xx+14,88)],tone(stone,1.38),2)
  # Recessed door, stone voussoirs, handle, top-light and entrance stairs.
  doorcol=tone(soil,.49)
  poly(d,[(50,100),(50,85),(54,78),(64,75),(74,78),(78,85),(78,100)],tone(stone,1.13),dark)
  poly(d,[(54,100),(54,85),(58,79),(64,78),(70,79),(74,85),(74,100)],doorcol,dark)
  for xx in [58,64,70]:line(d,[(xx,84),(xx,98)],tone(soil,.79))
  d.rectangle((67,90,69,92),fill=glow)
  for xx in [44,83]:
   d.rectangle((xx,85,xx+4,92),fill=dark);d.rectangle((xx+1,86,xx+3,90),fill=tone(glow,1.33))
  # More articulated roof texture confined to the visible roof color family.
  pix=im.load()
  for _ in range(420):
   xx=r.randrange(7,122);yy=r.randrange(6,63);c=pix[xx,yy]
   if c[3]>0 and sum(abs(c[i]-rgb(roof)[i]) for i in range(3))<90:
    pix[xx,yy]=(*tone(c,r.uniform(.82,1.15)),c[3])
  if b in [0,4,5,6] and kind in ['hall','inn']:
   # Secondary gabled dormer breaks up the plain main roof.
   ww=19 if large else 15;xx=38 if large else 49;yy=35 if b!=4 else 26
   poly(d,[(xx-ww,yy+9),(xx,yy-13),(xx+ww,yy+9),(xx+ww-3,yy+23),(xx-ww+3,yy+23)],tone(stone,1.08),dark)
   poly(d,[(xx-ww-3,yy+10),(xx,yy-17),(xx+ww+4,yy+10)],tone(roof,.75),dark)
   line(d,[(xx-ww-3,yy+10),(xx,yy-17),(xx+ww+4,yy+10)],tone(accent if b==4 else roof,1.28),2)
   window(d,xx-5,yy+2,10,12,stone,glow)
   if b==4:line(d,[(xx-ww-3,yy+8),(xx,yy-17),(xx+ww+4,yy+8)],tone(accent,1.1),3)
  if kind=='hall':
   if b in [0,4,6]:
    # Flanking civic turret with a separate crenellated or peaked silhouette.
    xx=98 if b!=4 else 92;yy=33
    wall(d,xx-9,yy,21,41,stone,r);poly(d,[(xx+12,yy),(xx+18,yy+5),(xx+18,yy+38),(xx+12,yy+41)],tone(stone,.65),dark)
    if b==0:
     d.rectangle((xx-11,yy-3,xx+15,yy+4),fill=tone(stone,1.19),outline=dark)
     for a in [xx-10,xx+1,xx+11]:d.rectangle((a,yy-10,a+5,yy-3),fill=stone,outline=dark)
    else:poly(d,[(xx-12,yy),(xx+2,yy-25),(xx+16,yy)],tone(roof,.8),dark);line(d,[(xx-12,yy),(xx+2,yy-25)],tone(accent,1.15),2)
    window(d,xx-2,yy+11,6,10,stone,glow)
   elif b==2:
    wall(d,96,9,16,56,stone,r);d.rectangle((94,7,114,14),fill=tone(stone,1.16),outline=dark);d.rectangle((100,10,108,13),fill=dark);line(d,[(99,16),(99,62)],tone(stone,1.3),2)
   elif b==3:
    # Brass observatory telescope and star finial.
    line(d,[(62,24),(82,7)],tone(stone,.52),6);line(d,[(64,22),(83,7)],tone(accent,1.18),3);ell(d,(80,4,89,12),tone(stone,1.15),dark)
   elif b==5:
    # Abbey cross-shaped roof ornament and a stained-glass rose.
    ell(d,(53,40,75,62),tone(stone,1.25),dark);ell(d,(57,44,71,58),tone(accent,.66),dark)
    for a in range(0,360,45):
     q=math.radians(a);line(d,[(64,51),(64+7*math.cos(q),51+7*math.sin(q))],tone(stone,.62))
    line(d,[(64,14),(64,3)],tone(stone,1.35),2);line(d,[(59,7),(69,7)],tone(stone,1.35),2)
   # Sign of the hall: pennants frame the public entrance.
   for xx in [x+12,x+w-12]:
    poly(d,[(xx-4,91),(xx-4,65),(xx+4,65),(xx+4,91),(xx,96)],tone(roof,.9),dark);line(d,[(xx-3,66),(xx-3,90),(xx,93)],tone(accent,1.28))
  elif kind=='forge':
   # Glowing open forge hearth, iron tools and racks.
   poly(d,[(14,101),(14,86),(20,78),(31,78),(37,86),(37,101)],stone,dark);poly(d,[(18,100),(18,88),(22,82),(29,82),(33,88),(33,100)],'#30272b',dark)
   poly(d,[(20,98),(25,89),(29,96),(33,91),(33,100),(19,100)],'#b64931');poly(d,[(24,98),(27,92),(30,98)],'#ffd48a')
  elif kind=='bank':
   d.rectangle((55,64,73,76),fill=tone(stone,.87),outline=dark);poly(d,[(64,65),(70,70),(64,75),(58,70)],glow,dark)
  elif kind=='inn':
   line(d,[(88,68),(108,68),(108,76)],dark,2);d.rectangle((101,75,115,87),fill=roof,outline=dark);line(d,[(103,76),(113,76)],tone(accent,1.28));d.rectangle((106,78,109,83),fill=glow);d.arc((109,78,113,83),-90,90,fill=glow)
 if kind=='tower':
  # Deeply inset slit windows, parapet ledge and masonry ribs.
  for yy in [44,70]:
   poly(d,[(55,yy),(62,yy-5),(70,yy),(70,yy+12),(55,yy+12)],tone(stone,1.22),dark)
   poly(d,[(59,yy+1),(62,yy-2),(66,yy+1),(66,yy+9),(59,yy+9)],tone(water,.46),dark)
   RRR=(62,yy+1,63,yy+9);d.rectangle(RRR,fill=tone(stone,.66))
  for yy in [32,57,82,100]:line(d,[(38,yy),(90,yy)],tone(stone,1.29),2)
  for xx in [41,86]:line(d,[(xx,34),(xx,99)],tone(stone,.68),2);line(d,[(xx+1,34),(xx+1,99)],tone(stone,1.10))
  if b==4:line(d,[(33,21),(54,21),(75,21),(95,21)],tone(accent,1.12),3)
 return im
props=Atlas(N,8)
naturals=['tree','bush','rock','flower','ruin','crystal','grain','reeds','herb','fish','ore']
structs=['house','inn','forge','hall','bank','tower','market','well','wall','portal','arch','obelisk','lantern','banner','crate','tent','wagon']
for b in range(8):
 for k in naturals:
  for v in range(3):props.add(f'{b}/{k}/{v}',natural(b,k,v))
 for k in structs:props.add(f'{b}/{k}/0',building(b,k,0))
props.save('realm-landscape.png')
(OUT/'realm-atlas.js').write_text('const REALM_ART='+json.dumps({'tiles':tiles.index,'props':props.index},separators=(',',':'))+';\n')
print('Generated',len(tiles.images),'terrain tiles,',len(props.images),'landscape sprites')
# World-only large creatures and rare animals. Each original archetype has a distinctive silhouette,
# motion frames, directional mirroring and region-specific material.
def creature(b,rare,direction,frame):
 grass,leaf,deep,soil,stone,roof,water,accent=P[b];r=rand(861+b*51+frame*7+rare*619);im=Image.new('RGBA',(128,128));d=ImageDraw.Draw(im);step=[0,3,-3,0][frame];atk=frame==3
 shadow(d,64,103,94 if not rare else 82,17)
 ink='#20222b';metal=tone(stone,1.12)
 if rare:
  if b in [0,2,4,6]:
   hide=mix(soil,accent,.28 if b!=4 else .75);poly(d,[(22,69),(37,50),(76,53),(91,38),(108,41),(113,53),(95,61),(84,83),(33,86)],hide,ink)
   poly(d,[(25,69),(37,50),(76,53),(86,63),(47,70)],tone(hide,1.30),ink)
   for x,y in [(31,79),(49,81),(76,79),(88,75)]:poly(d,[(x-5,y),(x+5,y),(x+2,y+20+step),(x-5,y+20+step)],tone(hide,.75),ink)
   line(d,[(23,69),(11,57),(8,44)],tone(hide,.66),4);ell(d,(99,46,103,50),accent)
   for x in [91,99]:
    line(d,[(x,41),(x-4,25),(x-14,16),(x-18,7)],tone(accent,1.16),3);line(d,[(x-5,26),(x+3,15),(x+6,8)],tone(accent,1.12),2)
   if b==6:
    poly(d,[(51,56),(19,15),(9,46),(31,69),(48,76)],tone(roof,.85),ink);poly(d,[(70,55),(102,13),(113,41),(96,67),(76,75)],tone(roof,.82),ink)
   if b==4:
    for x in [47,58,69]:line(d,[(x,58),(x-3,68)],tone(accent,1.15),3)
  elif b in [1,5,7]:
   col=mix(leaf,accent,.40);pts=[(16,91),(27,72),(49,81),(61,63),(45,49),(54,27),(79,22),(104,33),(109,48),(91,55),(74,45),(68,65),(90,79),(78,96),(50,102),(20,100)]
   poly(d,pts,tone(col,.72),ink);line(d,[(20,91),(29,77),(51,88),(65,67),(53,49),(58,32),(79,26),(102,36)],tone(col,1.40),4)
   for x,y in [(36,84),(49,86),(63,74),(57,49),(64,33),(85,34),(82,78),(73,93)]:poly(d,[(x-4,y),(x,y-5),(x+4,y),(x,y+5)],tone(accent,.85),tone(col,.62))
   ell(d,(94,37,99,42),accent);poly(d,[(101,44),(110,47),(102,53)],tone(accent,1.08),ink)
   if b==7:poly(d,[(69,43),(44,5),(31,28),(51,53)],tone(roof,.74),ink);poly(d,[(82,44),(113,6),(119,37),(98,54)],tone(roof,.74),ink)
  else:
   # moth: luminous layered wings, a slender dark body and a rhythmic wing beat.
   wing=20+step*2;poly(d,[(62,58),(17,wing),(6,62),(33,87),(55,75)],tone(accent,.70),ink);poly(d,[(66,58),(111,wing),(122,62),(95,87),(73,75)],tone(accent,.70),ink)
   poly(d,[(59,57),(25,wing+9),(16,60),(37,76)],tone(accent,1.30),ink);poly(d,[(69,57),(103,wing+9),(112,60),(91,76)],tone(accent,1.30),ink)
   for x in [31,97]:ell(d,(x-9,47,x+9,65),tone(roof,.83));ell(d,(x-4,52,x+4,60),accent)
   ell(d,(57,36,71,90),tone(deep,.75),ink);line(d,[(59,38),(50,24),(46,16)],accent,2);line(d,[(69,38),(78,24),(82,16)],accent,2)
 else:
  if b in [0,2,5,6]:
   # Revenant, furnace titan, elder colossus and juggernaut.
   col=mix(stone,leaf,.48 if b in [0,5] else .12);core=accent
   for x,y in [(43,83),(78,83)]:
    poly(d,[(x-13,y-8),(x+12,y-8),(x+15,y+19+step),(x-14,y+19+step)],tone(col,.70),ink);line(d,[(x-10,y-4),(x-10,y+16+step)],tone(col,1.25),3)
   poly(d,[(35,42),(50,29),(79,29),(93,45),(87,83),(41,83)],col,ink);poly(d,[(37,43),(50,31),(66,33),(62,77),(43,79)],tone(col,1.20),ink);poly(d,[(69,32),(79,31),(91,45),(85,80),(65,79)],tone(col,.72),ink)
   for x,y in [(26,48),(102,48)]:
    facet(d,x,y+18,30,35,col,r);poly(d,[(x-12,y+10),(x+11,y+10),(x+14,y+36+(7 if atk else 0)),(x-13,y+36)],tone(col,.84),ink)
   poly(d,[(45,31),(43,14),(54,5),(75,5),(85,17),(81,34),(64,42)],tone(col,1.07),ink);line(d,[(49,15),(56,8),(73,8)],tone(col,1.45),2)
   ell(d,(51,20,58,25),core);ell(d,(71,20,78,25),core);poly(d,[(64,43),(77,58),(64,74),(51,58)],core,ink);poly(d,[(64,47),(71,58),(64,67),(57,58)],tone(core,1.45),None)
   if b in [0,5]:
    for x in [43,56,72,85]:line(d,[(x,25),(x-7,12),(x-11,1)],tone(soil,.67),4);line(d,[(x-7,12),(x+3,4)],tone(leaf,1.24),3)
    for x,y,rad in [(24,42,15),(103,42,15),(64,10,14)]:crown(d,x,y,rad,leaf,r)
   if b==2:
    for x,y in [(26,57),(101,57),(41,84),(84,83)]:line(d,[(x-5,y-5),(x+4,y),(x,y+7)],core,3)
    for x in [29,99]:poly(d,[(x-12,38),(x-6,22),(x+5,28),(x+13,39)],tone(roof,1.20),ink)
   if b==6:
    for x in [24,105,51,76]:poly(d,[(x-6,39),(x,7),(x+8,39)],tone(roof,1.1),ink)
  elif b in [1,4]:
   # Bellkeeper and frost leviathan: aquatic/spectral hulks.
   col=mix(water,accent,.45);poly(d,[(25,92),(22,58),(38,37),(45,17),(64,6),(85,17),(93,38),(106,60),(100,93),(76,101),(34,100)],tone(col,.76),ink)
   for x,y in [(22,64),(106,62)]:poly(d,[(x-11,y),(x+7,y-12),(x+15,y),(x+8,y+34),(x-9,y+33)],tone(col,.85),ink)
   poly(d,[(43,43),(52,21),(78,21),(87,43),(80,65),(45,65)],tone(col,1.25),ink);ell(d,(51,36,59,43),accent);ell(d,(72,36,80,43),accent)
   if b==1:
    poly(d,[(43,68),(51,53),(80,53),(87,68),(94,88),(36,88)],tone(soil,1.2),ink);line(d,[(42,89),(86,89)],accent,3);ell(d,(60,85,69,94),accent)
   else:
    for x,y in [(35,49),(54,19),(75,15),(94,45),(34,79),(91,79)]:poly(d,[(x-6,y+8),(x,y-19),(x+9,y+8)],tone(accent,1.14),tone(col,.58))
  else:
   # Astral Maw and Star Devourer: layered alien masks, void wings and celestial cores.
   col=mix(roof,accent,.40)
   for j in range(7):
    a=j*math.tau/7;cx=64+math.cos(a)*39;cy=55+math.sin(a)*34;poly(d,[(64,54),(cx-8,cy-8),(cx,cy-24),(cx+11,cy-8),(cx+12,cy+11)],tone(col,.72+j*.05),ink)
   ell(d,(27,21,101,95),tone(col,.66),ink);ell(d,(36,30,92,87),tone(col,.91),ink);ell(d,(47,40,81,77),tone(deep,.51),ink)
   for i in range(12):
    a=i*math.tau/12;cx=64+math.cos(a)*25;cy=59+math.sin(a)*26;poly(d,[(cx-3,cy),(cx,cy-6),(cx+3,cy),(cx,cy+4)],accent,tone(col,.6))
   ell(d,(51,47,77,71),accent,ink);ell(d,(57,52,72,67),tone(accent,1.5));ell(d,(62,55,68,63),tone(deep,.45))
   for i in range(3):d.arc((18-i*2,14-i*2,110+i*2,104+i*2),i*47,215+i*47,fill=tone(accent,.95),width=1)
 if direction==3:im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
 return im
creatures=Atlas(128,8)
for b in range(8):
 for rare in [False,True]:
  for direction in range(4):
   for frame in range(4):creatures.add(f'{b}/{"rare" if rare else "boss"}/{direction}/{frame}',creature(b,rare,direction,frame))
creatures.save('realm-creatures.png')
(OUT/'realm-atlas.js').write_text('const REALM_ART='+json.dumps({'tiles':tiles.index,'props':props.index,'creatures':creatures.index},separators=(',',':'))+';\n')
