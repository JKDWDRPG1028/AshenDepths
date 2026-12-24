import json,numpy as np,sys
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import distance_transform_edt
from pathlib import Path
for i,d in enumerate(json.load(open('delve-layout.json'))):
 if len(sys.argv)>1 and i%int(sys.argv[2])!=int(sys.argv[1]):continue
 w,h=d['w'],d['h']; scale=2; W,H=w//scale,h//scale
 mask=Image.new('L',(W,H)); dr=ImageDraw.Draw(mask)
 for r,pts in d['paths']:
  pts=[(x/scale,y/scale) for x,y in pts]; rr=r/scale
  dr.line(pts,fill=255,width=round(rr*2),joint='curve')
  for x,y in pts:dr.ellipse((x-rr,y-rr,x+rr,y+rr),fill=255)
 for poly in d['yards']:dr.polygon([(x/scale,y/scale) for x,y in poly],fill=255)
 m=np.array(mask)>0; inside=distance_transform_edt(m); outside=distance_transform_edt(~m); rng=np.random.default_rng(i+117)
 def noise(sz):return np.asarray(Image.fromarray(rng.integers(0,255,(sz,sz),dtype=np.uint8)).resize((W,H),Image.Resampling.BICUBIC),dtype=float)/255-.5
 n=noise(20)*25+noise(75)*23+noise(240)*13+rng.normal(0,3,(H,W)); y,x=np.indices((H,W));
 palette=[[89,76,62],[60,82,85],[72,66,85],[92,74,54],[67,75,96],[64,65,72],[85,65,62],[90,82,70]]; floor=np.array(palette[i%8])+np.array([1,.8,.65])*n[...,None]; floor*= (.65+.35*np.minimum(inside/20,1))[...,None]
 rock=np.array([24,25,31])+n[...,None]*.6; rim=np.exp(-((outside-7)/6)**2)*35; rock+=rim[...,None]*np.array([1,.9,.8]); rgb=np.where(m[...,None],floor,rock)
 # Pools of colored light, no physical obstacles added to walkable floor.
 for j,poly in enumerate(d['yards']):
  a,b=np.mean(poly,axis=0)/scale; glow=np.exp(-((x-a)**2+(y-b)**2)/(2*38**2))*m; color=([[55,29,5],[5,32,48],[28,8,48],[60,30,5],[12,20,65],[15,20,35],[48,12,8],[50,32,12]][i%8] if (j+i)%3 else [5,25,48]);rgb+=glow[...,None]*color
 im=Image.fromarray(np.uint8(np.clip(rgb,0,255))); draw=ImageDraw.Draw(im,'RGBA')
 # irregular rock facets confined to solid stone near the boundary
 for k in range(3000):
  a=int(rng.integers(8,W-8));b=int(rng.integers(8,H-8));dist=outside[b,a]
  if not 5<dist<24:continue
  r=min(dist-1,rng.uniform(3,10)); pts=[(a+np.cos(t)*r*rng.uniform(.65,1),b+np.sin(t)*r*.7*rng.uniform(.7,1)) for t in np.arange(6)*np.pi/3];draw.polygon(pts,fill=(65,61,65,180),outline=(15,16,21,220));draw.line(pts[:3],fill=(112,103,96,110),width=1)
 im.save(d['file'],quality=83,method=1)
