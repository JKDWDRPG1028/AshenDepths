'use strict';
// Original, continuous painted districts. The paths and occluders use the coordinates
// of the illustration, rather than drawing a new map out of repeated tiles.
const PaintedRealm=(()=>{
 const definitions=[];
 function undergroundDefinitions(towns){
 const ordered=[...towns].sort((a,b)=>a.biome-b.biome|| (a.id==='hearth'?-1:b.id==='hearth'?1:0));
 const names=['Hollow Reach','Luminous Wilds','Ember Depths','Obsidian Kingdoms','Frost Below','Fungal Abyss','Whispering Deep','Lightless Realm'];
 ordered.forEach((t,i)=>{let x=44+(i%8)*88,y=32+Math.floor(i/8)*110;t.x=x;t.y=y;t.rx=12;t.ry=10;t.name=t.id==='hearth'?'Hearthguard Below':t.name+' Outpost';t.detail='A sheltered underground refuge in '+names[t.biome]+'.';
 for(let j=0;j<2;j++){let id=j?'cave-'+t.id:t.id;definitions.push({id,name:j?names[t.biome]+' · '+(i+1):t.name,site:j?[x,y+50]:undefined,biome:t.biome,w:2560,h:1536,tw:80,th:48,anchor:[40,24],file:'cavern-'+(t.biome%6)+'.webp',arrival:[1280,768],paths:[[42,[[1280,0],[768,220],[768,510],[768,800],[768,1024]]],[42,[[0,768],[280,510],[768,510],[1250,510],[1536,510]]]],yards:[[[430,350],[600,285],[900,285],[1100,390],[1100,650],[900,745],[600,745],[430,650]]],blocks:[],water:[],bridge:[],services:{quest:[680,440],inn:[850,440],shop:[680,590],bank:[850,590]},occluders:[]});}
 });
 for(let i=0;i<ordered.length;i++){let a=ordered[i].id;links.push([a,[1280,1535],'cave-'+a,[1280,0]]);if(i+1<ordered.length)links.push(['cave-'+a,[2559,768],ordered[i+1].id,[0,768]]);if(i%4===0&&i+2<ordered.length)links.push(['cave-'+a,[1280,1535],'cave-'+ordered[i+2].id,[0,768],true]);}
 const start=ordered.find(t=>t.id==='hearth');const others=ordered.filter(t=>t.id!==start?.id);if(start&&others.length>=3){const ports=[[1280,0],[2559,768],[0,768],[1280,1535]];for(let i=0;i<3;i++){let id='cave-'+others[i].id;let free=ports.find(p=>!links.some(([a,ap,b,bp])=>(a===id&&Math.hypot(ap[0]-p[0],ap[1]-p[1])<4)||(b===id&&Math.hypot(bp[0]-p[0],bp[1]-p[1])<4)));if(free)links.push([start.id,ports[i],id,free]);}}

 }
 // Reserve distinct edge ports for every route; ordinary routes take precedence.
 function normalizePorts(){const used=new Map(),ports=[[1280,0],[2559,768],[1280,1535],[0,768]];for(let l of [...links].sort((a,b)=>Number(!!a[4])-Number(!!b[4])))for(let i of [0,2]){let id=l[i],p=l[i+1],u=used.get(id)||[];let same=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<4;if(u.some(q=>same(q,p))){p=ports.find(q=>!u.some(v=>same(v,q)));if(!p)throw Error('No free cavern port: '+id);l[i+1]=p;}u.push(p);used.set(id,u);}}
 function generate(d,index){
 let seed=(index+1)*9277;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const center=[1280,768], type=index%8, names=['Labyrinth','Flooded hollows','Fungal grove','Lost mine','Crystal hollows','Abyssal crossing','Creature nest','Buried ruins'];
 d.archetype=names[type];d.paths=[];d.yards=[];d.file='delve-'+index+'.webp';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), nodes=[center], count=[22,10,13,19,15,9,24,12][type];
 for(let i=1;i<count;i++){let p;for(let k=0;k<90;k++){p=[160+rand()*2240,145+rand()*1246];if(nodes.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])> (type===6?155:220)))break;}nodes.push(p);}
 const tunnel=(a,b,r)=>{let dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,n=Math.max(4,Math.ceil(len/55)),phase=rand()*6.28,amp=Math.min(160,len*.26)*(0.55+rand()*.65),pts=[a];for(let k=1;k<n;k++){let t=k/n,off=Math.sin(t*Math.PI)*(Math.sin(t*6.28+phase)*amp+Math.sin(t*12.56+phase)*amp*.22);pts.push([clamp(a[0]+dx*t-dy/len*off,65,2495),clamp(a[1]+dy*t+dx/len*off,65,1471)]);}pts.push(b);for(let k=1;k<pts.length;k++){let t=k/pts.length;d.paths.push([r*(.85+.25*Math.sin(t*8+phase)+.18*rand()),[pts[k-1],pts[k]]]);}};
 const chamber=(p,r,ratio)=>{let poly=[],phase=rand()*6.28,rot=rand()*6.28;for(let k=0;k<48;k++){let a=k*Math.PI/24,q=r*(.83+.18*Math.sin(a*3+phase)+.12*Math.sin(a*5-phase)+.06*Math.sin(a*11+phase));let x=Math.cos(a)*q,y=Math.sin(a)*q*ratio;poly.push([clamp(p[0]+x*Math.cos(rot)-y*Math.sin(rot),48,2512),clamp(p[1]+x*Math.sin(rot)+y*Math.cos(rot),48,1488)]);}d.yards.push(poly);};
 nodes.forEach((p,i)=>{let r=i===0?(d.site?190:260):[45,125,100,65,85,75,55,115][type]+rand()*[90,220,180,100,150,100,95,170][type];if(i===0||rand()>(type===0?.35:.12))chamber(p,r,.55+rand()*.65);});
 let edges=[];for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++)edges.push([i,j,Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1])*(.8+rand()*.4)]);edges.sort((a,b)=>a[2]-b[2]);let parent=nodes.map((_,i)=>i),root=i=>parent[i]===i?i:root(parent[i]);let spare=[];for(let [a,b,len] of edges){if(root(a)!==root(b)){parent[root(a)]=root(b);tunnel(nodes[a],nodes[b],48+rand()*22);}else if(len<650)spare.push([a,b]);}for(let [a,b] of spare.filter(()=>rand()<.35).slice(0,[8,3,5,4,6,2,7,4][type]))tunnel(nodes[a],nodes[b],45+rand()*15);
 for(let [a,b] of [[[1280,0],[1280,145]],[[1280,1536],[1280,1390]],[[0,768],[145,768]],[[2560,768],[2415,768]]]){if(!links.some(l=>[0,2].some(i=>l[i]===d.id&&Math.hypot(l[i+1][0]-a[0],l[i+1][1]-a[1])<4)))continue;d.paths.push([65,[a,b]]);let c=nodes.reduce((best,p)=>Math.hypot(p[0]-b[0],p[1]-b[1])<Math.hypot(best[0]-b[0],best[1]-b[1])?p:best,center);tunnel(b,c,65);}
 d.services={quest:[1190,700],inn:[1370,700],shop:[1190,850],bank:[1370,850]};
 }
 const scenes=[],images={};let configured=false;
 const inPoly=(x,y,p)=>{if(!p?.length)return false;let inside=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;};
 function distSeg(x,y,a,b){let u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,y-a[1]-v*t);}
 const spatial=new WeakMap();
 function onPaths(d,x,y,extra=0){if(extra)return d.paths.some(([r,pts])=>pts.slice(1).some((b,i)=>distSeg(x,y,pts[i],b)<=r+extra));let bins=spatial.get(d);if(!bins){bins=new Map();for(let [r,pts] of d.paths)for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i];for(let j=Math.floor((Math.min(a[1],b[1])-r)/128);j<=Math.floor((Math.max(a[1],b[1])+r)/128);j++)for(let k=Math.floor((Math.min(a[0],b[0])-r)/128);k<=Math.floor((Math.max(a[0],b[0])+r)/128);k++){let key=k+','+j;if(!bins.has(key))bins.set(key,[]);bins.get(key).push([r,a,b]);}}spatial.set(d,bins);}return (bins.get(Math.floor(x/128)+','+Math.floor(y/128))||[]).some(([r,a,b])=>distSeg(x,y,a,b)<=r);}

 function open(s,x,y){let d=s.d;if(inPoly(x,y,d.bridge))return true;if(d.blocks.some(p=>inPoly(x,y,p)))return false;return onPaths(d,x,y)||d.yards.some(p=>inPoly(x,y,p));}
 function config(towns){if(configured)return;configured=true;undergroundDefinitions(towns);normalizePorts();definitions.forEach(generate);for(let d of definitions){let t=d.site?{id:d.id,x:d.site[0],y:d.site[1],biome:d.biome,wilderness:true}:towns.find(o=>o.id===d.id);if(!t)continue;let left=(t.x-d.anchor[0])*T,top=(t.y-d.anchor[1])*T,w=d.tw*T,h=d.th*T,sx=w/d.w,sy=h/d.h;let s={d,t,left,top,w,h,sx,sy};s.patches=d.occluders.map((o,i)=>{let xs=o.poly.map(p=>p[0]),ys=o.poly.map(p=>p[1]);return {paintedPatch:true,scene:s,patch:o,id:'paint-'+d.id+'-'+i,x:left+(Math.min(...xs)+Math.max(...xs))*.5*sx,y:top+o.depth*sy,depth:top+o.depth*sy,size:Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))*Math.max(sx,sy),bounds:[left+Math.min(...xs)*sx,top+Math.min(...ys)*sy,left+Math.max(...xs)*sx,top+Math.max(...ys)*sy]};});scenes.push(s);}}
 function image(s){let im=images[s.d.id];if(!im&&typeof Image!=='undefined'){im=new Image();im.src=(typeof ASHEN_EMBEDDED_ART!=='undefined'&&ASHEN_EMBEDDED_ART[s.d.file])||s.d.file;images[s.d.id]=im;}return im;}
 // Stream decoded illustrations around the viewport, with hysteresis to avoid edge thrashing.
 const PRELOAD=640, RETAIN=1100;
 let wanted=new Set();
 function stream(x,y,w,h){
  let active=typeof run!=="undefined"&&run?.mode==="world"?at(run.player.x,run.player.y):null;
  wanted=new Set(active?[active.d.id,...(gateCache||(gateCache=gates())).filter(g=>g.from===active&&(!g.secret||Math.hypot(g.trigger.x-run.player.x,g.trigger.y-run.player.y)<220)).map(g=>g.to.d.id)]:scenes.filter(s=>overlap(s,x-PRELOAD,y-PRELOAD,w+2*PRELOAD,h+2*PRELOAD)).map(s=>s.d.id));
  for(let s of scenes){let id=s.d.id;if(wanted.has(id))image(s);else if(images[id]&&(active||!overlap(s,x-RETAIN,y-RETAIN,w+2*RETAIN,h+2*RETAIN))){delete images[id];dropFeather(id);}}
 }
 function ready(){return status()==='ready';}
 function status(){let active=[...wanted].map(id=>images[id]);return active.some(im=>im?.complete&&!im.naturalWidth)?'error':active.every(im=>im?.complete&&im.naturalWidth>0)?'ready':'loading';}
 function streamingStats(){return {resident:Object.keys(images),wanted:[...wanted],feathers:[...transitions.keys()]};}
 function at(x,y){return scenes.find(s=>x>=s.left&&y>=s.top&&x<s.left+s.w&&y<s.top+s.h)||null;}
 function xy(s,x,y){return [(x-s.left)/s.sx,(y-s.top)/s.sy];}
 function openAt(x,y){let s=at(x,y);if(!s)return false;let [u,v]=xy(s,x,y);return open(s,u,v);}
 function townAt(x,y){let s=at(x,y);return s&&!s.t.wilderness&&openAt(x,y)?s.t:null;}
 function keepScenery(o){let s=at(o.x,o.y);if(!s)return true;return false;}
 function overlap(s,x,y,w,h){return x<s.left+s.w&&x+w>s.left&&y<s.top+s.h&&y+h>s.top;}
 function covers(x,y,w,h){return scenes.some(s=>{let im=images[s.d.id],m=155*Math.max(s.sx,s.sy);return im?.complete&&im.naturalWidth&&x>=s.left+m&&y>=s.top+m&&x+w<=s.left+s.w-m&&y+h<=s.top+s.h-m;});}
 function patches(x,y,w,h){return scenes.filter(s=>overlap(s,x,y,w,h)&&images[s.d.id]?.complete&&images[s.d.id].naturalWidth).flatMap(s=>s.patches.filter(o=>{let [a,b,c,d]=o.bounds;return a<x+w&&c>x&&b<y+h&&d>y;}));}
 function nearest(s,x,y){if(!s.walkCenters){s.walkCenters=[];for(let j=0;j<s.d.th;j++)for(let i=0;i<s.d.tw;i++){let u=(i+.5)*T,v=(j+.5)*T;if([[-8,-8],[8,-8],[-8,8],[8,8]].every(([dx,dy])=>open(s,u+dx,v+dy)))s.walkCenters.push({x:s.left+u,y:s.top+v});}}let best=null,score=Infinity;for(let p of s.walkCenters){let z=(p.x-x)**2+(p.y-y)**2;if(z<score){score=z;best=p;}}return best&&{...best};}
 function arrival(t){let s=scenes.find(s=>s.t.id===t.id);if(!s||!s.d.arrival)return null;let [u,v]=s.d.arrival;return nearest(s,s.left+u*s.sx,s.top+v*s.sy);}
 function relocate(x,y){let s=at(x,y);return s?nearest(s,x,y):null;}
 function apply(g,towns,connect){config(towns);const {map,terrain,biome,scenery,buildings,npcs,objects,roadMask}=g;
  const originalRoad=roadMask?.slice(), exits=new Set(), cutEnds=new Set();
  for(let s of scenes){let d=s.d,x0=s.left/T,y0=s.top/T;
   // The older surface map is retained outside the hand-painted area. Each visible
   // road, river and bridge uses the geometry of that area for collision and minimap.
   for(let y=y0;y<y0+d.th;y++)for(let x=x0;x<x0+d.tw;x++){let u=((x+.5)*T-s.left)/s.sx,v=((y+.5)*T-s.top)/s.sy,i=y*WW+x,walk=open(s,u,v);map[i]=walk?1:0;terrain[i]=inPoly(u,v,d.bridge)?5:walk?1:inPoly(u,v,d.water)?2:12;biome[i]=s.t.biome;}
   // Keep the exterior connected at every edge where the real painted trail leaves the art.
   const edge=[];
   for(let y=y0;y<y0+d.th;y++)for(let x=x0;x<x0+d.tw;x++){if(x!==x0&&x!==x0+d.tw-1&&y!==y0&&y!==y0+d.th-1)continue;if(!map[y*WW+x])continue;let ox=x===x0?-1:x===x0+d.tw-1?1:0,oy=y===y0?-1:y===y0+d.th-1?1:0;edge.push({x,y,ox,oy});}
   for(let e of edge){let x=e.x+e.ox,y=e.y+e.oy;if(!at((x+.5)*T,(y+.5)*T))exits.add(y*WW+x);}
   if(originalRoad)for(let y=y0;y<y0+d.th;y++)for(let x=x0;x<x0+d.tw;x++)for(let [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){let a=x+dx,b=y+dy,j=b*WW+a;if(originalRoad[j]&&!at((a+.5)*T,(b+.5)*T))cutEnds.add(j);}
   // All service NPCs keep their original identities and functions, but stand on
   // appropriate walkable forecourts in the painting.
   for(let o of npcs)if(o.town===s.t.id){let p=d.services[o.role];if(!p)continue;let dest=nearest(s,s.left+p[0]*s.sx,s.top+p[1]*s.sy);if(dest)Object.assign(o,dest);}
   for(let o of objects){if(at(o.x,o.y)!==s||openAt(o.x,o.y))continue;let p=nearest(s,o.x,o.y);if(p){Object.assign(o,p);if(o.tx!=null){o.tx=Math.floor(p.x/T);o.ty=Math.floor(p.y/T);}}}
  }
  // Route actual painted exits to the regional road network, not arbitrary four-tile stubs.
  const outside=j=>j>=0&&j<WW*WH&&!at((j%WW+.5)*T,(Math.floor(j/WW)+.5)*T);
  const neighbors=j=>[j%WW?j-1:-1,j%WW<WW-1?j+1:-1,j-WW,j+WW];
  const allowed=j=>outside(j)&&(map[j]||originalRoad?.[j])&&![2,3,10].includes(terrain[j]);
  const linked=new Set();
  function connectRoad(start,target){let q=[start],prev=new Map([[start,-1]]),end=-1;for(let k=0;k<q.length&&k<30000;k++){let j=q[k];if(target(j)){end=j;break;}for(let n of neighbors(j))if(allowed(n)&&!prev.has(n)){prev.set(n,j);q.push(n);}}if(end<0)return false;for(let j=end;j!==-1;j=prev.get(j)){linked.add(j);for(let n of [j,...neighbors(j)])if(outside(n)&&(n===j||allowed(n))){map[n]=1;terrain[n]=terrain[n]===5?5:1;if(roadMask)roadMask[n]=1;}}return true;}
  // A painted exit can meet a river; bridge to the nearest bank rather than strand it.
  for(let start of exits)if(terrain[start]===2){let q=[start],prev=new Map([[start,-1]]),end=-1;for(let k=0;k<q.length&&k<2000;k++){let j=q[k];if(allowed(j)){end=j;break;}for(let n of neighbors(j))if(outside(n)&&!prev.has(n)&&(terrain[n]===2||allowed(n))&&Math.abs(n%WW-start%WW)+Math.abs(Math.floor(n/WW)-Math.floor(start/WW))<=18){prev.set(n,j);q.push(n);}}if(end>=0)for(let j=end;j!==-1;j=prev.get(j)){if(terrain[j]===2)terrain[j]=5;map[j]=1;}}
  for(let j of exits)if(!linked.has(j)&&allowed(j))connectRoad(j,n=>!!originalRoad?.[n]&&!cutEnds.has(n));
  for(let j of cutEnds)if(!linked.has(j)&&allowed(j))connectRoad(j,n=>exits.has(n)||linked.has(n));
  g.roadConnections={exits:[...exits],cutEnds:[...cutEnds],linked:[...linked]};
  for(let list of [scenery,buildings])for(let i=list.length-1;i>=0;i--){let o=list[i],j=o.ty*WW+o.tx;if(linked.has(j)&&list===scenery)list.splice(i,1);}
  // Remove only the legacy scenery the scene replaced; preserve distant terrain.
  for(let list of [scenery,buildings])for(let i=list.length-1;i>=0;i--)if(!keepScenery(list[i]))list.splice(i,1);
 }
 // Inside the painting the camera stays within the original artwork, instead of
 // exposing the border of a square map. Near field exits it eases back to normal tracking.
 function frame(x,y,w,h,p){let s=at(p.x,p.y);if(!s)return {x,y};return {x:w>s.w?s.left+(s.w-w)/2:Math.max(s.left,Math.min(s.left+s.w-w,x)),y:h>s.h?s.top+(s.h-h)/2:Math.max(s.top,Math.min(s.top+s.h-h,y))};}
 // A low-memory transition surface, created only when an old/new boundary is on
 // screen. Use a noisy feather (not a visibly rectangular cut) along the edge.
 const transitions=new Map();
 function dropFeather(id){let old=transitions.get(id);if(old){old.width=1;old.height=1;transitions.delete(id);}}
 function feather(s,im){if(transitions.has(s.d.id))return transitions.get(s.d.id);let can=document.createElement('canvas');can.width=im.naturalWidth;can.height=im.naturalHeight;let ctx=can.getContext('2d');ctx.drawImage(im,0,0);let mask=document.createElement("canvas");mask.width=Math.ceil(can.width/4);mask.height=Math.ceil(can.height/4);let mc=mask.getContext("2d"),p=mc.createImageData(mask.width,mask.height);for(let y=0;y<mask.height;y++)for(let x=0;x<mask.width;x++){let a=x*4,b=y*4,e=Math.min(s.d.id.startsWith("wildlands-east-")?Infinity:a,b,(s.d.id==="wildlands"||s.d.id==="wildlands-east-1")?Infinity:can.width-4-a,can.height-4-b),noise=15*Math.sin(a*.023+b*.018)+12*Math.sin(a*.061-b*.034);let t=Math.max(0,Math.min(1,(e+noise-12)/110));p.data[(y*mask.width+x)*4+3]=Math.round(255*t*t*(3-2*t));}mc.putImageData(p,0,0);ctx.globalCompositeOperation="destination-in";ctx.imageSmoothingEnabled=true;ctx.drawImage(mask,0,0,can.width,can.height);ctx.globalCompositeOperation="source-over";mask.width=1;mask.height=1;transitions.set(s.d.id,can);return can;}
 function paint(c,x,y,w,h){let active=typeof run!=="undefined"&&run?.mode==="world"?at(run.player.x,run.player.y):null;for(let s of scenes){if(active&&s!==active)continue;if(!overlap(s,x,y,w,h))continue;let im=image(s);if(!im?.complete||!im.naturalWidth)continue;let contained=x>=s.left&&y>=s.top&&x+w<=s.left+s.w&&y+h<=s.top+s.h;s.feathered=false;c.save();c.imageSmoothingEnabled=true;c.drawImage(im,s.left,s.top,s.w,s.h);c.restore();water(c,s);if(active===s){for(let g of (gateCache||(gateCache=gates())).filter(g=>g.from===s&&(!g.secret||run.secretChecks?.[g.key]))){c.fillStyle='#f3d9a0';c.font='bold 13px system-ui';c.textAlign='center';c.fillText('◆ '+g.to.d.name,g.trigger.x,g.trigger.y-12);}}}}

 function polygon(c,s,p){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(s.left+x*s.sx,s.top+y*s.sy):c.moveTo(s.left+x*s.sx,s.top+y*s.sy));c.closePath();}
 function drawPatch(c,o){let s=o.scene,im=images[s.d.id];if(!im?.complete||!im.naturalWidth)return;if(s.feathered&&transitions.has(s.d.id))im=transitions.get(s.d.id);c.save();polygon(c,s,o.patch.poly);c.clip();c.imageSmoothingEnabled=true;let [l,t,r,b]=o.bounds,u=(l-s.left)/s.sx,v=(t-s.top)/s.sy,sw=(r-l)/s.sx,sh=(b-t)/s.sy;c.drawImage(im,u,v,sw,sh,l,t,r-l,b-t);c.restore();}
 function water(c,s){let d=s.d,time=typeof anim==='number'?anim:0;c.save();c.translate(s.left,s.top);c.scale(s.sx,s.sy);c.lineCap='round';
  for(let a of d.falls||[])for(let k=0;k<7;k++){let f=((time*.75+k*.143)%1+1)%1,x=a.x-a.w*.43+((k*17)%Math.round(a.w*.8)),y=a.y-a.h*.5+f*a.h;c.strokeStyle='rgba(224,247,240,'+(Math.sin(f*Math.PI)*.26)+')';c.lineWidth=1.5+k%2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-3,y+5,x+2,y+10+k%4);c.stroke();}
  for(let [x,y] of d.waterGlints||[]){for(let k=0;k<3;k++){let f=(time*.3+k*.33)%1;c.strokeStyle='rgba(201,235,218,'+(.06+.14*Math.sin(f*Math.PI))+')';c.lineWidth=1;c.beginPath();c.moveTo(x-9+f*12,y+k*5+f*7);c.quadraticCurveTo(x+3+f*12,y+k*5+2+f*7,x+13+f*12,y+k*5+f*7);c.stroke();}}
  c.restore();
 }
 // Independent painted-area travel. Gate coordinates are illustration-space.
 const links=[];
 function gates(){return links.flatMap(([a,ap,b,bp,secret])=>[[a,ap,b,bp,secret],[b,bp,a,ap,secret]]).map(([a,ap,b,bp,secret])=>{let from=scenes.find(s=>s.d.id===a),to=scenes.find(s=>s.d.id===b);if(!from||!to)return null;let point=(s,p)=>({x:s.left+p[0]*s.sx,y:s.top+p[1]*s.sy});let inward=(s,p,n)=>[Math.max(n,Math.min(s.d.w-n,p[0])),Math.max(n,Math.min(s.d.h-n,p[1]))];return {from,to,secret,key:[a,b].sort().join(":"),trigger:point(from,inward(from,ap,32)),arrival:nearest(to,...Object.values(point(to,inward(to,bp,130))))};}).filter(g=>g&&g.arrival);}
 let gateCache=null;
 function travelGate(p,dx,dy){if(!gateCache)gateCache=gates();for(let g of gateCache){if(at(p.x,p.y)!==g.from)continue;let x=g.trigger.x-p.x,y=g.trigger.y-p.y; if(Math.hypot(x,y)<220)image(g.to);if(Math.hypot(x,y)>36||dx*x+dy*y<=0)continue;if(g.secret){let checks=run.secretChecks||(run.secretChecks={});let attempts=run.secretAttempts||(run.secretAttempts={});if(checks[g.key]!==true&&(!attempts[g.key]||Date.now()-attempts[g.key]>=60000)){attempts[g.key]=Date.now();let roll=1+Math.floor(Math.random()*20)+(run.hero==='darkelf'?6:run.hero==='deepdwarf'?4:2);checks[g.key]=roll>=14;notify((checks[g.key]?'Secret passage revealed':'No hidden passage detected')+' · '+roll+' vs 14');save();}if(!checks[g.key])continue;}let im=image(g.to);if(!im?.complete||!im.naturalWidth)return null;return g;}return null;}
 function releaseGraphics(){for(let id of transitions.keys())dropFeather(id);for(let id of Object.keys(images))delete images[id];wanted.clear();}
 return {gates,travelGate,config,apply,ready,status,stream,streamingStats,at,openAt,townAt,arrival,releaseGraphics,keepScenery,patches,covers,frame,paint,drawPatch,relocate,scenes:()=>scenes.slice(),definitions};
})();
