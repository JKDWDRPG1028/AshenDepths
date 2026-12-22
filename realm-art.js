'use strict';
// Cached atlas rendering and atmosphere. All original art bundled with the game.
const RealmVisual=(()=>{
 const imgs={},files={tiles:'realm-terrain.png',props:'realm-landscape.png',creatures:'realm-creatures.png'};function ensure(k){if(!imgs[k]&&files[k]&&typeof Image!=='undefined'){let i=new Image();i.src=files[k];imgs[k]=i;}return imgs[k];}ensure('tiles');ensure('props');
 function ready(){return ['tiles','props'].every(k=>imgs[k]?.complete&&imgs[k].naturalWidth>0);}
 function draw(c,type,key,x,y,w,h=w){let im=ensure(type),idx=REALM_ART[type][key];if(!im||!im.complete||!im.naturalWidth||idx===undefined)return false;let cell=type==='tiles'?32:128,cols=type==='tiles'?16:8;c.drawImage(im,idx%cols*cell,Math.floor(idx/cols)*cell,cell,cell,Math.round(x),Math.round(y),Math.round(w),Math.round(h));return true;}
 function tile(c,b,k,v,x,y,w){return draw(c,'tiles',b+'/'+k+'/'+(v%4),x,y,w);}
 function edge(c,b,k,v,x,y,s,dx,dy,seed){c.save();c.beginPath();let q=5+Math.round(seed*3);for(let i=0;i<s;i+=3){let l=2+Math.round((Math.sin(i*.45+seed*20)+1)*q*.47);if(dx)c.rect(x+(dx<0?0:s-l),y+i,l,3);else c.rect(x+i,y+(dy<0?0:s-l),3,l);}c.clip();c.globalAlpha=.60;tile(c,b,k,v,x,y,s);c.restore();}
 function prop(c,b,key,v,x,y,w){return draw(c,'props',b+'/'+key+'/'+v,x-w/2,y-w*.79,w)||draw(c,'props',b+'/'+key+'/0',x-w/2,y-w*.79,w);}
 function creature(c,e,dir,frame,size){return draw(c,'creatures',(e.worldBiome??run.biome)+'/'+(e.rare?'rare':'boss')+'/'+dir+'/'+frame,e.x-size/2,e.y-size*.80,size);}
 function scenery(c,o){if(o.building)return prop(c,o.variant,o.type,0,o.x,o.y,o.size);let [b,name,v]=o.name.split('/');return prop(c,b,name,+v||0,o.x,o.y,o.size);}
 function label(c,o,msg,col='#f8e1b5',dy=36){c.save();c.font='bold 10px system-ui';c.textAlign='center';let w=c.measureText(msg).width+8;c.fillStyle='#151a21da';c.fillRect(o.x-w/2,o.y-dy-9,w,14);c.fillStyle=col;c.fillText(msg,o.x,o.y-dy+1);c.restore();}
 function glow(c,x,y,r,color,alpha=.45){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#0000');c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=1;}
 function object(c,o,art){
  if(!['world-resource','world-secret','world-boss','world-rare','world-cart','world-event'].includes(o.type))return false;
  let b=o.biome,p=run.player,close=dist(o,p)<140,ready=Realm.ready(o);
  if(o.type==='world-resource'){if(!ready)c.globalAlpha=.32;prop(c,b,{mining:'ore',herbalism:'herb',fishing:'fish'}[o.profession],0,o.x,o.y,58);c.globalAlpha=1;if(ready&&close)label(c,o,o.name,'#c9e3bd',25);return true;}
  if(o.type==='world-secret'){if(!profile.realm.secrets.includes(o.id)&&!close)return true;prop(c,b,'arch',0,o.x,o.y,86);glow(c,o.x,o.y-16,24,'#d6c2ff',.3);if(close)label(c,o,profile.realm.secrets.includes(o.id)?'Explored site':'Hidden site','#e1cbf5',45);return true;}
  if(o.type==='world-cart'){prop(c,b,'wagon',0,o.x,o.y,82);let {dir,frame,pose}=Art.passiveFacing(o.id,o.x,o.y);art(c,'sprites','hero/ranger/'+dir+'/'+frame,o.x-36,o.y-32,40,40,pose);if(close)label(c,o,o.name,'#f5d48c',45);return true;}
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
  let tint=['#e9bd7211','#729e911b','#ffa25c16','#8b96ef22','#b0d4ef18','#86c27514','#a67db51b','#b2a4ff23'][b];c.fillStyle=tint;c.fillRect(0,0,w,h);
  if(phase>.55){c.fillStyle='rgba(20,24,63,'+((phase-.55)*.28)+')';c.fillRect(0,0,w,h);}
  // Broad mist shafts: screen-space atmosphere, no large additional canvas.
  for(let i=0;i<3;i++){let x=((i*297+anim*8)%Math.max(1,w+160))-80,y=(i*139+37)%Math.max(h,1),rr=130+i*30;glow(c,x,y,rr,b===1?'#8acbb088':b===4?'#e7f4ff77':b===2?'#ffc17655':'#a9beac55',.11);}
  // Animated local shoreline glints and warm lanterns are viewport-bounded.
  let g=World.build(),tx0=Math.max(0,Math.floor(ox/T)),ty0=Math.max(0,Math.floor(oy/T)),tx1=Math.min(WW-1,Math.ceil((ox+w)/T)),ty1=Math.min(WH-1,Math.ceil((oy+h)/T));
  for(let y=ty0;y<=ty1;y++)for(let x=tx0;x<=tx1;x++){let k=g.terrain[y*WW+x];if(k!==2&&k!==10&&k!==11)continue;let z=(Math.imul(x+11,73)^Math.imul(y+19,131))>>>0;if(z%5!==0)continue;let a=.15+.12*Math.sin(anim*2+z),xx=x*T-ox+5+(z%17),yy=y*T-oy+(z%24);c.fillStyle=k===10?'rgba(255,189,92,'+a+')':'rgba(195,232,245,'+a+')';c.fillRect(xx,yy,5+Math.floor(3*Math.sin(anim+z)),1);}
  let count=b===4?48:b===1?16:b===2||b===6?24:22;for(let i=0;i<count;i++){let x=((i*137.13+anim*(b===4?11:3.5))%Math.max(w,1)),y=((i*73.61+anim*(b===4?19:b===2?-4:5))%Math.max(h,1)+h)%Math.max(h,1);c.globalAlpha=.2+.3*(.5+.5*Math.sin(i+anim*1.1));c.fillStyle=b===4?'#e6f4ff':b===2||b===6?'#f8b374':b===3||b===7?'#dfc8fd':'#e6d990';c.fillRect(x,y,b===4?2:1,b===4?2:1);}c.globalAlpha=1;
 }
 function dungeonDetails(c,r,bounds){let b=r.biome,accent=D.biomes[b].accent;for(let q of r.rooms||[]){if(bounds&&(q.x*T>bounds.x+bounds.w+64||(q.x+q.w)*T<bounds.x-64||q.y*T>bounds.y+bounds.h+64||(q.y+q.h)*T<bounds.y-64))continue;let x=(q.cx+.5)*T,y=(q.cy+.5)*T,rr=Math.min(q.w,q.h)*T*.28,theme=q.theme||'hall';c.save();c.globalAlpha=.34;c.strokeStyle=accent;c.lineWidth=2;if(theme==='sanctum'||theme==='reliquary'){c.globalAlpha=.17;c.fillStyle=accent;c.beginPath();c.arc(x,y,rr*.82,0,Math.PI*2);c.fill();c.globalAlpha=.63;c.beginPath();c.arc(x,y,rr,0,Math.PI*2);c.stroke();c.beginPath();c.arc(x,y,rr*.68,0,Math.PI*2);c.stroke();for(let i=0;i<8;i++){let a=i*Math.PI/4;c.beginPath();c.moveTo(x+Math.cos(a)*rr*.72,y+Math.sin(a)*rr*.72);c.lineTo(x+Math.cos(a)*rr*.92,y+Math.sin(a)*rr*.92);c.stroke();}}else if(theme==='library'||theme==='armory'||theme==='cistern'){
   c.globalAlpha=.74;
   for(let yy=q.y+1;yy<q.y+q.h-1;yy++)for(let xx=q.x+1;xx<q.x+q.w-1;xx++){
    if(!r.map[yy*W+xx])continue;let px=xx*T,py=yy*T;
    if(theme==='cistern'&&Math.abs(xx-q.cx)<2&&Math.abs(yy-q.cy)<2){c.fillStyle='#243e4abd';c.fillRect(px+2,py+2,T-4,T-4);c.strokeStyle='#91c7bb77';c.strokeRect(px+3,py+3,T-6,T-6);c.fillStyle='#b2d6cf55';c.fillRect(px+7,py+9,14,1);}
    if((theme==='library'||theme==='armory')&&yy===q.y+1&&xx%2===0){c.fillStyle='#231b1dcc';c.fillRect(px+2,py+1,28,18);c.fillStyle='#897358';c.fillRect(px+3,py+2,26,2);for(let k=0;k<5;k++){c.fillStyle=theme==='library'?['#8d675b','#4b7970','#a78a59','#526a83','#826a8e'][k]:'#9da6b0';c.fillRect(px+5+k*4,py+5,3,10+(k%2));}c.fillStyle='#9d876a';c.fillRect(px+3,py+16,26,2);}
   }
  }else if(theme==='hall'){c.strokeRect(q.x*T+T,q.y*T+T,(q.w-2)*T,(q.h-2)*T);}else if(theme==='barracks'){for(let i=1;i<q.w-1;i++){c.fillStyle='#11172255';c.fillRect((q.x+i)*T+4,(q.y+1)*T+5,24,13);}}c.restore();
  if(ready()&&theme!=='crypt'){let k=theme==='sanctum'?'obelisk':theme==='reliquary'?'arch':theme==='barracks'?'crate':'banner';for(let xx of [q.x+1,q.x+q.w-2]){let yy=q.y+1,px=(xx+.5)*T,py=(yy+.5)*T;if(r.map[yy*W+xx]&&!r.objects.some(o=>Math.hypot(o.x-px,o.y-py)<26))prop(c,b,k,0,px,py,55);}}
 }}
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
 return {ready,tile,edge,prop,scenery,creature,object,mount,atmosphere,dungeonDetails,atlasBitmap,cartography,mapOrnament};
})();
