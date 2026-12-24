import json,hashlib
from PIL import Image,ImageDraw,ImageColor
D=json.load(open('pixel-data.json')); keys=[('hero',c['id'],c['color'],c['weapon']) for c in D['classes']]+[('enemy',k,v[5],v[1]) for k,v in D['enemies'].items()]+[(k,str(i),'#ad7765','heavy') for k in ['boss','worldboss','rare'] for i in range(8)]+[('pet',k,'#a7a59b','beast') for k in ['fox','raven','wolf','golem','wisp']]+[('mount',k,'#957b60','beast') for k in ['elk','courser','ironback','moonveil']]
N=40; cols=32; atlas=Image.new('RGBA',(cols*N,((len(keys)*4*16+cols-1)//cols)*N)); mapping={}
def shade(c,f):return tuple(int(v*f) for v in ImageColor.getrgb(c))
for i,(kind,id,c,weapon) in enumerate(keys):
 mapping[kind+'/'+id]=i; seed=int(hashlib.sha256(id.encode()).hexdigest()[:8],16); dark=shade(c,.48); mid=shade(c,.78); light=shade(c,1); ink='#171923'; skin=('#827b9e' if id=='darkelf' else '#a27bbb' if id=='psion' else '#a7a19b' if id=='deepdwarf' else '#c9a88d') if kind=='hero' else light
 floating=id in ['wraith','psion','wisp','shade','astral','watcher','mist','starling','rift','veilbanshee']; beast=kind in ['pet','mount'] or id in ['rat','wolf','hound','snow','frostboar','marshleech','carrioncrawler','quartzspider','beetle','scarab','toad']; blob=id in ['slime','ooze']; short=id in ['tinkerer','deepdwarf']; caster=any(t in weapon.lower() for t in ['staff','wand','orb','rod','scepter','censer','caster','ranged']); bow='bow' in weapon.lower() or id=='archer'; fist=id=='monk'; heavy=any(t in weapon.lower() for t in ['axe','mace','scythe','spear','heavy']) or id=='deepdwarf';
 for direction in range(4):
  for frame in range(16):
   im=Image.new('RGBA',(N,N)); d=ImageDraw.Draw(im); side=direction in [1,3]; sign=1 if direction==1 else -1; back=direction==2; walk=2<=frame<=7; attack=8<=frame<=11; casting=frame>=12; step=[0,0,4,2,0,-4,-2,0,0,0,0,0,0,0,0,0][frame]; thrust=[0,0,0,0,0,0,0,0,-3,7,4,0,0,0,0,0][frame]; y= -2 if floating else 0; y+= (frame%2) if floating and walk else 0
   def rect(x1,y1,x2,y2,col):d.rectangle((x1,y1,x2,y2),fill=col,outline=ink)
   def line(points,col,width=3):d.line(points,fill=ink,width=width+2);d.line(points,fill=col,width=width)
   if blob:
    d.ellipse((8,22-(2 if attack else 0),31,34),fill=mid,outline=ink,width=2);d.rectangle((13,24,25,26),fill=light);d.point((16,28),fill=ink);d.point((24,28),fill=ink)
   elif beast:
    for j,x in enumerate([11,16,24,29]):
     dx=step*(1 if j%2 else -1);line([(x,26),(x+dx,33)],dark,3)
    rect(9,17,29,28,mid);rect(10,18,27,20,light); hx=29 if direction==1 else 8 if direction==3 else 20; hy=18 if side else 13 if back else 25;rect(hx-5,hy-5,hx+5,hy+4,light);d.point((hx+(3 if direction==1 else -3),hy),fill=ink);line([(10,20),(5,15)],mid,2)
   else:
    hip=25 if not short else 27; head=8 if not short else 12; torso= head+10
    if floating:
     d.polygon([(13,torso+y),(27,torso+y),(30,32+y),(22,30+y),(19,34+y),(10,31+y)],fill=dark,outline=ink);d.line((17,torso+y,15,30+y),fill=light,width=2)
    else:
     for j,x in enumerate([16,23]):
      dx=(step if j==0 else -step); xx=x+(dx if side else 0); yy=34+(0 if side else dx//2);line([(x,hip),(xx,yy-3)],dark,4);rect(xx-2,yy-3,xx+2+(sign*2 if side and sign>0 else 0),yy,mid)
    # back arm then torso, stable proportions
    ax=12 if not side else 18; bx=27 if not side else 23; armshift=(step//2 if side else 0)
    line([(ax,torso+2+y),(ax-1+(armshift if side else 0),hip-1+y)],mid,4)
    rect(13,torso+y,26,hip+y,mid);
    # stepped armor plates, contrasting edge highlights and cloth
    for xx in (12,25):
     d.polygon([(xx-2,torso+1+y),(xx+2,torso-1+y),(xx+4,torso+2+y),(xx+3,torso+5+y),(xx-2,torso+5+y)],fill=dark,outline=ink);d.line((xx-1,torso+1+y,xx+2,torso+1+y),fill=light,width=1)
    d.line((15,torso+5+y,19,torso+7+y,24,torso+5+y),fill=dark,width=1);d.line((16,torso+4+y,19,torso+5+y),fill=light,width=1)
    if back:d.polygon([(15,torso+y),(24,torso+y),(26,hip+4+y),(14,hip+4+y)],fill=dark,outline=ink);d.line((17,torso+2+y,16,hip+2+y),fill=mid,width=2)
    rect(15,torso+1+y,24,torso+3+y,light);rect(13,hip-2+y,26,hip+y,dark);d.point((20,hip-1+y),fill='#e6bd68')
    rect(13,head+y,26,head+10+y,skin);rect(12,head-2+y,27,head+3+y,dark)
    if id=='darkelf':d.line((13,head-1+y,13,head+10+y),fill='#e8e4ec',width=3);d.line((25,head-1+y,25,head+9+y),fill='#e8e4ec',width=2)
    elif id=='psion':
     for xx in [15,19,23]:line([(xx,head+7+y),(xx-1,head+14+y)],'#a48ac7',2)
    elif id in ['deepdwarf','tinkerer']:rect(15,head+7+y,24,head+12+y,'#a9a6a0');d.line((14,head+4+y,25,head+4+y),fill='#dfb65d',width=2)
    else:
     if seed%3==0:rect(11,head-1+y,28,head+4+y,mid)
     elif seed%3==1:d.polygon([(12,head+2+y),(20,head-6+y),(27,head+2+y)],fill=mid,outline=ink)
     else:rect(17,head-5+y,22,head+1+y,light)
    if id in ['vanguard','templar','paladin','lancer','warden']:
     d.polygon([(12,head+3+y),(12,head-1+y),(16,head-4+y),(23,head-4+y),(27,head+y),(27,head+8+y),(24,head+10+y),(15,head+10+y),(12,head+7+y)],fill='#596775',outline=ink);d.line((15,head-1+y,18,head-3+y,23,head-3+y),fill='#d4dce0',width=1);d.line((14,head+2+y,25,head+2+y),fill='#9caeb9',width=1)
     if not back:d.line((15,head+5+y,24,head+5+y),fill=ink,width=2);d.line((20,head+6+y,20,head+9+y),fill='#a7b8c4',width=1)
    if not back:
     for ex in ([23] if direction==1 else [16] if direction==3 else [16,23]):d.rectangle((ex,head+5+y,ex+1,head+6+y),fill='#f2dfae' if floating else ink)
    hand=(bx+(sign*thrust if side else thrust//2),hip-2+y+(0 if side else -abs(thrust)//2));line([(bx,torso+2+y),hand],light,4)
    hx,hy=hand; aim=sign if side else (-1 if back else 1)
    if caster or heavy or bow:
     end=(hx+aim*(5 if attack else 2),hy-13+(5 if attack else 0));line([hand,end],'#87684b',2)
     if caster:d.ellipse((end[0]-3,end[1]-3,end[0]+3,end[1]+3),fill=light,outline=ink)
     elif bow:d.arc((hx-5,hy-15,hx+5,hy+4),90 if aim<0 else -90,270 if aim<0 else 90,fill='#e0bc80',width=2)
     else:rect(end[0]-3,end[1]-2,end[0]+3,end[1]+2,'#c4cbd2')
    elif not fist:
     end=(hx+aim*(9 if attack else 5),hy+(-7 if attack else 6));line([hand,end],'#c6d1dc',2);d.line((hx-2,hy+1,hx+2,hy-1),fill='#e0b66d',width=2)
    if casting:
     cx=20+(8*sign if side else 0);cy=torso-3+y;rr=[2,4,6,3][frame-12];d.ellipse((cx-rr,cy-rr,cx+rr,cy+rr),outline=light,width=1);d.rectangle((cx-1,cy-1,cx+1,cy+1),fill='#fff3cf');d.point((cx+rr+2,cy-2),fill=light)
   n=(i*4+direction)*16+frame;atlas.alpha_composite(im,((n%cols)*N,(n//cols)*N))
atlas.save('pixel-actors.png');json.dump(mapping,open('pixel-index.json','w'))
# preview actual sprites
p=Image.new('RGBA',(8*40,6*40),'#55555b');
for j in range(48):
 i=j%len(keys);n=i*64;p.alpha_composite(atlas.crop((n%cols*N,n//cols*N,n%cols*N+N,n//cols*N+N)),(j%8*N,j//8*N))
p.resize((960,720),Image.Resampling.NEAREST).save('/mnt/data/pixel-actors-preview.png')
