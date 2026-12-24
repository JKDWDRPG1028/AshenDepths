'use strict';
// Original sprite renderer. Every atlas is bundled locally; no external requests.
const Art=(()=>{
 const sources={wraithPoses:['wraith-poses.webp',192,3],newBeasts:['new-bestiary.webp',192,6],sprites:['art-characters.png',48,16],tiles:['art-tiles.png',32,16],props:['art-props.png',48,8],heroes:['dark-heroes.webp',192,6],bestiary:['dark-bestiary.webp',192,10],heroesEast:['dark-heroes-east.webp',192,6],heroesNorth:['dark-heroes-north.webp',192,6],bestiaryEast:['dark-bestiary-east.webp',192,10],bestiaryNorth:['dark-bestiary-north.webp',192,10],actionSouth:['dark-actions-south.webp',192,6],actionEast:['dark-actions-east.webp',192,6],actionNorth:['dark-actions-north.webp',192,6],gaitSouth:['dark-gait-south.webp',144,6],gaitEast:['dark-gait-east.webp',144,6],gaitNorth:['dark-gait-north.webp',144,6]};
 const pixelIndex={"hero/vanguard":0,"hero/ranger":1,"hero/cutpurse":2,"hero/pyromancer":3,"hero/monk":4,"hero/templar":5,"hero/berserker":6,"hero/necromancer":7,"hero/frost":8,"hero/druid":9,"hero/lancer":10,"hero/gunsmith":11,"hero/duelist":12,"hero/storm":13,"hero/warden":14,"hero/oracle":15,"hero/cleric":16,"hero/paladin":17,"hero/wraith":18,"hero/darkelf":19,"hero/tinkerer":20,"hero/deepdwarf":21,"hero/psion":22,"enemy/rat":23,"enemy/husk":24,"enemy/bone":25,"enemy/archer":26,"enemy/warden":27,"enemy/slime":28,"enemy/toad":29,"enemy/spore":30,"enemy/mire":31,"enemy/bog":32,"enemy/imp":33,"enemy/brute":34,"enemy/ember":35,"enemy/sentinel":36,"enemy/golem":37,"enemy/wisp":38,"enemy/seer":39,"enemy/shade":40,"enemy/astral":41,"enemy/watcher":42,"enemy/frost":43,"enemy/wraith":44,"enemy/ice":45,"enemy/wolf":46,"enemy/thorn":47,"enemy/beetle":48,"enemy/cultist":49,"enemy/bell":50,"enemy/mourn":51,"enemy/scarab":52,"enemy/ooze":53,"enemy/reed":54,"enemy/moss":55,"enemy/slag":56,"enemy/hammer":57,"enemy/coal":58,"enemy/starling":59,"enemy/prism":60,"enemy/meteor":61,"enemy/snow":62,"enemy/crystal":63,"enemy/mist":64,"enemy/bramble":65,"enemy/bloom":66,"enemy/root":67,"enemy/hound":68,"enemy/crackle":69,"enemy/mask":70,"enemy/null":71,"enemy/hollow":72,"enemy/rift":73,"enemy/gaoler":74,"enemy/mycocorpse":75,"enemy/marshleech":76,"enemy/forgebound":77,"enemy/quartzspider":78,"enemy/veilbanshee":79,"enemy/frostboar":80,"enemy/thornent":81,"enemy/gargoyle":82,"enemy/ashcultist":83,"enemy/carrioncrawler":84,"enemy/voidknight":85,"boss/0":86,"boss/1":87,"boss/2":88,"boss/3":89,"boss/4":90,"boss/5":91,"boss/6":92,"boss/7":93,"worldboss/0":94,"worldboss/1":95,"worldboss/2":96,"worldboss/3":97,"worldboss/4":98,"worldboss/5":99,"worldboss/6":100,"worldboss/7":101,"rare/0":102,"rare/1":103,"rare/2":104,"rare/3":105,"rare/4":106,"rare/5":107,"rare/6":108,"rare/7":109,"pet/fox":110,"pet/raven":111,"pet/wolf":112,"pet/golem":113,"pet/wisp":114,"mount/elk":115,"mount/courser":116,"mount/ironback":117,"mount/moonveil":118}; sources.pixel=["pixel-actors.png",40,32]; sources.dimensional=["dimensional-heroes.png",64,32];
 const images={};function ensureImage(key){if(!images[key]&&sources[key]&&typeof Image!=='undefined'){let i=new Image();i.src=(typeof ASHEN_EMBEDDED_ART!=="undefined"&&ASHEN_EMBEDDED_ART[sources[key][0]])||sources[key][0];images[key]=i;}return images[key];}
 // Legacy pixel sprites are retained as a fallback, but normally never decoded.
 for(let key of Object.keys(sources))if(key!=='sprites')ensureImage(key);
 const state={map:null,biome:-1,background:null,light:null,torches:[],motion:new Map(),passive:new Map(),allies:new WeakMap(),faceAction:null,sparks:[],remnants:[],lastTime:0,lastRun:null,minimapTime:-1};
 const loaded=k=>!!(images[k]?.complete&&images[k].naturalWidth>0);
 function ready(){return ['tiles','props','heroes','bestiary','wraithPoses','newBeasts','dimensional'].every(loaded);}
 function directionalReady(){return ['heroesEast','heroesNorth','bestiaryEast','bestiaryNorth'].every(loaded);}
 function animationReady(){return typeof ArtMotion!=='undefined'&&['actionSouth','actionEast','actionNorth','gaitSouth','gaitEast','gaitNorth'].every(loaded);}
 // Painted actors: actual front, east profile and north back-view paintings, mirrored profile for west.
 // Feet remain anchored at the combat position, independently of the sprite dimensions.
 const spritePivots={"heroes":[92,79,86,93,85,94,98,80,83,83,55,78,96,89,84,92,86,88],"bestiary":[110,82,89,80,93,103,86,80,82,80,80,87,79,87,87,82,79,82,82,82,87,82,87,122,90,114,79,79,93,114,103,80,80,80,87,87,82,80,80,122,80,82,90,80,90,104,80,79,87,79,82,97,85,104,81,95,93,87,90,97,85,104,81,95,93,87,90,91,96,95,79,91,79,109,73,85,85,85,74,94],"heroesEast":[76,92,84,88,95,76,82,83,79,83,57,65,84,88,79,93,86,81],"bestiaryEast":[95,86,58,78,63,98,89,80,86,80,66,86,77,86,86,78,77,78,78,78,69,78,69,94,83,81,77,77,63,81,98,80,80,66,86,86,78,87,87,94,87,78,83,80,83,95,66,77,86,77,78,71,98,82,71,91,99,84,77,71,98,82,71,91,99,84,77,91,94,91,88,93,84,110,74,92,92,92,76,79],"heroesNorth":[87,99,95,94,95,89,83,97,92,100,109,108,83,91,101,95,97,87],"bestiaryNorth":[95,91,89,102,98,92,97,98,91,98,97,93,99,93,93,96,99,96,96,96,91,96,91,97,97,95,99,99,98,95,92,98,98,97,93,93,96,88,88,97,88,96,97,98,97,96,97,99,93,99,96,93,95,86,96,97,94,88,95,93,95,86,96,97,94,88,95,95,94,95,97,95,100,108,111,96,96,96,97,95]};
 const CELL=192,enemyIds=Object.keys(D.enemies).filter(id=>!NEW_ENEMY_IDS.includes(id)),enemyCount=enemyIds.length;
 const actionPivots={"actionSouth":[104,94,98,109,93,87,92,88,103,88,101,93,95,91,83,73,87,91,100,105,103,47,84,83,121,96,96,90,97,95,99,100,92,92,87,99],"actionEast":[108,102,104,93,103,82,97,81,97,81,96,94,100,93,92,68,91,74,94,85,86,62,82,62,104,61,94,89,98,93,93,80,100,69,95,81],"actionNorth":[98,87,90,90,97,36,93,71,86,45,94,86,88,86,95,74,92,74,98,101,116,106,102,94,85,76,88,90,95,94,98,84,95,96,95,95]};
 const gaitPivots={"gaitSouth":[111,105,106,104,103,102,105,105,100,101,107,105,102,94,96,90,94,95,102,92,101,96,99,85,95,99,96,91,103,98,99,91,100,100,103,96],"gaitEast":[108,107,100,95,100,104,92,100,91,103,102,107,97,92,94,88,92,88,93,86,94,84,91,80,91,97,95,88,95,89,90,94,98,98,98,95],"gaitNorth":[95,94,92,95,93,92,95,96,96,92,92,89,89,86,97,96,90,88,95,97,100,93,103,102,94,92,92,94,99,95,95,97,101,106,89,91]};
 const gaitContactPivots={"actionSouth":[104,94,93,95,101,102,97,86,89,95,97,85,116,92,94,98,90,90],"actionEast":[107,101,100,98,96,97,97,92,90,93,81,83,98,94,93,91,98,98],"actionNorth":[93,93,96,96,91,90,87,97,92,99,112,103,86,91,97,98,98,91]};
 const styles=['heavy','bow','thrust','cast','fist','heavy','heavy','cast','cast','cast','thrust','bow','thrust','cast','heavy','cast','cast','heavy'];
 const weaponSides=[-1,1,1,-1,1,-1,-1,1,1,1,1,1,-1,1,1,1,1,-1];
 const beastForms={rat:'beast',toad:'beast',wolf:'beast',snow:'beast',hound:'beast',beetle:'beast',scarab:'beast',slime:'slime',ooze:'slime',wisp:'float',shade:'float',astral:'float',watcher:'float',wraith:'float',mist:'float',starling:'float',rift:'float'};
 function anatomy(index){if(index<enemyCount)return beastForms[enemyIds[index]]||'human';let i=index-enemyCount;if(i<16)return ['human','beast','human','float','human','human','human','dragon'][i%8];return ['beast','slime','beast','wing','beast','beast','dragon','dragon','beast','beast','beast','beast','wing'][i-16]||'human';}
 function painted(context,type,index,dir,frame,x,y,w,h,pose=null){
  w=w??CELL;h=h??w;dir=Number(dir)||0;frame=Number(frame)||0;
  if(index<0)return false;
  const requested=dir===2?type+'North':dir===1||dir===3?type+'East':type;
  let source=loaded(requested)?requested:type,idx=index,im=images[source];
  if(!im?.complete||!im.naturalWidth)return false;
  let mode=pose?.mode??(frame===3?'attack':frame===1||frame===2?'walk':'idle'),phase=pose?.phase??(mode==='attack'?.45:mode==='walk'?anim*2.6:anim/2.05+(x+y)*.0017),keyPose=false;
  let pivot=spritePivots[source]?.[idx]??96;
  // A full cycle crosses two separate contact paintings and two passing
  // phases; never hold a spread-leg painting while the actor slides.
  let gaitStage=-1,gaitFrame=-1;
  if(type==='heroes'&&mode==='walk'){
   const heading=dir===2?'North':dir===1||dir===3?'East':'South',a='action'+heading,g='gait'+heading;
   const q=((phase%1)+1)%1;gaitFrame=Math.floor(q*8)%8;
   // Contact A, weight transfer, passing, reach B, contact B,
   // weight transfer, passing, reach A. The passing art is flexed
   // differently during each half of the step cycle.
   gaitStage=[0,0,1,2,2,2,3,0][gaitFrame];
   if(gaitStage===0&&loaded(a)){
    source=a;idx=index*2;im=images[source];pivot=gaitContactPivots[a]?.[index]??actionPivots[a]?.[idx]??96;keyPose=true;
   }else if(loaded(g)&&gaitPivots[g]?.[index*2+(gaitStage===2?0:1)]!=null){
    source=g;idx=index*2+(gaitStage===2?0:1);im=images[source];pivot=gaitPivots[g][idx];keyPose=true;
   }else if(loaded(a)){
    source=a;idx=index*2;im=images[source];pivot=actionPivots[a]?.[idx]??96;keyPose=true;gaitStage=-1;
   }
  }else if(type==='heroes'&&mode==='attack'){
   const a=dir===2?'actionNorth':dir===1||dir===3?'actionEast':'actionSouth',i=index*2+1;
   if(loaded(a)&&actionPivots[a]?.[i]!=null&&phase>=.12&&phase<.85){
    source=a;idx=i;im=images[source];pivot=actionPivots[a][idx];keyPose=true;
   }
  }
  const cols=sources[source][2],srcCell=sources[source][1];if(Math.floor(idx/cols)*srcCell>=im.naturalHeight)return false;
  const form=type==='heroes'?'human':anatomy(index),style=type==='heroes'?styles[index]:'heavy',weaponSide=type==='heroes'?(weaponSides[index]||1)*(dir===2?-1:1):1;
  const drawn=typeof ArtMotion!=='undefined'?ArtMotion.frame(source,im,cols,idx,pivot,{mode,phase,form,style,dir:dir===3?1:dir,weaponSide,keyPose,gaitStage,gaitFrame,attackPhase:pose?.attackPhase,cellSize:srcCell,priority:!!pose?.priority}):null;
  context.save();context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';
  context.translate(x+w/2,y+h*.85);context.scale(dir===3?-1:1,1);
  if(drawn)context.drawImage(drawn.canvas,-w*(pivot+drawn.pad)/CELL,-h*(.85+drawn.pad/CELL),w*drawn.span/CELL,h*drawn.span/CELL);
  else context.drawImage(im,(idx%cols)*srcCell,Math.floor(idx/cols)*srcCell,srcCell,srcCell,-w*pivot/CELL,-h*.85,w,h);
  context.restore();return true;
 }
 // New painting sets are independent of legacy atlas numbering. Spectral forms hover
 // with live cloth movement rather than using the humanoid leg deformation.
 function extension(context,id,dir,frame,x,y,w,h,pose=null,hero=false){
  const source=hero?'wraithPoses':'newBeasts',im=images[source];if(!loaded(source))return false;
  dir=Number(dir)||0;frame=Number(frame)||0;w=w??CELL;h=h??w;
  const face=dir===2?2:dir===1||dir===3?1:0,mode=pose?.mode||(frame===3?'attack':frame===1||frame===2?'walk':'idle'),phase=pose?.phase??(mode==='attack'?.45:anim*.55);
  const active=mode==='attack'||pose?.attackPhase!=null,ap=pose?.attackPhase??phase,idx=hero?face+((active&&ap>=.10&&ap<.92)?(pose?.cast?6:3):0):face*12+NEW_ENEMY_IDS.indexOf(id);
  const form=hero?'float':({veilbanshee:'float',marshleech:'slime',quartzspider:'beast',frostboar:'beast',carrioncrawler:'beast',gargoyle:'wing'})[id]||'human';
  const actualMode=hero&&active?'attack':mode,actualPhase=hero&&active?ap:phase;
  const pivot=96,cols=sources[source][2],drawn=typeof ArtMotion!=='undefined'?ArtMotion.frame(source,im,cols,idx,pivot,{mode:actualMode,phase:actualPhase,form,style:'heavy',dir:face===2?2:face,weaponSide:1,keyPose:hero&&active,priority:!!pose?.priority}):null;
  context.save();context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';context.translate(x+w/2,y+h*.85-(hero?2+Math.sin(anim*3.6)*1.8:0));context.scale(dir===3?-1:1,1);
  if(drawn)context.drawImage(drawn.canvas,-w*(pivot+drawn.pad)/CELL,-h*(.85+drawn.pad/CELL),w*drawn.span/CELL,h*drawn.span/CELL);
  else context.drawImage(im,idx%cols*CELL,Math.floor(idx/cols)*CELL,CELL,CELL,-w*.5,-h*.85,w,h);
  context.restore();return true;
 }
 const rigidMeta={"darkelf":[[117,96,[70,51],[119,51]],[125,98,[97,52],[97,52]],[132,96,[65,52],[126,52]],[125,94,[96,52],[96,52]]],"tinkerer":[[133,98,[74,77],[120,77]],[137,104,[103,78],[103,78]],[135,96,[70,78],[122,78]],[137,88,[89,78],[89,78]]],"deepdwarf":[[137,98,[73,70],[139,73]],[137,108,[104,69],[104,69]],[139,96,[65,70],[126,70]],[137,84,[88,69],[88,69]]]};
 // Rigid articulated cutouts: no texture scaling, no torso deformation.
 function rigidHero(context,id,d,mode,phase,x,y,w,h,pose){
  const name='rig-'+id;if(!sources[name])sources[name]=[name+'.webp',192,5];const im=ensureImage(name);if(!loaded(name))return false;
  const [cut,cx,sa,sb]=rigidMeta[id][d],side=d===1||d===3,heading=d===3?-1:1;
  const walk=mode==='walk',wave=walk?Math.sin(phase*Math.PI*2):0;
  const attack=mode==='attack'?phase:pose?.attackPhase,drive=Number.isFinite(attack)?Math.sin(Math.PI*Math.max(0,Math.min(1,attack))):0;
  context.save();context.imageSmoothingEnabled=true;context.translate(x+w/2,y+h*.85);context.scale(w/192,h/192);context.translate(-96,-192*.85);
  function part(i,px,py,angle=0,dx=0,dy=0){context.save();context.translate(px+dx,py+dy);context.rotate(angle);context.drawImage(im,i*192,d*192,192,192,-px,-py,192,192);context.restore();}
  const stride='stride-'+id;if(!sources[stride])sources[stride]=[stride+'.webp',192,4];const steps=ensureImage(stride);
  if(walk&&loaded(stride)){
   const q=((phase%1)+1)%1,stage=[0,0,1,1,2,2,3,3][Math.floor(q*8)];
   context.drawImage(steps,stage*192,d*192,192,192,0,0,192,192);
  }else{part(1,cx,cut);part(2,cx,cut);}
  part(0,96,96); // unchanged torso, head, cloak and equipment
  const swing=side?heading*wave*.32:wave*.23;
  const strike=drive*(side?-heading:1)*(id==='deepdwarf'?1.25:1.05);
  part(3,...sa,swing+strike,side?heading*drive*7:drive*3,-drive*4);
  part(4,...sb,-swing-strike*.7,side?heading*drive*4:-drive*3,-drive*3);
  context.restore();return true;
 }
 function blit(context,type,key,x,y,w,h,pose=null){
  if(type==='sprites'){
   const [kind,id,dir,frame]=key.split('/');const i=pixelIndex[kind+'/'+id];const hero=kind==='hero';const im=ensureImage(hero?'dimensional':'pixel');
   if(i!==undefined&&im?.complete&&im.naturalWidth){const mode=pose?.mode??(Number(frame)===3?'attack':Number(frame)>0?'walk':'idle');const phase=pose?.phase??0;const active=mode==='attack'||Number.isFinite(pose?.attackPhase);const ap=Math.max(0,Math.min(.999,pose?.attackPhase??phase));const f=active?(pose?.cast?12:8)+Math.floor(ap*4):mode==='walk'?2+Math.floor(((phase%1+1)%1)*6):Math.floor(((phase%1+1)%1)*2);const n=(i*4+(Number(dir)||0))*16+f;context.save();context.imageSmoothingEnabled=false;const cell=hero?64:40;context.drawImage(im,n%32*cell,Math.floor(n/32)*cell,cell,cell,Math.round(x),Math.round(y),Math.round(w??40),Math.round(h??40));context.restore();return true;}
  }
  let i=ART_INDEX[type]?.[key];if(i===undefined&&key.startsWith('pet/'))i=ART_INDEX[type]?.[key.replace('/2/','/0/')];if(i===undefined||!ensureImage(type)?.complete||!images[type].naturalWidth)return false;let [,n,cols]=sources[type],sx=i%cols*n,sy=Math.floor(i/cols)*n;context.drawImage(images[type],sx,sy,n,n,Math.round(x),Math.round(y),Math.round(w??n),Math.round(h??n));return true;
 }
 function create(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c;}
 function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
 function oval(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
 function radial(c,x,y,r,inner,outer){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,outer);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
 function hash2(x,y,n=0){return ((Math.imul(x+19,73856093)^Math.imul(y+41,19349663)^Math.imul(n+3,83492791))>>>0)%100003;}
 function reset(){state.map=null;if(state.dungeonChunks){for(let {canvas:c} of state.dungeonChunks.values()){c.width=1;c.height=1;}state.dungeonChunks.clear();}state.motion.clear();state.passive.clear();state.allies=new WeakMap();state.faceAction=null;state.sparks=[];state.remnants=[];state.lastTime=0;state.lastRun=null;state.minimapTime=-1;}
 function prepare(r){
  if(state.map===r.map&&state.biome===r.biome&&state.realmReady===(typeof RealmVisual!=='undefined'&&RealmVisual.ready()))return;
  reset();state.realmReady=typeof RealmVisual!=='undefined'&&RealmVisual.ready();state.map=r.map;state.biome=r.biome;state.lastRun=r;state.lastTime=anim;state.torches=[];state.dungeonChunks=new Map();state.chunkStamp=0;state.background=null;
  if(r.mode==='world')return;
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:r.map[y*W+x],bi=r.biome;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(at(x,y)&&!at(x,y-1)){
    let h=hash2(x,y,bi+10),px=x*T,py=y*T;
    if((h%5===0||h%13===1)&&!r.objects.some(o=>Math.hypot(o.x-(px+16),o.y-(py+9))<24))state.torches.push({x:px+16,y:py+5,phase:h%100*.17});
  }
 }
 function dungeonChunk(r,cx,cy){
  let key=cx+','+cy,hit=state.dungeonChunks.get(key);if(hit){hit.stamp=++state.chunkStamp;return hit.canvas;}
  const size=16*T,ox=cx*size,oy=cy*size;
  let mobile=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches,limit=mobile?12:20,chunk;if(state.dungeonChunks.size>=limit){let old=[...state.dungeonChunks].sort((a,b)=>a[1].stamp-b[1].stamp)[0];chunk=old[1].canvas;state.dungeonChunks.delete(old[0]);}else chunk=create(size,size);let b=chunk.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='source-over';b.imageSmoothingEnabled=false;b.fillStyle='#090b11';b.fillRect(0,0,size,size);b.translate(-ox,-oy);
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:r.map[y*W+x],bi=r.biome;
  let x0=Math.max(0,cx*16-2),y0=Math.max(0,cy*16-2),x1=Math.min(W,(cx+1)*16+2),y1=Math.min(H,(cy+1)*16+2);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){let px=x*T,py=y*T,h=hash2(x,y,bi),floor=at(x,y);
   if(floor){if(!RealmVisual.dungeonMaterial(b,bi,x,y,px,py,T))blit(b,'tiles','floor/'+bi+'/'+(h%12),px,py,T,T);}
   else if(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)||at(x-1,y-1)||at(x+1,y+1)||at(x-1,y+1)||at(x+1,y-1))blit(b,'tiles',(at(x,y+1)?'front/':'wall/')+bi+'/'+(h%4),px,py,T,T);
  }
  for(let y=Math.max(1,y0);y<Math.min(H-1,y1);y++)for(let x=Math.max(1,x0);x<Math.min(W-1,x1);x++)if(at(x,y)){
   const px=x*T,py=y*T,h=hash2(x,y,bi+10);
   if(!at(x,y-1))for(let i=0;i<8;i++)rect(b,px,py+i,T,1,'rgba(3,6,10,'+(.37-i*.043)+')');
   if(!at(x-1,y))for(let i=0;i<5;i++)rect(b,px+i,py,1,T,'rgba(3,6,10,'+(.29-i*.052)+')');
   if(!at(x+1,y))for(let i=0;i<4;i++)rect(b,px+T-1-i,py,1,T,'rgba(3,6,10,'+(.24-i*.049)+')');
   if(!at(x,y+1))rect(b,px,py+T-2,T,2,'#10121966');
   if(h%13===0&&(!at(x-1,y)||!at(x+1,y)||!at(x,y-1))&&!r.objects.some(o=>Math.hypot(o.x-(px+16),o.y-(py+16))<26)){let prop=bi===1||bi===5?'mushroom':bi===4||bi===7?'crystals':h%2?'rubble':'bones';if(prop!=='rubble'||!RealmVisual.dungeonProp(b,'rubble',px+16,py+21,35,28,4))blit(b,'props',prop,px+3,py+1,29,29);}
   if(!at(x,y-1)&&at(x-1,y)&&at(x+1,y)&&h%8===2&&!r.objects.some(o=>Math.hypot(o.x-(px+16),o.y-(py+10))<36)){let name=['brokenpillar','pottery','brazier'][Math.floor(h/8)%3];if(!RealmVisual.dungeonProp(b,name,px+16,py+10,39,52,8))blit(b,'props',['pillar','effigy','urn','banner','reliquary'][Math.floor(h/8)%5]+'/'+bi,px-6,py-23,44,44);}
  }
  if(typeof RealmVisual!=='undefined')RealmVisual.dungeonDetails(b,r,{x:ox,y:oy,w:size,h:size});
  state.dungeonChunks.set(key,{canvas:chunk,stamp:++state.chunkStamp});return chunk;
 }
 function dungeonGround(r,ox,oy){const size=T*16;for(let cy=Math.floor(oy/size);cy<=Math.floor((oy+view.h)/size);cy++)for(let cx=Math.floor(ox/size);cx<=Math.floor((ox+view.w)/size);cx++)if(cx>=0&&cy>=0&&cx*16<W&&cy*16<H)RealmVisual.drawChunk(ctx,dungeonChunk(r,cx,cy),cx*size,cy*size,size);}
 // Cardinal facing is relative to the world (screen Y increases south).
 // Hysteresis near diagonals prevents rapid east/north flips from tiny joystick changes.
 function direction(a,previous=null){const x=Math.cos(a),y=Math.sin(a),candidate=Math.abs(x)>Math.abs(y)?(x>0?1:3):(y>0?0:2);if(previous!==null&&previous!==candidate&&Math.abs(Math.abs(x)-Math.abs(y))<.14){if((previous===0&&y>0)||(previous===1&&x>0)||(previous===2&&y<0)||(previous===3&&x<0))return previous;}return candidate;}
 function faceAction(a,time=.20,attack=true,cast=false){state.faceAction={dir:direction(a),start:anim,until:anim+time,duration:time,attack,cast};}
 function motion(e,player){
  const key=player?'player':e.id,prev=state.motion.get(key),dx=prev?e.x-prev.x:0,dy=prev?e.y-prev.y:0,m=Math.hypot(dx,dy);
  if(paused&&prev)return {dir:prev.dir,frame:prev.frame,pose:prev.pose};
  let walk=(prev?.walk||0)+m,dir=prev?.dir??(player?direction(e.dir||0):e.dir===-1?3:1),attack=false,cast=false,phase=0,attackTotal=prev?.attackTotal||0,visualStart=prev?.visualStart??-100;
  if(player){
   let action=state.faceAction&&state.faceAction.until>anim?state.faceAction:null,input=typeof movementAngle==='function'?movementAngle():null;
   if(action){dir=action.dir;attack=action.attack;cast=action.cast;phase=Math.max(0,Math.min(1,(anim-action.start)/action.duration));}
   else if(e.attack>run.stats.rate*.63){attack=true;dir=direction(e.dir,dir);phase=clamp(1-e.attack/run.stats.rate,0,1);}
   else if(input!==null)dir=direction(input,dir);
   else if(m>.03)dir=direction(Math.atan2(dy,dx),dir);
  }else{
   let remaining=Math.max(e.telegraph||0,e.swing||0);
   if(remaining>0){if(remaining>(prev?.remaining||0)+.025||!attackTotal)attackTotal=remaining;attack=true;phase=clamp(1-remaining/Math.max(.01,attackTotal),0,1);}
   else if((e.atk||0)>(prev?.atk||0)+.15&&prev)visualStart=anim;
   if(!attack&&anim-visualStart<.32){attack=true;phase=clamp((anim-visualStart)/.32,0,1);}
   if(e.telegraph>0&&e.kind==='charge'&&Number.isFinite(e.chargeAngle))dir=direction(e.chargeAngle,dir);
   else if(attack||e.alert&&(m<=.03||e.kind==='ranged'||e.kind==='healer'))dir=direction(Math.atan2(run.player.y-e.y,run.player.x-e.x),dir);
   else if(m>.03)dir=direction(Math.atan2(dy,dx),dir);
  }
  const moving=m>.03&&m<72,attackPhase=attack?phase:null;
  // An attack must not replace the leg cycle when attack + movement are held.
  // The weapon gesture is layered onto the gait, while stationary attacks use
  // the complete painted attack poses. Facing follows actual displacement.
  if(moving)dir=direction(Math.atan2(dy,dx),dir);
  const mounted=player&&typeof Realm!=='undefined'&&Realm.mounted(),cycle=mounted?64:player?46:Math.max(24,actorSize(e,false)*.76);
  if(m>=72)walk=prev?.walk||0;
  const mode=moving?'walk':attack?'attack':'idle';
  const frame=mode==='attack'?3:mode==='walk'?1+Math.floor(walk/(cycle/2))%2:0;
  phase=mode==='walk'?walk/cycle:mode==='attack'?attackPhase:anim/2.05+(player?0:(e.x+e.y)*.003);
  const pose={mode,phase,cast,priority:player,attackPhase:mode==='walk'&&attack?attackPhase:null};
  state.motion.set(key,{x:e.x,y:e.y,walk,dir,frame,pose,attackTotal,remaining:Math.max(e.telegraph||0,e.swing||0),atk:e.atk||0,visualStart});return {dir,frame,pose};
 }
 function passiveFacing(key,x,y,targetX=null,targetY=null){
  let map=typeof key==='object'?state.allies:state.passive,prev=map.get(key),dx=prev?x-prev.x:0,dy=prev?y-prev.y:0,m=Math.hypot(dx,dy),dir=prev?.dir??0;
  if(paused&&prev)return {dir:prev.dir,frame:prev.frame,pose:prev.pose};
  if(!paused){if(m>.13)dir=direction(Math.atan2(dy,dx),dir);else if(targetX!==null&&targetY!==null&&Math.hypot(targetX-x,targetY-y)>1)dir=direction(Math.atan2(targetY-y,targetX-x),dir);}
  let walk=(prev?.walk||0)+m,frame=m>.13?1+Math.floor(walk/8)%2:0,pose={mode:frame?'walk':'idle',phase:frame?walk/(typeof key==='string'&&key.startsWith('pet:')?25:42):anim/2.05+(x+y)*.003};
  map.set(key,{x,y,dir,walk,frame,pose});return {dir,frame,pose};
 }
 function currentFacing(id='player'){return state.motion.get(id)?.dir??null;}
 function currentAnimation(id='player'){return state.motion.get(id)?.pose??null;}
 function hit(e,critical,dead=false,player=false){
  if(!ready()||!run)return;const col=player?'#fc8b7e':critical?'#ffe3a0':e.kind==='boss'?'#f3ac81':'#e2c5a0';
  for(let i=0;i<(critical?8:5);i++){let a=rand(0,Math.PI*2),v=rand(22,88);state.sparks.push({x:e.x,y:e.y-5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(.15,.4),color:col,s:int(1,3)});}
  if(dead){state.remnants.push({x:e.x,y:e.y,seed:hash2(Math.floor(e.x),Math.floor(e.y)),color:e.color||'#a2a098'});if(state.remnants.length>60)state.remnants.shift();}
  if(state.sparks.length>140)state.sparks.splice(0,state.sparks.length-140);
 }
 function shadow(e,size){ctx.save();ctx.translate(e.x,e.y+5);ctx.scale(1,.37);let g=ctx.createRadialGradient(0,0,0,0,0,size*.36);g.addColorStop(0,'#000c');g.addColorStop(.48,'#0008');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(-size*.36,-size*.36,size*.72,size*.72);ctx.restore();}
 function actorSize(e,player){return player?60:e.worldBoss?96:e.rare?68:e.kind==='boss'?82:e.r>=12?58:['rat','slime','toad','scarab','beetle','ooze'].includes(e.type)?36:50;}
 function mountActor(e,dir,frame,pose){
  const m=Realm.getMount(),i=m?.id==='elk'?enemyCount+16:enemyCount+24+({courser:0,ironback:1,moonveil:2}[m?.id]??0);
  const mountSize=90;if(!blit(ctx,'sprites','mount/'+(m?.id||'courser')+'/'+dir+'/'+frame,e.x-mountSize/2,e.y-mountSize*.85+3,mountSize,mountSize,pose))return false;
  // The riding pose layers the upper body at the saddle, rather than drawing standing feet on the horse.
  const rider=61,seat=e.y-(dir===2?50:dir===0?46:m?.id==='elk'?42:47),offset=dir===3?8:dir===1?-8:0;
  ctx.save();ctx.beginPath();ctx.rect(e.x-rider*.76,seat-rider*.64,rider*1.52,rider*.64);ctx.clip();
  blit(ctx,'sprites','hero/'+run.hero+'/'+dir+'/'+frame,e.x+offset-rider/2,seat-rider*.53,rider,rider,{mode:"idle",phase:pose.phase,priority:true});ctx.restore();return true;
 }
 function sprite(e,player){
  let {dir,frame,pose}=motion(e,player),size=actorSize(e,player),region=e.worldBiome??run.biome,
    key=(player?'hero/'+run.hero:e.worldBoss?'worldboss/'+region:e.rare?'rare/'+region:e.kind==='boss'&&!e.minorGuardian?'boss/'+region:'enemy/'+e.type)+'/'+dir+'/'+frame;
  const mounted=player&&typeof Realm!=='undefined'&&Realm.mounted();shadow(e,mounted?66:player?39:size);if(!player&&(e.worldBoss||e.rare)){ctx.strokeStyle=e.worldBoss?'#ef9b6c9a':'#92eed39a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+6,size*.38,size*.17,0,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;}
  if(!player&&e.minorGuardian){ctx.strokeStyle='#e6b76bb0';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(e.x,e.y+5,size*.34,size*.15,0,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;}
  if(!player&&e.elite){ctx.strokeStyle='#d7af6eaa';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(e.x,e.y+5,size*.30,size*.15,0,0,Math.PI*2);ctx.stroke();}
  if(player&&e.invul>0)ctx.globalAlpha=.78+.18*Math.sin(anim*45);
  if(!player&&e.flash>0)ctx.globalAlpha=.68;
  if(mounted){if(!mountActor(e,dir,frame,pose)){RealmVisual.mount(ctx,e,dir);blit(ctx,'sprites',key,e.x-size/2,e.y-size*.85-9,size,size,pose);}}else if(!blit(ctx,'sprites',key,e.x-size/2,e.y-size*.85,size,size,pose)&&e.specialId)RealmVisual.creature(ctx,e,dir,frame,size);
  ctx.globalAlpha=1;
  if(player&&run.hero==='wraith'&&!mounted){
   // Low-cost drifting soul embers remain visible during hover, independent of the walk cycle.
   ctx.save();let count=2+(e.souls||0);for(let i=0;i<count;i++){let t=anim*2.2+i*2.39996,a=t*.75,rr=11+(i%3)*3,yy=e.y-8-(t%1)*17;ctx.globalAlpha=.28+.30*Math.sin(t)**2;ctx.fillStyle='#a1fff0';ctx.beginPath();ctx.arc(e.x+Math.cos(a)*rr,yy+Math.sin(a)*3,i<2?1.2:1.6,0,Math.PI*2);ctx.fill();}ctx.restore();
  }
  if(player&&e.guard>0){ctx.strokeStyle='#f2d08fa8';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+3,21,13,0,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;}
  if(!player&&e.stun>0){for(let i=0;i<3;i++){let a=anim*4+i*2.1;rect(ctx,e.x+Math.cos(a)*8,e.y-size*.69+Math.sin(a)*3,2,2,'#f4d998');}}
 }
 function object(o){
  if(o.type==='relic-chest'){SpellFX.chest(ctx,o,anim);return;}
  if(o.used&&['gold','loot','ember','flask'].includes(o.type))return;
  if(run.mode!=='world'&&typeof RealmVisual!=='undefined'&&RealmVisual.dungeonObject(ctx,o))return;
  let name=o.type;
  if(['chest','treasury','crate','shrine','fountain'].includes(name)&&o.used)name+='-used';
  if(name==='stairs'&&floorReady())name='stairs-open';
  if(name==='trap'&&o.trigger>0)name='trap-hot';
  let size=['gold','flask','ember','loot'].includes(o.type)?32:o.type==='merchant'?46:44;
  if(o.type==='loot'){let c=D.rarities[o.item.rarity][1];ctx.globalAlpha=.5;radial(ctx,o.x,o.y,14+Math.sin(anim*5)*2,c,'#0000');ctx.globalAlpha=1;ctx.strokeStyle=c;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(o.x,o.y-6);ctx.lineTo(o.x,o.y-20-2*Math.sin(anim*3));ctx.stroke();if(o.item.rarity>1)rect(ctx,o.x-1,o.y-21,3,3,c);if(o.item.rarity>=3){ctx.globalAlpha=.36;radial(ctx,o.x,o.y-18,26,c,'#0000');ctx.globalAlpha=1;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x,o.y-5);ctx.lineTo(o.x,o.y-34);ctx.stroke();ctx.lineWidth=1;}}
  if(o.type==='exit'||o.type==='shrine'&&!o.used){ctx.globalAlpha=.24;radial(ctx,o.x,o.y,25,o.type==='exit'?'#9de8ba':'#cfa4ed','#0000');ctx.globalAlpha=1;}
  blit(ctx,'props',name,o.x-size/2,o.y-size*.6,size,size);
 }
 function visible(x,y){if(run?.mode==='world')return true;const tx=Math.floor(x/T),ty=Math.floor(y/T);return tx>=0&&ty>=0&&tx<W&&ty<H&&run.seen[ty*W+tx];}
 function telegraph(e){
  if(e.swing>0){ctx.strokeStyle='#ed9a71';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y+3,e.r+13,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;return;}if(!(e.telegraph>0))return;
  let pulse=.15+.12*Math.sin(anim*17);ctx.strokeStyle='#f1a577';ctx.fillStyle='rgba(198,86,56,'+pulse+')';ctx.lineWidth=1.5;ctx.beginPath();
  if(e.kind==='charge'){let a=e.chargeAngle,dx=Math.cos(a),dy=Math.sin(a),nx=-dy*7,ny=dx*7;ctx.moveTo(e.x+nx,e.y+ny);ctx.lineTo(e.x+100*dx+nx,e.y+100*dy+ny);ctx.lineTo(e.x+100*dx-nx,e.y+100*dy-ny);ctx.lineTo(e.x-nx,e.y-ny);ctx.closePath();}
  else ctx.arc(e.x,e.y,e.kind==='boss'?100:65,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.lineWidth=1;
 }
 function effect(f){SpellFX.effect(ctx,f,anim);}
 function projectile(q){SpellFX.projectile(ctx,q,anim);}
 function light(r,ox,oy){
  if(!state.light||state.light.width!==view.w||state.light.height!==view.h)state.light=create(view.w,view.h);
  let lc=state.light.getContext('2d'),p=r.player,bright=profile.settings.lighting==='clear';lc.globalCompositeOperation='source-over';lc.clearRect(0,0,view.w,view.h);
  lc.fillStyle=bright?'rgba(3,6,14,.19)':'rgba(4,8,15,.54)';lc.fillRect(0,0,view.w,view.h);lc.globalCompositeOperation='destination-out';
  radial(lc,p.x-ox,p.y-oy,bright?275:235,'rgba(0,0,0,1)','rgba(0,0,0,0)');
  for(let t of state.torches){if(!visible(t.x,t.y)||t.x<ox-105||t.x>ox+view.w+105||t.y<oy-105||t.y>oy+view.h+105)continue;let radius=105+7*Math.sin(anim*5+t.phase);radial(lc,t.x-ox,t.y-oy,radius,'rgba(0,0,0,.87)','rgba(0,0,0,0)');}
  for(let o of r.objects){if(o.used||!['exit','shrine','loot','relic-chest'].includes(o.type)||!visible(o.x,o.y)||o.x<ox-45||o.x>ox+view.w+45||o.y<oy-45||o.y>oy+view.h+45)continue;radial(lc,o.x-ox,o.y-oy,40,'rgba(0,0,0,.40)','rgba(0,0,0,0)');}
  lc.globalCompositeOperation='source-over';ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(state.light,0,0,view.w,view.h);ctx.restore();
  // Warm torch bloom on top of local darkness, capped to avoid overpowering item colors.
  for(let t of state.torches)if(visible(t.x,t.y)&&t.x>ox-80&&t.x<ox+view.w+80&&t.y>oy-80&&t.y<oy+view.h+80){ctx.globalAlpha=bright?.12:.27;radial(ctx,t.x-ox,t.y-oy,82,D.biomes[r.biome].accent,'#0000');ctx.globalAlpha=1;}
 }
 function draw(r){
  prepare(r);if(typeof ArtMotion!=='undefined')ArtMotion.beginFrame(anim);const p=r.player,{x:ox,y:oy}=viewOrigin();ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#090b11';ctx.fillRect(0,0,view.w,view.h);ctx.save();ctx.translate(-ox,-oy);const overworld=r.mode==='world'&&typeof World!=='undefined';if(overworld)World.ground(ctx,ox,oy,view.w,view.h);else dungeonGround(r,ox,oy);drawBossGround(r);
  const on=(x,y,pad=55)=>x>ox-pad&&x<ox+view.w+pad&&y>oy-pad&&y<oy+view.h+pad;
  // scenery, interactive objects, then depth-sorted mobile characters.
  for(let t of state.torches)if(on(t.x,t.y)&&visible(t.x,t.y)){let f=Math.floor(anim*9+t.phase)%3;ctx.globalAlpha=.22;radial(ctx,t.x,t.y,42,'#eeb15f','#0000');ctx.globalAlpha=1;if(!RealmVisual.dungeonProp(ctx,'torch',t.x,t.y,19,43,10))blit(ctx,'props','torch'+f,t.x-20,t.y-26,40,40);}
  for(let d of state.remnants)if(on(d.x,d.y)){oval(ctx,d.x,d.y+5,11,4,'#19141a9e');for(let i=0;i<3;i++)rect(ctx,d.x+((d.seed+i*17)%15)-7,d.y+((d.seed+i*11)%7),2,1,'#674d4c77');}
  const landscape=overworld?World.scenery(ox,oy,view.w,view.h):[],surfaceActors=[];
  if(overworld)for(let o of landscape)RealmVisual.shadowScenery(ctx,o);
  for(let o of r.objects)if(on(o.x,o.y)&&visible(o.x,o.y)){
   // Service NPCs, carts and tall landmark objects join the same depth ordering as all other actors.
   if(overworld&&['world-npc','world-cart','world-portal','world-landmark','world-camp'].includes(o.type)){surfaceActors.push({o,depth:o.y});continue;}
   if(overworld&&World.drawObject(ctx,o,blit))continue;object(o);
  }
  for(let m of r.mines)if(on(m.x,m.y))blit(ctx,'props','mine',m.x-19,m.y-23,38,38);
  let entities=r.enemies.filter(e=>e.hp>0&&on(e.x,e.y,90)&&visible(e.x,e.y)).map(e=>({e,player:false}));entities.push({e:p,player:true});entities.sort((a,b)=>a.e.y-b.e.y);
  if(r.sanctum){let z=r.sanctum;ctx.save();ctx.globalAlpha=.24+.08*Math.sin(anim*4);radial(ctx,z.x,z.y,105,'#a9eed1','#82bea000');ctx.globalAlpha=.7;ctx.strokeStyle='#bcebd1';ctx.lineWidth=2;ctx.beginPath();ctx.arc(z.x,z.y,103,0,Math.PI*2);ctx.stroke();for(let k=0;k<8;k++){let a=k*Math.PI/4;let x=z.x+Math.cos(a)*91,y=z.y+Math.sin(a)*91;ctx.fillStyle='#d7f6dc';ctx.fillRect(x-2,y-2,4,4);}ctx.restore();}
  for(let {e,player} of entities)if(!player)telegraph(e);
  if(r.pet!=='none'){let pet={x:r.petX||p.x,y:r.petY||p.y};if(on(pet.x,pet.y)){let {dir,frame,pose}=passiveFacing('pet:'+r.pet,pet.x,pet.y,p.x,p.y);shadow(pet,20);blit(ctx,'sprites','pet/'+r.pet+'/'+dir+'/'+frame,pet.x-14,pet.y-24,28,28,pose);}}
  for(let a of r.allies)if(on(a.x,a.y)){let {dir,frame,pose}=passiveFacing(a,a.x,a.y,p.x,p.y);ctx.globalAlpha=.77;blit(ctx,'sprites','enemy/wisp/'+dir+'/'+frame,a.x-14,a.y-24,28,28,pose);ctx.globalAlpha=1;}
  if(overworld){
   let oi=0,actors=[...entities.map(a=>({...a,depth:a.e.y})),...surfaceActors].sort((a,b)=>a.depth-b.depth);
   function drawLandscape(d){if(d.paintedPatch){let [l,t,r,b]=d.bounds;let obscures=entities.some(({e,player})=>{let size=actorSize(e,player);return e.y<d.depth&&e.y>=t&&e.y-size*.85<b&&e.x+size*.3>l&&e.x-size*.3<r;});ctx.save();ctx.globalAlpha=obscures?.38:1;World.drawScenery(ctx,d);ctx.restore();return;}let depth=RealmVisual.depthY(d),overhang=d.building?Math.max(d.size,158):d.size;let hiddenBy=Math.abs(d.x-p.x)<overhang*.46&&p.y<depth&&p.y>depth-overhang*1.14;ctx.globalAlpha=hiddenBy?.58:1;World.drawScenery(ctx,d);ctx.globalAlpha=1;}
   for(let a of actors){while(oi<landscape.length&&RealmVisual.depthY(landscape[oi])<=a.depth)drawLandscape(landscape[oi++]);if(a.o)World.drawObject(ctx,a.o,blit);else sprite(a.e,a.player);}
   while(oi<landscape.length)drawLandscape(landscape[oi++]);
  }else for(let {e,player} of entities)sprite(e,player);
  for(let q of r.projectiles)if(on(q.x,q.y))projectile(q);
  for(let f of r.fx)if(f.type!=='text'&&on(f.x,f.y,Math.min(200,(f.radius||80)+30)))effect(f);
  let delta=paused?0:clamp(anim-state.lastTime,0,.05);state.lastTime=anim;for(let s of state.sparks){s.life-=delta;s.x+=s.vx*delta;s.y+=s.vy*delta;ctx.globalAlpha=Math.min(1,s.life*5);rect(ctx,s.x,s.y,s.s,s.s,s.color);}state.sparks=state.sparks.filter(s=>s.life>0);ctx.globalAlpha=1;
  ctx.restore();if(overworld){let night=Math.max(0,Math.sin(r.time/95-1.6))*.12;if(night>0){ctx.fillStyle='rgba(13,20,40,'+night+')';ctx.fillRect(0,0,view.w,view.h);}let g=ctx.createRadialGradient(view.w/2,view.h/2,Math.min(view.w,view.h)*.26,view.w/2,view.h/2,Math.max(view.w,view.h)*.77);g.addColorStop(0,'#0000');g.addColorStop(1,'#10182332');ctx.fillStyle=g;ctx.fillRect(0,0,view.w,view.h);RealmVisual.atmosphere(ctx,r,ox,oy);}else light(r,ox,oy);
  // Hide undiscovered tiles after lighting so distant torches never reveal rooms.
  ctx.save();ctx.translate(-ox,-oy);let x0=Math.max(0,Math.floor(ox/T)-1),x1=Math.min(W-1,Math.ceil((ox+view.w)/T)),y0=Math.max(0,Math.floor(oy/T)-1),y1=Math.min(H-1,Math.ceil((oy+view.h)/T));
  if(!overworld)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let d=Math.hypot((x+.5)*T-p.x,(y+.5)*T-p.y);if(!r.seen[y*W+x])rect(ctx,x*T,y*T,T,T,'#090b11');else{if(d>235)rect(ctx,x*T,y*T,T,T,'#080b1245');const seen=(a,b)=>a>=0&&b>=0&&a<W&&b<H&&r.seen[b*W+a];const px=x*T,py=y*T;for(let [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])if(!seen(x+dx,y+dy)){let g=ctx.createLinearGradient(px+(dx>0?T:0),py+(dy>0?T:0),px+(dx>0?T-11:dx<0?11:0),py+(dy>0?T-11:dy<0?11:0));g.addColorStop(0,'#090b11');g.addColorStop(1,'#090b1100');ctx.fillStyle=g;ctx.fillRect(px+(dx>0?T-11:0),py+(dy>0?T-11:0),dx?11:T,dy?11:T);}}}
  for(let {e,player} of entities)if(!player&&(e.alert||e.kind==='boss'||e.elite)){let w=e.kind==='boss'?65:e.elite?32:23,y=e.y-actorSize(e,false)*.84-4;rect(ctx,e.x-w/2-1,y-1,w+2,6,'#0c0e14');rect(ctx,e.x-w/2,y,w,4,'#352b2f');rect(ctx,e.x-w/2,y,w*clamp(e.hp/e.maxhp,0,1),4,e.elite?'#e1af62':'#c45f63');if(e.kind==='boss'||e.elite){ctx.font='10px system-ui';ctx.textAlign='center';ctx.fillStyle='#f2d5a5';ctx.fillText((e.objectiveElite?'✦ ':'')+e.name,e.x,y-5);}}
  for(let f of r.fx)if(f.type==='text'&&visible(f.x,f.y)){ctx.globalAlpha=clamp(f.life/f.max,0,1);ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;let y=f.y-(1-f.life/f.max)*19;ctx.strokeStyle='#151018';ctx.strokeText(f.text,f.x,y);ctx.fillStyle=f.color;ctx.fillText(f.text,f.x,y);}ctx.globalAlpha=1;ctx.lineWidth=1;
  let near=r.objects.filter(o=>!o.used&&(['stairs','exit','chest','crate','shrine','merchant','treasury','relic-chest','fountain','loot','seal'].includes(o.type)||overworld&&o.type.startsWith('world-'))&&dist(o,p)<47).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(near){let labels={stairs:'Descend',exit:'Return to keep',chest:'Open chest',crate:'Open supply crate',shrine:'Use shrine',merchant:'Trade',treasury:'Open treasury','relic-chest':'Open Astral Reliquary',fountain:'Drink',loot:'Collect',seal:'Cleanse seal'};let label=(typeof matchMedia!=='undefined'&&matchMedia('(pointer: coarse)').matches?'✦ ':'[E] ')+(overworld&&World.promptLabel(near)||labels[near.type]);ctx.font='bold 11px system-ui';ctx.textAlign='center';let w=ctx.measureText(label).width+14;let x=near.x-w/2,y=near.y-35;rect(ctx,x,y,w,18,'#13171cec');rect(ctx,x,y,w,1,'#ad9266');ctx.fillStyle='#f0d6a4';ctx.fillText(label,near.x,y+12);}
  ctx.restore();if(!paused){const count=overworld?22:12;ctx.globalAlpha=overworld?.52:.38;for(let i=0;i<count;i++){let x=(hash2(i,61)*.37+anim*(overworld?4:2))%Math.max(1,view.w),y=(hash2(i,87)*.51+anim*(overworld?6:1.4))%Math.max(1,view.h);if(overworld&&r.biome===4){rect(ctx,x,y,2,2,'#eaf4f6');}else if(overworld){rect(ctx,x,y,1,2,r.biome===2?'#e6ae77':'#bcd1a0');}else if(visible(x+ox,y+oy)&&dist({x:x+ox,y:y+oy},p)<210)rect(ctx,x,y,1,1,'#c9ad83');}ctx.globalAlpha=1;}if(state.minimapTime<0||anim-state.minimapTime>=.12){drawMinimap();state.minimapTime=anim;}
 }
 return {ready,directionalReady,animationReady,draw,hit,reset,blit,direction,currentFacing,currentAnimation,actorSize,passiveFacing,faceAction};
})();

