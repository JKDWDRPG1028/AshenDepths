from PIL import Image,ImageDraw,ImageChops,ImageEnhance
import json
# Coordinates are local to each 192px directional cell; manually fitted to artwork.
# leg cut, hip x, left/right arm polygons, shoulder pivots
spec={
'darkelf':[(117,96,[(55,48),(72,48),(79,75),(67,105),(27,149),(25,139),(49,101)],[(112,48),(124,49),(136,102),(165,147),(155,149),(119,108),(108,76)],(70,51),(119,51)),(125,98,[(86,49),(108,50),(117,101),(151,151),(142,153),(100,108),(85,79)],[],(97,52),(97,52)),(132,96,[(51,50),(72,48),(70,100),(32,149),(28,144),(48,102)],[(119,48),(133,50),(143,103),(165,149),(157,150),(123,107)],(65,52),(126,52)),(125,94,[(84,49),(106,49),(108,79),(91,108),(51,153),(42,150),(76,101)],[],(96,52),(96,52))],
 'tinkerer':[(133,98,[(59,75),(80,73),(85,110),(72,130),(59,115)],[(111,74),(128,77),(139,115),(125,130),(111,110)],(74,77),(120,77)),(137,104,[(91,75),(113,74),(126,114),(115,132),(99,119)],[],(103,78),(103,78)),(135,96,[(57,75),(78,74),(79,111),(65,130),(53,114)],[(114,75),(132,76),(136,115),(123,130),(113,111)],(70,78),(122,78)),(137,88,[(79,74),(101,75),(94,119),(77,132),(66,114)],[],(89,78),(89,78))],
 'deepdwarf':[(137,98,[(38,16),(80,15),(108,63),(92,88),(60,70),(49,52)],[(126,67),(150,70),(156,112),(139,130),(124,109)],(73,70),(139,73)),(137,108,[(89,63),(119,64),(139,109),(139,130),(112,130),(96,100)],[],(104,69),(104,69)),(139,96,[(47,65),(70,65),(78,106),(63,130),(48,110)],[(102,30),(145,15),(158,28),(130,61),(132,104),(119,118),(103,92)],(65,70),(126,70)),(137,84,[(73,63),(103,64),(96,100),(80,130),(53,130),(53,109)],[],(88,69),(88,69))]}
def mask(im,poly):
 m=Image.new('L',(192,192));ImageDraw.Draw(m).polygon(poly,fill=255);return ImageChops.multiply(m,im.getchannel('A'))
def layer(im,m):
 a=im.copy();a.putalpha(m);return a
meta={}
for id,rows in spec.items():
 src=Image.open('hero-'+id+'.webp').convert('RGBA');out=Image.new('RGBA',(192*5,192*4));meta[id]=[]
 for d,(cut,cx,pa,pb,sa,sb) in enumerate(rows):
  im=src.crop((d*192,0,(d+1)*192,192)); alpha=im.getchannel('A'); am=mask(im,pa) if pa else Image.new('L',(192,192));bm=mask(im,pb) if pb else Image.new('L',(192,192));arms=ImageChops.lighter(am,bm)
  # Keep torso pixels fixed. Legs are isolated below the hem; rear/side hidden leg is reconstructed from the visible boot.
  lm=mask(im,[(0,cut),(cx,cut),(cx,191),(0,191)]);rm=mask(im,[(cx,cut),(191,cut),(191,191),(cx,191)]);lm=ImageChops.subtract(lm,arms);rm=ImageChops.subtract(rm,arms)
  if d in (1,3):
   whole=ImageChops.lighter(lm,rm);l=layer(im,whole);r=ImageEnhance.Brightness(l).enhance(.70)
  else:
   l=layer(im,lm);r=layer(im,rm)
  if d==2 and id in ('darkelf','tinkerer'):
   # Rear painting has disconnected boot tips; use matching front greaves beneath the opaque cloak.
   front=src.crop((0,0,192,192));fc,fx,*_=rows[0]
   for j,poly in enumerate([[(fx-24,fc),(fx,fc),(fx,166),(fx-24,166)],[(fx,fc),(fx+24,fc),(fx+24,166),(fx,166)]]):
    a=ImageEnhance.Brightness(layer(front,mask(front,poly))).enhance(.72)
    if j==0:l=a
    else:r=a
  body=layer(im,ImageChops.subtract(alpha,ImageChops.lighter(arms,ImageChops.lighter(lm,rm))))
  for j,a in enumerate([body,l,r,layer(im,am),layer(im,bm)]):out.paste(a,(j*192,d*192))
  meta[id].append([cut,cx,list(sa),list(sb)])
 out.save('rig-'+id+'.webp',lossless=True)
open('rig-meta.json','w').write(json.dumps(meta,separators=(',',':')))
