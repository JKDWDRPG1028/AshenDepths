'use strict';
// The Emberreach: an original fixed geography with procedurally textured wilderness.
const World=(()=>{
 const regions=[
  {name:'Lantern Vale',x:36,y:84,land:'Green meadows and ruined burial grounds',danger:1},
  {name:'The Reedfen',x:63,y:143,land:'Marshes and moss-choked barrows',danger:4},
  {name:'Cinder March',x:101,y:53,land:'Dry hills and furnace ruins',danger:7},
  {name:'Starlit Basin',x:153,y:30,land:'Twilight woods and old observatories',danger:10},
  {name:'Whitecap Range',x:211,y:31,land:'Snowy passes and ancient icebound halls',danger:13},
  {name:'Briarwild',x:128,y:137,land:'Overgrown abbeys and deep forest',danger:16},
  {name:'Obsidian March',x:189,y:100,land:'Ash fields and shattered spires',danger:19},
  {name:'Last Horizon',x:218,y:150,land:'Violet wastes at the edge of the world',danger:22}
 ];
 const towns=[
  {id:'lantern',name:'Lantern Keep',x:36,y:84,biome:0,kind:'city',leader:'Warden Elric',shop:'The Brass Lantern',detail:'The last refuge of the Lantern Company.'},
  {id:'willow',name:'Willowcross',x:61,y:64,biome:0,kind:'village',leader:'Mira the Scout',shop:'Willowcross Goods',detail:'A roadstead beside old orchard trails.'},
  {id:'reed',name:'Reedwater',x:63,y:143,biome:1,kind:'town',leader:'Marshkeeper Nessa',shop:'The Eel & Reed',detail:'A settlement standing above the wetland.'},
  {id:'cinder',name:'Cinderhold',x:101,y:53,biome:2,kind:'city',leader:'Forge Marshal Thane',shop:'Cinderhold Ironworks',detail:'An iron city at the mouth of the old furnaces.'},
  {id:'barrow',name:'Barrowrest',x:97,y:100,biome:2,kind:'village',leader:'Old Hollis',shop:'The Barrow Trader',detail:'A weary travelers’ village.'},
  {id:'astral',name:'Astralwatch',x:153,y:30,biome:3,kind:'town',leader:'Cartographer Selene',shop:'The Silver Astrolabe',detail:'A quiet town of astronomers and scholars.'},
  {id:'white',name:'Whitecap Citadel',x:211,y:31,biome:4,kind:'city',leader:'Captain Veyra',shop:'Whitecap Provisioners',detail:'A fortified mountain town.'},
  {id:'pass',name:'Frostgate',x:180,y:57,biome:4,kind:'village',leader:'Guide Orin',shop:'The Frostgate Store',detail:'A sheltered waystation on the northern road.'},
  {id:'briar',name:'Briarhaven',x:128,y:137,biome:5,kind:'town',leader:'Sister Rowan',shop:'Briarhaven Apothecary',detail:'A sanctuary beneath the elder trees.'},
  {id:'obsidian',name:'Blackspire',x:189,y:100,biome:6,kind:'city',leader:'Marshal Dain',shop:'The Obsidian Anvil',detail:'A stern citadel watching the wastes.'},
  {id:'ember',name:'Emberwatch',x:184,y:143,biome:6,kind:'village',leader:'Scout Ilya',shop:'Emberwatch Supply',detail:'The final outpost before the starless lands.'},
  {id:'horizon',name:'Lastlight',x:218,y:150,biome:7,kind:'town',leader:'Seer Arven',shop:'The Lastlight Emporium',detail:'A remote haven at civilization’s edge.'}
 ];
 const portals=[
  [49,105],[78,151],[118,45],[151,51],[222,50],[145,151],[205,109],[223,165]
 ].map(([x,y],biome)=>({id:'portal-'+biome,x,y,biome,name:D.biomes[biome].name}));
 const landmarks=[
  [20,99,'The Broken Crown'],[45,129,'The Sunken Bell'],[88,35,'The Ash Pillar'],[139,16,'The Fallen Astrolabe'],
  [227,19,'The White Cairn'],[114,154,'The Elder Arch'],[171,115,'The Obsidian Monolith'],[205,164,'The Starless Obelisk']
 ].map(([x,y,name],biome)=>({id:'landmark-'+biome,x,y,name,biome}));
 const camps=[
  [[24,73],[49,76],[30,106],[67,94]],[[48,148],[78,132],[56,160],[79,160]],
  [[84,42],[116,68],[94,79],[123,85]],[[141,35],[166,22],[164,48],[147,67]],
  [[201,19],[224,39],[201,53],[215,66]],[[109,123],[144,125],[116,167],[155,143]],
  [[174,86],[205,88],[174,121],[205,127]],[[212,139],[229,133],[208,166],[232,157]]
 ].flatMap((list,biome)=>list.map(([x,y],i)=>({id:'camp-'+biome+'-'+i,x,y,biome,name:['Scavenger encampment','Corrupted grove','Ruined watchpost','Wilderness lair'][i]})));
 // Keep all original IDs, double the geography, and fill the added space with destinations.
 for(let o of [...regions,...towns,...portals,...landmarks,...camps]){o.x*=2;o.y*=2;}
 const frontier=[
 ['gold','Goldmeadow',25,54,0,'Keeper Anwen','The Harvest Hearth','A farmstead between hedgerows and orchard shrines.','The Sunlit Mill',19,45],
 ['silt','Siltbridge',39,158,1,'Ferryman Cadoc','Reed & Rope','An isolated hamlet where fishermen meet the southern road.','The Weeping Weir',43,168],
 ['copper','Copperfall',100,24,2,'Foreman Brina','The Copper Crucible','A ridge settlement overlooking the rust-colored quarry terraces.','The Hammered Gate',114,24],
 ['moon','Moonbrook',163,57,3,'Astronomer Cael','The Crescent Lamp','A woodland crossing where the sky reflects in pools.','The Sapphire Circle',155,68],
 ['pine','Pinewatch',225,12,4,'Ranger Edda','The Frosted Hearth','A high-country refuge below the snowy cliffs.','The Snowbound Beacon',232,23],
 ['moss','Mossford',104,148,5,'Archivist Tamsin','The Elder Kettle','A quiet abbey hamlet built at a forest crossing.','The Rootbound Cloister',96,163],
 ['slag','Slagcross',190,70,6,'Watchman Rurik','Cinder & Stone','A fortified road station watching the northern volcanic ridge.','The Shattered Bastion',206,75],
 ['dust','Dustveil',232,138,7,'Wayfinder Liora','The Wandering Star','A caravan village hidden among the violet dunes.','The Fallen Sundial',234,148]
 ];
 for(let [id,name,x,y,biome,leader,shop,detail,lname,lx,ly] of frontier){
  towns.push({id,name,x:x*2,y:y*2,biome,kind:'village',leader,shop,detail,landmark:'frontier-'+biome});
  landmarks.push({id:'frontier-'+biome,name:lname,x:lx*2,y:ly*2,biome});
 }
 // Eight extra camps per region, spread out rather than clustered on the old objectives.
 let campNames=[['Hedge maze','Old granary','Bandit barricade','Fallen orchard','Limestone hollow','Broken mill','Outlaw road','Hill shrine'],['Reed maze','Sunken skiff','Mire lair','Flooded ruin','Bog crossing','Swamp cairn','Drowned grove','Rotting bridge'],['Copper mine','Ash ridge','Broken foundry','Quarry works','Smelter ruins','Iron slag trail','Cinder pit',' Furnace gate'],['Moon grove','Crystal alcove','Star ruin','Glass pool','Astral ring','Fallen dome','Bluewood lair','Veil crossing'],['Ice cavern','Snowdrift lair','Fallen watch','Frost cairn','Glacier trail','Snowpack den','Frozen chapel','Ice ridge'],['Ancient root','Mossy court','Lost shrine','Hollow grove','Thorn tangle','Fallen arch','Briar hall','Wild glade'],['Basalt spire','Ash trench','Slag camp','Shattered gate','Black shrine','Obsidian ridge','Fumarole lair','Cinder bastion'],['Dune outpost','Meteor hollow','Twilight arch','Dust ravine','Starlit crater','Wrecked caravan','Obelisk field','Forgotten oasis']];
 for(let biome=0;biome<8;biome++){
  let candidates=[];for(let y=14;y<WH-14;y+=7)for(let x=14;x<WW-14;x+=7)if(regionAt(x,y)===biome)candidates.push({x,y,v:h(x,y,biome+211)});
  candidates.sort((a,b)=>a.v-b.v);
  let n=4;for(let a of candidates){if(n>=12)break;if([...towns,...portals,...landmarks,...camps].some(o=>Math.hypot(o.x-a.x,o.y-a.y)<(o.kind?20:17)))continue;camps.push({id:'camp-'+biome+'-'+n,x:a.x,y:a.y,biome,name:campNames[biome][n-4].trim()});n++;}
 }
 const quests=[];
 const story=[
  ['Clear the Lantern Road','Echoes of the Broken Crown','The Sepulcher Oath'],
  ['The Reedfen Plague','The Bell Beneath the Mire','Devourer of Roots'],
  ['Cinders on the Wind','The Ash Pillar','Break the Colossus'],
  ['Hunters of the Basin','The Fallen Astrolabe','Blind Stars'],
  ['Wolves of the Whitecap','The White Cairn','The Pale Sovereign'],
  ['Blight in the Briarwild','The Elder Arch','The Briar Matriarch'],
  ['Shadows of Blackspire','The Obsidian Monolith','Prince of Ash'],
  ['The Last Horizon','The Starless Obelisk','The Final Lantern']
 ];
 for(let t of towns){
  let b=t.biome,depth=regions[b].danger,n=t.kind==='village'?5+b:8+b*2;
  quests.push({id:t.id+'-hunt',town:t.id,biome:b,kind:'kill',goal:n,title:t.kind==='village'?'Protect '+t.name:story[b][0],text:'Defeat '+n+' wilderness enemies in '+regions[b].name+'. Hunt the nearby camps.',gold:45+depth*12,embers:2+b});
  quests.push({id:t.id+'-survey',town:t.id,biome:b,kind:'visit',target:t.landmark||'landmark-'+b,goal:1,title:t.landmark?'Beyond '+t.name:story[b][1],text:'Find and inspect '+landmarks.find(l=>l.id===(t.landmark||'landmark-'+b)).name+'. Then return to '+t.leader+'.',gold:40+depth*9,embers:2+b});
  if(t.kind!=='village')quests.push({id:t.id+'-guardian',town:t.id,biome:b,kind:'boss',goal:1,title:story[b][2],text:'Enter '+D.biomes[b].name+' from its entrance in the wilderness and defeat its guardian on floor 5.',gold:150+depth*20,embers:8+b*2});
 }
 // Tailored settlement requests augment the original hunt and dungeon contracts.
 const localRequests=[
  ['lantern','A Lantern for the Road','incident',0,1],
  ['willow','Orchard Remedies','delivery','herbs',4],
  ['reed','The Boardwalk Workers','delivery','fish',5],
  ['cinder','Steel for the Compact','delivery','alloy',4],
  ['barrow','A Hunter’s Proof','rare',2,1],
  ['astral','Meridian of the Moon','secret',3,1],
  ['white','The Snowhoof Tracks','rare',4,1],
  ['pass','Frostgate Rescue','incident',4,1],
  ['briar','A Sanctuary Remembered','secret',5,1],
  ['obsidian','The Black Beacon Burns','incident',6,1],
  ['ember','Relics of the Glass Tomb','secret',6,1],
  ['horizon','The Falling Star','incident',7,1]
 ];
 for(let [id,title,kind,target,goal] of localRequests){let t=towns.find(x=>x.id===id),b=t.biome,text=kind==='delivery'?'Collect and deliver '+goal+' '+RD.materials[target]+'.':kind==='rare'?'Find and defeat '+RD.regions[target].rare+'.':kind==='secret'?'Discover '+RD.regions[target].secret+'.':'Resolve the regional incident: '+RD.regions[target].event+'.';quests.push({id:id+'-local',town:id,biome:b,kind,target,goal,title,text,gold:70+b*24,embers:3+b});}
 function refreshSpecial(q){let st=profile.world.quests[q.id];if(!st||st.status!=='active')return;let a=profile.realm,v=q.kind==='delivery'?a.materials[q.target]:q.kind==='rare'?a.rares['rare-'+q.target]:q.kind==='secret'?a.secrets.includes('secret-'+q.target)?1:0:q.kind==='incident'?a.events['event-'+q.target]:null;if(v!==null)st.progress=Math.min(q.goal,Number(v)||0);}
 const questBy=id=>quests.find(q=>q.id===id),townBy=id=>towns.find(t=>t.id===id),px=x=>(x+.5)*T;
 const palette=[['#536744','#827357','#31546b','#53595b'],['#415e49','#72674d','#294e51','#4c5350'],['#76533d','#a08058','#3e5458','#504744'],['#465263','#776b79','#314e68','#464d61'],['#9caeb4','#a9b4b2','#4b7793','#617985'],['#4d6740','#82795a','#355b63','#53604e'],['#584554','#7d5c50','#493d60','#484050'],['#3c435e','#625f79','#303c65','#4b4964']];
 let geography=null,cache=new Map(),stamp=0,actionTown=null,elapsed=0,hudTown=null,worldImages={};
 if(typeof Image!=='undefined')for(let [k,f] of [['tiles','world-tiles.png'],['props','world-props.png']]){let im=new Image();im.src=f;worldImages[k]=im;}
 function h(x,y,n=0){let z=Math.imul(x+41,73856093)^Math.imul(y+17,19349663)^Math.imul(n+7,83492791);z=Math.imul(z^(z>>>16),0x7feb352d);z=Math.imul(z^(z>>>15),0x846ca68b);return ((z^(z>>>16))>>>0)/4294967295;}
 function regionAt(x,y){let t=towns.find(t=>Math.abs(x-t.x)<7&&Math.abs(y-t.y)<6);if(t)return t.biome;let id=0,best=Infinity,wx=x+13*Math.sin(y*.043)+5*Math.sin((x+y)*.095),wy=y+12*Math.cos(x*.045)+5*Math.sin((x-y)*.085);for(let i=0;i<regions.length;i++){let r=regions[i],d=(wx-r.x)**2+(wy-r.y)**2;if(d<best){best=d;id=i;}}return id;}
 function safeAt(x,y){let tx=x/T-.5,ty=y/T-.5;return towns.find(t=>Math.abs(t.x-tx)<(t.kind==='city'?7:5.8)&&Math.abs(t.y-ty)<5.8)||null;}
 function build(){
  if(geography)return geography;let terrain=new Uint8Array(WW*WH),biome=new Uint8Array(WW*WH),map=Array(WW*WH).fill(1),scenery=[],buildings=[],roads=[],kind=Realm.textures;
  const idx=(x,y)=>y*WW+x,inside=(x,y)=>x>0&&y>0&&x<WW-1&&y<WH-1;
  const put=(x,y,v,pass=v!==2&&v!==3)=>{if(inside(x,y)){terrain[idx(x,y)]=v;map[idx(x,y)]=pass?1:0;}};
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){
   let b=regionAt(x,y);biome[idx(x,y)]=b;
   let river=162+20*Math.sin(y*.029)+10*Math.sin(y*.065),eastRiver=330+18*Math.sin(y*.0355+1.6);
   let wet=Math.abs(x-river)<3.8+2.0*Math.sin(y*.09)||(y>144&&Math.abs(x-eastRiver)<3.5);
   let mountain=(y<17+8*Math.sin(x*.03)||x>WW-15||y>WH-12||x<12)||(b===4&&y<46&&Math.sin(x*.14)+Math.cos(y*.2)>.35)||(b===2&&Math.sin(x*.16)+Math.cos(y*.13)>1.67)||(b===6&&Math.sin(x*.16)+Math.cos(y*.15)>1.61);
   if(x===0||y===0||x===WW-1||y===WH-1){terrain[idx(x,y)]=3;map[idx(x,y)]=0;}
   else if(wet){terrain[idx(x,y)]=2;map[idx(x,y)]=0;}
   else if(mountain){terrain[idx(x,y)]=3;map[idx(x,y)]=0;}
   else {let v=Realm.terrainFeature(x,y,b);terrain[idx(x,y)]=v;map[idx(x,y)]=[2,3,10].includes(v)?0:1;}
  }
  function road(a,b){
   roads.push([a,b]);let dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),steps=Math.ceil(len*2),bend=Math.min(7,len*.12)*(h(a.x,b.y,2)>.5?1:-1);
   for(let i=0;i<=steps;i++){let t=i/steps,xx=Math.round(a.x+dx*t+Math.sin(t*Math.PI)*bend*(dy/Math.max(1,len))),yy=Math.round(a.y+dy*t-Math.sin(t*Math.PI)*bend*(dx/Math.max(1,len)));for(let y=yy-1;y<=yy+1;y++)for(let x=xx-1;x<=xx+1;x++)if(inside(x,y))put(x,y,[2,5,10].includes(terrain[idx(x,y)])?5:1,true);}
  }
  const links=[['lantern','willow'],['lantern','reed'],['lantern','barrow'],['willow','cinder'],['cinder','barrow'],['cinder','astral'],['barrow','briar'],['reed','briar'],['astral','pass'],['pass','white'],['pass','obsidian'],['briar','obsidian'],['briar','ember'],['obsidian','ember'],['ember','horizon'],['obsidian','horizon']];
  for(let [a,b] of links)road(townBy(a),townBy(b));
  for(let t of towns.filter(t=>t.landmark)){let near=towns.filter(o=>!o.landmark&&o.biome===t.biome).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];road(near,t);}
  // Each landmark, camp and dungeon has a road or trail to a settlement; no disconnected objectives.
  for(let p of [...portals,...landmarks,...camps]){let t=towns.filter(t=>t.biome===p.biome).sort((a,b)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(p.x-b.x,p.y-b.y))[0];road(t,p);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)put(p.x+dx,p.y+dy,p.id.startsWith('portal')?13:(p.id.startsWith('landmark')||p.id.startsWith('frontier'))?13:0,true);}
  const npcs=[],objects=[];
  for(let t of towns){
   let city=t.kind==='city',rw=city?7:6,rh=5,b=t.biome;
   for(let y=t.y-rh;y<=t.y+rh;y++)for(let x=t.x-rw;x<=t.x+rw;x++){
    let dx=Math.abs(x-t.x),dy=Math.abs(y-t.y),sx=x-t.x,sy=y-t.y,k=1;
    if(t.id==='lantern'||t.id==='obsidian')k=dx>=rw-1&&dy>=rh-1?0:dx<=1||dy<=1||dx<=5&&dy<=3?4:1;
    else if(t.id==='reed')k=dx<=1||dy<=1||dy===3?5:dx>=5?8:0;
    else if(t.id==='cinder')k=dy<=2||dx<=1?14:13;
    else if(t.id==='astral')k=Math.hypot(dx,dy)<4.7?4:dx<=1||dy<=1?14:12;
    else if(t.id==='white')k=dx<=2||dy<=1?4:11;
    else if(t.id==='briar')k=dx<=1||dy<=1?1:dx===2&&dy>=2?9:12;
    else if(t.id==='horizon')k=Math.hypot(dx,dy)<3.5?14:6;
    else if(t.id==='willow')k=dx<=1||dy<=1?1:dy>=3?7:0;
    else if(t.id==='ember')k=dy<=1||dx<=1?1:6;
    else k=dy<=1||dx===0?1:0;
    put(x,y,k,true);
   }
   const layouts={
    lantern:[[-4,-2,'hall'],[0,-3,'inn'],[4,-2,'forge'],[-4,3,'bank'],[4,3,'market'],[-6,-4,'tower'],[6,-4,'tower'],[-6,4,'tower'],[6,4,'tower']],
    willow:[[-4,-3,'house'],[0,-3,'hall'],[4,-3,'inn'],[-4,3,'market'],[3,3,'bank'],[5,1,'forge']],
    reed:[[-5,-3,'market'],[-5,2,'inn'],[4,-3,'hall'],[4,2,'forge'],[0,-4,'bank'],[5,4,'house']],
    cinder:[[-5,-3,'forge'],[-1,-4,'hall'],[5,-3,'bank'],[-5,3,'market'],[4,3,'inn'],[-7,-4,'tower'],[7,-4,'tower']],
    barrow:[[-5,-3,'house'],[-1,-3,'hall'],[4,-3,'inn'],[-5,3,'bank'],[0,4,'forge'],[5,3,'market']],
    astral:[[-3,-4,'hall'],[3,-4,'bank'],[-5,-1,'tower'],[5,-1,'inn'],[-4,4,'market'],[4,4,'forge']],
    white:[[-5,-3,'tower'],[0,-4,'hall'],[5,-3,'tower'],[-5,0,'inn'],[5,0,'forge'],[-4,4,'bank'],[4,4,'market']],
    pass:[[-4,-3,'inn'],[1,-4,'hall'],[5,-3,'forge'],[-5,3,'market'],[1,4,'bank'],[5,3,'house']],
    briar:[[-4,-3,'hall'],[4,-4,'bank'],[-5,2,'inn'],[5,2,'market'],[0,4,'forge']],
    obsidian:[[-5,-3,'forge'],[0,-4,'hall'],[5,-3,'bank'],[-5,3,'market'],[5,3,'inn'],[-7,0,'tower'],[7,0,'tower'],[0,5,'tower']],
    ember:[[-5,-3,'market'],[0,-4,'hall'],[5,-3,'forge'],[-5,3,'inn'],[4,3,'bank'],[5,5,'tent']],
    horizon:[[-5,-2,'market'],[-1,-4,'hall'],[4,-3,'bank'],[-5,3,'inn'],[4,3,'forge'],[5,5,'tent']]
   };const structures=layouts[t.id]||[[ -4,-3,'house'],[0,-3,'hall'],[4,-3,b===2||b===6?'forge':'inn'],[-4,3,'market'],[4,3,'bank'],[5,1,b===4?'tower':b===7?'tent':'house']];
   for(let [dx,dy,type] of structures){let x=t.x+dx,y=t.y+dy;buildings.push({x:px(x),y:px(y),tx:x,ty:y,size:type==='tower'?82:90,type,variant:b%4,town:t.id});
    for(let by=y-1;by<=y;by++)for(let bx=x-1;bx<=x+1;bx++)put(bx,by,t.id==='reed'?5:t.id==='briar'?12:t.id==='horizon'||t.id==='ember'?6:4,false);
   }
   // NPC interaction spots are placed on the open central plaza, not inside collision footprints.
   for(let [dx,dy,role,name] of [[-3,0,'quest',t.leader],[0,-1,'inn','Innkeeper'],[3,0,'shop','Quartermaster'],[-2,2,'bank','Banker']]){
    let x=t.x+dx,y=t.y+dy;put(x,y,t.id==='reed'?5:t.id==='briar'?1:t.id==='horizon'||t.id==='ember'?6:4,true);npcs.push({id:t.id+'-'+role,type:'world-npc',role,town:t.id,name,x:px(x),y:px(y),biome:b});
   }
  }
  for(let p of portals){objects.push({id:p.id,type:'world-portal',portal:p.id,name:p.name,x:px(p.x),y:px(p.y),biome:p.biome});}
  for(let l of landmarks)objects.push({id:l.id,type:'world-landmark',landmark:l.id,name:l.name,x:px(l.x),y:px(l.y),biome:l.biome});
  for(let c of camps)objects.push({id:c.id,type:'world-camp',camp:c.id,name:c.name,x:px(c.x),y:px(c.y),biome:c.biome});
  const avoid=new Uint8Array(WW*WH);for(let o of objects){let tx=Math.floor(o.x/T),ty=Math.floor(o.y/T);for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(inside(tx+dx,ty+dy)&&dx*dx+dy*dy<6)avoid[idx(tx+dx,ty+dy)]=1;}
  for(let y=2;y<WH-2;y++)for(let x=2;x<WW-2;x++){
   let i=idx(x,y),v=terrain[i],b=biome[i],roll=h(x,y,b),kindName=null,sz=64;
   if([0,8,9,11,12,13].includes(v)&&!safeAt(px(x),px(y))&&!avoid[i]){
    let woods=(Math.sin(x*.21)+Math.cos(y*.18)+Math.sin((x+y)*.1))*.055+(v===12?.10:v===7?-.09:v===13?-.04:0);
    if(roll>.91-woods){kindName=b===2||b===6?(roll>.97?'tree':'rock'):'tree';sz=b===4?128:b===5?140:b===3?120:104;}
    else if(roll>.86-woods){kindName=v===8?'reeds':'bush';sz=72;}
    else if(roll>.83-woods){kindName=b===4||b===7||b===3?'crystal':'rock';sz=76;}
    else if(roll>.77-woods){kindName=v===7?'grain':'flower';sz=51;}
   }else if(v===7&&roll>.94){kindName='grain';sz=49;}else if(v===0&&safeAt(px(x),px(y))&&roll>.44){kindName=roll>.75?'tree':'flower';sz=roll>.75?90:56;
   }else if(v===3&&roll>.87){kindName=b===4||b===7?'crystal':'rock';sz=106;}
   if(kindName){scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:b+'/'+kindName+'/'+Math.floor(h(x,y,8)*3),size:sz});}
  }
  // Decorative garden borders, courtyard plants and roadside markers.
  for(let t of towns)for(let [dx,dy] of [[-6,-1],[6,-1],[-6,2],[6,2],[-2,-4],[2,-4],[-1,4],[1,4]]){
   let x=t.x+dx,y=t.y+dy; if(map[idx(x,y)])scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:t.biome+'/bush/'+Math.floor(h(x,y,33)*3),size:64});
  }
  Realm.decorate({terrain,biome,map,npcs,objects,scenery,buildings,towns,landmarks,portals,camps});
  // Index scenery by chunk so distant world details add no per-frame work.
  const sceneCells=new Map();for(let o of [...scenery.map(o=>({...o,decor:true})),...buildings.map(o=>({...o,building:true}))]){
   let key=Math.floor(o.tx/16)+','+Math.floor(o.ty/16);if(!sceneCells.has(key))sceneCells.set(key,[]);sceneCells.get(key).push(o);
  }
  geography={terrain,biome,map,scenery,buildings,npcs,objects,kind,roads,sceneCells};return geography;
 }
 function blit(c,type,key,x,y,w,hg=w){let im=worldImages[type],index=WORLD_ART[type]?.[key];if(!im||!im.complete||!im.naturalWidth||index===undefined)return false;let n=type==='tiles'?32:96,cols=type==='tiles'?16:8;c.drawImage(im,index%cols*n,Math.floor(index/cols)*n,n,n,Math.round(x),Math.round(y),Math.round(w),Math.round(hg));return true;}
 function ready(){return Object.keys(worldImages).length===2&&Object.values(worldImages).every(im=>im.complete&&im.naturalWidth>0);}
 function chunk(cx,cy){
  let g=build(),key=cx+','+cy+','+ready()+','+RealmVisual.ready();if(cache.has(key)){let hit=cache.get(key);hit.stamp=++stamp;return hit.canvas;}
  let c=document.createElement('canvas');c.width=c.height=16*T;let cc=c.getContext('2d');cc.imageSmoothingEnabled=false;
  for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++){let x=cx*16+xx,y=cy*16+yy;if(x>=WW||y>=WH||x<0||y<0){cc.fillStyle='#151e27';cc.fillRect(xx*T,yy*T,T,T);continue;}
   let i=y*WW+x,b=g.biome[i],k=g.kind[g.terrain[i]],v=Math.floor(h(x,y,b+2)*8);if(!RealmVisual.tile(cc,b,k,v,xx*T,yy*T,T)&&!blit(cc,'tiles',b+'/'+k+'/'+v,xx*T,yy*T,T)){cc.fillStyle=Realm.tileColor(b,g.terrain[i]);cc.fillRect(xx*T,yy*T,T,T);}
   for(let [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){let nx=x+dx,ny=y+dy;if(nx<0||nx>=WW||ny<0||ny>=WH)continue;let ni=ny*WW+nx,nk=g.terrain[ni],nb=g.biome[ni];if(nk===g.terrain[i]&&nb===b||[1,4,5].includes(g.terrain[i])||[2,3,5,10].includes(nk)||[2,3,10].includes(g.terrain[i]))continue;RealmVisual.edge(cc,nb,g.kind[nk],v,xx*T,yy*T,T,dx,dy,h(x,y,39));}
      // Shorelines, road edges and field borders; cache these once per chunk.
   if(g.terrain[i]===1||g.terrain[i]===4){
    let bx=xx*T,by=yy*T,adj=[[-1,0],[1,0],[0,-1],[0,1]];
    for(let [dx,dy] of adj){let nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=WW||ny>=WH||g.terrain[ny*WW+nx]!==0)continue;
     // Irregular grassy verge over hard tile edges.
     cc.fillStyle=Realm.tileColor(b,0);for(let k=0;k<T;k+=2){let l=1+Math.floor(h(x*32+k,y*32+k,dx+dy+87)*6);if(dx)cc.fillRect(bx+(dx<0?0:T-l),by+k,l,2);else cc.fillRect(bx+k,by+(dy<0?0:T-l),2,l);}
    }
   }
   if(g.terrain[i]===2||g.terrain[i]===10){cc.fillStyle=g.terrain[i]===10?'#ffca7e44':'#b8e0d144';if(x>0&&g.terrain[i-1]!==2)cc.fillRect(xx*T,yy*T,2,T);if(x<WW-1&&g.terrain[i+1]!==2)cc.fillRect(xx*T+30,yy*T,2,T);if(y>0&&g.terrain[i-WW]!==2)cc.fillRect(xx*T,yy*T,T,2);}
  }
  cache.set(key,{canvas:c,stamp:++stamp});if(cache.size>30){let old=[...cache.entries()].sort((a,b)=>a[1].stamp-b[1].stamp)[0];cache.delete(old[0]);}return c;
 }
 function ground(c,ox,oy,w,hg){
  const size=16*T;for(let cy=Math.floor(oy/size);cy<=Math.floor((oy+hg)/size);cy++)for(let cx=Math.floor(ox/size);cx<=Math.floor((ox+w)/size);cx++)if(cx>=0&&cy>=0&&cx*16<WW&&cy*16<WH)c.drawImage(chunk(cx,cy),cx*size,cy*size);
 }
 function scenery(ox,oy,w,hg){let g=build(),on=o=>o.x>ox-100&&o.x<ox+w+100&&o.y>oy-100&&o.y<oy+hg+100,found=[];for(let cy=Math.floor((oy-100)/(16*T));cy<=Math.floor((oy+hg+100)/(16*T));cy++)for(let cx=Math.floor((ox-100)/(16*T));cx<=Math.floor((ox+w+100)/(16*T));cx++)for(let o of g.sceneCells.get(cx+','+cy)||[])if(on(o))found.push(o);return found.sort((a,b)=>a.y-b.y);}
 function drawScenery(c,o){let key=o.building?o.type+'/'+o.variant:o.name,sz=o.size;if(!RealmVisual.scenery(c,o)&&!blit(c,'props',key,o.x-sz/2,o.y-sz*.79,sz)){c.fillStyle='#394c40';c.fillRect(o.x-8,o.y-18,16,20);}}
 function drawObject(c,o,artBlit){
  if(RealmVisual.object(c,o,artBlit))return true;
  if(o.type==='world-npc'){let cl={quest:'vanguard',inn:'monk',shop:'ranger',bank:'oracle'}[o.role];let d=dist(o,run.player)<120?Art.direction(Math.atan2(run.player.y-o.y,run.player.x-o.x)):0;artBlit(c,'sprites','hero/'+cl+'/'+d+'/0',o.x-26,o.y-44,52,52);c.font='bold 9px system-ui';c.textAlign='center';c.fillStyle='#181c23d9';let w=c.measureText(o.name).width+5;c.fillRect(o.x-w/2,o.y-49,w,12);c.fillStyle=o.role==='quest'?'#f7d88b':'#e1d9c7';c.fillText(o.name,o.x,o.y-40);if(o.role==='quest'&&quests.some(q=>q.town===o.town&&(!profile.world.quests[q.id]||profile.world.quests[q.id].status==='active'&&profile.world.quests[q.id].progress>=q.goal))){c.fillStyle='#ffd783';c.font='bold 14px system-ui';c.fillText('!',o.x,o.y-54);}return true;}
  if(o.type==='world-portal'||o.type==='world-camp'||o.type==='world-landmark'){let key=o.type==='world-portal'?'portal/'+(o.biome%4):o.type==='world-camp'?'camp/'+(o.biome%4):o.biome+'/ruin/0';if(!RealmVisual.prop(c,o.biome,o.type==='world-portal'?'portal':o.type==='world-camp'?'tent':'obelisk',0,o.x,o.y,112))blit(c,'props',key,o.x-42,o.y-66,84);c.fillStyle='#f0d9a0';c.font='bold 10px system-ui';c.textAlign='center';if(dist(o,run.player)<180)c.fillText(o.name,o.x,o.y-46);return true;}return false;
 }
 function makeWorldObjects(extra=[]){let g=build();return [...g.npcs,...g.objects].map(o=>({...o})).concat(extra.filter(o=>o&&!o.used&&['loot','gold','ember','flask'].includes(o.type)).slice(-200));}
 function enter(returning=false){
  const g=build(),t=townBy(profile.world.lastTown)||towns[0],saved=returning?run.worldTravel:null;
  W=WW;H=WH;run.mode='world';run.floor=1;run.map=g.map.slice();run.rooms=[];run.seen=Array.isArray(saved?.seen)&&saved.seen.length===WW*WH?saved.seen:Array(WW*WH).fill(false);
  run.player.x=saved?.x??px(t.x);run.player.y=saved?.y??px(t.y);if(!passable(run.player.x,run.player.y)){let portal=portals[run.startBiome||0];run.player.x=saved?px(portal.x):px(t.x);run.player.y=saved?px(portal.y):px(t.y);}run.player.invul=1.2;run.sanctum=null;
  run.biome=regionAt(run.player.x/T,run.player.y/T);run.startBiome=run.biome;run.mounted=false;
  run.enemies=[];run.objects=makeWorldObjects(saved?.drops||[]);for(let o of run.objects)if(!o.type.startsWith('world-')&&!passable(o.x,o.y,3)){o.x=run.player.x;o.y=run.player.y;}run.projectiles=[];run.fx=[];run.mines=[];run.allies=[];run.path=null;run.pathOrigin=-1;run.floorKills=0;run.needed=0;run.bossFloor=false;run.bossDead=true;run.worldTravel=null;run.petX=run.player.x;run.petY=run.player.y;run.worldPulse=0;elapsed=0;hudTown=null;cam.x=run.player.x;cam.y=run.player.y;cache.clear();discoverTown(t);if(typeof Art!=='undefined')Art.reset();notify(returning?'Returned to the surface':'Welcome to the Emberreach. Follow roads to settlements.');save();
 }
 function resume(){build();W=WW;H=WH;run.map=geography.map.slice();if(!passable(run.player.x,run.player.y)){let t=townBy(profile.world.lastTown)||towns[0];run.player.x=px(t.x);run.player.y=px(t.y);}if(run.surfaceMigrated){for(let o of run.objects||[])if(!passable(o.x,o.y,3)){o.x=run.player.x;o.y=run.player.y;}delete run.surfaceMigrated;}run.enemies=run.enemies.filter(e=>passable(e.x,e.y,Math.max(4,e.r-2)));run.petX=run.player.x;run.petY=run.player.y;run.mounted=false;if(run.seen?.length!==WW*WH)run.seen=Array(WW*WH).fill(false);run.objects=makeWorldObjects(run.objects||[]);elapsed=0;hudTown=null;cache.clear();if(typeof Art!=='undefined')Art.reset();}
 function discoverTown(t){if(!t)return;if(!profile.world.discovered.includes(t.id)){profile.world.discovered.push(t.id);notify('Discovered '+t.name);}profile.world.lastTown=t.id;}
 function activeQuests(){let active=quests.filter(q=>profile.world.quests[q.id]?.status==='active');active.forEach(refreshSpecial);return active;}
 function progress(q,amount=1){let st=profile.world.quests[q.id];if(!st||st.status!=='active'||st.progress>=q.goal)return;st.progress=Math.min(q.goal,st.progress+amount);if(st.progress>=q.goal)notify('Quest complete: '+q.title+' — return to the quest giver.');}
 function onKill(e){
  if(!run)return;let bi=e.worldBiome??run.biome;
  if(run.mode==='world'){
   if(!e.child)for(let q of activeQuests())if(q.kind==='kill'&&q.biome===bi)progress(q);
   if(e.camp&&!run.enemies.some(a=>a.camp===e.camp&&a.hp>0)){let c=camps.find(c=>c.id===e.camp);if(c){profile.world.camps[c.id]=Date.now();Realm.faction(bi,12+bi*2);run.gold+=25+bi*12;run.embers+=1+Math.floor(bi/2);profile.stats.gold+=25+bi*12;if(Math.random()<.45)run.objects.push({id:uid(),type:'loot',x:e.x,y:e.y,item:makeItem(regions[bi].danger,run.stats.luck,undefined,undefined,'treasure')});notify('Camp cleared · gold, embers and reputation');}}
  }else if(e.kind==='boss'){
   let key='region-'+run.biome;profile.world.bosses[key]=(profile.world.bosses[key]||0)+1;
   for(let q of activeQuests())if(q.kind==='boss'&&q.biome===run.biome)progress(q);
  }
 }
 function campReady(c){return Date.now()-(profile.world.camps[c.id]||0)>=480000;}
 function tick(dt){if(!run||run.mode!=='world')return;elapsed+=dt;let p=run.player,bi=regionAt(p.x/T,p.y/T);if(bi!==run.biome){run.biome=bi;notify('Entered '+regions[bi].name+' · danger '+regions[bi].danger);}
  if(elapsed<.24)return;elapsed=0;
  let t=safeAt(p.x,p.y);if(t){if(hudTown!==t.id){hudTown=t.id;discoverTown(t);save();}}else hudTown=null;
  // Active creatures are tightly bounded to nearby camps, avoiding a huge world-wide AI loop.
  run.enemies=run.enemies.filter(e=>e.hp>0&&dist(e,p)<930);
  for(let c of camps){if(!campReady(c)||Math.hypot(px(c.x)-p.x,px(c.y)-p.y)>500||run.enemies.some(e=>e.camp===c.id)||run.enemies.length>=32)continue;
   let previous=run.biome;run.biome=c.biome;let count=4+Math.min(4,Math.floor(c.biome/2));
   for(let j=0;j<count;j++){let x=px(c.x)+int(-50,50),y=px(c.y)+int(-50,50);if(!passable(x,y,8)){x=px(c.x);y=px(c.y);}let e=makeEnemy(pick(D.biomes[c.biome].monsters),{x,y});e.camp=c.id;e.worldBiome=c.biome;run.enemies.push(e);}run.biome=previous;
  }
  if(run.objects.length>build().objects.length+build().npcs.length+200){let staticO=run.objects.filter(o=>o.type.startsWith('world-')),drops=run.objects.filter(o=>!o.type.startsWith('world-')&&!o.used).slice(-200);run.objects=[...staticO,...drops];}
 }
 function promptLabel(o){let extension=Realm.label(o);if(extension)return extension;if(o.type==='world-npc')return o.role==='quest'?'Talk · quests':o.role==='shop'?'Browse shop':o.role==='inn'?'Rest at inn':'Access bank';if(o.type==='world-portal')return 'Enter '+o.name;if(o.type==='world-landmark')return 'Inspect '+o.name;if(o.type==='world-camp')return 'Inspect camp';return null;}
 function interact(){let p=run.player,os=run.objects.filter(o=>!o.used&&dist(p,o)<49&&(o.type.startsWith('world-')||o.type==='loot')).sort((a,b)=>dist(p,a)-dist(p,b)),o=os[0];if(!o||!o.type.startsWith('world-'))return false;if(Realm.interact(o))return true;
  if(o.type==='world-npc'){actionTown=townBy(o.town);if(o.role==='quest')questModal(actionTown.id);else if(o.role==='shop')shopModal(actionTown.id);else if(o.role==='inn')innModal(actionTown.id);else bankModal(actionTown.id);}
  else if(o.type==='world-portal'){let z=portals.find(x=>x.id===o.portal);modal('<div class="eyebrow">DUNGEON ENTRANCE</div><h2>'+esc(z.name)+'</h2><p>'+esc(D.biomes[z.biome].desc)+'. The guardian awaits on floor 5. Your carried equipment and currency remain with you. Return via a dungeon beacon to the same entrance.</p><div class="caption">Effective starting depth '+(1+z.biome*4)+' · '+esc(difficultyInfo().name)+'</div><button class="primary wide" onclick="World.descend(\''+z.id+'\')">Enter dungeon</button><button class="wide" onclick="hideModal()">Stay outside</button>');}
  else if(o.type==='world-landmark'){let l=landmarks.find(x=>x.id===o.landmark);if(!profile.world.landmarks.includes(l.id))profile.world.landmarks.push(l.id);for(let q of activeQuests())if(q.kind==='visit'&&q.target===l.id)progress(q);save();modal('<div class="eyebrow">LANDMARK DISCOVERED</div><h2>'+esc(l.name)+'</h2><p>An ancient relic of '+esc(regions[l.biome].name)+'. Your survey is recorded in the quest journal.</p><button class="primary wide" onclick="hideModal()">Continue exploring</button>');}
  else if(o.type==='world-camp'){let c=camps.find(x=>x.id===o.camp);notify(campReady(c)?'Enemies lurk around this camp. Clear it for a reward.':'Camp cleared. Wildlife returns in time.');}
  return true;
 }
 function descend(id){if(!run||run.mode!=='world')return;let o=portals.find(x=>x.id===id);if(!o||Math.hypot(run.player.x-px(o.x),run.player.y-px(o.y))>65)return;
  Realm.dismount();cache.clear();run.worldTravel={x:run.player.x,y:run.player.y,seen:run.seen,drops:run.objects.filter(o=>!o.type.startsWith('world-')&&!o.used).slice(-200)};run.startBiome=o.biome;run.biome=o.biome;run.floor=1;generateFloor();hideModal(true);showGame();save();
 }
 function surfacePrompt(){modal('<h2>Return to the surface?</h2><p>You will return to the overworld entrance with your carried loot and gold. Visit a settlement banker to secure it permanently.</p><button class="primary wide" onclick="World.surface()">Return to Emberreach</button><button class="wide" onclick="hideModal()">Keep exploring</button>');}
 function surface(){if(!run?.worldTravel)return;enter(true);hideModal(true);showGame();save();}
 function nearbyTown(id){let t=townBy(id);return run?.mode==='world'&&t&&safeAt(run.player.x,run.player.y)?.id===id?t:null;}
 function questModal(id){let t=nearbyTown(id);if(!t)return;actionTown=t;modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>'+esc(t.leader)+'</h2><p>'+esc(t.detail)+'</p>'+quests.filter(q=>q.town===id).map(q=>{refreshSpecial(q);let st=profile.world.quests[q.id],p=st?.progress||0,complete=st?.status==='active'&&p>=q.goal;return '<div class="item"><div class="name">'+esc(q.title)+'</div><small>'+esc(q.text)+'</small><p class="small">Reward: '+q.gold+' gold · '+q.embers+' embers</p>'+(st?.status==='claimed'?'<span class="tag">Completed</span>':st?'<div class="progress"><i style="width:'+clamp(p/q.goal*100,0,100)+'%"></i></div><div class="row space"><span>'+p+' / '+q.goal+'</span><button '+(complete?'':'disabled')+' onclick="World.claim(\''+q.id+'\')">Turn in</button></div>':'<button onclick="World.accept(\''+q.id+'\')">Accept quest</button>')+'</div>';}).join('')+'<button class="wide" onclick="Realm.ledger()">Crown Saga & faction ledger</button><button class="wide" onclick="hideModal()">Return to town</button>');}
 function accept(id){let q=questBy(id);if(!q||!nearbyTown(q.town)||profile.world.quests[id])return;profile.world.quests[id]={status:'active',progress:0};if(q.kind==='visit'&&profile.world.landmarks.includes(q.target))progress(q);refreshSpecial(q);save();questModal(q.town);}
 function claim(id){let q=questBy(id),st=profile.world.quests[id];if(q)refreshSpecial(q);if(!q||!nearbyTown(q.town)||st?.status!=='active'||st.progress<q.goal)return;if(q.kind==='delivery'){if(!Realm.has(q.target,q.goal))return;Realm.material(q.target,-q.goal);}st.status='claimed';profile.gold+=q.gold;profile.embers+=q.embers;Realm.faction(q.biome,30+q.biome*4);let unlocked=gainMastery(run.hero,40+q.biome*15);recalc();save();if(unlocked)showAscension(run.hero);else questModal(q.town);}
 function money(){return Math.floor((run?.gold||0)+profile.gold);}
 function pay(cost){if(cost<0||money()<cost)return false;let carried=Math.min(cost,run.gold);run.gold-=carried;profile.gold-=cost-carried;return true;}
 function stock(t){run.shopStock??={};let st=run.shopStock[t.id];if(!st||Date.now()-st.time>600000){let items=Array.from({length:t.kind==='city'?5:3},(_,i)=>makeItem(Math.min(regions[t.biome].danger,Math.max(1,profile.stats.deepest+2)),0,slots[(t.biome+i)%slots.length],i===0&&t.biome>=1?1:0));run.shopStock[t.id]={time:Date.now(),items};}return run.shopStock[t.id].items;}
 function shopModal(id){let t=nearbyTown(id);if(!t)return;actionTown=t;let items=stock(t);save();modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>'+esc(t.shop)+'</h2><p>Shop supplies and regional equipment. Pay from carried gold first, then banked gold. Stock refreshes every ten minutes.</p><div class="row space"><b>'+money()+' gold available</b><button '+(money()<45||run.player.flasks>=5?'disabled':'')+' onclick="World.buy(\''+id+'\',\'flask\')">Health flask · 45</button></div>'+items.map(i=>cardItem(i,'<button '+(money()<itemValue(i)*2||run.pack.length>=48?'disabled':'')+' onclick="World.buy(\''+id+'\',\''+i.id+'\')">Buy · '+itemValue(i)*2+' gold</button>')).join('')+'<div class="divider"></div><h3>Sell from your pack</h3>'+run.pack.filter(i=>!run.initialGearIds.includes(i.id)).map(i=>cardItem(i,'<button onclick="World.sellItem(\''+id+'\',\''+i.id+'\')">Sell · '+itemValue(i)+' gold</button>')).join('')+'<button class="wide" onclick="Realm.ledger()">Workshop & professions</button><button class="wide" onclick="hideModal()">Leave shop</button>');}
 function buy(tid,id){let t=nearbyTown(tid);if(!t)return;if(id==='flask'){if(run.player.flasks>=5||!pay(45))return;run.player.flasks++;}else{let a=stock(t),i=a.findIndex(x=>x.id===id);if(i<0||run.pack.length>=48||!pay(itemValue(a[i])*2))return;collectItem(a.splice(i,1)[0]);}save();shopModal(tid);}
 function sellItem(tid,id){if(!nearbyTown(tid)||run.initialGearIds.includes(id))return;let i=run.pack.findIndex(x=>x.id===id);if(i<0)return;run.gold+=itemValue(run.pack[i]);run.pack.splice(i,1);save();shopModal(tid);}
 function innModal(id){let t=nearbyTown(id);if(!t)return;let cost=18+t.biome*4;modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>Travelers’ inn</h2><p>Rest by the hearth. Restore health and energy for '+cost+' gold. You have '+money()+' gold available.</p><button class="primary wide" '+(money()<cost?'disabled':'')+' onclick="World.rest(\''+id+'\')">Rest and recover</button><button class="wide" onclick="hideModal()">Leave inn</button>');}
 function rest(id){let t=nearbyTown(id);if(!t||!pay(18+t.biome*4))return;run.player.hp=run.stats.hp;run.player.energy=run.stats.energy;save();hideModal();notify('Rested and restored.');}
 function bankModal(id){let t=nearbyTown(id);if(!t)return;modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>Company bank</h2><p>Deposit carried gold, embers and unequipped loot. Deposited items are safe even if you fall later. Equipped new gear remains carried until your journey ends.</p><div class="stats-grid"><div><small>Gold</small><b>'+run.gold+'</b></div><div><small>Embers</small><b>'+run.embers+'</b></div><div><small>Pack</small><b>'+run.pack.length+'</b></div></div><button class="primary wide" onclick="World.bank(\''+id+'\')">Deposit valuables</button><button class="wide" onclick="World.endJourney(\''+id+'\')">End journey safely & return to keep menu</button><button class="wide" onclick="hideModal()">Leave bank</button>');}
 function bank(id){if(!nearbyTown(id))return;profile.gold+=run.gold;profile.embers+=run.embers;run.gold=0;run.embers=0;let room=300-profile.stash.length,ids=new Set(run.initialGearIds),deposit=run.pack.filter(i=>!ids.has(i.id)).slice(0,Math.max(0,room)),moved=new Set(deposit.map(i=>i.id));profile.stash.push(...deposit);run.pack=run.pack.filter(i=>!moved.has(i.id));save();bankModal(id);}
 function endJourney(id){if(!nearbyTown(id))return;discoverTown(townBy(id));finishRun(true);}
 function compass(dx,dy){const a=Math.atan2(dy,dx);return ['E','SE','S','SW','W','NW','N','NE'][Math.round((a+2*Math.PI)/(Math.PI/4))%8];}
 function nearest(){let p=run.player;return [...towns].sort((a,b)=>Math.hypot(px(a.x)-p.x,px(a.y)-p.y)-Math.hypot(px(b.x)-p.x,px(b.y)-p.y))[0];}
 function hud(){let t=safeAt(run.player.x,run.player.y),r=regions[run.biome],near=nearest(),q=activeQuests().length;$('floorName').textContent=t?t.name:'Emberreach · '+r.name;$('runObjective').textContent=t?'Safe settlement · '+q+' active quests':'Danger '+r.danger+' · '+near.name+' '+compass(px(near.x)-run.player.x,px(near.y)-run.player.y)+' · '+Math.round(Math.hypot(px(near.x)-run.player.x,px(near.y)-run.player.y)/T)+' tiles'+(run.mounted?' · Mounted':'');}
 function minimap(){let g=build(),p=run.player,tx=Math.floor(p.x/T),ty=Math.floor(p.y/T),scale=4,rx=16,ry=13;mc.fillStyle='#121b23';mc.fillRect(0,0,128,104);for(let y=-ry;y<ry;y++)for(let x=-rx;x<rx;x++){let xx=tx+x,yy=ty+y;if(xx<0||xx>=WW||yy<0||yy>=WH)continue;let i=yy*WW+xx,k=g.terrain[i];mc.fillStyle=Realm.tileColor(g.biome[i],k);mc.fillRect((x+rx)*scale,(y+ry)*scale,scale,scale);}for(let o of [...towns,...portals,...landmarks,...camps]){let dx=o.x-tx,dy=o.y-ty;if(Math.abs(dx)<rx&&Math.abs(dy)<ry){mc.fillStyle=o.kind?'#f9dc9e':o.id.startsWith('portal')?'#c7a4ff':'#eee1ba';mc.fillRect((dx+rx)*scale-1,(dy+ry)*scale-1,5,5);}}mc.fillStyle='#fff';mc.fillRect(62,50,4,4);}
 function zoomMap(btn){let c=$('journeyMap');let large=c.style.width==='960px';c.style.width=large?'100%':'960px';c.style.maxWidth=large?'100%':'none';if(btn)btn.textContent=large?'Zoom map':'Fit map';}
 function mapModal(surface=false){
  if(!run)return;if(run.mode==='dungeon'&&!surface){let sc=Math.min(720/W,552/H),width=Math.round(W*sc),height=Math.round(H*sc);modal('<div class="eyebrow">DUNGEON CARTOGRAPHY</div><h2>Floor '+run.floor+' · '+esc(D.biomes[run.biome].name)+'</h2><p>'+run.floorKills+' / '+run.needed+' foes defeated · '+run.rooms.length+' chambers</p><canvas id="journeyMap" width="'+width+'" height="'+height+'" style="width:100%;height:auto;border:1px solid #77644f" aria-label="Explored dungeon floor"></canvas><p>Gold: stairs · green: return beacon · violet: services · white: your position. Unexplored areas remain hidden.</p><button class="wide" onclick="World.mapModal(true)">View surface world map</button><button class="primary wide" onclick="hideModal()">Continue exploring</button>');let c=$('journeyMap');if(!c?.getContext)return;c.width=width;c.height=height;let m=c.getContext('2d');m.fillStyle='#0b1017';m.fillRect(0,0,width,height);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(run.seen[y*W+x]){m.fillStyle=run.map[y*W+x]?'#ada08a':'#403a3d';m.fillRect(x*sc,y*sc,Math.ceil(sc),Math.ceil(sc));}for(let o of run.objects)if(!o.used&&['exit','stairs','merchant','shrine'].includes(o.type)&&run.seen[Math.floor(o.y/T)*W+Math.floor(o.x/T)]){m.fillStyle=o.type==='exit'?'#9de6ad':o.type==='stairs'?'#eed68d':'#c8a9eb';m.fillRect(o.x/T*sc-3,o.y/T*sc-3,6,6);}m.fillStyle='#fff';m.beginPath();m.arc(run.player.x/T*sc,run.player.y/T*sc,4,0,Math.PI*2);m.fill();return;}
let active=activeQuests(),pos=run.mode==='world'?run.player:run.worldTravel?{x:run.worldTravel.x,y:run.worldTravel.y}:null;
  modal('<div class="eyebrow">THE EMBERREACH</div><h2>World map & quest journal</h2><div class="map-scroll"><canvas id="journeyMap" width="960" height="704" aria-label="Map of settlements and dungeon entrances" style="width:100%;height:auto;border:1px solid #77644f;border-radius:5px;image-rendering:pixelated"></canvas></div><button class="quiet wide" onclick="World.zoomMap(this)">Zoom map</button><div class="row small" style="gap:12px"><span>● Settlement</span><span style="color:#cda4ff">◆ Dungeon</span><span>✧ Landmark</span><span style="color:#ef997e">• Enemy camp</span><span style="color:#da7470">● World boss</span><span style="color:#ffe2a1">● Caravan / incident</span><span style="color:#fff">▲ You</span></div><p class="caption">Follow roads on foot. All settlements are safe. Gold rings mark active quest destinations; red dots mark enemy camps.</p><button class="wide" onclick="Realm.ledger()">Expedition ledger · factions, professions & story</button><h3>Quest journal</h3>'+(active.length?active.map(q=>{let st=profile.world.quests[q.id];return '<div class="item"><b>'+esc(q.title)+'</b><small>'+esc(q.text)+'</small><div class="row space"><span>'+st.progress+'/'+q.goal+' · '+(st.progress>=q.goal?'Ready to turn in':esc(townBy(q.town).name))+'</span></div></div>';}).join(''):'<p>No active quests. Talk to a quest giver at a settlement.</p>')+'<h3>Settlements · '+profile.world.discovered.length+'/'+towns.length+'</h3><div class="grid">'+towns.map(t=>'<div class="tile"><b>'+esc(t.name)+'</b><small class="caption">'+esc(regions[t.biome].name)+' · danger '+regions[t.biome].danger+'</small><div class="small">'+(profile.world.discovered.includes(t.id)?'Discovered':'Unvisited')+'</div></div>').join('')+'</div><button class="primary wide" onclick="hideModal()">Continue journey</button>');
  let c=$('journeyMap');if(!c?.getContext)return;c.width=960;c.height=704;let m=c.getContext('2d'),g=build(),sc=2;
  m.fillStyle='#17212b';m.fillRect(0,0,960,704);
  RealmVisual.cartography(m,g,sc);
  m.font='bold 11px system-ui';m.textAlign='center';for(let t of towns){let x=t.x*sc,y=t.y*sc;m.fillStyle='#242226';m.fillRect(x-4,y-4,9,9);m.fillStyle=profile.world.discovered.includes(t.id)?'#ffe1a3':'#d9c7a3';m.fillRect(x-3,y-3,7,7);m.strokeStyle='#181b25';m.lineWidth=3;m.strokeText(t.name,x,y-7);m.fillText(t.name,x,y-7);}
  for(let p of portals){m.fillStyle='#e0adef';let x=p.x*sc,y=p.y*sc;m.beginPath();m.moveTo(x,y-4);m.lineTo(x+4,y);m.lineTo(x,y+4);m.lineTo(x-4,y);m.closePath();m.fill();}
  for(let l of landmarks){m.fillStyle='#f9e7a2';m.fillRect(l.x*sc-1,l.y*sc-1,3,3);}
  for(let c of camps){m.fillStyle=campReady(c)?'#ef997e':'#a6a69e';m.fillRect(c.x*sc-2,c.y*sc-2,4,4);}
  // Rings indicate sites relevant to an active quest.
  for(let q of active){let st=profile.world.quests[q.id],sites=st.progress>=q.goal?[townBy(q.town)]:q.kind==='boss'?[portals[q.biome]]:q.kind==='visit'?[landmarks.find(l=>l.id===q.target)]:q.kind==='kill'?camps.filter(c=>c.biome===q.biome&&campReady(c)):q.kind==='incident'?Realm.sites.filter(o=>o.id==='event-'+q.target).map(o=>({x:o.tx,y:o.ty})):q.kind==='delivery'?Realm.resources.filter(o=>o.biome===q.biome&&RD.professions.find(p=>p.id===o.profession)?.material===q.target).map(o=>({x:o.tx,y:o.ty})):[];for(let o of sites){m.strokeStyle='#ffe59b';m.lineWidth=1;m.beginPath();m.arc(o.x*sc,o.y*sc,7,0,Math.PI*2);m.stroke();}}

  Realm.mapMarkers(m,sc);RealmVisual.mapOrnament(m,sc,g,regions);
  if(pos){let x=pos.x/T*sc,y=pos.y/T*sc;m.fillStyle='#fff';m.beginPath();m.moveTo(x,y-7);m.lineTo(x+5,y+5);m.lineTo(x-5,y+5);m.closePath();m.fill();m.strokeStyle='#1b1b1b';m.lineWidth=1;m.stroke();}
 }
 return {regions,towns,portals,landmarks,camps,quests,build,regionAt,safeAt,enter,resume,tick,onKill,interact,promptLabel,descend,surfacePrompt,surface,ground,scenery,drawScenery,drawObject,hud,minimap,mapModal,zoomMap,accept,claim,questModal,shopModal,buy,sellItem,rest,innModal,bank,bankModal,endJourney};
})();
