'use strict';
// Cached atlas rendering and atmosphere. All original art bundled with the game.
const RealmVisual=(()=>{
 const imgs={},files={tiles:'realm-terrain.png',props:'realm-landscape.png',creatures:'realm-creatures.png',buildings:'landscape-buildings.webp',details:'landscape-details.webp',dungeon:'landscape-dungeon.webp'};function ensure(k){if(!imgs[k]&&files[k]&&typeof Image!=='undefined'){let i=new Image();i.src=(typeof ASHEN_EMBEDDED_ART!=="undefined"&&ASHEN_EMBEDDED_ART[files[k]])||files[k];imgs[k]=i;}return imgs[k];}ensure('tiles');ensure('props');ensure('buildings');ensure('details');ensure('dungeon');
 function ready(){return ['tiles','buildings','details','dungeon'].every(k=>imgs[k]?.complete&&imgs[k].naturalWidth>0);}
 function illustratedStatus(){let required=['tiles','buildings','details','dungeon'];return ready()?'ready':required.some(k=>imgs[k]?.complete&&!imgs[k].naturalWidth)?'error':'loading';}
 function draw(c,type,key,x,y,w,h=w){let im=ensure(type),idx=REALM_ART[type][key];if(!im||!im.complete||!im.naturalWidth||idx===undefined)return false;let cell=type==='tiles'?32:128,cols=type==='tiles'?16:8;c.drawImage(im,idx%cols*cell,Math.floor(idx/cols)*cell,cell,cell,Math.round(x),Math.round(y),Math.round(w),Math.round(h));return true;}
 function tile(c,b,k,v,x,y,w){return draw(c,'tiles',b+'/'+k+'/'+(v%4),x,y,w);}
 // Source coordinates describe tightly packed original art. No game-state geometry is changed.
 const sceneryArt={"buildings":{"cottage":[2,2,165,252],"inn":[258,2,252,232],"smithy":[514,2,242,252],"guildhall":[770,2,241,252],"bank":[1026,2,186,252],"farm":[1282,2,252,247],"cottage2":[2,258,252,248],"inn2":[258,258,252,218],"smithy2":[514,258,252,209],"guildhall2":[770,258,252,239],"bank2":[1026,258,252,210],"market":[1282,258,252,198],"tower":[2,514,220,252],"farm2":[258,514,252,197],"observatory":[514,514,224,252],"snowlodge":[770,514,252,212],"abbey":[1026,514,252,226],"fortress":[1282,514,252,217]},"props":{"oak":[2,2,188,169],"birch":[194,2,178,188],"pine":[386,2,155,188],"willow":[578,2,188,175],"rocks":[770,2,188,159],"shrub":[2,194,188,129],"goldshrub":[194,194,188,131],"garden":[386,194,188,122],"logs":[578,194,188,113],"fence":[770,194,188,87],"well":[2,386,174,188],"table":[194,386,188,140],"crates":[386,386,188,140],"lantern":[578,386,90,188],"cart":[770,386,188,144],"wall":[2,578,188,140],"arch":[194,578,188,166],"pillar":[386,578,132,188],"ornatechest":[578,578,188,145],"crystals":[770,578,188,154]},"dungeon":{"sarcophagus":[2,2,188,128],"altar":[194,2,188,169],"brazier":[386,2,164,188],"torch":[578,2,55,188],"bookshelf":[2,194,172,188],"weaponrack":[194,194,188,177],"chest":[386,194,188,142],"openchest":[578,194,185,188],"rubble":[2,386,188,131],"brokenpillar":[194,386,125,188],"stairs":[386,386,181,188],"pottery":[578,386,188,186]}};
 function painted(c,type,name,x,y,w,maxH=w,anchor=0){
  let group=type==='details'?'props':type,im=ensure(type),box=sceneryArt[group]?.[name];if(!box||!im?.complete||!im.naturalWidth)return false;
  let [sx,sy,sw,sh]=box,scale=Math.min(w/sw,maxH/sh),dw=sw*scale,dh=sh*scale;c.drawImage(im,sx,sy,sw,sh,Math.round(x-dw/2),Math.round(y+anchor-dh),Math.round(dw),Math.round(dh));return true;
 }
 const grassKinds=[0,7,8,9,11,12],hardKinds=[1,4,5,6,13,14];
 function edge(c,b,k,v,x,y,s,dx,dy,seed){
  c.save();c.beginPath();for(let i=0;i<s;i+=2){let l=2+Math.floor((Math.sin(i*.36+seed*23)+1)*2.9)+(i%7===0?1:0);if(dx)c.rect(x+(dx<0?0:s-l),y+i,l,2);else c.rect(x+i,y+(dy<0?0:s-l),2,l);}c.clip();c.globalAlpha=.87;tile(c,b,k,v,x,y,s);c.restore();
 }
 // Draw organic path edges, irregular shore shallows and rock edges into the cached tile chunks.
 // Join chunk edges at device-pixel boundaries, including fractional HiDPI zoom.
 function drawChunk(c,im,x,y,size){let m=c.getTransform?.();if(!m||m.b||m.c){c.drawImage(im,x,y);return;}let l=Math.round(m.a*x+m.e),t=Math.round(m.d*y+m.f),r=Math.round(m.a*(x+size)+m.e),b=Math.round(m.d*(y+size)+m.f);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(im,l,t,r-l,b-t);c.restore();}
 function materialAt(g,x,y){let k=g.terrain[y*WW+x];if(k!==4)return k;let around=[];for(let [ox,oy] of [[-1,0],[1,0],[0,-1],[0,1]]){let xx=x+ox,yy=y+oy;if(xx>=0&&yy>=0&&xx<WW&&yy<WH)around.push(g.terrain[yy*WW+xx]);}return around.some(n=>n===4||n===14)?k:around.includes(1)||around.includes(5)?1:around.find(n=>grassKinds.includes(n))??1;}
 function surfaceTile(c,g,x,y,dx,dy,s){
  const i=y*WW+x,b=g.biome[i],k=materialAt(g,x,y),hash=((Math.imul(x+47,137)^Math.imul(y+59,193))>>>0),v=hash%4;if(!tile(c,b,g.kind[k],v,dx,dy,s))return false;
  function strip(ox,oy,width,offset,col){c.fillStyle=col;if(ox)c.fillRect(dx+(ox<0?offset:s-width-offset),dy,width,s);else c.fillRect(dx,dy+(oy<0?offset:s-width-offset),s,width);}
  for(let [ox,oy] of [[-1,0],[1,0],[0,-1],[0,1]]){let xx=x+ox,yy=y+oy;if(xx<0||yy<0||xx>=WW||yy>=WH)continue;let j=yy*WW+xx,n=materialAt(g,xx,yy),nb=g.biome[j];if(n===k&&b===nb)continue;
   let seed=(hash%997)/997;
   if(k===2&&n!==2&&n!==5){strip(ox,oy,4,0,'#c1c4953a');strip(ox,oy,1,4,'#cce1cd45');}
   else if(k!==2&&n===2&&k!==5){strip(ox,oy,3,0,'#5a665638');strip(ox,oy,1,3,'#e4d3a448');}
   else if(hardKinds.includes(k)&&grassKinds.includes(n)&&k!==5)edge(c,nb,g.kind[n],v,dx,dy,s,ox,oy,seed);
   else if(grassKinds.includes(k)&&grassKinds.includes(n))edge(c,nb,g.kind[n],v,dx,dy,s,ox,oy,seed);
   else if(k===3&&n!==3)strip(ox,oy,2,0,'#373a3d66');
  }
  return true;
 }
 function prop(c,b,key,v,x,y,w){return draw(c,'props',b+'/'+key+'/'+v,x-w/2,y-w*.79,w)||draw(c,'props',b+'/'+key+'/0',x-w/2,y-w*.79,w);}
 function creature(c,e,dir,frame,size){return draw(c,'creatures',(e.worldBiome??run.biome)+'/'+(e.rare?'rare':'boss')+'/'+dir+'/'+frame,e.x-size/2,e.y-size*.80,size);}
 function buildingKey(o){
  let b=o.variant,k=o.type,alt=((o.tx*31+o.ty*13)>>>0)%3===0;
  if(b===4&&['house','inn','hall'].includes(k))return 'snowlodge';
  if(b===3&&['hall','tower'].includes(k))return 'observatory';
  if(b===5&&k==='hall')return 'abbey';
  if(b===6&&['hall','tower','bank'].includes(k))return 'fortress';
  if(b===7&&['hall','tower'].includes(k))return 'bank2';
  if(b===1&&k==='house')return 'farm';
  if(b===2&&k==='house')return alt?'farm':'cottage2';
  return ({house:alt?'farm':'cottage',inn:b===0?'inn':'inn2',hall:b===0?'guildhall':'guildhall2',bank:b===0?'bank':'bank2',forge:b===0?'smithy':'smithy2',market:'market',tower:'tower',tent:'market'})[k]||'cottage';
 }
 function scenery(c,o){
  const x=o.x,y=o.y,w=o.size;
  if(o.building){
   let name=buildingKey(o),wide=o.type==='hall'||o.type==='forge',ww=wide?174:o.type==='tower'?112:o.type==='market'?124:122;
   if(painted(c,'buildings',name,x,y,ww,wide?190:178,33))return true;
   return prop(c,o.variant,o.type,0,x,y,w);
  }
  let [bs,key,v]=o.name.split('/'),b=+bs,vn=+v||0,name=null,width=w,height=w,anchor=7;
  if(key==='tree'){name=b===4?'pine':b===1?'willow':b===3?['pine','birch','willow'][vn%3]:b===5?['oak','willow','oak'][vn%3]:b===2||b===6||b===7?'birch':['oak','birch','oak'][vn%3];width=w*1.07;height=w*1.22;anchor=9;}
  else if(key==='bush'){name=vn%2?'goldshrub':'shrub';width=w*.66;height=w*.64;}
  else if(key==='flower'){name='shrub';width=w*.40;height=w*.42;}
  else if(key==='grain'){name='garden';width=w*.65;height=w*.45;}
  else if(key==='rock'){name='rocks';width=w*.85;height=w*.68;}
  else if(key==='crystal'){name='crystals';width=w*.75;height=w*.82;}
  else if(key==='wall'){name='wall';width=w;height=w*.82;anchor=16;}
  else if(key==='arch'||key==='ruin'){name='arch';width=w;height=w*.95;}
  else if(key==='obelisk'){name='pillar';width=w*.55;height=w*.95;}
  else if(key==='well'){name='well';width=w*.78;height=w*.80;}
  else if(key==='crate'){name='crates';width=w*.81;height=w*.72;}
  else if(key==='lantern'){name='lantern';width=w*.65;height=w*1.18;}
  else if(key==='market'){return painted(c,'buildings','market',x,y,w,w*.82,15)||prop(c,b,key,vn,x,y,w);}
  else if(key==='fence'||key==='logs'||key==='garden'||key==='table'){name=key;width=w;height=w*.78;}
  if(name&&painted(c,'details',name,x,y,width,height,anchor))return true;
  return prop(c,b,key,vn,x,y,w);
 }
 function depthY(o){return o.y+(o.building?33:o.name?.includes('/wall/')?14:7);}
 // A consistent, crisp directional cast shadow under the roofs, foliage and furniture.
 function shadowScenery(c,o){if(!o.building&&!/\/(tree|rock|wall|well|table|crate|fence|market|logs)\//.test(o.name||''))return;
  c.save();c.globalAlpha=o.building?.22:.17;c.fillStyle='#33351d';
  let w=o.building?(o.type==='hall'||o.type==='forge'?150:100):o.size*.58,y=o.y+(o.building?27:5),x=o.x;
  c.beginPath();c.moveTo(x-w*.48,y-9);c.lineTo(x+w*.36,y-9);c.lineTo(x+w*.69,y+9);c.lineTo(x+w*.42,y+19);c.lineTo(x-w*.37,y+12);c.closePath();c.fill();c.restore();
 }
 function dungeonProp(c,name,x,y,w,maxH=w,anchor=5){return painted(c,'dungeon',name,x,y,w,maxH,anchor);}
 function dungeonObject(c,o){if(o.type==='treasury'&&!o.used)return painted(c,'details','ornatechest',o.x,o.y,54,43,9);if(o.type==='chest'||o.type==='treasury')return dungeonProp(c,o.used?'openchest':'chest',o.x,o.y,48,39,9);
  if(o.type==='crate'&&!o.used)return painted(c,'details','crates',o.x,o.y,44,37,8);
  if(o.type==='stairs'){let open=run.bossDead&&run.floorKills>=run.needed;if(dungeonProp(c,'stairs',o.x,o.y,57,66,11)){if(open){c.save();c.fillStyle='#ddc38f';c.beginPath();c.moveTo(o.x-5,o.y+5);c.lineTo(o.x+5,o.y+5);c.lineTo(o.x,o.y+11);c.closePath();c.fill();c.restore();}return true;}}
  if(o.type==='shrine'&&!o.used)return dungeonProp(c,'altar',o.x,o.y,55,44,10);
  return false;
 }
 function label(c,o,msg,col='#f8e1b5',dy=36){c.save();c.font='bold 10px system-ui';c.textAlign='center';let w=c.measureText(msg).width+8;c.fillStyle='#151a21da';c.fillRect(o.x-w/2,o.y-dy-9,w,14);c.fillStyle=col;c.fillText(msg,o.x,o.y-dy+1);c.restore();}
 function glow(c,x,y,r,color,alpha=.45){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#0000');c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=1;}
 function object(c,o,art){
  if(!['world-resource','world-secret','world-boss','world-rare','world-cart','world-event'].includes(o.type))return false;
  let b=o.biome,p=run.player,close=dist(o,p)<140,ready=Realm.ready(o);
  if(o.type==='world-resource'){if(!ready)c.globalAlpha=.32;prop(c,b,{mining:'ore',herbalism:'herb',fishing:'fish'}[o.profession],0,o.x,o.y,58);c.globalAlpha=1;if(ready&&close)label(c,o,o.name,'#c9e3bd',25);return true;}
  if(o.type==='world-secret'){if(!profile.realm.secrets.includes(o.id)&&!close)return true;if(!painted(c,'details','arch',o.x,o.y,92,104,12))prop(c,b,'arch',0,o.x,o.y,86);glow(c,o.x,o.y-16,24,'#d6c2ff',.3);if(close)label(c,o,profile.realm.secrets.includes(o.id)?'Explored site':'Hidden site','#e1cbf5',45);return true;}
  if(o.type==='world-cart'){if(!painted(c,'details','cart',o.x,o.y,91,75,9))prop(c,b,'wagon',0,o.x,o.y,82);let {dir,frame,pose}=Art.passiveFacing(o.id,o.x,o.y);art(c,'sprites','hero/ranger/'+dir+'/'+frame,o.x-36,o.y-32,40,40,pose);if(close)label(c,o,o.name,'#f5d48c',45);return true;}
  if(o.type==='world-event'){prop(c,b,'banner',0,o.x,o.y,68);if(close)label(c,o,ready?o.name:'Incident resolved','#ead49b',45);return true;}
  if(o.type==='world-boss'||o.type==='world-rare'){c.strokeStyle=o.type==='world-boss'?'#d79b7788':'#83d5cf77';c.lineWidth=1.5;c.beginPath();c.ellipse(o.x,o.y+2,o.type==='world-boss'?32:15,o.type==='world-boss'?17:9,0,0,Math.PI*2);c.stroke();if(close&&ready)label(c,o,o.type==='world-boss'?'World boss lair':'Rare tracks',o.type==='world-boss'?'#ffb594':'#b2e8de',18);return true;}
  return false;
 }
 function mount(c,e,dir){let m=Realm.getMount();if(!m)return;let color=m.color,x=e.x,y=e.y+4;c.save();c.translate(x,y);if(dir===3)c.scale(-1,1);let side=dir===1||dir===3,step=Math.sin(anim*14)*3;function shape(points,fill,stroke='#293034'){c.fillStyle=fill;c.strokeStyle=stroke;c.lineWidth=1;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.stroke();}
  c.fillStyle='#10171b88';c.beginPath();c.ellipse(1,9,26,9,0,0,Math.PI*2);c.fill();
  if(side){shape([[-24,-3],[-21,-14],[3,-16],[13,-11],[19,-24],[29,-24],[32,-16],[26,-11],[19,-13],[12,0],[8,7],[-18,7]],color);shape([[-16,3],[-10,4],[-11,17+step],[-17,17+step]],color);shape([[3,3],[9,4],[10,16-step],[4,16-step]],color);shape([[-24,-6],[-32,-13],[-35,-3],[-28,6]],'#5e5143');shape([[-10,-18],[7,-18],[9,-5],[-11,-5]],'#74543e');c.fillStyle='#252b33';c.fillRect(26,-20,3,2);if(m.id==='elk'){c.strokeStyle='#e7d9b3';c.lineWidth=2;c.beginPath();c.moveTo(23,-24);c.lineTo(18,-36);c.lineTo(11,-40);c.moveTo(18,-35);c.lineTo(23,-42);c.stroke();}}
  else{shape([[-14,1],[-14,-17],[-9,-26],[10,-26],[14,-17],[14,1],[10,12],[-10,12]],color);shape([[-10,5],[-5,5],[-5,18+step],[-10,18+step]],color);shape([[5,5],[10,5],[10,18-step],[5,18-step]],color);shape([[-10,-19],[10,-19],[9,-8],[-9,-8]],'#77523c');if(m.id==='elk'){c.strokeStyle='#f0e0bd';c.lineWidth=2;c.beginPath();c.moveTo(-8,-26);c.lineTo(-19,-34);c.lineTo(-21,-42);c.moveTo(8,-26);c.lineTo(19,-34);c.lineTo(21,-42);c.stroke();}}c.restore();
 }
 function atmosphere(c,r,ox,oy){if(r.mode!=='world')return;let b=r.biome,w=view.w,h=view.h,phase=(Math.sin(r.time/100-1.2)+1)/2;
  let tint=['#e9bd7206','#729e910e','#ffa25c0b','#8b96ef12','#b0d4ef0c','#86c27508','#a67db512','#b2a4ff12'][b];c.fillStyle=tint;c.fillRect(0,0,w,h);
  if(phase>.55){c.fillStyle='rgba(20,24,63,'+((phase-.55)*.19)+')';c.fillRect(0,0,w,h);}
  // Broad mist shafts: screen-space atmosphere, no large additional canvas.
  for(let i=0;i<3;i++){let x=((i*297+anim*8)%Math.max(1,w+160))-80,y=(i*139+37)%Math.max(h,1),rr=130+i*30;glow(c,x,y,rr,b===1?'#8acbb088':b===4?'#e7f4ff77':b===2?'#ffc17655':'#a9beac55',.055);}
  // Animated local shoreline glints and warm lanterns are viewport-bounded.
  let g=World.build(),tx0=Math.max(0,Math.floor(ox/T)),ty0=Math.max(0,Math.floor(oy/T)),tx1=Math.min(WW-1,Math.ceil((ox+w)/T)),ty1=Math.min(WH-1,Math.ceil((oy+h)/T));
  for(let y=ty0;y<=ty1;y++)for(let x=tx0;x<=tx1;x++){let k=g.terrain[y*WW+x];if(k!==2&&k!==10&&k!==11)continue;let z=(Math.imul(x+11,73)^Math.imul(y+19,131))>>>0;if(z%5!==0)continue;let a=.15+.12*Math.sin(anim*2+z),xx=x*T-ox+5+(z%17),yy=y*T-oy+(z%24);c.fillStyle=k===10?'rgba(255,189,92,'+a+')':'rgba(195,232,245,'+a+')';c.fillRect(xx,yy,5+Math.floor(3*Math.sin(anim+z)),1);}
  let count=b===4?48:b===1?16:b===2||b===6?24:22;for(let i=0;i<count;i++){let x=((i*137.13+anim*(b===4?11:3.5))%Math.max(w,1)),y=((i*73.61+anim*(b===4?19:b===2?-4:5))%Math.max(h,1)+h)%Math.max(h,1);c.globalAlpha=.2+.3*(.5+.5*Math.sin(i+anim*1.1));c.fillStyle=b===4?'#e6f4ff':b===2||b===6?'#f8b374':b===3||b===7?'#dfc8fd':'#e6d990';c.fillRect(x,y,b===4?2:1,b===4?2:1);}c.globalAlpha=1;
 }
 function dungeonDetails(c,r,bounds){
  const b=r.biome,accent=D.biomes[b].accent;
  for(let q of r.rooms||[]){
   if(bounds&&(q.x*T>bounds.x+bounds.w+90||(q.x+q.w)*T<bounds.x-90||q.y*T>bounds.y+bounds.h+150||(q.y+q.h)*T<bounds.y-90))continue;
   const x=(q.cx+.5)*T,y=(q.cy+.5)*T,theme=q.theme||'hall',w=q.w*T,h=q.h*T,rr=Math.min(w,h)*.25;
   c.save();c.strokeStyle='#4f4d4770';c.lineWidth=1;
   // Engraved double perimeter along a chamber's floor, leaving openings unobstructed.
   if(q.w>=6&&q.h>=5){c.strokeRect(q.x*T+T+4,q.y*T+T+4,(q.w-2)*T-8,(q.h-2)*T-8);c.strokeStyle='#b0a38b33';c.strokeRect(q.x*T+T+7,q.y*T+T+7,(q.w-2)*T-14,(q.h-2)*T-14);}
   if(['sanctum','reliquary'].includes(theme)){
    c.globalAlpha=.20;c.fillStyle=accent;c.beginPath();c.arc(x,y,rr*.82,0,Math.PI*2);c.fill();c.globalAlpha=.55;c.strokeStyle=accent;c.lineWidth=2;c.beginPath();c.arc(x,y,rr*.86,0,Math.PI*2);c.stroke();c.beginPath();c.arc(x,y,rr*.72,0,Math.PI*2);c.stroke();
    for(let k=0;k<8;k++){let a=k*Math.PI/4;c.beginPath();c.moveTo(x+Math.cos(a)*rr*.70,y+Math.sin(a)*rr*.70);c.lineTo(x+Math.cos(a)*rr*.89,y+Math.sin(a)*rr*.89);c.stroke();}
   }else if(theme==='cistern'){
    c.globalAlpha=.78;c.fillStyle=['#365c64','#3d6259','#536d6b','#426681','#4c7f94','#426c60','#544c60','#514d76'][b];let rw=Math.min(w-80,82),rh=Math.min(h-80,58);if(rw>10&&rh>10){c.fillRect(x-rw/2,y-rh/2,rw,rh);c.strokeStyle='#aaa18c';c.lineWidth=4;c.strokeRect(x-rw/2,y-rh/2,rw,rh);c.strokeStyle='#b6d1cd77';c.lineWidth=1;for(let j=0;j<3;j++){c.beginPath();c.moveTo(x-rw/2+7+j*7,y-rh/2+7+j*9);c.lineTo(x+rw/3-j*5,y-rh/2+7+j*9);c.stroke();}}
   }else if(theme==='hall'||theme==='barracks'){
    // Small worn carpet panels, not a heavy texture applied across all rooms.
    if(q.w>=7&&q.h>=6){c.globalAlpha=.65;c.fillStyle=theme==='barracks'?'#6b3837':'#665445';let rw=Math.min(70,w-100),rh=Math.min(94,h-100);c.fillRect(x-rw/2,y-rh/2,rw,rh);c.strokeStyle='#b39a68';c.lineWidth=2;c.strokeRect(x-rw/2+3,y-rh/2+3,rw-6,rh-6);c.strokeStyle='#92734f';c.strokeRect(x-rw/2+7,y-rh/2+7,rw-14,rh-14);}
   }
   c.restore();
   const type=theme==='library'?'bookshelf':theme==='armory'||theme==='barracks'?'weaponrack':theme==='crypt'?'sarcophagus':theme==='sanctum'||theme==='reliquary'?'altar':theme==='cistern'?'pottery':'brokenpillar';
   for(let xx of [q.x+1,q.x+q.w-2]){
    let yy=q.y,px=(xx+.5)*T,py=(yy+.5)*T;
    if(xx<1||yy<1||xx>=W-1||yy>=H-1||!r.map[yy*W+xx]||r.map[(yy-1)*W+xx]||r.objects.some(o=>Math.hypot(o.x-px,o.y-py)<60))continue;
    dungeonProp(c,type,px,py,theme==='crypt'?55:50,59,10);
   }
   if(q.w>=7&&q.h>=5){let xx=q.x+q.w-2,yy=q.y+q.h-1,px=(xx+.5)*T,py=(yy+.5)*T;if(xx>0&&yy<H-1&&r.map[yy*W+xx]&&!r.map[(yy+1)*W+xx]&&!r.objects.some(o=>Math.hypot(o.x-px,o.y-py)<50))dungeonProp(c,'pottery',px,py,34,38,8);}
  }
 }
 let atlasCache=null,atlasSource=null;
 function atlasBitmap(g){
  if(atlasSource===g&&atlasCache)return atlasCache;
  const c=document.createElement('canvas');c.width=WW;c.height=WH;let m=c.getContext('2d');let img=m.createImageData(WW,WH),d=img.data;
  const colors=Array.from({length:8},(_,b)=>Array.from({length:15},(_,k)=>{let z=Realm.tileColor(b,k).slice(1);return [parseInt(z.slice(0,2),16),parseInt(z.slice(2,4),16),parseInt(z.slice(4,6),16)];}));
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){let i=y*WW+x,k=g.terrain[i],b=g.biome[i],rgb=colors[b][k],relief=(Math.sin(x*.048)+Math.cos(y*.062)+Math.sin((x-y)*.031))*4,noise=((Math.imul(x+31,73)^Math.imul(y+47,137))&7)-3;
   const edge=(x>0&&g.terrain[i-1]!==k||y>0&&g.terrain[i-WW]!==k);let height=Math.sin(x*.14+y*.10)*5+Math.cos(y*.19-x*.04)*4;let tint=k===1||k===5?24:k===2?height*.65:k===3?relief+noise+height*2+(edge?19:0):relief+noise+height-(edge?3:0);
   for(let j=0;j<3;j++)d[i*4+j]=clamp(rgb[j]+tint+(j===0?7:j===1?4:0),0,255);d[i*4+3]=255;
  }
  m.putImageData(img,0,0);
  // Cartographic woodland crowns and mountain ridge symbols, aligned to actual terrain.
  for(let y=5;y<WH-5;y+=7)for(let x=5;x<WW-5;x+=7){let i=y*WW+x,k=g.terrain[i],z=(Math.imul(x+11,73)^Math.imul(y+19,131))>>>0;if(k===3&&z%3!==0){m.strokeStyle='#e1d3b58e';m.lineWidth=.55;m.beginPath();m.moveTo(x-2,y+1);m.lineTo(x,y-2);m.lineTo(x+2,y+1);m.stroke();}else if(k===12&&z%3===0){m.fillStyle='#213e3355';m.beginPath();m.arc(x,y,1.4,0,Math.PI*2);m.fill();}}
  atlasSource=g;atlasCache=c;return c;
 }
 function cartography(c,g,sc){c.drawImage(atlasBitmap(g),0,0,WW*sc,WH*sc);}
 function mapOrnament(c,sc,g,regions){
  c.save();c.strokeStyle='#d6bd8655';c.lineWidth=1;c.strokeRect(2,2,WW*sc-4,WH*sc-4);c.strokeStyle='#211b20';c.strokeRect(0,0,WW*sc,WH*sc);
  // Small ridge and forest glyphs add topographical context without obscuring labels.
  for(let y=3;y<WH-3;y+=10)for(let x=3;x<WW-3;x+=10){let k=g.terrain[y*WW+x],xx=x*sc,yy=y*sc;if(k===3){c.strokeStyle='#d1c7b276';c.beginPath();c.moveTo(xx-4,yy+2);c.lineTo(xx,yy-4);c.lineTo(xx+4,yy+2);c.stroke();}else if(k===12){c.fillStyle='#263f3055';c.beginPath();c.moveTo(xx,yy-3);c.lineTo(xx+3,yy+3);c.lineTo(xx-3,yy+3);c.closePath();c.fill();}}
  c.fillStyle='#1d2025dd';c.fillRect(8,8,66,27);c.fillStyle='#eed5a0';c.font='bold 9px system-ui';c.textAlign='center';c.fillText('EMBERREACH',41,19);c.font='8px system-ui';c.fillText('N ↑',41,30);c.restore();
 }
 return {ready,illustratedStatus,tile,edge,surfaceTile,drawChunk,prop,painted,scenery,shadowScenery,depthY,creature,object,mount,atmosphere,dungeonDetails,dungeonProp,dungeonObject,atlasBitmap,cartography,mapOrnament};
})();
