"""Original detailed bestiary atlas. 64px tile, 4 directions x 4 animation poses.
Creature types follow the game's existing bestiary; no external artwork."""
from PIL import Image,ImageDraw
from pathlib import Path
import math,random,json,subprocess
from build_hero_detail import draw_hero,tone,mix,rgb
ROOT=Path(__file__).resolve().parent;N=64
# Read the stable original data using Node; development-only generator, not a game dependency.
js="const fs=require('fs'),vm=require('vm');let c=vm.createContext({});vm.runInContext(fs.readFileSync('data.js','utf8'),c);console.log(vm.runInContext('JSON.stringify(D.enemies)',c))"
ENEMIES=json.loads(subprocess.check_output(['node','-e',js],cwd=ROOT))
INK='#201e28'
def draw_creature(id,col,role,dir,frame):
 if dir==3:return draw_creature(id,col,role,1,frame).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
 im=Image.new('RGBA',(N,N));d=ImageDraw.Draw(im);r=random.Random(sum(map(ord,id))*177+frame)
 c=rgb(col);hi=tone(c,1.38);mid=tone(c,.9);dark=tone(c,.48);deep=tone(c,.27)
 walk=[0,-2,2,0][frame];attack=frame==3;side=dir==1;rear=dir==2
 def P(p,c,e=None):d.polygon([(round(x),round(y)) for x,y in p],fill=c,outline=e)
 def R(p,c):d.rectangle(tuple(round(x) for x in p),fill=c)
 def L(p,c,w=1):d.line([(round(x),round(y)) for x,y in p],fill=c,width=w)
 def E(p,c,e=None):d.ellipse(tuple(round(x) for x in p),fill=c,outline=e)
 def eye(x,y,n=2,color='#f6af6e'):R((x,y,x+n,y+1),color);R((x,y,x,y),'#fff0b8')
 def streaks(x,y,ww,hh,n=20):
  for _ in range(n):
   xx=x+r.randrange(ww);yy=y+r.randrange(hh);L([(xx,yy),(xx+1,yy-1)],tone(c,r.uniform(.8,1.3)))
 if id in ('rat','wolf','hound','snow','boss4'):
  rat=id=='rat';boss=id=='boss4';y=39;head=47 if side else 37;body=18 if rat else 23
  if rear:head=27
  P([(9,y-3),(5,y-7),(4,y-14),(9,y-9),(16,y-7),(19,y-4)],dark,INK)
  P([(9,y),(12,y-12),(21,y-body),(35,y-body+3),(44,y-11),(46,y+1),(38,y+8),(20,y+6),(10,y+4)],mid,INK)
  P([(13,y-9),(23,y-body+1),(36,y-body+5),(38,y-6),(21,y-3)],c)
  for j in range(7):P([(13+j*4,y-10),(17+j*4,y-16-(j%2)*3),(20+j*4,y-7)],tone(c,.92+j*.035))
  for x,k in [(17,walk),(35,-walk),(25,-walk),(42,walk)]:
   P([(x-4,y+1),(x+3,y),(x+3+k,y+12),(x+6+k,y+14),(x-4+k,y+15)],dark,INK);L([(x-2,y+3),(x-2+k,y+11)],c,2);R((x-3+k,y+13,x+4+k,y+14),tone(c,.75))
  # Broad articulated jaw and ears, larger for wolf/hound.
  h=12 if rat else 17
  P([(head-9,y-11),(head-7,y-h-8),(head-2,y-h-3),(head+3,y-h-5),(head+8,y-14),(head+12,y-8),(head+13,y-3),(head+7,y+1),(head-3,y-1)],c,INK)
  P([(head-7,y-h-7),(head-4,y-h-2),(head-5,y-13)],hi)
  P([(head+4,y-11),(head+12,y-7),(head+12,y-3),(head+5,y-4)],tone(c,.67))
  if not rear:eye(head+2,y-11,2,'#f5ae70' if id!='boss4' else '#a9f6ff');R((head+10,y-6,head+12,y-4),deep);L([(head+4,y-2),(head+10,y-2)],deep)
  if attack:P([(head+5,y-1),(head+13,y+6),(head+11,y+8),(head+2,y+3)],deep,INK);R((head+7,y+1,head+8,y+3),'#eee2c6')
  if id in ('hound','boss4'):
   for j in range(5):P([(15+j*6,y-16),(17+j*6,y-26-(j%2)*3),(21+j*6,y-15)],hi,INK)
 elif id in ('slime','ooze','meteor','slag'):
  y=49;wide=24+(3 if attack else 0);height=26-walk
  P([(32-wide,y-4),(32-wide+2,y-height*.5),(20,y-height+3),(28,y-height-4),(41,y-height),(49,y-height*.7),(32+wide,y-8),(32+wide-2,y),(43,y+5),(18,y+4)],dark,INK)
  P([(11,y-8),(14,y-18),(22,y-height+3),(29,y-height-3),(40,y-height+1),(49,y-10),(42,y+1),(20,y+1)],c,INK)
  P([(15,y-13),(21,y-height+4),(29,y-height),(41,y-height+2),(38,y-height+7),(25,y-height+10),(22,y-10)],hi)
  for j in range(9):
   x=15+r.randrange(35);yy=y-height+9+r.randrange(max(2,height-10));E((x,yy,x+3,yy+2),tone(c,.6));R((x,yy,x,yy),hi)
  if not rear:eye(23,y-16,3,'#f8e29f');eye(36,y-16,3,'#f8e29f');L([(25,y-8),(29,y-7),(35,y-8)],deep,2)
  for j in range(3):x=10+j*19;E((x,y+1,x+5,y+3),mid,deep)
 elif id in ('beetle','scarab','toad','boss1'):
  y=40+walk;toad=id in ('toad','boss1')
  for sign in [-1,1]:
   for j in range(3):
    xx=32+sign*(12+j*2);yy=y-12+j*9;L([(xx,yy),(32+sign*22,yy-5+(j%2)*3),(32+sign*27,yy+5-walk)],dark,5);L([(xx,yy-1),(32+sign*22,yy-5+(j%2)*3)],hi,1)
  E((10,y-24,54,y+10),dark,INK);E((13,y-23,51,y+6),c,INK);E((17,y-20,30,y+1),hi)
  if toad:
   for x in [20,42]:E((x-7,y-26,x+7,y-13),mid,INK);E((x-4,y-24,x+4,y-17),hi);R((x-2,y-22,x+2,y-20),deep)
   P([(18,y-11),(32,y-6),(46,y-11),(43,y+4),(21,y+4)],tone(c,.72),INK);L([(19,y-7),(32,y-3),(45,y-7)],deep,2)
  else:
   L([(32,y-22),(32,y+5)],deep,2);L([(14,y-11),(32,y-7),(50,y-11)],dark,1);P([(23,y-20),(21,y-28),(28,y-31),(36,y-31),(43,y-27),(41,y-19)],mid,INK);L([(27,y-30),(19,y-34)],hi,2);L([(37,y-30),(45,y-34)],hi,2);eye(26,y-26);eye(36,y-26)
  for j in range(8):
   x=17+r.randrange(30);yy=y-10+r.randrange(12);E((x,yy,x+2,yy+2),tone(c,.68))
 elif id in ('spore','bloom','thorn','bramble','root','boss5'):
  y=51;P([(27,y),(24,y-11),(28,y-30),(34,y-35),(37,y-14),(39,y)],dark,INK);L([(30,y-1),(30,y-23),(34,y-30)],hi,3)
  for sign in [-1,1]:
   for j in range(2):
    y0=y-8-j*12;xx=32+sign*(18+j*3);P([(32,y0),(xx,y0-10),(xx+sign*5,y0-12),(xx+sign*3,y0-3),(32+sign*6,y0+3)],c,INK);L([(32,y0),(xx,y0-8)],hi,1)
  top=15 if id in ('boss5','thorn','root') else 20
  P([(10,top+10),(13,top+1),(22,top-4),(32,top-7),(43,top-4),(51,top+2),(54,top+10),(44,top+15),(20,top+15)],c,INK)
  P([(12,top+8),(16,top+1),(25,top-4),(32,top-6),(45,top-1),(39,top+4),(22,top+5)],hi)
  for j in range(8):
   x=18+r.randrange(31);yy=top+r.randrange(8);E((x,yy,x+3,yy+2),dark)
  if not rear:eye(25,top+12);eye(37,top+12);L([(29,top+16),(35,top+16)],deep,2)
 elif id in ('wisp','shade','wraith','astral','starling','watcher','rift','mask','boss3','boss7'):
  y=48+walk;w=22 if id in ('boss3','boss7','watcher') else 17;h=35
  P([(32,y-h-5),(32-w+5,y-h+2),(32-w,y-h+15),(32-w-2,y-1),(18,y+5),(25,y-2),(31,y+7),(37,y+1),(45,y+6),(32+w+1,y-3),(32+w,y-h+15),(32+w-4,y-h+3)],dark,INK)
  P([(32,y-h-3),(19,y-h+4),(15,y-h+17),(20,y-7),(30,y-2),(44,y-8),(48,y-h+17),(43,y-h+4)],mid,INK)
  P([(32,y-h-1),(21,y-h+6),(18,y-h+17),(22,y-10),(23,y-h+18)],hi)
  P([(23,y-h+8),(32,y-h+3),(41,y-h+8),(40,y-h+22),(32,y-h+26),(24,y-h+21)],deep,INK)
  if not rear:
   eye(26,y-h+15,3,hi);eye(36,y-h+15,3,hi)
   if id in ('watcher','boss3'):E((25,y-h+9,39,y-h+22),hi,INK);E((30,y-h+12,35,y-h+19),deep)
  for j in range(5):x=15+j*8;L([(x,y-10),(x-2,y-2),(x+2,y-4)],tone(c,.8+j*.08))
  if id in ('boss7','boss3'):P([(21,y-h+2),(19,y-h-7),(28,y-h-3),(32,y-h-10),(36,y-h-3),(45,y-h-7),(43,y-h+2)],hi,INK)
 elif id=='crystal':
  for x,y,w,h in [(19,48,10,28),(32,54,14,43),(46,49,11,30)]:
   P([(x-w,y),(x-w,y-h+7),(x,y-h),(x+w,y-h+7),(x+w,y),(x,y+4)],mid,INK);P([(x-w,y),(x-w,y-h+7),(x,y-h),(x,y+3)],hi);P([(x,y-h),(x+w,y-h+7),(x+w,y),(x,y+3)],dark);L([(x,y-h+2),(x,y-1)],c,2)
  if not rear:eye(29,30,3,'#efffff');eye(35,30,3,'#efffff')
 elif id in ('bone','archer'):
  y=50;bx=32
  for sign,j in [(-1,walk),(1,-walk)]:
   L([(bx+sign*5,y-18),(bx+sign*7+j,y-8),(bx+sign*8+j,y+3)],INK,7);L([(bx+sign*5,y-18),(bx+sign*7+j,y-8),(bx+sign*8+j,y+3)],mid,4);E((bx+sign*8+j-4,y,bx+sign*8+j+5,y+3),c,INK)
   L([(bx+sign*8,y-31),(bx+sign*14,y-23),(bx+sign*16,y-17)],INK,6);L([(bx+sign*8,y-31),(bx+sign*14,y-23),(bx+sign*16,y-17)],c,3)
  L([(bx,y-35),(bx,y-14)],deep,7);L([(bx,y-35),(bx,y-14)],c,4)
  for j in range(4):yy=y-29+j*4;L([(bx-9,yy),(bx-6,yy+3),(bx,yy+4),(bx+6,yy+3),(bx+9,yy)],INK,4);L([(bx-9,yy),(bx-6,yy+3),(bx,yy+4),(bx+6,yy+3),(bx+9,yy)],c,2)
  E((22,y-49,42,y-30),c,INK);E((24,y-47,34,y-42),hi)
  if not rear:
   R((25,y-42,30,y-37),deep);R((35,y-42,40,y-37),deep);R((31,y-36,34,y-34),deep);R((27,y-32,37,y-30),deep)
   for j in range(5):R((28+j*2,y-32,28+j*2,y-31),hi)
  if id=='archer':L([(47,y-38),(54,y-25),(48,y-11)],'#ae9264',3);L([(47,y-38),(48,y-11)],'#ded4b1')
  else:P([(48,y-13),(46,y-36),(49 if not attack else 60,y-45 if not attack else y-24),(52,y-36),(51,y-13)],mid,INK);L([(49,y-32),(49,y-38)],hi,2);L([(44,y-13),(55,y-13)],'#d3b477',2)
 else:
  tier='plate' if role in ('tank','charge') or id in ('boss0','boss2','boss6','sentinel','golem','null','hammer','mourn','coal') else 'hood' if role in ('ranged','healer') else 'reaver'
  weapon='mace' if tier=='plate' else 'bone' if role=='healer' else 'orb' if role=='ranged' else 'daggers'
  if id in ('boss0','boss2','boss6'):weapon={'boss0':'greatsword','boss2':'axe','boss6':'spear'}[id];tier='paladin'
  if id in ('imp','crackle'):tier='reaver';weapon='daggers'
  spec=(id,tone(c,.62),tone(c,.88),tone(c,1.32),'#3b3036',mix(c,'#85816b',.35),tier,weapon,'skull')
  im=draw_hero(spec,dir,frame).resize((64,64),Image.Resampling.NEAREST);d=ImageDraw.Draw(im)
  # Unnatural eyes, horned demons and cracked metal identify enemies at a glance.
  if id in ('imp','crackle','boss6'):
   P([(23,14),(19,3),(27,11)],hi,INK);P([(42,14),(46,3),(38,11)],hi,INK)
  if id in ('golem','sentinel','null','boss2','coal','ice','bog'):
   for k in range(3):
    x=25+k*6;y=27+k%2*4;L([(x,y),(x+2,y+4),(x,y+7)],hi)
  if not rear:
   R((29 if not side else 34,16,30 if not side else 36,17),'#f0b06b')
  return im
 return im

if __name__=='__main__':
 bosses=[('#b8b1a0','tank'),('#749d78','tank'),('#d28559','tank'),('#9a86c8','ranged'),('#a6d2ec','tank'),('#8daa62','tank'),('#a15d81','tank'),('#b6a0df','ranged')]
 items=[(id,info[-1],info[1]) for id,info in ENEMIES.items()]+[(f'boss{i}',c,k) for i,(c,k) in enumerate(bosses)]
 atlas=Image.new('RGBA',(N*16,N*len(items)))
 for row,(id,c,k) in enumerate(items):
  for face in range(4):
   for frame in range(4):atlas.paste(draw_creature(id,c,k,face,frame),((face*4+frame)*N,row*N))
 atlas.save(ROOT/'enemy-detail.png',optimize=True)
 print(len(items),'enemy & guardian rows')
