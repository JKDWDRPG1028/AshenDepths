"""Original 88px pixel-art heroes for Ashen Depths: 18 silhouettes, 4 directions,
idle, two stride phases and attack poses. No traced or borrowed assets."""
from PIL import Image, ImageDraw, ImageColor
from pathlib import Path
import random,math
ROOT=Path(__file__).resolve().parent; N=88
# ID, fabric, plate, trim, hair, skin, silhouette, weapon, badge
DESIGNS=[
('vanguard','#586e85','#b1bbc6','#d7b577','#5b4033','#bd916f','plate','sword','diamond'),
('ranger','#567a4e','#9b8965','#c8b578','#573927','#c69b77','hood','bow','leaf'),
('cutpurse','#6b537e','#81758b','#c1a0c9','#211e30','#a97d62','hood','daggers','eye'),
('pyromancer','#a54432','#be8a64','#f4bc59','#70352c','#bc8661','mage','fire','sun'),
('monk','#a87c39','#b39a61','#e7ca91','#3b2a28','#bc8d62','monk','fists','knot'),
('templar','#b9a47e','#c0c9c3','#f2d491','#77604a','#d29c73','plate','mace','sun'),
('berserker','#8b3f37','#9a9391','#bf8558','#a15332','#c38c62','reaver','axe','fang'),
('necromancer','#394b4c','#b4b2a0','#a3bba7','#777981','#ad8f76','hood','bone','skull'),
('frost','#537b9c','#b8cdd8','#aeeafa','#d7dceb','#d3a38a','mage','ice','diamond'),
('druid','#54734b','#867952','#c6cb80','#5b4938','#b99169','druid','thorn','leaf'),
('lancer','#56758b','#a9bfce','#e4c18d','#463934','#b98a67','plate','spear','diamond'),
('gunsmith','#82664b','#a4a29a','#dbad66','#694838','#b98d6c','engineer','rune','gear'),
('duelist','#914a6e','#bda2aa','#efd3a5','#563943','#d1a183','duelist','rapier','diamond'),
('storm','#7d8453','#aeb3a5','#f5e68c','#a18e60','#a98158','mage','storm','sun'),
('warden','#855f45','#a99574','#e2bf83','#593d2b','#bf946e','druid','hatchet','fang'),
('oracle','#786499','#b4a6d3','#e7c4f2','#24233b','#d6ac91','mage','orb','eye'),
('cleric','#427d78','#c6c5ac','#f2d79a','#493b3c','#bd936c','cleric','censer','flame'),
('paladin','#566b8b','#d3c6a5','#f7d083','#5c4534','#cc9d75','paladin','greatsword','sun'),
]
def rgb(c):return ImageColor.getrgb(c) if isinstance(c,str) else c[:3]
def tone(c,k):return tuple(max(0,min(255,round(x*k))) for x in rgb(c))
def mix(c,d,t):return tuple(round(a*(1-t)+b*t) for a,b in zip(rgb(c),rgb(d)))
OUTLINE='#211e29'
def draw_hero(spec,face,frame):
 id,cloth,metal,trim,hair,skin,kind,weapon,badge=spec
 im=Image.new('RGBA',(N,N));d=ImageDraw.Draw(im);r=random.Random(sum(map(ord,id))+frame*117)
 # front, east, back, west. West is precisely mirrored.
 if face==3:return draw_hero(spec,1,frame).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
 side=face==1;back=face==2;walk=0 if frame in (0,3) else (1 if frame==1 else -1)
 attack=frame==3;bob=1 if walk else 0
 # Coordinates are defined with a fixed ground line so walk cycles never slide.
 cx=44;hy=20+bob;should=35+bob;waist=48+bob
 def P(points,c,edge=None):d.polygon(points,fill=c,outline=edge)
 def R(box,c):d.rectangle(box,fill=c)
 def L(points,c,w=1):d.line(points,fill=c,width=w)
 def E(box,c,edge=None):d.ellipse(box,fill=c,outline=edge)
 def limb(a,b,width,c,edge=OUTLINE):
  ax,ay=a;bx,by=b;dx=bx-ax;dy=by-ay;ln=max(1,math.hypot(dx,dy));nx=-dy/ln*width/2;ny=dx/ln*width/2
  pts=[(round(ax+nx),round(ay+ny)),(round(bx+nx),round(by+ny)),(round(bx-nx),round(by-ny)),(round(ax-nx),round(ay-ny))]
  P(pts,tone(c,.83),edge);L([pts[0],pts[1]],tone(c,1.28),1);L([pts[3],pts[2]],tone(c,.55),1)
 def gem(x,y,c=trim):
  P([(x,y-3),(x+3,y),(x,y+3),(x-3,y)],tone(c,.63),OUTLINE);R((x,y-1,x+1,y),tone(c,1.4))
 def emblem(x,y,s=1,col=trim):
  if badge=='sun':L([(x-3*s,y),(x+3*s,y)],col,s);L([(x,y-3*s),(x,y+3*s)],col,s);R((x-s,y-s,x+s,y+s),col)
  elif badge in ('leaf','flame'):P([(x,y-4*s),(x+3*s,y),(x+s,y+3*s),(x-3*s,y+2*s)],col);L([(x,y+2*s),(x,y-s)],tone(col,.62),s)
  elif badge=='skull':R((x-3*s,y-3*s,x+3*s,y+s),col);R((x-2*s,y+2*s,x+2*s,y+3*s),col);R((x-2*s,y-s,x-s,y),OUTLINE);R((x+s,y-s,x+2*s,y),OUTLINE)
  elif badge=='eye':P([(x-4*s,y),(x,y-2*s),(x+4*s,y),(x,y+2*s)],col);R((x-s,y-s,x+s,y+s),OUTLINE)
  elif badge=='fang':P([(x-3*s,y-3*s),(x+3*s,y-3*s),(x,y+4*s)],col)
  elif badge=='gear':P([(x-3*s,y-3*s),(x+3*s,y-3*s),(x+4*s,y),(x+3*s,y+3*s),(x-3*s,y+3*s),(x-4*s,y)],col);R((x-s,y-s,x+s,y+s),OUTLINE)
  else:P([(x,y-4*s),(x+4*s,y),(x,y+4*s),(x-4*s,y)],col);R((x-s,y-s,x+s,y+s),tone(col,.5))
 armored=kind in ('plate','paladin');robed=kind in ('mage','cleric');hood=kind=='hood';cloak=kind in ('hood','mage','cleric','druid','paladin','duelist')
 wide=19 if armored or kind=='reaver' else 15 if robed or kind=='druid' else 13
 lean=2 if side and attack else 0;cx+=lean
 # Cape silhouette, dark underside and layered folds.
 if cloak:
  drift=walk*3+(3 if attack else 0);left=cx-wide+2;right=cx+wide-2
  points=[(left,should-3),(right,should-3),(right+4+drift,waist+10),(right+1+drift,72),(cx+4+drift,67),(cx-7+drift,73),(left-5+drift,68),(left-3,waist+7)]
  P(points,tone(cloth,.51),OUTLINE)
  P([(left+3,should),(cx-3,should+3),(cx-6+drift,70),(left-3+drift,66)],tone(cloth,.88))
  P([(cx+3,should),(right-3,should+1),(right+1+drift,69),(cx+7+drift,65)],tone(cloth,.70))
  L([(left-2+drift,67),(cx-7+drift,71),(cx+4+drift,65),(right+drift,70)],tone(trim,.72),1)
  L([(left+4,should+4),(left+2+drift,62)],tone(cloth,1.1),1)
 # Legs and boots: separate forward/rear profile poses, no uniform cylinders.
 stride=walk*4
 legs=[(cx-8,waist+5,cx-10+stride,66-stride//2,cx-10+stride,75-stride//2),(cx+8,waist+5,cx+10-stride,66+stride//2,cx+10-stride,75+stride//2)]
 if side:legs=[(cx-5,waist+5,cx-8+stride,66,cx-9+stride,75),(cx+5,waist+5,cx+7-stride,66,cx+8-stride,75)]
 for i,(fx,fy,kx,ky,bx,by) in enumerate(legs):
  pant=tone(cloth,.64 if i==0 and side else .86)
  limb((fx,fy),(kx,ky),10 if armored else 9,pant)
  limb((kx,ky),(bx,by),10,metal if armored else tone(cloth,.54))
  footx=bx+(5 if side else (-3 if i==0 else 3));P([(bx-6,by-6),(bx+5,by-7),(footx+5,by),(footx+4,by+3),(bx-6,by+3)],tone(metal,.55) if armored else '#4a392e',OUTLINE)
  L([(bx-4,by-5),(bx+3,by-5)],tone(trim,.9),2);L([(bx-5,by+1),(footx+4,by+1)],tone(metal,1.14) if armored else '#9d7952')
  if armored:
   P([(kx-4,ky-3),(kx+3,ky-3),(kx+5,ky),(kx,ky+4),(kx-5,ky)],tone(metal,.83),OUTLINE);L([(kx-3,ky-2),(kx+2,ky-2)],tone(metal,1.3))
  else:
   for j in range(2):L([(bx-4,by-8+j*3),(bx+4,by-10+j*3)],tone(trim,.66))
 # Rear arm + weapon arm are separate layered animation rigs.
 ls=cx-wide+3;rs=cx+wide-3
 elbowL=(ls-4,waist-1);handL=(ls-5,waist+7+walk*2)
 elbowR=(rs+4,waist-2);handR=(rs+5,waist+6-walk*2)
 if side:elbowL=(cx-9,waist-2);handL=(cx-3,waist+5+walk)
 if attack:elbowR=(rs+8,should+5);handR=(rs+3,should+4 if side else waist-6)
 elif weapon in ('bow','rune','spear','censer'):handR=(rs+6,waist-5)
 if back:handR=(rs+3,waist+9)
 for sh,el,ha,far in [((ls,should+2),elbowL,handL,side),((rs,should+2),elbowR,handR,False)]:
  col=tone(metal,.78) if armored or kind=='engineer' else cloth if robed or hood else skin
  limb(sh,el,10,col);limb(el,ha,8,tone(col,.91));E((ha[0]-4,ha[1]-4,ha[0]+4,ha[1]+4),tone(skin,.8),OUTLINE)
  L([(ha[0]-3,ha[1]-4),(ha[0]+3,ha[1]-4)],trim,2)
  if kind=='monk':
   for j in range(3):L([(ha[0]-4,ha[1]-7+j*2),(ha[0]+3,ha[1]-6+j*2)],tone(trim,.95))
 # Torso and central chest. Direction changes actual silhouette.
 bw=wide-2 if not side else wide-5
 P([(cx-bw,should-3),(cx-7,should-7),(cx+7,should-7),(cx+bw,should-2),(cx+bw-2,waist+1),(cx+9,waist+8),(cx-10,waist+8),(cx-bw+1,waist+1)],tone(cloth,.73),OUTLINE)
 P([(cx-bw+2,should-1),(cx-6,should-5),(cx+(1 if side else 7),should-4),(cx+3,waist+5),(cx-9,waist+5),(cx-bw+3,waist)],cloth)
 P([(cx+2,should-5),(cx+bw-2,should-1),(cx+bw-3,waist),(cx+8,waist+5),(cx+3,waist+2)],tone(cloth,.62))
 if armored or kind=='engineer':
  # Multiple faceted plates and overlapping faulds.
  P([(cx-bw+2,should+1),(cx-4,should-4),(cx+(8 if not side else 4),should-3),(cx+bw-2,should+2),(cx+9,waist-3),(cx,waist+2),(cx-11,waist-2)],metal,OUTLINE)
  P([(cx-bw+3,should+2),(cx-4,should-3),(cx-2,waist-3),(cx-9,waist-3)],tone(metal,1.26))
  P([(cx+2,should-3),(cx+bw-3,should+2),(cx+9,waist-3),(cx+1,waist)],tone(metal,.64))
  L([(cx-bw+3,should+3),(cx-4,should-2),(cx+7,should-1)],tone(trim,1.14),2)
  for j in range(3):
   y=waist-2+j*3;P([(cx-10+j,y),(cx+10-j,y),(cx+7-j,y+3),(cx-8+j,y+3)],tone(metal,.79+j*.07),OUTLINE)
  if not back:emblem(cx+1,should+7,1,trim)
 elif kind=='monk':
  P([(cx-10,should-2),(cx-1,should-4),(cx+9,waist-1),(cx+4,waist+5),(cx-4,waist+1),(cx-11,should+6)],tone(trim,.76),OUTLINE)
  L([(cx-9,should),(cx+6,waist+1)],tone(trim,1.2),2)
  L([(cx+6,should),(cx+9,should+10)],tone(skin,1.15),1)
 elif kind=='reaver':
  P([(cx-10,should-1),(cx-1,should-3),(cx+9,should),(cx+11,waist-2),(cx-9,waist-2)],skin,OUTLINE)
  L([(cx-7,should+3),(cx-2,should+6),(cx+7,should+3)],tone(skin,.67),2)
  L([(cx-9,should-4),(cx+9,waist)],'#584134',4);L([(cx-9,should-4),(cx+9,waist)],trim,1)
 else:
  # Tailored doublet or ceremonial robe, embroidery and harness buckles.
  P([(cx-8,should-3),(cx,should+3),(cx+8,should-3),(cx+5,waist+1),(cx,waist+5),(cx-5,waist+1)],tone(cloth,1.21),OUTLINE)
  L([(cx-8,should-2),(cx,should+4),(cx+8,should-2)],trim,2)
  if robed:
   L([(cx-7,should+1),(cx-7,waist+6)],tone(trim,.92),2);L([(cx+7,should+1),(cx+7,waist+6)],tone(trim,.92),2);emblem(cx,should+10,1,trim)
  else:
   L([(cx-9,should),(cx+10,waist+2)],'#573e34',3);gem(cx+1,should+8)
 # Hip sash, tunics and robe hem with articulated trim.
 if kind in ('mage','cleric','paladin','templar','druid','duelist') or id=='templar':
  drop=17 if kind in ('cleric','mage') else 10
  P([(cx-10,waist+4),(cx+10,waist+4),(cx+13,waist+drop),(cx+4,waist+drop+3),(cx-3,waist+drop),(cx-13,waist+drop+1)],tone(cloth,.83),OUTLINE)
  P([(cx-7,waist+5),(cx+5,waist+5),(cx+4,waist+drop+1),(cx-4,waist+drop-1)],tone(cloth,1.22))
  for x in (cx-6,cx+6):L([(x,waist+6),(x,waist+drop)],tone(trim,.86),1)
  L([(cx-10,waist+drop),(cx-3,waist+drop-1),(cx+4,waist+drop+2),(cx+10,waist+drop)],trim,2)
  if id in ('paladin','cleric','templar'):emblem(cx,waist+drop-4,1,trim)
 R((cx-12,waist+2,cx+11,waist+5),'#4d3d36');R((cx-11,waist+2,cx+10,waist+2),tone(trim,.8));R((cx-3,waist+1,cx+3,waist+6),trim);R((cx-1,waist+3,cx+1,waist+4),'#483a35')
 # Individual pauldrons with bevel, rivets, fur trim or embroidered shoulder mantle.
 for sign in (-1,1):
  shx=cx+sign*(wide-3 if not side else wide-5);sy=should-2
  if armored or kind in ('reaver','engineer','cleric'):
   pad=8 if armored else 6
   P([(shx-pad,sy+1),(shx-pad+2,sy-5),(shx+pad-2,sy-6),(shx+pad+2,sy),(shx+pad,sy+7),(shx-pad+1,sy+6)],metal,OUTLINE)
   P([(shx-pad+2,sy),(shx-pad+3,sy-4),(shx+pad-3,sy-4),(shx+pad,sy)],tone(metal,1.3))
   P([(shx-pad+1,sy+4),(shx+pad-1,sy+3),(shx+pad,sy+6),(shx-pad+1,sy+6)],tone(metal,.57))
   L([(shx-pad+2,sy+2),(shx+pad-2,sy+2)],trim,1)
   R((shx-pad+2,sy+4,shx-pad+3,sy+5),tone(trim,1.2))
  else:
   P([(shx-6,sy-3),(shx+4,sy-4),(shx+7,sy+2),(shx+4,sy+7),(shx-6,sy+5)],cloth,OUTLINE)
   L([(shx-5,sy-2),(shx+3,sy-3),(shx+5,sy)],tone(trim,1.05),2)
   if kind=='druid':
    for j in range(3):P([(shx-5+j*4,sy),(shx-3+j*4,sy-6),(shx+j*4,sy+1)],tone(cloth,1.35-j*.13),OUTLINE)
 # Neck, head and face: hand-crafted highlights, hair masses, brows, nose, jaw.
 R((cx-4,hy+8,cx+4,hy+15),tone(skin,.72));hx=cx+(2 if side else 0);hh=hy
 if hood or robed:
  P([(hx-11,hh+8),(hx-13,hh-1),(hx-9,hh-9),(hx-2,hh-13),(hx+7,hh-11),(hx+12,hh-4),(hx+13,hh+8),(hx+8,hh+14),(hx-7,hh+13)],tone(cloth,.66),OUTLINE)
  P([(hx-11,hh-2),(hx-7,hh-8),(hx-1,hh-11),(hx-4,hh+6),(hx-9,hh+10)],tone(cloth,1.25))
  L([(hx-9,hh-3),(hx-6,hh-7),(hx+3,hh-9),(hx+9,hh-5),(hx+10,hh+5)],tone(trim,.82),1)
 if back:
  if armored:
   P([(hx-9,hh-7),(hx-5,hh-11),(hx+5,hh-11),(hx+10,hh-6),(hx+10,hh+6),(hx+5,hh+11),(hx-5,hh+11),(hx-10,hh+5)],metal,OUTLINE)
   L([(hx-7,hh-6),(hx-4,hh-9),(hx+3,hh-9)],tone(metal,1.28),2);R((hx-1,hh-8,hx+1,hh+9),tone(metal,.74))
  elif not (hood or robed):
   P([(hx-8,hh-7),(hx-5,hh-10),(hx+6,hh-10),(hx+9,hh-5),(hx+8,hh+8),(hx-7,hh+8)],hair,OUTLINE)
   for j in range(4):L([(hx-6+j*4,hh-7),(hx-5+j*4,hh+6)],tone(hair,1.4-j*.15))
  else:
   L([(hx,hh-10),(hx+2,hh+5),(hx,hh+11)],tone(cloth,1.13),2)
  if cloak:emblem(cx,waist-4,1,trim)
 else:
  # Helmet knights have an expressive exposed face or visor. Priest intentionally uses distinct cowl and censer.
  if armored and id!='templar':
   P([(hx-10,hh-6),(hx-6,hh-11),(hx+4,hh-12),(hx+9,hh-7),(hx+10,hh+6),(hx+6,hh+10),(hx-6,hh+10),(hx-10,hh+5)],metal,OUTLINE)
   P([(hx-8,hh-6),(hx-5,hh-9),(hx+2,hh-10),(hx+2,hh-5),(hx-7,hh-3)],tone(metal,1.34))
   P([(hx-9,hh-1),(hx+9,hh-1),(hx+7,hh+3),(hx-7,hh+3)],'#242a35')
   R((hx-6 if not side else hx+2,hh,hx+4,hh),trim if id=='paladin' else '#9bb9c4')
   P([(hx-7,hh+5),(hx+7,hh+5),(hx+4,hh+9),(hx-4,hh+9)],tone(metal,.77),OUTLINE)
   R((hx-1,hh+4,hx,hh+8),tone(metal,1.3))
   if id=='paladin':P([(hx-3,hh-11),(hx,hh-16),(hx+3,hh-11),(hx+3,hh-7),(hx-3,hh-7)],trim,OUTLINE);R((hx,hh-13,hx,hh-8),tone(trim,1.3))
  else:
   P([(hx-7,hh-6),(hx+5,hh-7),(hx+8,hh-2),(hx+8,hh+4),(hx+4,hh+9),(hx-3,hh+9),(hx-7,hh+5)],skin,OUTLINE)
   P([(hx-6,hh-4),(hx-1,hh-5),(hx-1,hh+6),(hx-4,hh+5),(hx-6,hh+2)],tone(skin,1.16))
   R((hx+2,hh+3,hx+5,hh+5),tone(skin,.79));R((hx+1,hh+2,hx+2,hh+3),tone(skin,1.25))
   if side:
    R((hx+1,hh-2,hx+5,hh-1),tone(hair,.7));R((hx+3,hh,hx+4,hh),'#d9ded1');R((hx+4,hh,hx+4,hh),'#302b32');P([(hx+6,hh),(hx+9,hh+3),(hx+6,hh+4)],skin)
   else:
    R((hx-5,hh-2,hx-2,hh-1),tone(hair,.65));R((hx+2,hh-2,hx+5,hh-1),tone(hair,.65));R((hx-4,hh,hx-2,hh),'#dedcc6');R((hx+3,hh,hx+5,hh),'#dedcc6');R((hx-3,hh,hx-3,hh),'#302b32');R((hx+3,hh,hx+3,hh),'#302b32')
   R((hx-1,hh+6,hx+3,hh+6),tone(skin,.53))
   if kind=='monk':R((hx-7,hh-6,hx+7,hh-4),trim);R((hx+6,hh-6,hx+10,hh-4),tone(trim,.75))
   elif hood or robed:
    P([(hx-7,hh-7),(hx+5,hh-8),(hx+8,hh-5),(hx+3,hh-4),(hx-3,hh-5),(hx-7,hh-2)],hair)
   else:P([(hx-9,hh-1),(hx-8,hh-7),(hx-3,hh-11),(hx+5,hh-10),(hx+9,hh-5),(hx+5,hh-4),(hx+1,hh-6),(hx-4,hh-4),(hx-6,hh+2)],hair,OUTLINE);L([(hx-6,hh-7),(hx-2,hh-9),(hx+4,hh-8)],tone(hair,1.5),2)
   if kind in ('reaver','druid','cleric','engineer') or id=='templar':
    P([(hx-6,hh+4),(hx-3,hh+5),(hx,hh+4),(hx+5,hh+4),(hx+7,hh+7),(hx+3,hh+12),(hx,hh+15),(hx-5,hh+10)],hair,OUTLINE)
    L([(hx-3,hh+7),(hx-1,hh+12)],tone(hair,1.42),2);L([(hx+3,hh+6),(hx+2,hh+11)],tone(hair,.78),1)
  if kind=='engineer':R((hx-7,hh-4,hx+7,hh),tone(metal,.65));R((hx-6,hh-3,hx-2,hh-1),'#a9d3cf');R((hx+2,hh-3,hx+6,hh-1),'#b8dfd9')
 # Individual headwear and accessories sharpen class identity at gameplay scale.
 if id=='pyromancer':
  P([(hx-10,hh-7),(hx-5,hh-17),(hx+3,hh-20),(hx+8,hh-9),(hx+13,hh-7),(hx+9,hh-3),(hx-13,hh-3)],tone(cloth,.83),OUTLINE);L([(hx-10,hh-7),(hx-5,hh-16),(hx+2,hh-19)],tone(trim,1.14),1);L([(hx-10,hh-5),(hx+10,hh-5)],trim,2)
 elif id=='storm':
  for j in range(3):
   xx=hx-8+j*7;P([(xx-3,hh-7),(xx,hh-14-(j%2)*2),(xx+3,hh-7)],trim,OUTLINE)
 elif id=='frost':
  P([(hx-8,hh-7),(hx-7,hh-13),(hx-2,hh-9),(hx+1,hh-16),(hx+4,hh-9),(hx+9,hh-13),(hx+10,hh-6)],metal,OUTLINE);L([(hx-7,hh-8),(hx+9,hh-8)],trim,1)
 elif id=='necromancer':
  for sh in [-1,1]:
   xx=hx+sh*10;P([(xx-2,hh-2),(xx+sh*5,hh-11),(xx+sh*3,hh-16),(xx+sh*7,hh-13),(xx+sh*7,hh-6),(xx+sh*2,hh+2)],metal,OUTLINE)
 elif id=='warden':
  P([(hx-10,hh-5),(hx-7,hh-12),(hx-2,hh-15),(hx+3,hh-13),(hx+8,hh-11),(hx+10,hh-5)],tone(cloth,.77),OUTLINE);L([(hx-9,hh-6),(hx+9,hh-6)],tone(trim,1.13),2)
 elif id=='duelist':
  P([(hx-11,hh-5),(hx-8,hh-11),(hx+7,hh-11),(hx+11,hh-5),(hx+4,hh-4),(hx-10,hh-4)],tone(cloth,.7),OUTLINE);L([(hx+4,hh-10),(hx+9,hh-18),(hx+7,hh-20)],trim,2)
 elif id=='cleric':
  # A simple candle flame pin and embroidered stole are original, not traced.
  P([(hx,hh-13),(hx+3,hh-9),(hx+2,hh-6),(hx-2,hh-6),(hx-3,hh-9)],trim,OUTLINE)
 # Weapon geometry aligns with the animated hand; separate attack frame rotates it outward.
 x,y=handR
 # Paladin / Vanguard shields of different designs, with distinct insignia.
 if id in ('paladin','vanguard','templar'):
  sx,sy=handL[0]-2,handL[1]-2
  if side:sx=cx-10
  P([(sx-9,sy-12),(sx+8,sy-12),(sx+11,sy-7),(sx+9,sy+7),(sx,sy+15),(sx-9,sy+8),(sx-11,sy-7)],tone(metal,.64),OUTLINE)
  P([(sx-8,sy-10),(sx+7,sy-10),(sx+8,sy-4),(sx+6,sy+7),(sx,sy+12),(sx-6,sy+6),(sx-8,sy-5)],cloth,trim)
  P([(sx-7,sy-8),(sx-1,sy-8),(sx-1,sy+9),(sx-6,sy+4)],tone(cloth,1.36))
  emblem(sx,sy,2,trim)
  for dx,dy in [(-7,-8),(7,-8),(-6,5),(6,5)]:R((sx+dx,sy+dy,sx+dx+1,sy+dy+1),tone(trim,1.3))
 # Draw shafts/blades in local coordinates. Tip usually upright, attack becomes a horizontal arc.
 if weapon!='fists':
  angle=0.0 if not attack else (.40 if side else .42)
  if weapon in ('axe','hatchet') and not attack:angle=.12
  ux,uy=math.sin(angle),-math.cos(angle);vx,vy=math.cos(angle),math.sin(angle)
  def W(a,b):return (round(x+a*vx+b*ux),round(y+a*vy+b*uy))
  def WP(points,col,edge=None):P([W(a,b) for a,b in points],col,edge)
  def WL(points,col,w=1):L([W(a,b) for a,b in points],col,w)
  if weapon in ('sword','greatsword','rapier','daggers'):
   length={'sword':29,'greatsword':35,'rapier':34,'daggers':16}[weapon];wid={'sword':5,'greatsword':7,'rapier':2,'daggers':4}[weapon]
   WP([(-2,-8),(2,-8),(2,5),(-2,5)],'#644a38',OUTLINE);WL([(-6,5),(6,5)],trim,3)
   WP([(-wid,7),(-wid+1,length-5),(0,length),(wid-1,length-5),(wid,7)],metal,OUTLINE)
   WP([(-wid+1,8),(-wid+2,length-5),(0,length-2),(0,8)],tone(metal,1.38))
   WL([(1,9),(1,length-5)],tone(metal,.59),1)
   if weapon=='greatsword':WL([(0,11),(0,length-8)],trim,1);WP([(-7,5),(0,8),(7,5),(0,2)],trim,OUTLINE)
   if weapon=='daggers':
    hx2,hy2=handL;P([(hx2-2,hy2+2),(hx2-7,hy2+17),(hx2+1,hy2+13),(hx2+2,hy2+3)],metal,OUTLINE);L([(hx2-2,hy2+5),(hx2-6,hy2+14)],tone(metal,1.3),1)
  elif weapon=='bow':
   WP([(-3,-20),(-8,-13),(-11,-2),(-11,8),(-6,20),(-3,23),(-4,13),(-6,3),(-6,-7),(0,-20)],'#785835',OUTLINE)
   WL([(-3,-20),(-8,-9),(-9,6),(-4,21)],trim,2);WL([(-3,-20),(-3,23)],'#e3d6b8');WL([(-4,0),(15,0)],metal,2) if attack else None
  elif weapon=='rune':
   WP([(-9,-6),(4,-6),(4,-2),(14,-2),(14,6),(2,6),(-5,3),(-9,2)],metal,OUTLINE);WP([(5,-1),(14,-1),(14,2),(5,2)],trim);WL([(-7,-3),(4,-3)],tone(metal,1.3),2);gem(*W(0,2),'#a6e3da')
  elif weapon in ('axe','hatchet','mace','spear','censer','bone','thorn','fire','ice','storm','orb'):
   length=34 if weapon=='spear' else 26 if weapon not in ('hatchet','mace','censer') else 20
   WP([(-2,-13),(-2,length),(2,length),(2,-13)],'#624831',OUTLINE);WL([(-1,-12),(-1,length)],tone(trim,1.05),1)
   if weapon in ('axe','hatchet'):
    WP([(-2,length-2),(-10,length-1),(-14,length+5),(-14,length+12),(-4,length+10),(4,length+7),(3,length)],metal,OUTLINE);WL([(-12,length+4),(-12,length+10),(-5,length+9)],tone(metal,1.4),2);WL([(-2,length+4),(2,length+4)],trim,2)
   elif weapon=='mace':
    WP([(-7,length-1),(-6,length+8),(0,length+11),(6,length+8),(7,length-1),(0,length-4)],metal,OUTLINE);WL([(-5,length),(-4,length+7),(0,length+9)],tone(metal,1.4),2);WL([(-6,length+3),(6,length+3)],trim,2)
   elif weapon=='spear':
    WP([(-4,length-2),(0,length+11),(4,length-2),(0,length-5)],metal,OUTLINE);WL([(0,length-3),(0,length+8)],tone(metal,1.3),2)
   elif weapon=='censer':
    # Cleric's hooked censer is distinct from both mace and sword.
    WL([(0,length-1),(5,length+3),(10,length),(10,length-5)],trim,2);WL([(10,length-5),(10,length-13)],'#ccbf9c',1)
    WP([(4,length-12),(15,length-12),(17,length-16),(13,length-22),(7,length-22),(3,length-16)],tone(metal,.83),OUTLINE);WL([(6,length-15),(14,length-15)],'#81ddc0',2);WL([(7,length-20),(13,length-20)],trim,2)
   elif weapon=='bone':
    WP([(-6,length),(0,length+5),(6,length),(7,length+8),(4,length+13),(-4,length+13),(-7,length+8)],'#c9bfa5',OUTLINE);WP([(-4,length+7),(-1,length+7),(-1,length+10),(-4,length+10)],'#343c3c');WP([(2,length+7),(5,length+7),(5,length+10),(2,length+10)],'#343c3c')
   elif weapon=='thorn':
    WL([(0,length-4),(-5,length+2),(-3,length+9),(4,length+11),(8,length+4),(3,length)],'#9dba68',3);WP([(-7,length+3),(-9,length+9),(-2,length+6)],'#a7c481',OUTLINE);gem(*W(2,length+5),'#cbdf94')
   else:
    col={'fire':'#e88a48','ice':'#a8edfb','storm':'#f9df7d','orb':'#c7a5fa'}[weapon]
    WP([(-7,length-2),(-8,length+4),(-4,length+11),(0,length+14),(5,length+10),(8,length+3),(6,length-2),(2,length+1),(0,length-3),(-3,length+1)],tone(col,.76),OUTLINE)
    WP([(-4,length+3),(0,length+11),(4,length+3),(0,length-1)],col);WL([(0,length+1),(-1,length+5),(0,length+9)],tone(col,1.4),2);WL([(-7,length),(7,length)],trim,1)
 else:
  for hx,hy2 in [handL,handR]:
   R((hx-4,hy2-3,hx+4,hy2+3),tone(trim,.8));R((hx-3,hy2-3,hx+3,hy2-2),tone(trim,1.35));L([(hx-2,hy2),(hx-2,hy2+2)],tone(trim,.6));L([(hx+1,hy2),(hx+1,hy2+2)],tone(trim,.6))
 return im

if __name__=='__main__':
 atlas=Image.new('RGBA',(N*16,N*len(DESIGNS)));portrait=Image.new('RGBA',(N*len(DESIGNS),N))
 for row,s in enumerate(DESIGNS):
  for face in range(4):
   for frame in range(4):atlas.paste(draw_hero(s,face,frame),((face*4+frame)*N,row*N))
  # Same art shown in the character menu in a full-body three-quarter combat stance.
  portrait.paste(draw_hero(s,1,0),(row*N,0))
 atlas.save(ROOT/'hero-detail.png',optimize=True);portrait.save(ROOT/'art-portraits.png',optimize=True)
