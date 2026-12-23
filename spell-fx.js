'use strict';
// Small, layered original Canvas effects. No extra textures, downloads or simulation changes.
const SpellFX=(()=>{
 const palette={spectral:['#245f64','#7ee5de','#e7fff7'],arrow:['#b49b6c','#f8e6b2','#fff5d7'],steel:['#8babb6','#dbe7df','#fff9d4'],fire:['#a84124','#ffa13f','#fff0a2'],ice:['#3d85c4','#96deff','#effeff'],storm:['#708aca','#e4e9a1','#ffffed'],holy:['#ae833c','#f8d877','#fffbe4'],poison:['#47643a','#97cc68','#e3ffc2'],nature:['#507445','#badc81','#f0ffd5'],void:['#68509d','#b98aeb','#f0d4ff'],blood:['#883238','#e77372','#ffc9a5'],rune:['#3d8d91','#94eadb','#efffff'],arcane:['#63569e','#c3a5f0','#fff0ff']};
 const classKind={wraith:'spectral',vanguard:'steel',ranger:'arrow',cutpurse:'void',pyromancer:'fire',monk:'steel',templar:'holy',berserker:'blood',necromancer:'poison',frost:'ice',druid:'nature',lancer:'steel',gunsmith:'rune',duelist:'steel',storm:'storm',warden:'nature',oracle:'arcane',cleric:'holy',paladin:'holy'};
 const kind=(id,skill)=>skill==='poison'?'poison':skill==='chain'?'storm':skill==='orb'&&id==='pyromancer'?'fire':classKind[id]||'arcane';
 const enemyKind=b=>['fire','poison','ice','void','blood','rune','nature','storm'][b%8]||'fire';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),tau=Math.PI*2;
 const color=(f)=>palette[f.visual]||[f.color||'#a98c5b',f.color||'#e8c391','#fff4da'];
 function line(ctx,pts,c,w=1){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...pts[0]);for(let p of pts.slice(1))ctx.lineTo(...p);ctx.stroke();}
 function poly(ctx,pts,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...pts[0]);for(let p of pts.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fill();}
 function arc(ctx,x,y,r,a,b,c,w=1){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,Math.max(.01,r),a,b);ctx.stroke();}
 function dot(ctx,x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();}
 function glow(ctx,x,y,r,c,alpha){ctx.save();ctx.globalAlpha*=alpha;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(.35,c+'75');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
 function spark(ctx,x,y,r,c){poly(ctx,[[x,y-r],[x+r*.23,y-r*.2],[x+r,y],[x+r*.23,y+r*.2],[x,y+r],[x-r*.23,y+r*.2],[x-r,y],[x-r*.23,y-r*.2]],c);}
 function zig(ctx,x1,y1,x2,y2,c,w,t){let dx=x2-x1,dy=y2-y1,d=Math.max(1,Math.hypot(dx,dy)),pts=[[x1,y1]];for(let i=1;i<7;i++){let k=i/7,n=Math.sin(i*13.7+t*22)*Math.min(10,d*.08);pts.push([x1+dx*k-dy/d*n,y1+dy*k+dx/d*n]);}pts.push([x2,y2]);line(ctx,pts,c,w);}
 function projectile(ctx,q,t=0){const k=q.visual||'arcane',[dark,mid,light]=color(q),r=Math.max(2,q.r||3),len=clamp(Math.hypot(q.vx,q.vy)*.09,18,49);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(Math.atan2(q.vy,q.vx));ctx.lineCap='round';ctx.lineJoin='round';
  if(!q.ally){glow(ctx,0,0,r+8,'#e15f3e',.42);arc(ctx,0,0,r+2,0,tau,'#ee8763',1);}
  if(k==='arrow'||k==='steel'){ctx.globalAlpha=.42;line(ctx,[[-len,0],[-r,0]],mid,1.5);ctx.globalAlpha=1;line(ctx,[[-17,0],[3,0]],'#8b623d',2.2);line(ctx,[[-17,0],[-16,-3],[-11,0],[-16,3],[-17,0]],mid,1.2);poly(ctx,[[r+3,0],[-3,-3.5],[-1,0],[-3,3.5]],light);line(ctx,[[r+2,0],[-2,0]],dark,.7);}
  else if(k==='storm'){glow(ctx,0,0,r*3,mid,.42);zig(ctx,-len,0,r+2,0,dark,6,t);zig(ctx,-len,0,r+2,0,mid,2.8,t);zig(ctx,-len*.8,0,r+2,0,light,1.2,t);spark(ctx,0,0,r+2,light);}
  else if(k==='ice'||k==='rune'){glow(ctx,0,0,r*3,mid,.34);ctx.globalAlpha=.47;poly(ctx,[[-len,0],[-r,-r*.8],[r,0],[-r,r*.8]],mid);ctx.globalAlpha=1;poly(ctx,[[r+5,0],[-r/2,-r],[-r-4,0],[-r/2,r]],dark);poly(ctx,[[r+5,0],[-r/2,-r],[-r/2,0],[-r-4,0]],mid);poly(ctx,[[r+4,0],[-r/2,-r*.55],[-r/2,.7]],light);if(k==='rune')arc(ctx,0,0,r+3,t*6,t*6+4,mid,1.1);}
  else{glow(ctx,0,0,r*3.5,mid,.5);for(let j=0;j<4;j++){let off=Math.sin(t*19+j*3)*r*(j+1)*.19,xx=-r-j*len/5;ctx.globalAlpha=(4-j)*.15;poly(ctx,[[xx-len*.38,off],[xx-r*.4,off-r*.5],[r,0],[xx-r*.2,off+r*.6]],j%2?mid:dark);dot(ctx,xx,off,Math.max(.8,r*(.48-j*.06)),mid);}ctx.globalAlpha=1;
   if(k==='holy'){spark(ctx,0,0,r+3,mid);spark(ctx,0,0,r*.75,light);arc(ctx,0,0,r+4,t*5,t*5+2,light);}
   else if(k==='nature'){poly(ctx,[[r+4,0],[-r,-r*.8],[-r-4,0],[-r,r*.8]],mid);line(ctx,[[-r-4,0],[r+4,0]],light,1);}
   else{dot(ctx,0,0,r*.96,dark);dot(ctx,1,-1,r*.69,mid);dot(ctx,2,-1,r*.34,light);if(k==='void'||k==='arcane')arc(ctx,0,0,r+2,t*7,t*7+3.6,mid);}}
  ctx.restore();
 }
 function cast(r,p,a,skill,c){if(r.fx.length>=180)return;let visual=kind(c.id,skill);r.fx.push({type:'cast-glyph',x:p.x,y:p.y,a,radius:skill==='signature'?38:29,color:c.color,visual,life:.44,max:.44});}
 function impact(r,q,x,y){if(r.fx.length>=180)return;let rr=q.explode?Math.min(85,q.explode):Math.max(13,(q.r||3)*3.2);r.fx.push({type:'impact',x,y,a:Math.atan2(q.vy,q.vx),radius:rr,color:q.color,visual:q.visual,life:q.explode?.48:.28,max:q.explode?.48:.28});}
 function effect(ctx,f,t=0){let p=clamp(f.life/Math.max(.01,f.max),0,1),a=1-p,[dark,mid,light]=color(f),r=f.radius||30;ctx.save();ctx.globalAlpha=p;ctx.lineCap='round';ctx.lineJoin='round';ctx.translate(f.x,f.y);
  if(f.type==='slash'){const rr=r*(.72+a*.26),start=f.a-1.15+a*.4,end=f.a+1.08;ctx.globalAlpha=p*.28;arc(ctx,0,0,rr,start,end,dark,11);ctx.globalAlpha=p;arc(ctx,0,0,rr,start,end,mid,4.5);arc(ctx,0,0,rr+2,start+.15,end-.15,light,1.7);for(let i=0;i<5;i++){let an=start+(end-start)*i/4;dot(ctx,Math.cos(an)*(rr+7*a),Math.sin(an)*(rr+7*a),.9,light);}}
  else if(f.type==='beam'){let x=f.x2-f.x,y=f.y2-f.y;ctx.globalAlpha=p*.25;line(ctx,[[0,0],[x,y]],dark,11);ctx.globalAlpha=p;if(f.visual==='storm'||f.color==='#e8ed90'){zig(ctx,0,0,x,y,mid,4,t);zig(ctx,0,0,x,y,light,1.5,t);}else{line(ctx,[[0,0],[x,y]],mid,4);line(ctx,[[0,0],[x,y]],light,1.25);}glow(ctx,x,y,12,mid,.5);}
  else if(f.type==='ring'||f.type==='cast-glyph'||f.type==='impact'){
   let rr=f.type==='cast-glyph'?r*(.78+.22*a):r*(.20+.80*a);glow(ctx,0,0,Math.min(95,rr+10),mid,.15);
   if(f.type!=='impact'){ctx.globalAlpha=p*.34;arc(ctx,0,0,rr+4,0,tau,dark,5);ctx.globalAlpha=p*.82;arc(ctx,0,0,rr,0,tau,mid,2.2);arc(ctx,0,0,Math.max(1,rr-5),t*.8,t*.8+4.8,light,.8);
    let n=f.type==='cast-glyph'?6:12;for(let i=0;i<n;i++){let an=i*tau/n+t*.45,co=Math.cos(an),si=Math.sin(an);line(ctx,[[co*(rr-5),si*(rr-5)],[co*(rr+2),si*(rr+2)]],light,.9);if(f.visual==='holy'||f.visual==='arcane'||f.visual==='rune'||f.visual==='spectral'){let x=co*(rr+6),y=si*(rr+6);spark(ctx,x,y,2.3,mid);}if(f.visual==='ice'){line(ctx,[[co*(rr-8),si*(rr-8)],[co*(rr+8),si*(rr+8)]],light,1.5);}}
   }
   ctx.globalAlpha=p*.85;for(let i=0;i<(f.type==='impact'?9:12);i++){let an=i*2.39996+(f.a||0),rrr=rr*(.68+.32*Math.sin(i*5.3)**2),x=Math.cos(an)*rrr,y=Math.sin(an)*rrr;
    if(f.visual==='storm')zig(ctx,0,0,x,y,i%3?mid:light,1.05,t+i);
    else if(f.visual==='ice')poly(ctx,[[x,y],[x-3,y+4],[x+2,y+2]],light);
    else if(f.visual==='holy'||f.visual==='arcane'||f.visual==='spectral')spark(ctx,x,y,1.6+p*1.8,i%2?mid:light);
    else{line(ctx,[[x*.78,y*.78],[x,y]],i%2?mid:light,1+p);dot(ctx,x,y,.7+p,mid);}}
  }ctx.restore();}
 function chest(ctx,o,t=0){ctx.save();ctx.translate(o.x,o.y);const pulse=.8+.2*Math.sin(t*3);ctx.globalAlpha=.7;ctx.fillStyle='#08090d';ctx.beginPath();ctx.ellipse(0,9,21,8,0,0,tau);ctx.fill();ctx.globalAlpha=1;
  if(!o.used){glow(ctx,0,-7,35,'#edc267',.25*pulse);arc(ctx,0,7,23,t*.24,t*.24+4.8,'#a77b46',.7);}
  poly(ctx,[[-18,-6],[16,-6],[20,1],[15,13],[-17,13],[-21,4]],'#16191d');poly(ctx,[[-17,0],[17,0],[15,11],[-16,11]],'#3b2930');poly(ctx,[[-17,0],[-10,-2],[-10,11],[-16,11]],'#75522e');poly(ctx,[[9,-2],[16,0],[15,11],[9,11]],'#a07b40');
  if(o.used){poly(ctx,[[-20,-4],[-16,-17],[15,-17],[20,-4]],'#422b2c');poly(ctx,[[-16,-6],[-13,-14],[13,-14],[16,-6]],'#090d16');line(ctx,[[-19,-4],[19,-4]],'#b99556',2);}
  else{poly(ctx,[[-20,0],[-18,-9],[-13,-15],[12,-15],[17,-10],[20,0]],'#4a3039');poly(ctx,[[-17,-8],[-12,-13],[12,-13],[16,-8]],'#694b41');for(let x of [-12,10])poly(ctx,[[x-3,-13],[x+2,-13],[x+5,-5],[x+4,1],[x-2,1]],'#c7a35c');line(ctx,[[-20,0],[20,0]],'#e9c878',2.2);line(ctx,[[-17,-9],[-13,-14],[13,-14],[17,-9]],'#987549',1);poly(ctx,[[-4,-3],[4,-3],[5,6],[0,9],[-5,6]],'#b99453');poly(ctx,[[0,-4],[4,1],[0,6],[-4,1]],'#8564ad');poly(ctx,[[0,-3],[2,1],[0,3],[-2,0]],'#ead4ff');for(let i=0;i<4;i++){let an=i*tau/4+t*.45;spark(ctx,Math.cos(an)*23,Math.sin(an)*13-7,1.5+pulse,'#f8d283');}}
  line(ctx,[[-17,12],[15,12],[19,1]],'#8e693a',1.5);for(let x of [-15,14]){dot(ctx,x,4,1,'#ead39b');dot(ctx,x,9,1,'#b68b54');}ctx.restore();}
 return {kind,enemyKind,cast,impact,projectile,effect,chest};
})();
