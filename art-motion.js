'use strict';
// Living 2D actors: texture-mesh articulation, sampled into small cached frames.
// A mesh moves shoulder, arm/weapon, torso, hip, knee, foot, tail and wing
// regions independently. The world collision position and painted feet anchor
// are never moved by the animation system.
const ArtMotion=(()=>{
 const S=192,PAD=24,SPAN=S+PAD*2,TAU=Math.PI*2;
 const frames=new Map(),cells=new Map();
 const MOBILE=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches;
 const LIMIT=MOBILE?84:164,CELL_LIMIT=MOBILE?30:60;
 let budget=Infinity,built=0,hits=0,fallbacks=0,frameClock=0;
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 function smooth(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
 const canvas=(w,h=w)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 function release(value){const c=value?.canvas||value?.c;if(c){c.width=1;c.height=1;}}
 function touch(map,key,value,cap){if(map.has(key))map.delete(key);map.set(key,value);while(map.size>cap){let k=map.keys().next().value;release(map.get(k));map.delete(k);}return value;}
 function beginFrame(clock){frameClock=clock;budget=MOBILE?2:4;}
 function cell(source,im,cols,index,pivot,srcSize=S){
  let key=source+':'+index,hit=cells.get(key);
  if(hit)return touch(cells,key,hit,CELL_LIMIT);
  const c=canvas(S),g=c.getContext('2d');
  g.drawImage(im,index%cols*srcSize,Math.floor(index/cols)*srcSize,srcSize,srcSize,0,0,S,S);
  const a=g.getImageData(0,0,S,S).data;
  let l=S,r=0,t=S,b=0,opaque=0;
  for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(a[(y*S+x)*4+3]>24){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);opaque++;}
  if(!opaque)return null;
  // Include an extra mesh border to preserve translucent fur, cloth and weapon edges.
  const xs=[Math.max(0,l-3),Math.max(l-2,pivot-38),pivot-12,pivot,pivot+12,Math.min(r+2,pivot+38),Math.min(S,r+4)].map(x=>clamp(x,0,S)).sort((x,y)=>x-y).filter((x,i,arr)=>!i||x-arr[i-1]>2);
  if(xs[0]>l)xs.unshift(Math.max(0,l-4));if(xs.at(-1)<r)xs.push(Math.min(S,r+4));
  const h=Math.max(24,b-t+1),ys=[Math.max(0,t-3),t+h*.15,t+h*.31,t+h*.47,t+h*.59,t+h*.72,t+h*.86,Math.min(S,b+4)].sort((x,y)=>x-y).filter((x,i,arr)=>!i||x-arr[i-1]>2);
  if(ys.at(-1)<b)ys.push(Math.min(S,b+4));
  // Skip rectangles whose alpha is empty, reducing Canvas operations.
  let quads=[];
  for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){let has=false;for(let yy=Math.floor(ys[j]);yy<Math.ceil(ys[j+1])&&!has;yy++)for(let xx=Math.floor(xs[i]);xx<Math.ceil(xs[i+1]);xx++)if(xx>=0&&xx<S&&yy>=0&&yy<S&&a[(yy*S+xx)*4+3]>1){has=true;break;}if(has)quads.push([i,j]);}
  return touch(cells,key,{c,xs,ys,quads,l,r,t,b,h,pivot},CELL_LIMIT);
 }
 // Anatomical displacement field. Idle leaves the ground-contact edge alone,
 // walking alternates the two leg chains, and attack motion is concentrated on
 // the upper limb/weapon region rather than rotating the whole actor.
 function point(meta,x,y,cmd,phase){
  const H=meta.h,top=meta.t,cx=meta.pivot,ny=(y-top)/H,rx=x-cx,
   leg=smooth(.49,.93,ny),upper=(1-smooth(.48,.76,ny)),outer=smooth(H*.08,H*.29,Math.abs(rx)),
   side=Math.tanh(rx/Math.max(5,H*.052)),theta=phase*TAU,wave=Math.sin(theta),cos=Math.cos(theta);
  const front=cmd.dir===0||cmd.dir===2,sign=cmd.dir===2?-1:1,sideView=!front;
  let dx=0,dy=0,form=cmd.form||'human',mode=cmd.mode;
  if(form==='slime'){
   const pulse=mode==='attack'?Math.sin(Math.PI*phase)*.28:mode==='walk'?.12*wave:.065*wave;
   dx=rx*pulse;dy=-(meta.b-y)*pulse*.72;
   if(mode==='walk')dx+=wave*H*.06*(1-leg);
   if(mode==='attack'){dx+=(sideView?1:0)*H*.15*Math.sin(Math.PI*phase);dy+=sign*H*.06*Math.sin(Math.PI*phase)*(1-leg);}
   return [x+dx,y+dy];
  }
  if(form==='float'||form==='wing'){
   const flap=Math.sin(theta*2);
   // Wings bend at their roots; spectral cloth trails instead of fake legs.
   dx+=side*outer*H*(form==='wing'?.055:.027)*wave;
   dy+=H*(form==='wing'?.075:.035)*wave*(.65+.35*outer);
   if(form==='wing')dy+=outer*H*.095*flap;
   else dx+=H*.035*wave*smooth(.45,1,ny);
   if(mode==='attack'){let thrust=Math.sin(Math.PI*phase);dx+=(sideView?1:0)*H*.115*thrust;dy+=front?sign*H*.11*thrust:0;}
   return [x+dx,y+dy];
  }
  if(mode==='idle'){
   // Breathing chest/neck, soft shoulder movement, cloak and independent gear sway.
   let breath=wave,cloth=Math.sin(theta+ny*2.4);
   dx+=rx*.032*breath*upper;
   dx+=side*outer*H*.019*cloth*(1-leg);
   dy-=H*.022*breath*(1-leg)*(.55+.45*upper);
   dy+=outer*upper*H*.012*cos;
   if(form==='beast'){dx+=H*.013*wave*(1-leg);dy-=H*.012*cos*(1-leg);}
   if(form==='dragon')dy+=outer*H*.035*cloth*(1-leg);
   return [x+dx,y+dy];
  }
  if(mode==='walk'){
   // Contact and passing drawings have genuine different leg geometry.
   // These deformations handle the intervening weight transfer; do not
   // swing both feet in lockstep or stretch the entire character.
   const gait=cmd.gaitStage??-1,step=cmd.gaitFrame??-1,half=step%4;
   if(gait>=0&&!cmd.staticGait){
    const stageSide=gait===0||gait===1?1:-1;
    const supportSide=sideView?1:stageSide;
    const support=Math.max(0,side*supportSide),swing=Math.max(0,-side*supportSide);
    if(half===1){ // weight transfers onto the leading planted foot
     dx-=sideView?H*.104*leg:side*H*.018*leg;
     dy-=support*H*.055*leg*(front?sign:0);
     dy-=swing*H*.13*leg;
     dy+=H*.014*(1-leg);
    }else if(half===2){ // true passing painting: raised heel, near-vertical support
     dx+=sideView?-H*.022*leg:stageSide*H*.025*leg;
     dy-=H*.015*(1-leg);
     // Slightly different hip and free-foot position each half cycle.
     dy-=stageSide*side*H*.025*leg;
    }else if(half===3){ // next contact is reached; swing foot extends forward
     if(sideView)dx-=side*H*.092*leg;
     else dx-=side*H*.038*leg;
     dy-=support*H*.07*leg;
     dy-=H*.012*(1-leg);
    }
    dx-=stageSide*side*outer*upper*H*.028;
    dy+=stageSide*side*outer*upper*H*.012;
    dx+=sideView?H*.008*(half===1?-1:1)*(1-leg):0;
   }else{
    // Creatures without separately painted stride phases still articulate
    // their actual fore/hind or left/right legs. A stance foot travels
    // backwards relative to root movement and only the swing foot lifts.
    const stride=wave,lift=Math.max(0,side*stride),length=H*(cmd.staticGait?.23:form==='beast'||form==='dragon'?.155:.15);
    dx+=side*stride*length*leg*(sideView?1:.40);
    dy-=lift*H*(cmd.staticGait?.23:form==='beast'?.13:.15)*leg;
    if(front)dy+=side*stride*H*.055*leg*sign;
    dx+=H*.023*stride*(1-leg)-side*outer*upper*H*.052*stride;
    dy-=H*.026*(1-leg)*(1-Math.cos(theta*2));
    dy+=side*outer*upper*H*.025*stride;
    if(form==='beast'){dx+=side*upper*H*.027*cos;dy+=outer*upper*H*.02*wave;}
    if(form==='dragon')dy+=outer*upper*H*.055*cos;
   }
   // Moving attacks animate the upper weapon/arms without interrupting
   // the feet. The gait remains distance-driven during held attacks.
   if(Number.isFinite(cmd.attackPhase)){
    const drive=Math.sin(Math.PI*clamp(cmd.attackPhase)),ws=sideView?1:cmd.weaponSide||1;
    const arm=smooth(H*.045,H*.28,rx*ws)*upper;
    const sx=cx+ws*H*.08,sy=top+H*.32,xx=x-sx,yy=y-sy;
    const ang=(cmd.style==='heavy'?-.56:cmd.style==='bow'?-.14:cmd.style==='fist'?-.18:-.33)*drive*ws;
    dx+=(xx*Math.cos(ang)-yy*Math.sin(ang)-xx)*arm;
    dy+=(xx*Math.sin(ang)+yy*Math.cos(ang)-yy)*arm;
    dx+=arm*ws*H*.075*drive;dy-=arm*H*.045*drive;
   }
   return [x+dx,y+dy];
  }
  // Attack: move the weapon/arm around its shoulder with windup, drive and return.
  const p=clamp(phase),drive=Math.sin(Math.PI*p),heavy=cmd.style==='heavy',thrust=cmd.style==='thrust',cast=cmd.style==='cast',bow=cmd.style==='bow',fist=cmd.style==='fist';
  // Primary weapon side flips between the front and rear images; the side
  // portrait has the weapon side facing right (west uses a final mirror).
  const ws=sideView?1:cmd.weaponSide||1;
  const shoulderX=cx+ws*H*.085,shoulderY=top+H*.32;
  const arm=smooth(H*.045,H*.28,rx*ws)*upper;
  const opposite=smooth(H*.075,H*.33,-rx*ws)*upper*.30;
  // Strong but bounded rotation. The deep hip and foot mesh stays anchored.
  const swing=(heavy?.72:bow?.18:cast?.40:thrust||fist?.19:.57)*(1-2*p)*drive*ws;
  let xx=x-shoulderX,yy=y-shoulderY;
  dx+=(xx*Math.cos(swing)-yy*Math.sin(swing)-xx)*arm;
  dy+=(xx*Math.sin(swing)+yy*Math.cos(swing)-yy)*arm;
  const reach=H*(fist?.16:thrust?.14:bow?.065:heavy?.105:.095)*drive;
  dx+=(sideView?reach:ws*reach*.46)*arm;
  dy+=(front?sign*reach*.63:-reach*.26)*arm;
  dx-=ws*opposite*H*.035*drive;dy-=opposite*H*.025*drive;
  dx+=H*.028*drive*(1-leg)*(sideView?1:.3);dy-=H*.031*drive*(1-leg);
  // Brace, lift the advancing foot and flex the knees instead of sliding.
  dx+=side*H*.047*drive*leg*(sideView?1:.5);dy-=Math.max(0,side*ws)*H*.04*drive*leg;
  if(form==='beast'||form==='dragon'){dx+=sideView?H*.075*drive*upper:0;dy+=sign*H*.067*drive*upper;dy+=outer*H*.045*drive*upper;}
  return [x+dx,y+dy];
 }
 // Piecewise affine triangle rasterization: each source triangle is mapped
 // onto deformed anatomical vertices. A tiny overlap prevents texture seams.
 function triangle(g,im,s0,s1,s2,d0,d1,d2,scale){
  const ux=s1[0]-s0[0],uy=s1[1]-s0[1],vx=s2[0]-s0[0],vy=s2[1]-s0[1],det=ux*vy-uy*vx;
  if(Math.abs(det)<.0001)return;
  const U=d1[0]-d0[0],V=d2[0]-d0[0],W=d1[1]-d0[1],Z=d2[1]-d0[1];
  const a=(U*vy-V*uy)/det,c=(-U*vx+V*ux)/det,b=(W*vy-Z*uy)/det,d=(-W*vx+Z*ux)/det;
  const e=d0[0]-a*s0[0]-c*s0[1]+PAD,f=d0[1]-b*s0[0]-d*s0[1]+PAD;
  const center=[(d0[0]+d1[0]+d2[0])/3,(d0[1]+d1[1]+d2[1])/3];
  const expanded=q=>{let dx=q[0]-center[0],dy=q[1]-center[1],len=Math.hypot(dx,dy)||1;return [(q[0]+PAD+dx/len*.58)*scale,(q[1]+PAD+dy/len*.58)*scale];};
  let aa=expanded(d0),bb=expanded(d1),cc=expanded(d2);
  g.save();g.beginPath();g.moveTo(...aa);g.lineTo(...bb);g.lineTo(...cc);g.closePath();g.clip();
  g.setTransform(a*scale,b*scale,c*scale,d*scale,e*scale,f*scale);g.drawImage(im,0,0,S,S);g.restore();
 }
 function quantize(mode,phase){const n=mode==='idle'?10:mode==='walk'?8:7;const p=mode==='attack'?clamp(phase,0,.999):((phase%1)+1)%1;const i=Math.min(n-1,Math.floor(p*n));return {i,p:mode==='attack'?(i+.5)/n:i/n,n};}
 function render(meta,cmd,p,size){
  let c=canvas(size),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';let scale=size/SPAN;
  const rest=meta.ys.map(y=>meta.xs.map(x=>[x,y])),pose=rest.map(row=>row.map(([x,y])=>point(meta,x,y,cmd,p)));
  for(let [i,j] of meta.quads){let a=rest[j][i],b=rest[j][i+1],c0=rest[j+1][i+1],d=rest[j+1][i],A=pose[j][i],B=pose[j][i+1],C=pose[j+1][i+1],E=pose[j+1][i];triangle(g,meta.c,a,b,c0,A,B,C,scale);triangle(g,meta.c,a,c0,d,A,C,E,scale);}
  return c;
 }
 function frame(source,im,cols,index,pivot,cmd){
  const q=quantize(cmd.mode,cmd.phase),atk=Number.isFinite(cmd.attackPhase)?Math.min(3,Math.floor(clamp(cmd.attackPhase)*4)):-1;cmd={...cmd,attackPhase:atk<0?null:(atk+.5)/4};const base=[source,index,cmd.mode,cmd.form,cmd.style,cmd.dir,cmd.weaponSide,cmd.keyPose?1:0,cmd.gaitStage??-1,cmd.staticGait?1:0,atk].join(':')+':',key=base+q.i,hit=frames.get(key);
  if(hit){hits++;return touch(frames,key,hit,LIMIT);}
  // Limit synchronous cache misses during a crowded frame. The main hero and
  // explicit verification calls always have priority. Return nearest already
  // cached pose if possible, then let the next render build missing phases.
  if(budget<=0&&!cmd.priority){let best=null,bestD=Infinity;for(let [k,v] of frames){if(k.startsWith(base)){let d=Math.abs(v.phase-q.i);if(cmd.mode!=='attack')d=Math.min(d,q.n-d);if(d<bestD){bestD=d;best=v;}}}fallbacks++;return best;}
  const meta=cell(source,im,cols,index,pivot,cmd.cellSize||S);if(!meta)return null;
  if(Number.isFinite(budget))budget--;built++;
  const size=cmd.priority?192:MOBILE?144:160;
  const result={canvas:render(meta,cmd,q.p,size),phase:q.i,pad:PAD,span:SPAN,pivot};
  return touch(frames,key,result,LIMIT);
 }
 function stats(){return {frames:frames.size,cells:cells.size,built,hits,fallbacks,cap:LIMIT,frameClock};}
 function clear(){for(let v of frames.values())release(v);for(let v of cells.values())release(v);frames.clear();cells.clear();budget=Infinity;}
 return {beginFrame,frame,stats,clear};
})();
