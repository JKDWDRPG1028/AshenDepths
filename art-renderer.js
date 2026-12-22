'use strict';
// Original sprite renderer. Every atlas is bundled locally; no external requests.
const Art=(()=>{
 const sources={sprites:['art-characters.png',48,16],tiles:['art-tiles.png',32,16],props:['art-props.png',48,8]};
 const images={};if(typeof Image!=='undefined')for(let [key,[src]] of Object.entries(sources)){let i=new Image();i.src=src;images[key]=i;}
 const state={map:null,biome:-1,background:null,light:null,torches:[],motion:new Map(),sparks:[],remnants:[],lastTime:0,lastRun:null,minimapTime:-1};
 function ready(){return Object.keys(images).length===3&&Object.values(images).every(i=>i.complete&&i.naturalWidth>0);}
 function blit(context,type,key,x,y,w,h){let i=ART_INDEX[type][key];if(i===undefined||!images[type])return false;let [,n,cols]=sources[type],sx=i%cols*n,sy=Math.floor(i/cols)*n;context.drawImage(images[type],sx,sy,n,n,Math.round(x),Math.round(y),Math.round(w??n),Math.round(h??n));return true;}
 function create(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c;}
 function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
 function oval(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
 function radial(c,x,y,r,inner,outer){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,outer);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
 function hash2(x,y,n=0){return ((Math.imul(x+19,73856093)^Math.imul(y+41,19349663)^Math.imul(n+3,83492791))>>>0)%100003;}
 function reset(){state.map=null;state.motion.clear();state.sparks=[];state.remnants=[];state.lastTime=0;state.lastRun=null;state.minimapTime=-1;}
 function prepare(r){
  if(state.map===r.map&&state.biome===r.biome&&state.realmReady===(typeof RealmVisual!=='undefined'&&RealmVisual.ready()))return;
  reset();state.realmReady=typeof RealmVisual!=='undefined'&&RealmVisual.ready();state.map=r.map;state.biome=r.biome;state.lastRun=r;state.lastTime=anim;state.torches=[];if(r.mode==='world'){state.background=null;return;}state.background=create(W*T,H*T);
  const b=state.background.getContext('2d');b.imageSmoothingEnabled=false;b.fillStyle='#090b11';b.fillRect(0,0,W*T,H*T);
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:r.map[y*W+x],bi=r.biome;
  // Pre-render dungeon geometry once per floor, leaving only dynamic entities each frame.
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   let px=x*T,py=y*T,h=hash2(x,y,bi),floor=at(x,y);
   if(floor){blit(b,'tiles','floor/'+bi+'/'+(h%12),px,py,T,T);}
   else if(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)||at(x-1,y-1)||at(x+1,y+1)||at(x-1,y+1)||at(x+1,y-1)){
    let front=at(x,y+1);blit(b,'tiles',(front?'front/':'wall/')+bi+'/'+(h%4),px,py,T,T);
   }
  }
  // Wall shadows are anchored to collision geometry; details never change walkability.
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(at(x,y)){
   const px=x*T,py=y*T,h=hash2(x,y,bi+10);
   if(!at(x,y-1)){for(let i=0;i<6;i++)rect(b,px,py+i,T,1,'rgba(3,6,10,'+(.35-i*.045)+')');
    if((h%5===0||h%13===1)&&!r.objects.some(o=>Math.hypot(o.x-(px+16),o.y-(py+9))<24))state.torches.push({x:px+16,y:py+5,phase:h%100*.17});
   }
   if(!at(x-1,y))for(let i=0;i<4;i++)rect(b,px+i,py,1,T,'rgba(3,6,10,'+(.28-i*.055)+')');
   if(!at(x+1,y))for(let i=0;i<3;i++)rect(b,px+T-1-i,py,1,T,'rgba(3,6,10,'+(.21-i*.045)+')');
   if(!at(x,y+1))rect(b,px,py+T-2,T,2,'#10121966');
   if(h%17===0&&(!at(x-1,y)||!at(x+1,y)||!at(x,y-1))&&!r.objects.some(o=>Math.hypot(o.x-(px+16),o.y-(py+16))<26)){
    let prop=bi===1||bi===5?'mushroom':bi===4||bi===7?'crystals':h%2?'rubble':'bones';
    blit(b,'props',prop,px+3,py+1,29,29);
   }
   // Thematic architectural features along wall boundaries; never block the player.
   if(!at(x,y-1)&&at(x-1,y)&&at(x+1,y)&&h%8===2&&!r.objects.some(o=>Math.hypot(o.x-(px+16),o.y-(py+10))<36)){
    let feature=['pillar','effigy','urn','banner','reliquary'][Math.floor(h/8)%5]+'/'+bi;
    blit(b,'props',feature,px-6,py-23,44,44);
   }
  }
  if(typeof RealmVisual!=='undefined')RealmVisual.dungeonDetails(b,r);
 }
 function direction(a){const x=Math.cos(a),y=Math.sin(a);return Math.abs(x)>Math.abs(y)?x>0?1:3:y>0?0:2;}
 function motion(e,player){let key=player?'player':e.id,prev=state.motion.get(key),dx=prev?e.x-prev.x:0,dy=prev?e.y-prev.y:0,m=Math.hypot(dx,dy),walk=prev?prev.walk:0,dir=player?direction(e.dir):prev?.dir??(e.dir===-1?3:1);if(m>.03){walk+=m;if(!player||(!mouse.aim&&e.attack<=0))dir=direction(Math.atan2(dy,dx));}else if(!player&&prev&&e.telegraph>0)dir=direction(Math.atan2(run.player.y-e.y,run.player.x-e.x));
  if(!player&&dir===2)dir=dx<0?3:1;let attack=player?e.attack>run.stats.rate*.63:e.telegraph>0;let frame=attack?3:m>.03?1+Math.floor(walk/9)%2:0;
  // Preserve the last walk frame during a pause so input isn't visually misleading.
  if(paused&&prev)frame=prev.frame;
  state.motion.set(key,{x:e.x,y:e.y,walk,dir,frame});return {dir,frame};
 }
 function hit(e,critical,dead=false,player=false){
  if(!ready()||!run)return;const col=player?'#fc8b7e':critical?'#ffe3a0':e.kind==='boss'?'#f3ac81':'#e2c5a0';
  for(let i=0;i<(critical?8:5);i++){let a=rand(0,Math.PI*2),v=rand(22,88);state.sparks.push({x:e.x,y:e.y-5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(.15,.4),color:col,s:int(1,3)});}
  if(dead){state.remnants.push({x:e.x,y:e.y,seed:hash2(Math.floor(e.x),Math.floor(e.y)),color:e.color||'#a2a098'});if(state.remnants.length>60)state.remnants.shift();}
  if(state.sparks.length>140)state.sparks.splice(0,state.sparks.length-140);
 }
 function shadow(e,size){oval(ctx,e.x,e.y+7,size*.27,size*.11,'#0008');oval(ctx,e.x,e.y+6,size*.22,size*.075,'#0008');}
 function sprite(e,player){
  let {dir,frame}=motion(e,player),size=player?48:e.worldBoss?104:e.rare?70:e.kind==='boss'?76:e.r>=12?54:['rat','slime','toad','scarab','beetle','ooze'].includes(e.type)?40:46,
    key=(player?'hero/'+run.hero:e.kind==='boss'?'boss/'+(e.worldBiome??run.biome):'enemy/'+e.type)+'/'+dir+'/'+frame;
  shadow(e,size);if(player&&typeof Realm!=='undefined'&&Realm.mounted())RealmVisual.mount(ctx,e,dir);if(!player&&(e.worldBoss||e.rare)){ctx.strokeStyle=e.worldBoss?'#ef9b6c9a':'#92eed39a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+6,size*.38,size*.17,0,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;}
  if(!player&&e.elite){ctx.strokeStyle='#d7af6eaa';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(e.x,e.y+5,size*.30,size*.15,0,0,Math.PI*2);ctx.stroke();}
  if(player&&e.invul>0)ctx.globalAlpha=.78+.18*Math.sin(anim*45);
  if(!player&&e.flash>0)ctx.globalAlpha=.68;
  if(!e.specialId||!RealmVisual.creature(ctx,e,dir,frame,size))blit(ctx,'sprites',key,e.x-size/2,e.y-size*0.66-(player&&typeof Realm!=='undefined'&&Realm.mounted()?13:0),size,size);
  ctx.globalAlpha=1;
  if(player&&e.guard>0){ctx.strokeStyle='#f2d08fa8';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+3,21,13,0,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;}
  if(!player&&e.stun>0){for(let i=0;i<3;i++){let a=anim*4+i*2.1;rect(ctx,e.x+Math.cos(a)*8,e.y-size*.69+Math.sin(a)*3,2,2,'#f4d998');}}
 }
 function object(o){
  if(o.used&&['gold','loot','ember','flask'].includes(o.type))return;
  let name=o.type;
  if(['chest','treasury','crate','shrine','fountain'].includes(name)&&o.used)name+='-used';
  if(name==='stairs'&&run.bossDead&&run.floorKills>=run.needed)name='stairs-open';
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
 function effect(f){let progress=clamp(f.life/f.max,0,1),a=1-progress;ctx.globalAlpha=progress;ctx.strokeStyle=f.color;ctx.fillStyle=f.color;
  if(f.type==='slash'){const rad=f.radius*(.72+a*.26);ctx.lineWidth=5;ctx.beginPath();ctx.arc(f.x,f.y,rad,f.a-1.08+a*.35,f.a+1.05);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#fdf1d2';ctx.beginPath();ctx.arc(f.x,f.y,rad+2,f.a-.9+a*.35,f.a+.95);ctx.stroke();}
  else if(f.type==='ring'){let rad=f.radius*(.35+.65*a);ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,rad,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=progress*.45;ctx.lineWidth=1;ctx.beginPath();ctx.arc(f.x,f.y,Math.max(0,rad-5),0,Math.PI*2);ctx.stroke();}
  else if(f.type==='beam'){ctx.lineWidth=5;ctx.globalAlpha=progress*.45;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.lineWidth=2;ctx.globalAlpha=progress;ctx.strokeStyle='#fff0ca';ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();}
  ctx.globalAlpha=1;ctx.lineWidth=1;
 }
 function projectile(q){ctx.save();let angle=Math.atan2(q.vy,q.vx),tail=Math.max(9,Math.min(24,Math.hypot(q.vx,q.vy)*.045));ctx.translate(q.x,q.y);ctx.rotate(angle);ctx.globalAlpha=.25;radial(ctx,0,0,q.r+8,q.color,'#0000');ctx.globalAlpha=.65;ctx.strokeStyle=q.color;ctx.lineWidth=Math.max(2,q.r);ctx.beginPath();ctx.moveTo(-tail,0);ctx.lineTo(1,0);ctx.stroke();ctx.globalAlpha=1;oval(ctx,0,0,Math.max(2,q.r+1),Math.max(1,q.r*.65),q.color);rect(ctx,-1,-1,3,2,'#fff7d9');ctx.restore();}
 function light(r,ox,oy){
  if(!state.light||state.light.width!==canvas.width||state.light.height!==canvas.height)state.light=create(canvas.width,canvas.height);
  let lc=state.light.getContext('2d'),p=r.player,bright=profile.settings.lighting==='clear';lc.globalCompositeOperation='source-over';lc.clearRect(0,0,canvas.width,canvas.height);
  lc.fillStyle=bright?'rgba(3,6,14,.24)':'rgba(4,8,15,.66)';lc.fillRect(0,0,canvas.width,canvas.height);lc.globalCompositeOperation='destination-out';
  radial(lc,p.x-ox,p.y-oy,bright?275:235,'rgba(0,0,0,1)','rgba(0,0,0,0)');
  for(let t of state.torches){if(!visible(t.x,t.y)||t.x<ox-105||t.x>ox+view.w+105||t.y<oy-105||t.y>oy+view.h+105)continue;let radius=105+7*Math.sin(anim*5+t.phase);radial(lc,t.x-ox,t.y-oy,radius,'rgba(0,0,0,.87)','rgba(0,0,0,0)');}
  for(let o of r.objects){if(o.used||!['exit','shrine','loot'].includes(o.type)||!visible(o.x,o.y)||o.x<ox-45||o.x>ox+view.w+45||o.y<oy-45||o.y>oy+view.h+45)continue;radial(lc,o.x-ox,o.y-oy,40,'rgba(0,0,0,.40)','rgba(0,0,0,0)');}
  lc.globalCompositeOperation='source-over';ctx.drawImage(state.light,0,0);
  // Warm torch bloom on top of local darkness, capped to avoid overpowering item colors.
  for(let t of state.torches)if(visible(t.x,t.y)&&t.x>ox-80&&t.x<ox+view.w+80&&t.y>oy-80&&t.y<oy+view.h+80){ctx.globalAlpha=bright?.12:.27;radial(ctx,t.x-ox,t.y-oy,82,D.biomes[r.biome].accent,'#0000');ctx.globalAlpha=1;}
 }
 function draw(r){
  prepare(r);const p=r.player,ox=Math.round(cam.x-view.w/2),oy=Math.round(cam.y-view.h/2);ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#090b11';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.save();ctx.translate(-ox,-oy);const overworld=r.mode==='world'&&typeof World!=='undefined';if(overworld)World.ground(ctx,ox,oy,view.w,view.h);else ctx.drawImage(state.background,0,0);
  const on=(x,y,pad=55)=>x>ox-pad&&x<ox+view.w+pad&&y>oy-pad&&y<oy+view.h+pad;
  // scenery, interactive objects, then depth-sorted mobile characters.
  for(let t of state.torches)if(on(t.x,t.y)&&visible(t.x,t.y)){let f=Math.floor(anim*9+t.phase)%3;ctx.globalAlpha=.22;radial(ctx,t.x,t.y,42,'#eeb15f','#0000');ctx.globalAlpha=1;blit(ctx,'props','torch'+f,t.x-20,t.y-26,40,40);}
  for(let d of state.remnants)if(on(d.x,d.y)){oval(ctx,d.x,d.y+5,11,4,'#19141a9e');for(let i=0;i<3;i++)rect(ctx,d.x+((d.seed+i*17)%15)-7,d.y+((d.seed+i*11)%7),2,1,'#674d4c77');}
  const landscape=overworld?World.scenery(ox,oy,view.w,view.h):[];
  for(let o of r.objects)if(on(o.x,o.y)&&visible(o.x,o.y)){if(overworld&&World.drawObject(ctx,o,blit))continue;object(o);}
  for(let m of r.mines)if(on(m.x,m.y))blit(ctx,'props','mine',m.x-19,m.y-23,38,38);
  let entities=r.enemies.filter(e=>e.hp>0&&on(e.x,e.y,90)&&visible(e.x,e.y)).map(e=>({e,player:false}));entities.push({e:p,player:true});entities.sort((a,b)=>a.e.y-b.e.y);
  for(let {e,player} of entities)if(!player)telegraph(e);
  if(r.pet!=='none'){let pet={x:r.petX||p.x,y:r.petY||p.y};if(on(pet.x,pet.y)){let dir=p.x<pet.x?3:1;shadow(pet,27);blit(ctx,'sprites','pet/'+r.pet+'/'+dir+'/'+(1+Math.floor(anim*6)%2),pet.x-16,pet.y-22,32,32);}}
  for(let a of r.allies)if(on(a.x,a.y)){ctx.globalAlpha=.77;blit(ctx,'sprites','enemy/wisp/0/'+(1+Math.floor(anim*5)%2),a.x-17,a.y-22,34,34);ctx.globalAlpha=1;}
  if(overworld){
   let oi=0;for(let {e,player} of entities){while(oi<landscape.length&&landscape[oi].y<=e.y){World.drawScenery(ctx,landscape[oi++]);}sprite(e,player);}
   while(oi<landscape.length){let d=landscape[oi++];if(Math.abs(d.x-p.x)<d.size*.30&&d.y-p.y<d.size*.64)ctx.globalAlpha=.55;World.drawScenery(ctx,d);ctx.globalAlpha=1;}
  }else for(let {e,player} of entities)sprite(e,player);
  for(let q of r.projectiles)if(on(q.x,q.y))projectile(q);
  for(let f of r.fx)if(f.type!=='text')effect(f);
  let delta=paused?0:clamp(anim-state.lastTime,0,.05);state.lastTime=anim;for(let s of state.sparks){s.life-=delta;s.x+=s.vx*delta;s.y+=s.vy*delta;ctx.globalAlpha=Math.min(1,s.life*5);rect(ctx,s.x,s.y,s.s,s.s,s.color);}state.sparks=state.sparks.filter(s=>s.life>0);ctx.globalAlpha=1;
  ctx.restore();if(overworld){let night=Math.max(0,Math.sin(r.time/95-1.6))*.20;if(night>0){ctx.fillStyle='rgba(13,20,40,'+night+')';ctx.fillRect(0,0,view.w,view.h);}let g=ctx.createRadialGradient(view.w/2,view.h/2,Math.min(view.w,view.h)*.26,view.w/2,view.h/2,Math.max(view.w,view.h)*.77);g.addColorStop(0,'#0000');g.addColorStop(1,'#10182332');ctx.fillStyle=g;ctx.fillRect(0,0,view.w,view.h);RealmVisual.atmosphere(ctx,r,ox,oy);}else light(r,ox,oy);
  // Hide undiscovered tiles after lighting so distant torches never reveal rooms.
  ctx.save();ctx.translate(-ox,-oy);let x0=Math.max(0,Math.floor(ox/T)-1),x1=Math.min(W-1,Math.ceil((ox+view.w)/T)),y0=Math.max(0,Math.floor(oy/T)-1),y1=Math.min(H-1,Math.ceil((oy+view.h)/T));
  if(!overworld)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let d=Math.hypot((x+.5)*T-p.x,(y+.5)*T-p.y);if(!r.seen[y*W+x])rect(ctx,x*T,y*T,T,T,'#090b11');else{if(d>235)rect(ctx,x*T,y*T,T,T,'#080b1245');const seen=(a,b)=>a>=0&&b>=0&&a<W&&b<H&&r.seen[b*W+a];const px=x*T,py=y*T;for(let [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])if(!seen(x+dx,y+dy)){let g=ctx.createLinearGradient(px+(dx>0?T:0),py+(dy>0?T:0),px+(dx>0?T-11:dx<0?11:0),py+(dy>0?T-11:dy<0?11:0));g.addColorStop(0,'#090b11');g.addColorStop(1,'#090b1100');ctx.fillStyle=g;ctx.fillRect(px+(dx>0?T-11:0),py+(dy>0?T-11:0),dx?11:T,dy?11:T);}}}
  for(let {e,player} of entities)if(!player&&(e.alert||e.kind==='boss'||e.elite)){let w=e.kind==='boss'?65:e.elite?32:23,y=e.y-(e.kind==='boss'?42:30);rect(ctx,e.x-w/2-1,y-1,w+2,6,'#0c0e14');rect(ctx,e.x-w/2,y,w,4,'#352b2f');rect(ctx,e.x-w/2,y,w*clamp(e.hp/e.maxhp,0,1),4,e.elite?'#e1af62':'#c45f63');if(e.kind==='boss'||e.elite){ctx.font='10px system-ui';ctx.textAlign='center';ctx.fillStyle='#f2d5a5';ctx.fillText(e.name,e.x,y-5);}}
  for(let f of r.fx)if(f.type==='text'&&visible(f.x,f.y)){ctx.globalAlpha=clamp(f.life/f.max,0,1);ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;let y=f.y-(1-f.life/f.max)*19;ctx.strokeStyle='#151018';ctx.strokeText(f.text,f.x,y);ctx.fillStyle=f.color;ctx.fillText(f.text,f.x,y);}ctx.globalAlpha=1;ctx.lineWidth=1;
  let near=r.objects.filter(o=>!o.used&&(['stairs','exit','chest','crate','shrine','merchant','treasury','fountain','loot'].includes(o.type)||overworld&&o.type.startsWith('world-'))&&dist(o,p)<47).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(near){let labels={stairs:'Descend',exit:'Return to keep',chest:'Open chest',crate:'Open supply crate',shrine:'Use shrine',merchant:'Trade',treasury:'Open treasury',fountain:'Drink',loot:'Collect'};let label=(typeof matchMedia!=='undefined'&&matchMedia('(pointer: coarse)').matches?'✦ ':'[E] ')+(overworld&&World.promptLabel(near)||labels[near.type]);ctx.font='bold 11px system-ui';ctx.textAlign='center';let w=ctx.measureText(label).width+14;let x=near.x-w/2,y=near.y-35;rect(ctx,x,y,w,18,'#13171cec');rect(ctx,x,y,w,1,'#ad9266');ctx.fillStyle='#f0d6a4';ctx.fillText(label,near.x,y+12);}
  ctx.restore();if(!paused){const count=overworld?22:12;ctx.globalAlpha=overworld?.52:.38;for(let i=0;i<count;i++){let x=(hash2(i,61)*.37+anim*(overworld?4:2))%Math.max(1,view.w),y=(hash2(i,87)*.51+anim*(overworld?6:1.4))%Math.max(1,view.h);if(overworld&&r.biome===4){rect(ctx,x,y,2,2,'#eaf4f6');}else if(overworld){rect(ctx,x,y,1,2,r.biome===2?'#e6ae77':'#bcd1a0');}else if(visible(x+ox,y+oy)&&dist({x:x+ox,y:y+oy},p)<210)rect(ctx,x,y,1,1,'#c9ad83');}ctx.globalAlpha=1;}if(state.minimapTime<0||anim-state.minimapTime>=.12){drawMinimap();state.minimapTime=anim;}
 }
 return {ready,draw,hit,reset};
})();
