'use strict';
// Runtime systems for the Routes of Emberreach expansion. Persistent state is validated in realm-data.js.
const Realm=(()=>{
 const P=()=>profile.realm??=(freshRealm()),px=x=>(x+.5)*T,now=()=>Date.now(),factionOf=b=>RD.factions.find(f=>f.regions.includes(b));
 const sites=[],resources=[],routes=[],specials=[];
 const textures=['grass','road','water','mountain','plaza','bridge','sand','field','mud','flowers','lava','ice','grove','ruins','cobble'];
 const names=['Golden orchard','Reedwater docks','Rustwind quarry','Moonmirror observatory','Whitecap tarn','Elderroot abbey','Sableglass bastion','Starfall crater'];
 let pulse=0,revision=0;
 function level(id){return Math.min(50,1+Math.floor(Math.sqrt((P().prof[id]||0)/35)));}
 function rank(id){return RD.ranks.filter(r=>(P().rep[id]||0)>=r[0]).at(-1)?.[1]||'Unknown';}
 function faction(b,n){let f=factionOf(b);if(f)P().rep[f.id]+=Math.max(0,Math.floor(n));}
 function profession(id,n){let a=P();a.prof[id]+=n;}
 function material(id,n){P().materials[id]=Math.max(0,(P().materials[id]||0)+n);}
 function has(id,n){return (P().materials[id]||0)>=n;}
 function town(){return run?.mode==='world'?World.safeAt(run.player.x,run.player.y):null;}
 function coins(){return Math.floor(profile.gold+(run?.gold||0));}
 function pay(n){if(!Number.isFinite(n)||n<0||coins()<n)return false;let c=run?Math.min(run.gold,n):0;if(run)run.gold-=c;profile.gold-=n-c;return true;}
 function hash(x,y,seed=0){let z=Math.imul(x+73,73856093)^Math.imul(y+139,19349663)^Math.imul(seed+11,83492791);z=Math.imul(z^(z>>>16),0x7feb352d);z=Math.imul(z^(z>>>15),0x846ca68b);return ((z^(z>>>16))>>>0)/4294967295;}
 function tileColor(b,v){const bases=['#9da347','#748457','#c1a06e','#768b86','#c8d4d0','#738d48','#847174','#9b86a2'];return [bases[b],['#d0b57e','#aa9873','#d8b88b','#b5ab9a','#c1c5bb','#baa473','#b0a08b','#c4af9a'][b],['#598e89','#497d79','#688c87','#4d849a','#598ba9','#507e70','#675a75','#626d9d'][b],'#77766e','#a6a39a','#a18a61','#b9a27b','#ac9c57','#52654e','#9da86e','#bc663c','#d0dcd5','#6f7e46','#89887d','#a29989'][v]||bases[b];}
 function terrainFeature(x,y,b){let r=RD.regions[b],n=hash(x,y,45),wave=Math.sin(x*.10)+Math.cos(y*.11)+Math.sin((x-y)*.075)+.22*Math.sin((x+y)*.31),[cx,cy]=r.site;
  let d=Math.hypot((x-cx)*.9,y-cy)/1.5;
  // Broad connected environmental shapes, not independent random tiles.
  if(b===0){if(d<13&&x%9>0&&x%9<8&&y%8>0&&y%8<7)return 7;if(wave>1.3)return 9;if(wave<-1.8)return 12;}
  if(b===1){if(d<8&&wave>.25)return 2;if(wave>1.5)return 2;if(wave>-.3)return 8;return 12;}
  if(b===2){if(d<7&&wave>-.5)return 13;if(wave>1.4&&n>.26)return 10;return wave<-.5?6:13;}
  if(b===3){if(d<6)return 13;if(wave>1.6)return 2;if(wave>.1)return 12;return n>.6?9:0;}
  if(b===4){if(d<7)return 11;if(wave>1.25)return 3;return wave>-.7?11:0;}
  if(b===5){if(d<6)return 13;return wave>-.5?12:n>.8?9:0;}
  if(b===6){if(d<7)return 13;if(wave>1.4)return 10;if(wave<-.8)return 3;return n>.5?6:13;}
  if(b===7){if(d<8)return 13;if(wave>2)return 3;return wave>.3?6:0;}
  return 0;
 }
 // Add coherent adventure locations and gathering nodes without blocking the existing connected road network.
 function decorate(g){
  const {map,terrain,biome,objects,scenery,buildings,towns,landmarks,portals,camps}=g,idx=(x,y)=>y*WW+x;
  const seen=new Uint8Array(WW*WH),q=new Int32Array(WW*WH);let first=towns[0].y*WW+towns[0].x,tail=1;q[0]=first;seen[first]=1;for(let i=0;i<tail;i++){let j=q[i],x=j%WW,y=Math.floor(j/WW);for(let z of [x>0?j-1:-1,x<WW-1?j+1:-1,y>0?j-WW:-1,y<WH-1?j+WW:-1])if(z>=0&&map[z]&&!seen[z]){seen[z]=1;q[tail++]=z;}}
  const townMask=new Uint8Array(WW*WH);for(let t of towns)for(let y=Math.max(0,t.y-t.ry-3);y<=Math.min(WH-1,t.y+t.ry+3);y++)for(let x=Math.max(0,t.x-t.rx-3);x<=Math.min(WW-1,t.x+t.rx+3);x++)townMask[idx(x,y)]=1;
  const busy=new Set([...g.npcs,...objects].map(o=>Math.floor(o.y/T)*WW+Math.floor(o.x/T)));
  function pickSpot(x,y,b,spacing=3,nearWater=false){
   for(let radius=0;radius<64;radius++)for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){
    if(Math.max(Math.abs(dx),Math.abs(dy))!==radius)continue;let a=x+dx,z=y+dy,i=idx(a,z);
    if(a<2||z<2||a>=WW-2||z>=WH-2||!seen[i]||biome[i]!==b||busy.has(i)||townMask[i]||objects.some(o=>Math.hypot(o.x-px(a),o.y-px(z))<spacing*T))continue;
    if(nearWater&&![i-1,i+1,i-WW,i+WW,i-2,i+2,i-2*WW,i+2*WW].some(j=>terrain[j]===2||terrain[j]===11))continue;
    busy.add(i);return {x:a,y:z};
   }return null;
  }
  function point(id,type,name,p,b,extra={}){if(!p)return null;let o={id,type,name,x:px(p.x),y:px(p.y),tx:p.x,ty:p.y,biome:b,...extra};objects.push(o);return o;}
  function prop(x,y,b,type,size,variant=0){if(x>1&&x<WW-2&&y>1&&y<WH-2)scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:b+'/'+type+'/'+variant,size});}
  for(let b=0;b<8;b++){
   let r=RD.regions[b],t=towns.find(t=>t.biome===b),p=pickSpot(...r.secretXY,b,4);
   let secret=point('secret-'+b,'world-secret',r.secret,p,b);if(secret){sites.push(secret);prop(p.x-1,p.y-1,b,'arch',104);prop(p.x+1,p.y+1,b,'ruin',76);}
   p=pickSpot(...r.bossXY,b,4);let boss=point('worldboss-'+b,'world-boss',r.boss,p,b);if(boss){specials.push(boss);for(let z=0;z<8;z++){let a=z*Math.PI/4;prop(p.x+Math.round(Math.cos(a)*3),p.y+Math.round(Math.sin(a)*3),b,z%2?'obelisk':'ruin',96,z%3);}}
   p=pickSpot(...r.rareXY,b,4);let rare=point('rare-'+b,'world-rare',r.rare,p,b);if(rare)specials.push(rare);
   p=pickSpot(...r.site,b,3);let ev=point('event-'+b,'world-event',r.event,p,b);if(ev){sites.push(ev);prop(p.x-2,p.y,b,b===0?'wagon':b===2?'forge':b===4?'obelisk':'arch',128);}
   // Profession nodes follow the land: ores at rock/quarries, herbs in glades, fish on actual shores.
   const spots={mining:[],herbalism:[],fishing:[]};
   for(let i=0;i<tail;i++){let j=q[i],x=j%WW,y=Math.floor(j/WW);if(biome[j]!==b||x<3||y<3||x>=WW-3||y>=WH-3||townMask[j])continue;
    let k=terrain[j],near=[j-1,j+1,j-WW,j+WW,j-2,j+2,j-2*WW,j+2*WW];
    if(near.some(n=>terrain[n]===2)&&![1,4,5,14].includes(k))spots.fishing.push({x,y});
    if((k===13||k===6||k===11&&near.some(n=>terrain[n]===3)||near.some(n=>terrain[n]===3||terrain[n]===10))&&![1,4,5,14].includes(k))spots.mining.push({x,y});
    if([0,7,8,9,12].includes(k))spots.herbalism.push({x,y});
   }
   for(let j=0;j<36;j++){
    let kind=j%3===0?'mining':j%3===1?'herbalism':'fishing',pool=spots[kind],start=Math.floor(hash(b,j,249)*pool.length);p=null;
    for(let attempt=0;attempt<Math.min(pool.length,300);attempt++){let z=pool[(start+attempt*29)%pool.length],index=idx(z.x,z.y);if(busy.has(index)||objects.some(o=>Math.hypot(o.x-px(z.x),o.y-px(z.y))<T*2.7))continue;p=z;busy.add(index);break;}
    if(!p&&kind!=='fishing')p=pickSpot(t.x+Math.round(Math.cos(j*2.4)*24),t.y+Math.round(Math.sin(j*2.4)*24),b,2);
    if(!p)continue;
    let label=kind==='mining'?['Iron vein','Bog iron','Copper seam','Moonstone vein','Frostsilver vein','Moss iron','Obsidian seam','Star metal'][b]:kind==='herbalism'?['Goldleaf','Marsh mint','Ember sage','Moonbell','Snowbloom','Elder fern','Ash thistle','Stargrass'][b]:['Ripple pool','Reedwater pool','Warmwater spring','Mirror pool','Ice fishing hole','Deepwood brook','Sable spring','Starlit oasis'][b];
    let o=point('node-'+b+'-'+j,'world-resource',label,p,b,{profession:kind,required:1+Math.floor(b/2)*2});if(o)resources.push(o);
   }
   // Traveling traders walk the connected local roads, pausing by nearby settlements and landmarks.
   let nearby=towns.filter(o=>o.biome===b&&o!==t).sort((a,z)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(z.x-t.x,z.y-t.y)).slice(0,2),waypoints=[t,...nearby].map(o=>({x:o.x,y:o.y}));
   // Use reachable map path, not straight-line movement through rivers, structures or hills.
   let path=[];function pathTo(a,z){let start=idx(a.x,a.y),end=idx(z.x,z.y);
    function search(roadsOnly){let que=new Int32Array(WW*WH),prev=new Int32Array(WW*WH);prev.fill(-2);prev[start]=-1;que[0]=start;let nQ=1;
     for(let k=0;k<nQ;k++){let i=que[k];if(i===end)break;let x=i%WW,y=Math.floor(i/WW);for(let n of [x>0?i-1:-1,x<WW-1?i+1:-1,y>0?i-WW:-1,y<WH-1?i+WW:-1])if(n>=0&&map[n]&&prev[n]===-2&&(!roadsOnly||[1,4,5,14].includes(terrain[n])||n===end)){que[nQ++]=n;prev[n]=i;}}
     if(prev[end]===-2)return null;let list=[];for(let i=end;i!==-1;i=prev[i])list.push({x:i%WW,y:Math.floor(i/WW)});return list.reverse();
    }return search(true)||search(false)||[a];
   }
   for(let j=0;j<waypoints.length;j++)path.push(...pathTo(waypoints[j],waypoints[(j+1)%waypoints.length]).slice(0,-1));if(path.length<2)path=waypoints;
   let cart=point('cart-'+b,'world-cart',r.merchants,path[0],b,{route:b});routes.push({id:cart.id,path});
  }
  // Distinct settlements: civic buildings, smaller homes, fenced gardens and regional market structures.
  for(let t of towns){let b=t.biome;for(let a of buildings.filter(a=>a.town===t.id)){a.variant=b;a.size=a.type==='hall'?142:a.type==='tower'?112:a.type==='forge'?122:a.type==='inn'?110:100;}
   for(let [dx,dy,k,size] of [[-6,0,'lantern',48],[6,0,'lantern',48],[0,4,'well',69],[-3,-4,'banner',65],[3,-4,'banner',65],[-5,5,'crate',55],[5,5,'crate',55]])prop(t.x+dx,t.y+dy,b,k,size);
   if(t.kind==='city')for(let dx of [-t.rx+3,t.rx-3])prop(t.x+dx,t.y-t.ry+2,b,'banner',72);if(t.id==='reed')for(let dx of [-6,6])prop(t.x+dx,t.y+4,b,'wagon',80);if(t.id==='briar')for(let dx of [-6,6])prop(t.x+dx,t.y+4,b,'tree',135);
  }
  // Landmark and camp-specific recognizable architecture.
  for(let l of landmarks){prop(l.x-2,l.y-1,l.biome,'obelisk',118);prop(l.x+2,l.y-1,l.biome,'arch',108);}
  for(let c of camps){let n=Number(c.id.slice(-1));for(let j=0;j<3;j++){let a=j*2.1;prop(c.x+Math.round(Math.cos(a)*2.5),c.y+Math.round(Math.sin(a)*2.5),c.biome,['tent','ruin','wall','rock'][n%4],92,j);}}
 }
 function cooldown(id){return Math.max(0,(P().nodes[id]||0)-now());}
 function ready(o){return cooldown(o.id)===0;}
 function near(id,range=62){return run?.mode==='world'?run.objects.find(o=>o.id===id&&dist(o,run.player)<=range):null;}
 function dangerClose(){return run?.enemies.some(e=>e.hp>0&&e.alert&&dist(e,run.player)<250);}
 function interact(o){
  if(o.type==='world-resource'){let p=RD.professions.find(p=>p.id===o.profession),lvl=level(p.id);modal('<div class="eyebrow">WILDERNESS GATHERING</div><h2>'+esc(o.name)+'</h2><p>'+p.name+' level '+lvl+' · requires '+o.required+'</p><p>'+(!ready(o)?'This site regenerates in '+Math.ceil(cooldown(o.id)/1000)+' seconds.':dangerClose()?'Defeat nearby enemies before gathering.':'Gather '+p.label.toLowerCase()+' and gain profession experience.')+'</p><button class="primary wide" '+(!ready(o)||lvl<o.required||dangerClose()?'disabled':'')+' onclick="Realm.gather(\''+o.id+'\')">'+p.verb+'</button><button class="wide" onclick="hideModal()">Leave</button>');return true;}
  if(o.type==='world-secret'){if(P().secrets.includes(o.id)){notify('You have already explored this secret.');return true;}if(dangerClose()){notify('Clear nearby enemies before investigating.');return true;}P().secrets.push(o.id);material('sigil',1);material('star',1);profile.gold+=40+o.biome*20;faction(o.biome,45);save();modal('<div class="eyebrow">SECRET LOCATION DISCOVERED</div><h2>'+esc(o.name)+'</h2><p>You uncovered a hidden cache of ancient remains. The discovery is permanently recorded.</p><p>1 ancient sigil · 1 star fragment · '+(40+o.biome*20)+' gold · 45 reputation</p><button class="primary wide" onclick="hideModal()">Continue exploring</button>');return true;}
  if(o.type==='world-boss'||o.type==='world-rare'){notify(ready(o)?'Dangerous creature nearby — prepare for combat.':'The creature was defeated. Return later.');return true;}
  if(o.type==='world-cart'){cartModal(o.id);return true;}
  if(o.type==='world-event'){eventModal(o.id);return true;}
  return false;
 }
 function gather(id){let o=near(id),a=P();if(!o||o.type!=='world-resource'||!ready(o)||dangerClose()||level(o.profession)<o.required)return;let p=RD.professions.find(p=>p.id===o.profession);let n=1+Math.floor(level(p.id)/8)+Math.floor(o.biome/3);material(p.material,n);profession(p.id,25+o.biome*5);a.nodes[id]=now()+150000;faction(o.biome,2);save();hideModal();notify('Collected '+n+' '+p.label+' · '+p.name+' Lv '+level(p.id));}
 const incidents=[
  {kind:'defend',n:5,desc:'The Sable Cart has been ambushed. Clear the attackers to reopen the caravan route.'},
  {kind:'supply',cost:[['fish',3],['ore',2]],desc:'Flooding stranded the boardwalk workers. Deliver river food and ore to restore the causeway.'},
  {kind:'supply',cost:[['ore',5],['alloy',2]],desc:'The forge convoy lost a wheel. Deliver raw metal and tempered alloy for the repairs.'},
  {kind:'explore',need:'secret-3',desc:'A missing astronomer left a clue pointing toward the Hidden Meridian. Discover it and report back.'},
  {kind:'defend',n:6,desc:'Ice marauders threaten survivors of the avalanche. Break their assault.'},
  {kind:'defend',n:7,cost:[['herbs',4]],desc:'The grove is besieged by blighted creatures. Purge them, then offer herbs to cleanse the shrine.'},
  {kind:'defend',n:8,desc:'Light the black beacon and defeat the creatures drawn to its signal.'},
  {kind:'supply',cost:[['star',2],['sigil',1]],need:'secret-7',desc:'Discover the Starless Vault, then stabilize the fallen star with relic fragments.'}
 ];
 function eventModal(id){let o=near(id);if(!o)return;let z=incidents[o.biome],st=run.eventProgress?.[id],cost=z.cost||[],good=cost.every(([m,n])=>has(m,n))&&(!z.need||P().secrets.includes(z.need));let fight=z.kind==='defend',done=!fight||st?.kills>=z.n;
  modal('<div class="eyebrow">REGIONAL INCIDENT</div><h2>'+esc(o.name)+'</h2><p>'+esc(z.desc)+'</p>'+(fight?'<p>Enemies defeated: '+(st?.kills||0)+' / '+z.n+'</p>':'')+(cost.length?'<p>Supplies: '+cost.map(([m,n])=>n+' '+RD.materials[m]+' (have '+P().materials[m]+')').join(' · ')+'</p>':'')+'<p>Reward: regional reputation and gold. Incidents recur after ten minutes.</p><button class="primary wide" '+(!ready(o)||done&&(!good||dangerClose())||fight&&!done&&dangerClose()?'disabled':'')+' onclick="Realm.event(\''+id+'\')">'+(!ready(o)?'Incident already resolved':fight&&!done?'Challenge attackers':z.kind==='explore'?'Report discovery':'Complete incident')+'</button><button class="wide" onclick="hideModal()">Leave</button>');
 }
 function event(id){let o=near(id);if(!o||o.type!=='world-event'||!ready(o)||dangerClose())return;let z=incidents[o.biome],cost=z.cost||[],st=(run.eventProgress??={})[id]??={kills:0};
  if(z.kind==='defend'&&st.kills<z.n){let remaining=z.n-st.kills,live=run.enemies.filter(e=>e.eventId===id&&e.hp>0).length,b=o.biome,old=run.biome;run.biome=b;
   for(let j=0;j<remaining-live;j++){let a=j*Math.PI*2/Math.max(1,remaining-live),x=o.x+Math.cos(a)*65,y=o.y+Math.sin(a)*65;if(!passable(x,y,8)){x=o.x;y=o.y;}let e=makeEnemy(pick(D.biomes[b].monsters),{x,y});e.eventId=id;e.worldBiome=b;e.alert=true;run.enemies.push(e);}
   run.biome=old;save();hideModal();notify('Defend the site! Return to the marker after the attackers fall.');return;
  }
  if(cost.some(([m,n])=>!has(m,n))||z.need&&!P().secrets.includes(z.need))return;
  for(let [m,n] of cost)material(m,-n);P().nodes[id]=now()+600000;P().events[id]=(P().events[id]||0)+1;delete run.eventProgress[id];profile.gold+=60+o.biome*22;faction(o.biome,45+o.biome*5);save();hideModal();notify('Incident resolved · reputation earned');}
 function cartModal(id){let o=near(id,70);if(!o||o.type!=='world-cart')return;let a=P(),b=o.biome,cost=35+b*7,can=now()-(a.cartStock[id]||0)>300000;modal('<div class="eyebrow">TRAVELING MERCHANT</div><h2>'+esc(o.name)+'</h2><p>Traveling between local roads and waystations. Stock replenishes every five minutes.</p><p>'+coins()+' gold · '+factionOf(b).name+' '+rank(factionOf(b).id)+'</p><button class="wide" '+(!can||coins()<cost?'disabled':'')+' onclick="Realm.cartBuy(\''+id+'\',\'supplies\')">Gathering bundle · '+cost+' gold</button><button class="wide" '+(!can||coins()<cost+15||run.player.flasks>=5?'disabled':'')+' onclick="Realm.cartBuy(\''+id+'\',\'flask\')">Travel flask · '+(cost+15)+' gold</button><button class="wide" onclick="hideModal()">Continue journey</button>');}
 function cartBuy(id,type){let o=near(id,70),a=P();if(!o||o.type!=='world-cart'||now()-(a.cartStock[id]||0)<=300000||!['supplies','flask'].includes(type)||type==='flask'&&run.player.flasks>=5)return;let cost=35+o.biome*7+(type==='flask'?15:0);if(!pay(cost))return;a.cartStock[id]=now();if(type==='flask')run.player.flasks=Math.min(5,run.player.flasks+1);else{material(['ore','herbs','fish'][o.biome%3],3+Math.floor(o.biome/2));}save();cartModal(id);}
 function getMount(){return RD.mounts.find(m=>m.id===P().mount&&P().mounts.includes(m.id));}
 function mounted(){return !!(run?.mode==='world'&&run.mounted&&getMount());}
 function dismount(){if(run?.mounted){run.mounted=false;notify('Dismounted');}}
 function toggleMount(){if(!run||run.mode!=='world'||paused)return;if(run.mounted){dismount();return;}if(!getMount()){notify('Visit a settlement stable in the Expedition Ledger.');return;}if(dangerClose()){notify('Cannot mount during combat.');return;}run.mounted=true;notify('Mounted · '+getMount().name);}
 function buyMount(id){let m=RD.mounts.find(m=>m.id===id),a=P();if(!m||run&&!town()||a.mounts.includes(id)||a.rep[m.faction]<m.rep||!pay(m.cost))return;a.mounts.push(id);a.mount=id;save();ledger('mounts');}
 function selectMount(id){if(!P().mounts.includes(id)||run&&!town())return;P().mount=id;if(run)run.mounted=false;save();ledger('mounts');}
 function spawnSpecial(o){
  if(!run||!ready(o)||run.enemies.some(e=>e.specialId===o.id)||run.enemies.length>=43||dist(o,run.player)>530)return;
  const scene=PaintedRealm.at(run.player.x,run.player.y),target=PaintedRealm.at(o.x,o.y);
  if(!scene||scene!==target||!scene.t.wilderness||!passable(o.x,o.y,o.type==='world-boss'?20:11))return;
  if((run.dormantInstances?.[scene.d.id]||[]).some(e=>e.specialId===o.id&&e.hp>0))return;
  let b=o.biome,old=run.biome;run.biome=b;let type=D.biomes[b].monsters[o.type==='world-boss'?4:Math.min(2,b%4)],e=makeEnemy(type,{x:o.x,y:o.y},o.type==='world-boss');run.biome=old;
  e.specialId=o.id;e.instanceId=scene.d.id;e.worldBiome=b;e.name=o.name;e.elite=true;e.mod='';e.alert=false;e.homeX=o.x;e.homeY=o.y;
  if(o.type==='world-boss'){e.worldBoss=true;e.hp=e.maxhp=Math.round((600+b*280)*difficultyInfo().hp);e.dmg=(19+b*6)*difficultyInfo().dmg;e.speed=53+b*2;e.r=22;}
  else{e.rare=true;e.kind=['charge','healer','ambush','ranged','tank','charge','bomber','ambush'][b];e.hp=e.maxhp=Math.round((120+b*40)*difficultyInfo().hp);e.dmg=(12+b*4)*difficultyInfo().dmg;e.r=13;e.speed=65+b*4;}
  run.enemies.push(e);
 }
 function tick(dt){if(!run||run.mode!=='world')return;pulse+=dt;let p=run.player;if(run.mounted&&dangerClose())dismount();if(pulse<.25)return;pulse=0;
  for(let route of routes){let cart=run.objects.find(o=>o.id===route.id),path=route.path;if(cart&&path.length){let at=(run.time*.72+route.id.charCodeAt(route.id.length-1)*11)%path.length,a=path[Math.floor(at)],b=path[(Math.floor(at)+1)%path.length],v=at%1;cart.x=px(a.x+(b.x-a.x)*v);cart.y=px(a.y+(b.y-a.y)*v);}}
  for(let o of run.objects)if(o.type==='world-boss'||o.type==='world-rare'){
   if(o.type==='world-rare'&&!run.enemies.some(e=>e.specialId===o.id)){let phase=run.time*.025+o.biome*1.9,x=px(o.tx)+Math.cos(phase)*190,y=px(o.ty)+Math.sin(phase)*160;if(passable(x,y,12)&&!World.safeAt(x,y)){o.x=x;o.y=y;}}
   spawnSpecial(o);
  }
  // Rare monsters patrol around their lairs when not in combat; position remains bounded.
  for(let e of run.enemies)if(e.rare&&!e.alert&&e.hp>0){let a=run.time*.24+e.worldBiome,tx=e.homeX+Math.cos(a)*85,ty=e.homeY+Math.sin(a)*85,ang=Math.atan2(ty-e.y,tx-e.x);move(e,Math.cos(ang)*7,Math.sin(ang)*7,e.r-2);}
 }
 function setItem(id,slot,depth=23){let t=RD.classTraits[id],i=makeItem(Math.max(23,depth),0,slot,4);i.setClass=id;i.setId=id+'-'+slot;i.name=t.set+' · '+caps(slot);return i;}
 function ownsSet(id,slot){let key=id+'-'+slot,items=[...profile.stash,...Object.values(hero(id).gear),...(run?[...run.pack,...Object.values(run.gear),...run.objects.filter(o=>o.type==='loot'&&!o.used).map(o=>o.item)]:[])];return items.some(i=>i?.setId===key);}
 function giveSet(id,slot,depth){let a=P(),key=id+'-'+slot;if(ownsSet(id,slot))return false;let item=setItem(id,slot,depth);if(run){if(run.pack.length>=48)run.objects.push({id:uid(),type:'loot',item,x:run.player.x,y:run.player.y});else collectItem(item);}else{if(profile.stash.length>=300)return false;profile.stash.push(item);}if(!a.setsFound.includes(key))a.setsFound.push(key);return true;}
 function onKill(e){if(!run)return;let b=e.worldBiome??run.biome,a=P();
  if(run.mode==='world'){
   if(e.eventId&&!e.child&&run.eventProgress?.[e.eventId])run.eventProgress[e.eventId].kills++;
   if(e.worldBoss||e.rare){a.nodes[e.specialId]=now()+(e.worldBoss?900000:720000);let tab=e.worldBoss?'bosses':'rares';a[tab][e.specialId]=(a[tab][e.specialId]||0)+1;faction(b,e.worldBoss?110:32);material(e.worldBoss?'sigil':'star',e.worldBoss?2:1);run.gold+=Math.floor((e.worldBoss?80+b*28:25+b*10)*.5);run.earnedObjective=true;notify(e.name+' defeated · reputation and relic materials');
    if(e.worldBoss&&b>=3&&a.rep[factionOf(b).id]>=300&&Math.random()<.12){let slot=pick(RD.setSlots.filter(s=>!ownsSet(run.hero,s)));if(slot)giveSet(run.hero,slot,23+b*3);}
   }
  } else if(e.kind==='boss'){faction(b,e.minorGuardian?6:20+b*3);if(!e.minorGuardian&&run.floor>=20&&Math.random()<.08){let slot=pick(RD.setSlots.filter(s=>!ownsSet(run.hero,s)));if(slot)giveSet(run.hero,slot,depthFor());}}
  if(run.hero==='necromancer'&&run.allies.length<4&&Math.random()<.30)summon({x:e.x,y:e.y,life:9,atk:0,color:'#a4bca7',damage:run.stats.dmg*.36});
 }
 function talentNodes(id){let t=RD.classTraits[id];return [
  {name:t.talent,stat:t.stat,v:t.value,branch:'Identity',req:3},{name:t.name+' mastery',stat:'skillPower',v:.035,branch:'Identity',req:10,prev:0},{name:'Master of '+t.name,stat:'trait',v:.07,branch:'Identity',req:20,prev:1},
  {name:'Hardy traveler',stat:'hp',v:5,branch:'Survival',req:3},{name:'Tempered defenses',stat:'armor',v:1.1,branch:'Survival',req:10,prev:3},{name:'Unbroken will',stat:'energy',v:8,branch:'Survival',req:20,prev:4},
  {name:'Focused discipline',stat:'dmg',v:1.2,branch:'Technique',req:3},{name:'Measured precision',stat:'crit',v:.018,branch:'Technique',req:10,prev:6},{name:'Battle cadence',stat:'skillCD',v:.023,branch:'Technique',req:20,prev:7}
 ];}
 function talentRanks(id){return P().talents[id]??=Array(9).fill(0);}
 function talentPoints(id){return Math.max(0,Math.floor(mastery(id)/2)-talentRanks(id).reduce((a,b)=>a+b,0));}
 function applyStats(id,gear,s){s.trait=0;let ranks=talentRanks(id),nodes=talentNodes(id);for(let i=0;i<9;i++)s[nodes[i].stat]=(s[nodes[i].stat]||0)+ranks[i]*nodes[i].v;
  let n=Object.values(gear||{}).filter(i=>i.setClass===id).length;s.setPieces=n;if(n>=2){s.hp+=18;s.dmg+=4;}if(n>=4){s.skillPower+=.13;s.armor+=3;s.trait+=.12;}if(n>=6){s.skillCD+=.10;s.trait+=.23;s.energy+=15;}
 }
 function buyTalent(id,i){if(run&&!town()||id!==(run?.hero||selected))return;let ns=talentNodes(id),r=talentRanks(id),n=ns[i];if(!n||mastery(id)<n.req||r[i]>=3||talentPoints(id)<1||n.prev!==undefined&&r[n.prev]<2)return;r[i]++;if(run)recalc();save();talents(id);}
 function talents(id=run?.hero||selected){let c=classBy(id),rr=talentRanks(id),ns=talentNodes(id),points=talentPoints(id);modal('<div class="eyebrow">CLASS SPECIALIZATION</div><h2>'+esc(c.name)+'</h2><p>'+esc(c.traitDesc)+'</p><p>Mastery '+mastery(id)+' · '+points+' specialization points. Gain one point every two mastery levels, independent of mastery paths.</p>'+['Identity','Survival','Technique'].map((b,j)=>'<h3>'+b+'</h3><div class="talent-grid">'+ns.slice(j*3,j*3+3).map((n,k)=>{let i=j*3+k,locked=mastery(id)<n.req||n.prev!==undefined&&rr[n.prev]<2;return '<div class="tile"><b>'+esc(n.name)+'</b><p>'+rr[i]+'/3 · '+(n.stat==='trait'?Math.round(n.v*100)+'% stronger class mechanic':statText(n.stat,n.v))+'</p><small>Mastery '+n.req+(n.prev!==undefined?' · prior rank 2':'')+'</small><button '+(locked||rr[i]>=3||points<=0||run&&!town()?'disabled':'')+' onclick="Realm.buyTalent(\''+id+'\','+i+')">Train</button></div>';}).join('')+'</div>').join('')+'<button class="wide" onclick="Realm.ledger(\'classes\')">Back to ledger</button>');}
 function basic(e,d){let r=run,p=r.player,s=r.stats,t=RD.classTraits[r.hero],m=1+(s.trait||0);p.combo=(p.combo||0)+1;let n=p.combo,distp=dist(p,e),boss=e.kind==='boss';
  switch(t.type){
   case 'ward':if(n%3===0)p.guard=Math.max(p.guard,.55*m);break;
   case 'distance':d*=distp>165?1+.28*m:distp<65?.72:1;break;
   case 'venom':e.poison=Math.min(3.5,Math.max(e.poison||0,2*m));if(n%3===0)e.mark=Math.max(e.mark,2);break;
   case 'fire':if(n%3===0){for(let z of r.enemies)if(z!==e&&z.hp>0&&dist(z,e)<48&&lineClear(e,z))damageEnemy(z,d*.55*m,false);r.fx.push({type:'ring',x:e.x,y:e.y,radius:48,color:'#f0a25c',visual:'fire',life:.24,max:.24});}break;
   case 'combo':p.flow=Math.min(8,(p.flow||0)+1);p.flowTime=3.5;d*=1+.016*p.flow;if(n%4===0){d*=1+.5*m;e.stun=Math.max(e.stun,boss?.12:.55*m);}break;
   case 'heal':if(n%4===0)p.hp=Math.min(s.hp,p.hp+s.hp*.018*m);break;
   case 'rage':d*=1+(1-p.hp/s.hp)*.55*m;break;
   case 'chill':if(e.chill>0&&n%3===0)d*=1.22;e.chill=.8*m;if(n%3===0)e.stun=Math.max(e.stun,boss?.12:.65*m);break;
   case 'root':if(n%3===0)e.stun=Math.max(e.stun,boss?.10:.5*m);break;
   case 'tip':d*=distp>55?1+.35*m:distp<27?.72:1;break;
   case 'rune':if(n%4===0){d*=1+.3*m;for(let z of r.enemies)if(z!==e&&z.hp>0&&dist(z,e)<42&&lineClear(e,z))damageEnemy(z,d*.35,false);}break;
   case 'riposte':if(p.riposte){d*=1+.6*m;p.riposte=false;}break;
   case 'arc':if(n%3===0){let z=r.enemies.find(z=>z!==e&&z.hp>0&&dist(z,e)<100&&lineClear(e,z));if(z){damageEnemy(z,d*.65*m,false);r.fx.push({type:'beam',x:e.x,y:e.y,x2:z.x,y2:z.y,life:.2,max:.2,color:'#f4e99b'});}}break;
   case 'pack':if(e.mark>0)d*=1+.24*m;if(n%4===0){e.mark=Math.max(e.mark,2);if(r.allies.length<3)summon({x:p.x,y:p.y,life:5,atk:0,color:'#cab18e',damage:d*.32*m});}break;
   case 'spectral':p.souls=Math.min(5,(p.souls||0)+1);if(p.souls===5)d*=1+.08*m;break;
   case 'faith':p.faith=Math.min(6,(p.faith||0)+1);break;
   case 'judgment':if(e.mark>0)d*=1+.17*m;if(n%3===0)e.mark=Math.max(e.mark,4);break;
   case 'fate':if(n%4===0){e.mark=Math.max(e.mark,2*m);p.energy=Math.min(s.energy,p.energy+5);}break;
  }return d;
 }

 function signature(a,d){let r=run,p=r.player,s=r.stats,c=classBy(r.hero),t=RD.classTraits[r.hero],power=1+(s.trait||0),col=c.color;
  const dir=(e)=>Math.abs(Math.atan2(Math.sin(Math.atan2(e.y-p.y,e.x-p.x)-a),Math.cos(Math.atan2(e.y-p.y,e.x-p.x)-a)));
  const hit=(rad,damage,cb,cone=3.15)=>{for(let e of r.enemies)if(e.hp>0&&dist(p,e)<rad+e.r&&dir(e)<cone&&lineClear(p,e)){damageEnemy(e,damage);if(e.hp>0&&cb)cb(e);}};
  switch(r.hero){
   case 'deepdwarf':case 'vanguard':p.guard=3.5*power;hit(74,d*1.25,e=>e.mark=4,.95);ring(74,col);break;
   case 'ranger':shot(p.x,p.y,a,d*2.6,555,460,{pierce:true,mark:4,stun:.6,r:5,color:col});break;
   case 'darkelf':case 'cutpurse':p.invul=.50;for(let i=0;i<12;i++)move(p,Math.cos(a)*7,Math.sin(a)*7);hit(76,d*1.1,e=>e.poison=5*power);ring(76,col);break;
   case 'pyromancer':{let x=p.x+Math.cos(a)*82,y=p.y+Math.sin(a)*82;if(!openAt(x,y)||!lineClear(p,{x,y})){x=p.x;y=p.y;}r.mines.push({x,y,life:12,dmg:d*3.4*power,color:'#f68a54'});r.fx.push({type:'ring',x,y,radius:80,color:'#ff935b',visual:'fire',life:.45,max:.45});break;}
   case 'monk':{let flow=p.flow||0;p.flow=0;hit(68,d*3.5*power*(1+.025*flow),e=>e.stun=e.kind==='boss'?.25:1.35,.66);r.fx.push({type:'slash',x:p.x,y:p.y,a,radius:68,color:'#e7c28e',life:.4,max:.4});break;}
   case 'templar':p.guard=3.4*power;p.hp=Math.min(s.hp,p.hp+s.hp*.19);hit(78,d*1.5,e=>e.stun=.5);ring(78,'#f5db9d');break;
   case 'berserker':p.fury=5*power;hit(95,d*(1.8+(1-p.hp/s.hp)*.9));ring(95,col);break;
   case 'necromancer':if(r.allies.length){for(let ally of r.allies.slice(0,4)){for(let e of r.enemies)if(e.hp>0&&dist(ally,e)<95&&lineClear(ally,e)){damageEnemy(e,d*1.35*power);e.poison=2.8;}r.fx.push({type:'ring',x:ally.x,y:ally.y,radius:95,color:col,visual:'poison',life:.4,max:.4});}r.allies=[];}else{hit(105,d*1.3,e=>e.poison=4);ring(105,col);}break;
   case 'frost':shot(p.x,p.y,a,d*2.3,455,410,{pierce:true,stun:1.45*power,r:6,color:'#b4eafa'});break;
   case 'druid':hit(100,d*.8,e=>e.stun=e.kind==='boss'?.18:1.35);summon({x:p.x,y:p.y+8,life:19*power,atk:0,color:col,damage:d*.72});ring(100,col);break;
   case 'lancer':{let hitIds=new Set();p.invul=.28;for(let i=0;i<17;i++){move(p,Math.cos(a)*8,Math.sin(a)*8);for(let e of r.enemies)if(e.hp>0&&!hitIds.has(e.id)&&dist(e,p)<28){hitIds.add(e.id);damageEnemy(e,d*2.25*power);}}r.fx.push({type:'slash',x:p.x,y:p.y,a,radius:49,color:col,life:.3,max:.3});break;}
   case 'tinkerer':case 'gunsmith':for(let j=-1;j<=1;j++)shot(p.x,p.y,a+j*.18,d*1.45,430,370,{pierce:true,r:5,color:col});break;
   case 'duelist':p.invul=.48;p.riposte=true;for(let i=0;i<9;i++)move(p,Math.cos(a)*7,Math.sin(a)*7);hit(51,d*1.55,null,.8);ring(42,col);break;
   case 'storm':{let cur=p,ids=new Set();for(let i=0;i<6;i++){let e=r.enemies.filter(e=>e.hp>0&&!ids.has(e.id)&&dist(e,cur)<175&&lineClear(cur,e)).sort((x,y)=>dist(x,cur)-dist(y,cur))[0];if(!e)break;ids.add(e.id);r.fx.push({type:'beam',x:cur.x,y:cur.y,x2:e.x,y2:e.y,color:'#f7ebad',visual:'storm',life:.35,max:.35});damageEnemy(e,d*1.7*power);e.stun=.4;cur=e;}break;}
   case 'warden':{let e=r.enemies.filter(e=>e.hp>0&&dist(e,p)<215&&lineClear(p,e)).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(e)e.mark=6;for(let i=0;i<2;i++)summon({x:p.x+int(-12,12),y:p.y+int(-12,12),life:10*power,atk:0,color:col,damage:d*.53});ring(64,col);break;}
   case 'cleric':{let faith=p.faith||0;p.faith=0;r.sanctum={x:p.x,y:p.y,life:6,pulse:0,power:d*(.65+faith*.045)*power,healing:s.hp*(.012+faith*.0015)*power};ring(105,'#9de9cd',.6);break;}
   case 'paladin':{for(let e of r.enemies)if(e.hp>0&&dist(p,e)<108+e.r&&dir(e)<1.25&&lineClear(p,e)){let marked=e.mark>0;damageEnemy(e,d*(marked?2.6:1.65)*power);if(e.hp>0){e.stun=Math.max(e.stun,e.kind==='boss'?.14:marked?1.1:.35);e.mark=0;}}ring(108,'#ffe0a0',.5);break;}
   case 'psion':case 'oracle':hit(190,d*.65,e=>{e.mark=5*power;e.chill=2;});p.energy=Math.min(s.energy,p.energy+11);ring(190,col);break;
  }
 }
 function chainReady(q){let a=P(),w=profile.world,k=q.need;if(q.kind==='discovery')return w.landmarks.includes(k[0])&&a.secrets.includes(k[1]);if(q.kind==='boss')return !!a.bosses[k[0]]&&a.rep[q.rep[0]]>=q.rep[1];if(q.kind==='craft')return has('ore',k[0])&&has('alloy',k[1])&&level('smithing')>=k[2];if(q.kind==='siteboss')return a.secrets.includes(k[0])&&!!a.bosses[k[1]];if(q.kind==='dual')return !!w.bosses['region-'+k[0]]&&!!a.bosses[k[1]];if(q.kind==='reputation')return a.secrets.includes(k[0])&&a.rep[k[1]]>=k[2];if(q.kind==='final')return a.secrets.includes(k[0])&&!!a.bosses[k[1]]&&profile.stats.deepest>=k[2];return false;}
 function chainAction(){let a=P(),q=RD.chain[a.chain],t=town();if(!q||t?.id!==q.town)return;if(!a.chainActive){a.chainActive=true;save();ledger('story');return;}if(!chainReady(q))return;
  if(a.chain===7){if(run.pack.length>=48){notify('Free pack space before claiming the final reward.');return;}let slot=RD.setSlots.find(s=>!ownsSet(run.hero,s));if(slot)giveSet(run.hero,slot,35);}
  if(q.kind==='craft'){material('ore',-12);material('alloy',-4);}a.chain++;a.chainActive=false;profile.gold+=q.reward;material('sigil',2);faction(t.biome,85);let unlocked=gainMastery(run.hero,140+a.chain*100);recalc();save();if(unlocked)showAscension(run.hero,true);else ledger('story');
 }
 function craft(kind){if(run&&!town())return;let a=P(),lvl=level('smithing'),id=run?.hero||selected;
  if(kind==='alloy'){if(!has('ore',3)||!pay(12))return;material('ore',-3);material('alloy',1);profession('smithing',35);}
  else if(kind==='flask'){if(!run||!has('herbs',3)||!has('fish',1)||run.player.flasks>=5)return;material('herbs',-3);material('fish',-1);run.player.flasks++;profession('herbalism',12);}
  else if(kind==='meal'){if(!run||!has('fish',3)||!has('herbs',1)||run.player.hp>=run.stats.hp)return;material('fish',-3);material('herbs',-1);run.player.hp=Math.min(run.stats.hp,run.player.hp+run.stats.hp*.22);profession('fishing',12);}
  else if(kind.startsWith('set-')){let slot=kind.slice(4),key=id+'-'+slot;if(!RD.setSlots.includes(slot)||lvl<12||profile.stats.deepest<20||!RD.factions.some(f=>a.rep[f.id]>=700)||ownsSet(id,slot)||!has('alloy',16)||!has('sigil',8)||!has('star',4)||coins()<850||(run?run.pack.length>=48:profile.stash.length>=300))return;if(!giveSet(id,slot,35))return;pay(850);material('alloy',-16);material('sigil',-8);material('star',-4);profession('smithing',180);}
  else return;save();ledger('professions');
 }
 function ledger(tab='overview'){let a=P(),t=town(),id=run?.hero||selected,can=!run||!!t,q=RD.chain[a.chain],m=getMount();
  let nav='<div class="realm-tabs">'+[['overview','Overview'],['story','Legend'],['factions','Factions'],['professions','Professions'],['mounts','Mounts'],['classes','Class sets']].map(([n,l])=>'<button class="'+(n===tab?'primary':'')+'" onclick="Realm.ledger(\''+n+'\')">'+l+'</button>').join('')+'</div>';
  let out='';
  if(tab==='overview')out='<div class="stats-grid"><div><small>Secrets</small><b>'+a.secrets.length+'/8</b></div><div><small>World bosses</small><b>'+Object.keys(a.bosses).length+'/8</b></div><div><small>Rare species</small><b>'+Object.keys(a.rares).length+'/8</b></div></div><p>Explore named places rather than only following roads. Gather materials, aid the settlements, earn reputation and uncover the Crown Saga.</p>'+RD.regions.map((r,b)=>'<div class="item"><b>'+esc(r.sub)+'</b><small>'+esc(r.terrain)+' · '+esc(r.architecture)+'</small><p class="small">Rumor: '+esc(r.hint)+'</p><small>'+ (a.bosses['worldboss-'+b]?'World boss defeated':'World boss: undiscovered')+' · '+(a.rares['rare-'+b]?'Rare defeated':'Rare creature: unseen')+' · '+(a.secrets.includes('secret-'+b)?'Secret found':'Secret undiscovered')+'</small></div>').join('');
  if(tab==='story')out='<h3>The Crown Saga</h3><p>Eight chapters travel across Emberreach. Begin each chapter with its local settlement. Progress persists between runs.</p>'+RD.chain.map((c,i)=>'<div class="item"><b>'+esc(c.name)+'</b><small>'+esc(c.text)+' · '+esc(World.towns.find(t=>t.id===c.town).name)+'</small><small>'+ (i<a.chain?'Completed':i===a.chain?(a.chainActive?(chainReady(c)?'Ready to turn in':'Active'):'Available'):'Locked')+'</small>'+(i===a.chain?'<button '+(t?.id!==c.town||a.chainActive&&!chainReady(c)?'disabled':'')+' onclick="Realm.chainAction()">'+(a.chainActive?'Claim chapter reward':'Begin chapter')+'</button>':'')+'</div>').join('')+'<p class="caption">Final chapter rewards a unique class set piece (if any remain undiscovered).</p>';
  if(tab==='factions')out=RD.factions.map(f=>{let n=a.rep[f.id],next=RD.ranks.find(r=>r[0]>n);return '<div class="item" style="--rarity:'+f.color+'"><div class="name">'+esc(f.name)+'</div><small>'+esc(f.desc)+'</small><b>'+rank(f.id)+' · '+n+' reputation</b><div class="progress"><i style="width:'+Math.min(100,n/(next?.[0]||1500)*100)+'%"></i></div><small>'+(next?'Next: '+next[1]+' at '+next[0]:'Highest standing')+' · Mount: '+esc(f.reward)+'</small></div>';}).join('')+'<p>Quest turn-ins, camps, world bosses, hidden sites and regional incidents grant local reputation. Reputation unlocks mounts and class-set crafting.</p>';
  if(tab==='professions')out='<div class="grid">'+RD.professions.map(p=>'<div class="tile"><b>'+p.icon+' '+p.name+'</b><p>Level '+level(p.id)+' · '+a.prof[p.id]+' XP</p></div>').join('')+'</div><h3>Material pouch</h3><div class="grid">'+Object.entries(RD.materials).map(([k,v])=>'<div class="tile"><small>'+v+'</small><b>'+a.materials[k]+'</b></div>').join('')+'</div><h3>Workshop recipes</h3><p>Craft at a settlement or in the main keep. Gathering materials are persistent.</p><button class="wide" '+(!can||!has('ore',3)||coins()<12?'disabled':'')+' onclick="Realm.craft(\'alloy\')">Smelt 1 alloy · 3 ore + 12 gold</button><button class="wide" '+(!run||!can||!has('herbs',3)||!has('fish',1)||run.player.flasks>=5?'disabled':'')+' onclick="Realm.craft(\'flask\')">Brew flask · 3 herbs + 1 fish</button><button class="wide" '+(!run||!can||!has('fish',3)||!has('herbs',1)?'disabled':'')+' onclick="Realm.craft(\'meal\')">Cook restorative meal · 3 fish + 1 herb</button><h3>Class set smithing</h3><p>Smithing Lv 12 · dungeon floor 20 · Honored faction · 16 alloy + 8 sigils + 4 star fragments + 850 gold per piece.</p>'+RD.setSlots.map(s=>'<button class="wide" '+(!can||ownsSet(id,s)||level('smithing')<12||profile.stats.deepest<20||!RD.factions.some(f=>a.rep[f.id]>=700)||!has('alloy',16)||!has('sigil',8)||!has('star',4)||coins()<850?'disabled':'')+' onclick="Realm.craft(\'set-'+s+'\')">Forge '+esc(caps(s))+(ownsSet(id,s)?' · owned':a.setsFound.includes(id+'-'+s)?' · reforge':'')+'</button>').join('');
  if(tab==='mounts')out='<p>Acquire mounts at a settlement or keep once reputation and gold requirements are met. Mount with V or the Mount button; combat automatically dismounts. Mounts do not work underground.</p>'+RD.mounts.map(x=>'<div class="item"><b>'+esc(x.name)+'</b><small>'+Math.round((x.speed-1)*100)+'% travel speed · '+esc(RD.factions.find(f=>f.id===x.faction).name)+' · '+x.rep+' reputation</small><button '+(!can||a.mount===x.id||!a.mounts.includes(x.id)&&(a.rep[x.faction]<x.rep||coins()<x.cost)?'disabled':'')+' onclick="Realm.'+(a.mounts.includes(x.id)?'selectMount':'buyMount')+'(\''+x.id+'\')">'+(a.mount===x.id?'Selected':a.mounts.includes(x.id)?'Select':'Acquire · '+x.cost+' gold')+'</button></div>').join('');
  if(tab==='classes'){let c=classBy(id),trait=RD.classTraits[id],gear=run?.gear||hero(id).gear,n=Object.values(gear).filter(i=>i.setClass===id).length;out='<h3>'+esc(c.name)+' · '+esc(trait.name)+'</h3><p>'+esc(trait.desc)+'</p><button class="wide" onclick="Realm.talents(\''+id+'\')">Specialization tree · '+talentPoints(id)+' points</button><div class="item"><div class="name">'+esc(trait.set)+'</div><p>'+n+'/6 equipped · '+a.setsFound.filter(k=>k.startsWith(id+'-')).length+'/6 discovered</p><small>2 pieces: +18 health, +4 damage</small><small>4 pieces: +13% skill damage, +3 armor, improved trait; first skill restores class resource or grants energy</small><small>6 pieces: +10% cooldown reduction, +15 energy, stronger class trait; second skill gains a class-technique bonus</small></div>'+RD.setSlots.map(s=>'<div class="item"><b>'+esc(trait.set)+' · '+caps(s)+'</b><small>'+(a.setsFound.includes(id+'-'+s)?'Discovered':'Undiscovered')+'</small></div>').join('')+'<p>Set pieces are class-bound. Find them from later guardians, world bosses and the Crown Saga, or forge them through advanced blacksmithing.</p>';}
  modal('<div class="eyebrow">EMBERREACH EXPEDITION LEDGER</div><h2>'+({overview:'World discoveries',story:'Legendary questline',factions:'Faction standing',professions:'Professions',mounts:'Stables',classes:'Class identity'}[tab])+'</h2>'+nav+out+'<button class="primary wide" onclick="hideModal()">Close ledger</button>');}
 function label(o){return o.type==='world-resource'?(ready(o)?RD.professions.find(p=>p.id===o.profession).verb+' '+o.name:'Depleted'):o.type==='world-secret'?'Investigate hidden site':o.type==='world-cart'?'Trade with '+o.name:o.type==='world-event'?'Investigate incident':o.type==='world-boss'?'Inspect boss lair':o.type==='world-rare'?'Inspect tracks':null;}
 function mapMarkers(m,sc){for(const o of [...sites,...specials]){if(o.type==='world-secret'&&!P().secrets.includes(o.id)||o.type==='world-rare'&&!P().rares[o.id])continue;let x=o.tx*sc,y=o.ty*sc;m.fillStyle=o.type==='world-secret'?'#e5d4ff':o.type==='world-boss'?'#d96865':o.type==='world-rare'?'#70cade':'#d6c474';m.beginPath();m.arc(x,y,o.type==='world-boss'?3.2:2.1,0,Math.PI*2);m.fill();}for(let o of run.objects.filter(o=>o.type==='world-cart')){m.fillStyle='#ffe8a8';m.fillRect(o.x/T*sc-2,o.y/T*sc-2,4,4);}}
 return {ledgerPoints:talentPoints,textures,names,terrainFeature,tileColor,decorate,tick,onKill,interact,label,level,rank,faction,profession,material,gather,event,cartBuy,ledger,talents,buyTalent,craft,buyMount,selectMount,toggleMount,mounted,getMount,dismount,basic,signature,applyStats,chainAction,chainReady,setItem,giveSet,ready,mapMarkers,resources,sites,specials,routes,has,rank,coin:coins};
})();
