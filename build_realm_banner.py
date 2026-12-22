"""Original hand-drawn pixel fantasy landscape, created for the title panel."""
from PIL import Image,ImageDraw
import random,math
from pathlib import Path
r=random.Random(1773);w,h=960,300
im=Image.new('RGB',(w,h));d=ImageDraw.Draw(im)
def mix(a,b,t):return tuple(round(x*(1-t)+y*t) for x,y in zip(a,b))
def tone(a,k):return tuple(min(255,max(0,round(x*k))) for x in a)
for y in range(h):
 t=y/h;col=mix((20,32,51),(139,109,92),min(1,t*1.5));d.line((0,y,w,y),fill=col)
# Mist and moonlight at the horizon.
for i in range(140):
 x=r.randrange(w);y=r.randrange(8,150)
 if i%3:d.point((x,y),fill=(175,177,175))
d.ellipse((700,19,772,91),fill=(211,201,176));d.ellipse((721,13,782,72),fill=(41,50,65))
for j in range(5):
 base=152+j*25;col=mix((68,80,96),(19,39,43),j/4)
 pts=[(0,h)]
 for x in range(-30,w+40,10):
  y=base-(math.sin(x*.013+j*2)*25+math.sin(x*.028-j*1.4)*13+math.cos(x*.009+j*.7)*26)+r.randrange(-9,10)
  pts.append((x,int(y)))
 pts.append((w,h));d.polygon(pts,fill=col)
 # mountain slope facets
 for k in range(13):
  x=r.randrange(0,w);y=base-r.randrange(12,50);d.line([(x,y),(x-17,y+23),(x-9,y+34)],fill=tone(col,1.15),width=1)
# Distant glowing river winding toward the city.
d.polygon([(750,176),(772,177),(732,197),(770,213),(702,247),(668,268),(714,300),(602,300),(624,263),(668,234),(734,214),(699,197)],fill=(75,106,115))
for i in range(95):
 x=r.randrange(606,771);y=r.randrange(179,h);p=im.getpixel((x,y))
 if p==(75,106,115):d.line((x,y,x+r.randrange(2,7),y),fill=(111,137,143))
# Keep atop a ridge, differentiated towers and stone roofs; foreground silhouette.
def tower(x,y,ww,hh):
 col=(66,63,62);d.rectangle((x,y,x+ww,y+hh),fill=col,outline=(25,29,35));d.polygon([(x+ww,y),(x+ww+8,y+5),(x+ww+8,y+hh-8),(x+ww,y+hh)],fill=(40,44,50))
 for yy in range(y+3,y+hh-2,7):
  d.line((x+1,yy,x+ww-1,yy),fill=(45,46,49))
  for xx in range(x+3+(yy%2)*4,x+ww,11):d.line((xx,yy,xx,yy+5),fill=(45,46,49))
 roof=[(x-5,y),(x+ww//2,y-ww*.7),(x+ww+5,y)];d.polygon(roof,fill=(93,54,53),outline=(28,29,34));d.line((x-3,y-1,x+ww//2,y-ww*.7),fill=(164,104,76),width=2)
 for yy in range(y+15,y+hh-5,17):
  d.rectangle((x+ww//2-3,yy,x+ww//2+3,yy+8),fill=(33,36,42));d.rectangle((x+ww//2-1,yy+2,x+ww//2+1,yy+7),fill=(236,174,88))
 d.line((x+ww//2,y-ww*.7,x+ww//2,y-ww*.7-13),fill=(174,140,95));d.polygon([(x+ww//2,y-ww*.7-13),(x+ww//2+16,y-ww*.7-10),(x+ww//2,y-ww*.7-5)],fill=(187,112,86))
for x,y,ww,hh in [(655,118,30,73),(704,105,40,82),(766,99,42,94),(831,124,30,63),(888,137,25,54)]:tower(x,y,ww,hh)
d.rectangle((646,165,914,190),fill=(58,58,60),outline=(29,35,40))
for xx in range(646,914,16):d.rectangle((xx,157,xx+8,170),fill=(77,73,68),outline=(34,37,42))
for xx in [675,717,790,845,891]:d.rectangle((xx,177,xx+3,183),fill=(219,163,84))
# Tall silhouette of pines, weathered boulders and a lit trail in foreground.
def pine(x,y,s,c):
 d.rectangle((x-2,y-s*.18,x+2,y+2),fill=tone(c,.7))
 for j in range(5):
  q=y-j*s*.15;ww=s*(.25-j*.035);d.polygon([(x-ww,q),(x,q-s*.38),(x+ww,q),(x+2,q+3)],fill=tone(c,1+j*.065));d.line((x-ww+2,q-2,x,q-s*.38),fill=tone(c,1.13))
for j in range(35):
 x=r.randrange(0,w);y=r.randrange(250,321);s=r.randrange(24,99);pine(x,y,s,(21,43,43))
for x,y in [(599,252),(690,233),(761,211)]:
 d.line((x,y,x,y-18),fill=(61,53,44),width=2);d.rectangle((x-3,y-20,x+3,y-14),fill=(246,185,93))
 for j in range(5):d.point((x+r.randrange(-7,8),y-17+r.randrange(-6,7)),fill=(207,146,80))
im.save(Path(__file__).resolve().parent/'realm-banner.png',optimize=True)
