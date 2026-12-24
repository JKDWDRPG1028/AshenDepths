from PIL import Image,ImageOps,ImageEnhance
# Reuse the actual contact/passing paintings from the established classes, only below the hem.
# Donor armor is selected to match the new hero; no full-body stretching at runtime.
for name,donor,top,width,height in [('darkelf',1,112,65,51),('tinkerer',11,125,54,38),('deepdwarf',14,125,65,38)]:
 out=Image.new('RGBA',(192*4,192*4))
 for d,heading in enumerate(['South','East','North','East']):
  for j,(kind,offset) in enumerate([('action',0),('gait',1),('gait',0),('gait',1)]):
   cell=192 if kind=='action' else 144
   src=Image.open('dark-'+('actions' if kind=='action' else 'gait')+'-'+heading.lower()+'.webp').convert('RGBA'); idx=donor*2+offset
   im=src.crop((idx%6*cell,idx//6*cell,(idx%6+1)*cell,(idx//6+1)*cell)); b=im.getbbox(); im=im.crop((b[0],int(b[1]+(b[3]-b[1])*.65),b[2],b[3])); b=im.getbbox(); im=im.crop(b)
   # Preserve relative silhouette between key poses; scale from the same source cell size.
   factor=height/(cell*.35); im=im.resize((max(1,round(im.width*factor)),max(1,round(im.height*factor))),Image.Resampling.LANCZOS)
   if im.width>width: im=im.resize((width,im.height),Image.Resampling.LANCZOS)
   if d==3: im=ImageOps.mirror(im)
   if d in (0,2) and j>=2: im=ImageOps.mirror(im)
   if name=='darkelf': im=ImageEnhance.Brightness(im).enhance(.77)
   if d==2: im=ImageEnhance.Brightness(im).enhance(.85)
   out.alpha_composite(im,(j*192+96-im.width//2,d*192+163-im.height))
 out.save('stride-'+name+'.webp',lossless=True)
