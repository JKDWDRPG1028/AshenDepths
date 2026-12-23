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
 // Hand-authored continent plan. Existing IDs are stable, but their geographical locations are redesigned.
 const centers=[[110,378],[295,410],[453,400],[645,370],[653,133],[454,157],[265,132],[100,126]];
 const townPlan={
 lantern:[104,310],willow:[180,374],reed:[294,405],cinder:[455,365],barrow:[400,438],astral:[677,386],white:[671,86],pass:[590,194],briar:[454,138],obsidian:[267,112],ember:[307,206],horizon:[88,132],
 gold:[57,350],silt:[240,448],copper:[505,428],moon:[601,320],pine:[711,152],moss:[404,222],slag:[210,64],dust:[131,208],
 hearth:[73,430],mill:[148,304],marshgate:[239,354],reedwharf:[347,453],rustgate:[393,340],slagmill:[461,468],glasscross:[566,423],starwharf:[708,445],snowcamp:[573,103],rootwatch:[513,205],evershrine:[402,71],coalward:[329,119]
 };
 const oldFrontier=[
 ['gold','Goldmeadow',0,'Keeper Anwen','The Harvest Hearth','A farming community supplying the capital.','The Sunlit Mill'],
 ['silt','Siltbridge',1,'Ferryman Cadoc','Reed & Rope','A fishing hamlet at the lower crossing.','The Weeping Weir'],
 ['copper','Copperfall',2,'Foreman Brina','The Copper Crucible','Miners’ homes below the terraced quarry.','The Hammered Gate'],
 ['moon','Moonbrook',3,'Astronomer Cael','The Crescent Lamp','A trading village beside the silverwood.','The Sapphire Circle'],
 ['pine','Pinewatch',4,'Ranger Edda','The Frosted Hearth','A refuge below the glacial ridge.','The Snowbound Beacon'],
 ['moss','Mossford',5,'Archivist Tamsin','The Elder Kettle','A pilgrimage crossing beside the deepwood.','The Rootbound Cloister'],
 ['slag','Slagcross',6,'Watchman Rurik','Cinder & Stone','The western gate of the volcanic marches.','The Shattered Bastion'],
 ['dust','Dustveil',7,'Wayfinder Liora','The Wandering Star','A caravan rest below the violet escarpment.','The Fallen Sundial']
 ];
 for(let [id,name,biome,leader,shop,detail,lname] of oldFrontier){towns.push({id,name,biome,kind:'village',leader,shop,detail,landmark:'frontier-'+biome});landmarks.push({id:'frontier-'+biome,name:lname,biome});}
 const additions=[
 ['hearth','Hearthguard Refuge',0,'starter','Captain Mara','Refuge Supplies','A sheltered training valley. Follow the lower road to Willowcross, or the river path to the farms.'],
 ['mill','Wheatbank',0,'hamlet','Miller Tomas','The Flour Sack','Watermills and farm lanes supply the Lantern Keep markets.'],
 ['marshgate','Fenwatch Gate',1,'outpost','Sentry Lysa','Causeway Stores','The first fortified crossing into the Reedfen.'],
 ['reedwharf','Driftwood Wharf',1,'hamlet','Netmender Cora','The Painted Oar','Boardwalk homes and fishing moorings on the marsh delta.'],
 ['rustgate','Copper Road Fort',2,'outpost','Lieutenant Brann','Fort Stores','A watch station at the mountain pass into the March.'],
 ['slagmill','Red Anvil Works',2,'hamlet','Smith Orsa','The Bellows','A quarry workshop and charcoal kilns.'],
 ['glasscross','Sapphire Crossing',3,'outpost','Warden Elyn','The Waystone','An old stone bridge leading into the Basin.'],
 ['starwharf','Starmere Landing',3,'hamlet','Ferrywarden Iven','Silver Nets','A small harbor at the edge of the mirror lake.'],
 ['snowcamp','Highstone Lodge',4,'outpost','Tracker Solveig','The Alpine Hearth','A lodge between the frozen lake and high cliffs.'],
 ['rootwatch','Thornward Gate',5,'outpost','Keeper Oswin','Greenwall Goods','A forest gate guarding the western descent from the snowfields.'],
 ['evershrine','Larkspire Cloister',5,'hamlet','Brother Alden','The Pilgrim’s Rest','A quiet shrine village protected by ancient oaks.'],
 ['coalward','Coalward Bastion',6,'outpost','Castellan Rhea','The Black Forge','A watch fortress on the old iron road.']
 ];
 for(let [id,name,biome,kind,leader,shop,detail] of additions)towns.push({id,name,biome,kind,leader,shop,detail});
 for(let [i,r] of regions.entries())[r.x,r.y]=centers[i];
 for(let t of towns){[t.x,t.y]=townPlan[t.id];t.rx=t.kind==='city'?15:t.kind==='town'?11:t.kind==='starter'?8:t.kind==='outpost'?7:7;t.ry=t.kind==='city'?11:t.kind==='town'?8:t.kind==='starter'?6:5;}
 const dungeonPlan=[[121,408],[320,472],[522,383],[724,356],[734,83],[435,91],[279,54],[50,177]];
 const landmarkPlan=[[44,390],[266,475],[479,315],[648,449],[626,38],[369,153],[230,178],[53,88],[87,348],[221,405],[533,454],[625,299],[723,196],[384,250],[190,102],[151,152]];
 for(let [i,p] of portals.entries())[p.x,p.y]=dungeonPlan[i];
 for(let [i,l] of landmarks.entries())[l.x,l.y]=landmarkPlan[i];
 const campPlans=[
 [[94,445,'Refuge training hollow'],[128,350,'Old orchard prowlers'],[150,419,'Broken mill den'],[195,400,'Roadside raiders'],[49,446,'Stoneleaf grove'],[46,320,'Westfield wolves'],[81,382,'Old granary'],[116,282,'Keep watch ruins'],[162,340,'Hedge maze'],[180,314,'Hill shrine'],[194,458,'Willow bandits'],[105,468,'Abandoned pasture'],[29,378,'Limestone hollow'],[147,464,'Riverbank den'],[189,345,'Crossroad ambush'],[67,297,'Ravenwood ruins']],
 [[252,389,'Causeway raiders'],[311,370,'Reed maze'],[278,446,'Sunken skiff'],[332,411,'Mire lair'],[224,427,'Swamp cairn'],[271,323,'Rotting bridge'],[308,337,'Flooded ruin'],[345,337,'Drowned grove'],[355,384,'Murkwood den'],[341,481,'Broken dock'],[285,479,'Mire nests'],[258,465,'Leech pools'],[231,378,'Fen bank'],[360,426,'Mudflat beasts'],[323,443,'Island shrine'],[286,367,'Drowned watch']],
 [[419,380,'Copper mine'],[481,343,'Ash ridge'],[503,399,'Quarry works'],[433,451,'Smelter ruins'],[399,398,'Outlaw forge'],[420,322,'Hammerbreak pit'],[517,329,'Slag ridge'],[489,469,'Abandoned kiln'],[536,415,'Furnace gate'],[409,473,'Cinder pit'],[453,417,'Ironslag trail'],[471,392,'Basalt shelves'],[509,478,'Deep quarry'],[414,353,'Marauder camp'],[479,430,'Burnt granary'],[444,308,'Rusted watch']],
 [[562,345,'Moon grove'],[638,333,'Crystal alcove'],[700,337,'Star ruin'],[647,416,'Glass pool'],[574,292,'Bluewood lair'],[627,268,'Veil crossing'],[720,293,'Fallen dome'],[724,402,'Shattered pier'],[594,454,'Silver reeds'],[655,480,'Lake wardens'],[684,463,'Astral ring'],[598,390,'Twilight thicket'],[667,291,'Starlace glade'],[617,370,'Wandering lights'],[729,465,'Moonhill'],[570,477,'Glasswater ruins']],
 [[604,161,'Ice cavern'],[641,109,'Snowdrift lair'],[698,109,'Fallen watch'],[685,203,'Ice ridge'],[568,56,'Frost cairn'],[625,71,'Glacier trail'],[726,44,'Frozen chapel'],[739,129,'Snowpack den'],[643,222,'Frozen stream'],[578,144,'Wolves of the pass'],[713,222,'Avalanche debris'],[603,237,'Frostgate slopes'],[655,158,'Whitewood hollow'],[690,44,'Glacial overlook'],[561,194,'Snowbound cave'],[630,185,'Bitterwind camp']],
 [[426,170,'Mossy court'],[481,114,'Lost shrine'],[390,181,'Hollow grove'],[479,235,'Wild glade'],[368,72,'Ancient root'],[455,47,'Thorn tangle'],[505,70,'Fallen arch'],[522,140,'Briar hall'],[378,115,'Oakshade den'],[425,253,'Cloister ruins'],[491,171,'Spiderwood'],[507,250,'Deepwood edge'],[454,202,'Rootbound raiders'],[376,219,'Old willow'],[483,86,'Greenwood ruins'],[427,114,'Sanctuary path']],
 [[231,139,'Basalt spire'],[299,147,'Ash trench'],[257,220,'Slag camp'],[325,171,'Shattered gate'],[181,44,'Black shrine'],[271,80,'Obsidian ridge'],[332,48,'Fumarole lair'],[192,146,'Cinder bastion'],[209,217,'Sootfall ruins'],[265,183,'Glass cleft'],[340,226,'Ironward camp'],[304,81,'Blackstone den'],[184,192,'Coal pit'],[241,45,'Ashfield sentries'],[321,255,'Red ravine'],[284,244,'Bastion outworks']],
 [[68,101,'Dune outpost'],[112,166,'Meteor hollow'],[142,111,'Twilight arch'],[79,223,'Dust ravine'],[38,51,'Starlit crater'],[119,49,'Wrecked caravan'],[151,43,'Obelisk field'],[37,132,'Forgotten oasis'],[127,236,'Starless camp'],[50,208,'Sundial ruins'],[100,83,'Dustwind beasts'],[151,184,'Lastlight ridge'],[72,157,'Broken causeway'],[117,117,'Lost shrine'],[30,177,'Void scar'],[95,245,'Wastes watch']]
 ];
 camps.length=0;
 for(let [biome,list] of campPlans.entries())for(let [i,[x,y,name]] of list.entries())camps.push({id:'camp-'+biome+'-'+i,x,y,biome,name,kind:i===0&&biome===0?'training':i%5===0?'lair':i%3===0?'ruins':'patrol'});
 // Regional sites retain all progression IDs, but sit in intentional terrain.
 const sites=[[160,390,36,365,148,450,175,350],[256,420,238,476,344,472,320,352],[442,331,519,460,492,316,425,423],[635,371,696,479,740,414,611,348],[610,122,731,65,679,34,710,180],[471,186,365,55,521,102,387,199],[299,181,202,248,333,70,245,92],[123,184,33,230,154,220,66,58]];
 const secretHints=['A broken stone circle lies southwest of Goldmeadow, beyond the western orchards.','Seek the lost well south of Siltbridge among the reed flats.','Seek the lonely quarry southeast of Copperfall.','Follow the glow south of Starmere Landing, beyond the mirror lake.','At the northeastern edge of the high snowfields, seek a cairn beyond the citadel.','A hollow tree waits in the high woods northwest of Larkspire Cloister.','Look for standing black stones southwest of Blackspire, beyond the ash ridges.','Seek a broken arch among the western dunes, southwest of Lastlight.'];
 for(let [b,z] of sites.entries()){[RD.regions[b].site,RD.regions[b].secretXY,RD.regions[b].bossXY,RD.regions[b].rareXY]=[z.slice(0,2),z.slice(2,4),z.slice(4,6),z.slice(6,8)];RD.regions[b].hint=secretHints[b];}
 // Roads are authored in a hierarchy: regional artery, town link, then local spur.
 const roadPlan=[
 ['hearth',[107,426],[144,399],'willow'],['hearth',[60,399],[70,372],'gold'],['gold',[79,330],'lantern'],['lantern','mill',[166,325],'willow'],['lantern',[104,345],[145,366],'willow'],
 ['willow',[205,366],[220,354],'marshgate'],['marshgate',[260,376],'reed'],['reed',[270,427],'silt'],['reed',[322,425],'reedwharf'],['silt',[261,460],[312,465],'reedwharf'],
 ['reed',[329,389],[365,366],[380,351],'rustgate'],['rustgate',[419,350],'cinder'],['cinder',[432,397],'barrow'],['cinder',[484,395],'copper'],['barrow',[423,459],'slagmill'],['slagmill',[486,456],'copper'],
 ['copper',[530,428],[548,428],'glasscross'],['glasscross',[590,395],[608,358],'moon'],['moon',[635,340],[660,353],'astral'],['astral',[695,416],'starwharf'],['glasscross',[602,447],[656,452],'starwharf'],
 ['moon',[620,289],[617,252],[609,225],'pass'],['pass',[608,161],[643,123],'white'],['white',[694,112],'pine'],['white',[634,83],'snowcamp'],['pass',[570,148],'snowcamp'],['pass',[554,207],[536,207],'rootwatch'],
 ['rootwatch',[484,184],'briar'],['briar',[437,185],'moss'],['briar',[429,102],'evershrine'],['moss',[374,221],[350,209],[329,205],'ember'],
 ['ember',[285,174],'obsidian'],['obsidian',[295,111],'coalward'],['obsidian',[237,83],'slag'],['coalward',[323,153],[322,183],'ember'],
 ['slag',[181,78],[159,85],[141,108],'horizon'],['horizon',[106,166],'dust']
 ];
 const arterialRoute=['hearth','willow','marshgate','reed','rustgate','cinder','copper','glasscross','moon','pass','rootwatch','briar','moss','ember','obsidian','slag','horizon','dust'];
 // Explicit mountains, river valleys, lakes, farms and woodland blocks. Ellipse data: center, radii.
 const mountains=[
 [[14,245],[65,252],[130,280],[210,262],[279,286],[355,269],[425,293],[489,279],[540,267],[613,245],[673,266],[747,242]],
 [[350,288],[374,325],[364,370],[377,418],[378,465],[367,494]],
 [[520,292],[542,321],[532,365],[548,420],[543,472],[559,500]],
 [[545,268],[593,250],[613,245],[673,266],[720,253],[749,242]],
 [[535,24],[555,60],[536,120],[552,175],[529,230]],
 [[337,20],[356,70],[348,125],[366,175],[350,225],[372,283]],
 [[161,20],[181,65],[165,120],[173,180],[161,235],[186,275]],
 [[573,30],[612,22],[662,31],[714,20],[744,40]],
 [[754,59],[744,113],[756,154],[739,196]],[[24,280],[37,327],[20,367],[31,411]],
 // Side ridges and mountain massifs sculpt individual valleys rather than a constant-width boundary.
 [[32,246],[49,272],[53,305]],[[122,278],[153,291],[172,285]],[[263,285],[270,302],[294,308]],
 [[421,293],[445,310],[463,297]],[[369,321],[338,305],[322,316]],
 [[543,414],[565,391],[574,371]],[[552,176],[579,165],[588,141]],[[673,266],[695,243],[728,231]],
 [[350,121],[326,88],[304,42]],[[168,122],[144,96],[116,74]],[[355,220],[384,237],[390,260]],
 [[638,29],[648,50],[638,71]],[[716,24],[726,47],[723,72]]
 ];
 const lakes=[[294,455,24,16],[323,389,16,13],[263,418,12,11],[661,423,28,21],[705,369,12,11],[653,121,16,13],[704,63,13,9],[461,91,13,9],[412,192,12,10],[102,180,10,13],[52,115,13,9],[106,365,12,10],[489,424,8,10],[278,152,10,7]];
 const rivers=[
 [[660,28],[651,88],[660,122],[642,177],[628,220],[642,264],[667,320],[661,423],[675,490]],
 [[452,48],[462,92],[450,139],[414,190],[395,241],[379,287],[368,341],[350,385],[324,420],[294,455],[300,496]],
 [[93,274],[99,316],[106,365],[120,400],[125,456],[143,500]],
 [[214,282],[220,329],[211,365],[215,415],[221,453],[231,497]]
 ];
 const farms=[[57,350,16,10],[148,303,13,8],[95,329,12,8],[164,382,12,7],[45,413,11,8],[239,448,12,7]];
 const forests=[[65,298,23,22],[147,350,23,24],[173,432,22,24],[85,475,24,13],[275,332,29,20],[585,357,32,35],[640,293,31,21],[708,316,24,24],[447,155,43,45],[500,87,26,36],[382,110,25,40],[472,238,36,22],[613,149,17,25],[710,185,18,22],[122,111,18,22]];
 const roughlands=[[490,333,32,22],[420,395,23,27],[509,468,21,19],[241,168,29,35],[299,64,28,23],[263,242,23,14],[95,64,35,21],[123,225,31,18]];
 function shape(x,y,list){let ragged=1+Math.sin(x*.105+y*.085)*.19+Math.cos(x*.18-y*.11)*.12+Math.sin((x-y)*.31)*.055;return list.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<ragged);}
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
  let b=t.biome,depth=regions[b].danger,n=['village','hamlet','starter','outpost'].includes(t.kind)?5+b:8+b*2;
  quests.push({id:t.id+'-hunt',town:t.id,biome:b,kind:'kill',goal:n,title:['village','hamlet','starter','outpost'].includes(t.kind)?'Protect '+t.name:story[b][0],text:'Defeat '+n+' wilderness enemies near '+t.name+' in '+regions[b].name+'. Follow the marked local camps in your quest map; foes from neighboring districts do not count.',gold:45+depth*12,embers:2+b});
  quests.push({id:t.id+'-survey',town:t.id,biome:b,kind:'visit',target:t.landmark||'landmark-'+b,goal:1,title:t.landmark?'Beyond '+t.name:story[b][1],text:'Find and inspect '+landmarks.find(l=>l.id===(t.landmark||'landmark-'+b)).name+'. Then return to '+t.leader+'.',gold:40+depth*9,embers:2+b});
  if(['city','town'].includes(t.kind))quests.push({id:t.id+'-guardian',town:t.id,biome:b,kind:'boss',goal:1,title:story[b][2],text:'Enter '+D.biomes[b].name+' from its entrance in the wilderness and defeat its guardian on floor 5.',gold:150+depth*20,embers:8+b*2});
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
 const travelChain=[['hearth','willow','The road beyond the refuge'],['willow','lantern','Report to the Lantern Keep'],['lantern','marshgate','Across the Reedfen crossing'],['marshgate','reed','The boardwalk settlement'],['reed','rustgate','Pass of the copper road'],['rustgate','cinder','The furnace city'],['cinder','glasscross','Beyond the quarry pass'],['glasscross','moon','The silverwood crossing'],['moon','pass','The mountain ascent'],['pass','rootwatch','Across the high pass'],['rootwatch','briar','Beneath the elder trees'],['briar','ember','The iron road'],['ember','obsidian','The basalt city'],['obsidian','horizon','Journey to the last light']];
 for(let [from,to,title] of travelChain){let t=towns.find(t=>t.id===from),z=towns.find(t=>t.id===to);quests.push({id:'road-'+from+'-'+to,town:from,destination:to,biome:t.biome,kind:'travel',target:to,goal:1,title,text:'Follow the roads to '+z.name+' and speak to '+z.leader+'. Recommended danger '+regions[z.biome].danger+'.',gold:28+z.biome*10,embers:1+Math.floor(z.biome/2)});}
 for(let t of towns.filter(t=>additions.some(z=>z[0]===t.id))){let c=camps.filter(c=>c.biome===t.biome).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];quests.push({id:t.id+'-patrol',town:t.id,biome:t.biome,kind:'camp',target:c.id,goal:1,title:'Investigate '+c.name,text:'Clear the enemy group at '+c.name+' and return to '+t.leader+'.',gold:45+t.biome*18,embers:2+t.biome});}
 function refreshSpecial(q){let st=profile.world.quests[q.id];if(!st||st.status!=='active')return;let a=profile.realm,v=q.kind==='delivery'?a.materials[q.target]:q.kind==='rare'?a.rares['rare-'+q.target]:q.kind==='secret'?a.secrets.includes('secret-'+q.target)?1:0:q.kind==='incident'?a.events['event-'+q.target]:null;if(v!==null)st.progress=Math.min(q.goal,Number(v)||0);}
 const questBy=id=>quests.find(q=>q.id===id),townBy=id=>towns.find(t=>t.id===id),px=x=>(x+.5)*T;
 const palette=[['#536744','#827357','#31546b','#53595b'],['#415e49','#72674d','#294e51','#4c5350'],['#76533d','#a08058','#3e5458','#504744'],['#465263','#776b79','#314e68','#464d61'],['#9caeb4','#a9b4b2','#4b7793','#617985'],['#4d6740','#82795a','#355b63','#53604e'],['#584554','#7d5c50','#493d60','#484050'],['#3c435e','#625f79','#303c65','#4b4964']];
 const mobileGraphics=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches;
 let geography=null,cache=new Map(),stamp=0,actionTown=null,elapsed=0,hudTown=null,worldImages={};
 if(typeof Image!=='undefined')for(let [k,f] of [['tiles','world-tiles.png'],['props','world-props.png']]){let im=new Image();im.src=f;worldImages[k]=im;}
 function h(x,y,n=0){let z=Math.imul(x+41,73856093)^Math.imul(y+17,19349663)^Math.imul(n+7,83492791);z=Math.imul(z^(z>>>16),0x7feb352d);z=Math.imul(z^(z>>>15),0x846ca68b);return ((z^(z>>>16))>>>0)/4294967295;}
 function curve(v,points){let j=1;while(j<points.length-1&&v>points[j][0])j++;let a=points[j-1],b=points[j],t=clamp((v-a[0])/Math.max(1,b[0]-a[0]),0,1);return a[1]+(b[1]-a[1])*(t*t*(3-2*t));}
 const divides={
  spine:[[0,244],[63,253],[130,280],[210,262],[279,286],[355,269],[425,293],[489,279],[540,267],[613,245],[673,266],[767,236]],
  south0:[[260,201],[310,218],[365,205],[416,218],[461,225],[511,241]],
  south1:[[265,350],[325,374],[370,364],[418,377],[465,378],[511,367]],
  south2:[[265,520],[321,542],[365,532],[420,548],[472,543],[511,559]],
  north7:[[0,161],[65,181],[120,165],[180,173],[235,161],[290,186]],
  north6:[[0,337],[70,356],[125,348],[175,366],[225,350],[290,372]],
  north5:[[0,535],[60,555],[120,536],[175,552],[230,529],[290,546]]
 };
 function regionAt(x,y){let split=curve(x,divides.spine);
  if(y>split){if(x<curve(y,divides.south0))return 0;if(x<curve(y,divides.south1))return 1;if(x<curve(y,divides.south2))return 2;return 3;}
  if(x<curve(y,divides.north7))return 7;if(x<curve(y,divides.north6))return 6;if(x<curve(y,divides.north5))return 5;return 4;
 }
 function safeAt(x,y){let painted=PaintedRealm.townAt(x,y);if(painted)return painted;let tx=x/T-.5,ty=y/T-.5;return towns.find(t=>Math.abs(t.x-tx)<t.rx+.5&&Math.abs(t.y-ty)<t.ry+.5)||null;}
 function build(){
  if(geography)return geography;let terrain=new Uint8Array(WW*WH),biome=new Uint8Array(WW*WH),map=Array(WW*WH).fill(1),scenery=[],buildings=[],roads=[],kind=Realm.textures;
  const idx=(x,y)=>y*WW+x,inside=(x,y)=>x>0&&y>0&&x<WW-1&&y<WH-1;
  const put=(x,y,v,pass=v!==2&&v!==3)=>{if(inside(x,y)){terrain[idx(x,y)]=v;map[idx(x,y)]=pass?1:0;}};
  const barrier=new Uint8Array(WW*WH),riverMask=new Uint8Array(WW*WH),roadMask=new Uint8Array(WW*WH);
  function ribbon(mask,points,width){for(let j=1;j<points.length;j++){let A=points[j-2]||points[j-1],B=points[j-1],C=points[j],D=points[j+1]||C,length=Math.max(1,Math.hypot(C[0]-B[0],C[1]-B[1])),steps=Math.ceil(length*1.6);for(let i=0;i<=steps;i++){let t=i/steps,interp=k=>.5*((2*B[k])+(-A[k]+C[k])*t+(2*A[k]-5*B[k]+4*C[k]-D[k])*t*t+(-A[k]+3*B[k]-3*C[k]+D[k])*t*t*t),x=Math.round(interp(0)),y=Math.round(interp(1)),r=width+(mask===barrier?3.6:1.15)*Math.sin(x*.071+y*.089)+(mask===barrier?1.7:.5)*Math.cos(y*.17-x*.12);for(let yy=Math.floor(y-r);yy<=y+r;yy++)for(let xx=Math.floor(x-r);xx<=x+r;xx++)if(inside(xx,yy)&&Math.hypot(xx-x,yy-y)<=r)mask[idx(xx,yy)]=1;}}}
  mountains.forEach((z,i)=>ribbon(barrier,z,i===0?11:i>=10?5:i>=7?9:7));rivers.forEach((z,i)=>ribbon(riverMask,z,i===0?4:3.1));
  const urbanMask=new Uint8Array(WW*WH);for(let t of towns)for(let y=t.y-t.ry-3;y<=t.y+t.ry+3;y++)for(let x=t.x-t.rx-3;x<=t.x+t.rx+3;x++)if(inside(x,y))urbanMask[idx(x,y)]=1;
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){
   let i=idx(x,y),b=regionAt(x,y);biome[i]=b;
   let shoreline=x<13+9*Math.sin(y*.019)+5*Math.sin(y*.069)||x>WW-12+8*Math.cos(y*.025)-4*Math.sin(y*.061)||y>WH-13+7*Math.sin(x*.025)+5*Math.cos(x*.074),edge=y<8+6*Math.sin(x*.024)+4*Math.cos(x*.061);
   let v=0,wood=shape(x,y,forests),farm=shape(x,y,farms),rough=shape(x,y,roughlands),wave=Math.sin(x*.073)+Math.cos(y*.081)+Math.sin((x+y)*.035);
   if(shoreline||riverMask[i]||shape(x,y,lakes))v=2;
   else if(edge||barrier[i])v=3;
   else if(b===0)v=farm?7:wood?12:wave>1.25?9:0;
   else if(b===1)v=wood?12:wave>-.45?8:0;
   else if(b===2)v=rough?13:wave>.65?6:0;
   else if(b===3)v=wood?12:wave>.55?9:0;
   else if(b===4)v=rough?3:wood?12:11;
   else if(b===5)v=wood||wave>.2?12:0;
   else if(b===6)v=rough?13:wave>1.5?10:wave<-.45?6:13;
   else v=rough?6:wave>1.25?13:0;
   terrain[i]=v;map[i]=[2,3,10].includes(v)||x===0||y===0||x===WW-1||y===WH-1?0:1;
  }
  function point(a){return Array.isArray(a)?{x:a[0],y:a[1]}:townBy(a);}
  function road(a,b,width=1){roads.push([a,b]);let len=Math.hypot(b.x-a.x,b.y-a.y),steps=Math.ceil(len*1.8),bend=Math.min(4,len*.05)*(h(a.x,b.y,2)>.5?1:-1);for(let i=0;i<=steps;i++){let t=i/Math.max(1,steps),xx=Math.round(a.x+(b.x-a.x)*t+Math.sin(t*Math.PI)*bend*(b.y-a.y)/Math.max(1,len)),yy=Math.round(a.y+(b.y-a.y)*t-Math.sin(t*Math.PI)*bend*(b.x-a.x)/Math.max(1,len));for(let y=yy-width;y<=yy+width;y++)for(let x=xx-width;x<=xx+width;x++)if(inside(x,y)){let j=idx(x,y),v=terrain[j];put(x,y,v===2||v===5||v===10?5:1,true);roadMask[j]=1;}}}
  for(let z of roadPlan){let points=z.map(point),main=arterialRoute.includes(z[0])&&arterialRoute.includes(z[z.length-1]);for(let j=1;j<points.length;j++)road(points[j-1],points[j],main?2:1);}
  // Only inhabited hubs and dungeon approaches receive built roads. Camps and secrets require real wilderness exploration.
  for(let p of portals){let t=towns.filter(t=>t.biome===p.biome).sort((a,b)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(p.x-b.x,p.y-b.y))[0];road(t,p,1);}
  for(let p of [...portals,...landmarks,...camps]){for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){put(p.x+dx,p.y+dy,p.id.startsWith('camp')?0:13,true);biome[idx(p.x+dx,p.y+dy)]=p.biome;}}
  const npcs=[],objects=[];
  for(let t of towns){
   let city=t.kind==='city',rw=t.rx,rh=t.ry,b=t.biome;
   for(let y=t.y-rh;y<=t.y+rh;y++)for(let x=t.x-rw;x<=t.x+rw;x++){
    let dx=Math.abs(x-t.x),dy=Math.abs(y-t.y),sx=x-t.x,sy=y-t.y,k=1;
    if(t.id==='lantern'||t.id==='obsidian')k=dx<=2||dy<=2||dx<=6&&dy<=4?4:((dx>7&&dy>5||dx>5&&dy>8)&&t.id==='lantern'?9:dx>7&&dy<6?14:1);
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
   };
   const urban=city?[
    [-10,-7,'hall'],[-4,-7,'inn'],[4,-7,'forge'],[10,-7,'tower'],[-10,-2,'house'],[10,-2,'bank'],[-10,4,'house'],[-4,6,'market'],[4,6,'house'],[10,5,'market'],[-13,-9,'tower'],[13,-9,'tower'],[-13,9,'tower'],[13,9,'tower'],[-6,9,'house'],[6,9,'house']
   ]:t.kind==='town'?[
    [-7,-5,'hall'],[0,-5,'inn'],[7,-5,b===1?'market':'forge'],[-7,4,'house'],[0,5,'bank'],[7,4,'market'],[-9,0,'house'],[9,0,'house']
   ]:t.kind==='outpost'?[
    [-5,-3,'tower'],[0,-3,'hall'],[5,-3,'forge'],[-5,3,'inn'],[2,3,'bank'],[5,3,'market']
   ]:t.kind==='starter'?[
    [-5,-3,'hall'],[0,-3,'inn'],[5,-3,'house'],[-5,3,'market'],[4,3,'bank']
   ]:layouts[t.id]||[[-4,-3,'house'],[0,-3,'hall'],[4,-3,b===2||b===6?'forge':'inn'],[-4,3,'market'],[4,3,'bank']];
   // All towns have an open central square and walkable entrances. Cities have outer walls and four real gates.
   for(let [dx,dy,type] of urban){let x=t.x+dx,y=t.y+dy;buildings.push({x:px(x),y:px(y),tx:x,ty:y,size:type==='hall'||type==='forge'?174:type==='tower'?120:150,type,variant:b,town:t.id});
    let footprint=type==='hall'||type==='forge'?2:1;for(let by=y-1;by<=y+1;by++)for(let bx=x-footprint;bx<=x+footprint;bx++)put(bx,by,t.id==='reed'||t.id==='reedwharf'?5:t.kind==='city'?4:1,false);
   }
   if(city){
    for(let [dx,dy,k,size] of [[-6,-3,'banner',69],[6,-3,'banner',69],[-6,2,'crate',60],[6,2,'crate',60],[-8,-5,'well',85],[8,5,'market',110],[-8,5,'market',100],[-3,7,'lantern',48],[3,7,'lantern',48],[-7,-8,b===4?'crystal':'tree',118],[7,8,b===6?'obelisk':'tree',110]])if(map[idx(t.x+dx,t.y+dy)])scenery.push({x:px(t.x+dx),y:px(t.y+dy),tx:t.x+dx,ty:t.y+dy,name:b+'/'+k+'/0',size});
    for(let side of [-1,1]){for(let dx=-rw;dx<=rw;dx++)if(Math.abs(dx)>2){let x=t.x+dx,y=t.y+side*rh;put(x,y,3,false);if(dx%3===0)scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:b+'/wall/0',size:100});}for(let dy=-rh+1;dy<rh;dy++)if(Math.abs(dy)>2){let x=t.x+side*rw,y=t.y+dy;put(x,y,3,false);if(dy%3===0)scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:b+'/wall/0',size:100});}}
    for(let side of [-1,1]){for(let d=-2;d<=2;d++){for(let m=0;m<5;m++){put(t.x+side*(rw+m),t.y+d,4,true);put(t.x+d,t.y+side*(rh+m),4,true);}}}
   }
   // Quest heralds welcome travelers at the plaza; other services occupy their own districts.
   const serviceSpots=[];
   for(let [role,name,structure,fx,fy] of [['quest',t.leader,'hall',-3,0],['inn','Innkeeper','inn',0,-1],['shop','Quartermaster','market',3,0],['bank','Banker','bank',-2,2]]){
    let building=urban.find(e=>e[2]===structure),choices=[[fx,fy]];
    if(building&&role!=='quest'){let [dx,dy]=building;choices=[[dx,dy+(dy>0?-2:2)],[dx+(dx>0?-2:2),dy],[dx,dy+(dy>0?2:-2)],[dx+(dx>0?2:-2),dy],[fx,fy]];}
    let [dx,dy]=choices.find(([a,z])=>Math.abs(a)<t.rx-1&&Math.abs(z)<t.ry-1&&map[idx(t.x+a,t.y+z)]&&serviceSpots.every(([u,v])=>Math.hypot(a-u,z-v)>=2))||[fx,fy];serviceSpots.push([dx,dy]);
    let x=t.x+dx,y=t.y+dy;put(x,y,t.id==='reed'?5:t.id==='briar'?1:t.id==='horizon'||t.id==='ember'?6:4,true);npcs.push({id:t.id+'-'+role,type:'world-npc',role,town:t.id,name,x:px(x),y:px(y),biome:b});
   }
  }
  // Preserve main road gate connections through city walls and the streets in their plazas.
  for(let t of towns.filter(t=>t.kind==='city'))for(let y=t.y-t.ry-2;y<=t.y+t.ry+2;y++)for(let x=t.x-t.rx-2;x<=t.x+t.rx+2;x++){
   if(!inside(x,y)||!roadMask[idx(x,y)])continue;let dx=Math.abs(x-t.x),dy=Math.abs(y-t.y);
   if(dx>=t.rx-1||dy>=t.ry-1){put(x,y,4,true);for(let dy2=-1;dy2<=1;dy2++)for(let dx2=-1;dx2<=1;dx2++)if(inside(x+dx2,y+dy2)&&Math.abs(x+dx2-t.x)>=t.rx-2||inside(x+dx2,y+dy2)&&Math.abs(y+dy2-t.y)>=t.ry-2)put(x+dx2,y+dy2,4,true);}
  }
  for(let p of portals){objects.push({id:p.id,type:'world-portal',portal:p.id,name:p.name,x:px(p.x),y:px(p.y),biome:p.biome});}
  for(let l of landmarks)objects.push({id:l.id,type:'world-landmark',landmark:l.id,name:l.name,x:px(l.x),y:px(l.y),biome:l.biome});
  for(let c of camps)objects.push({id:c.id,type:'world-camp',camp:c.id,name:c.name,x:px(c.x),y:px(c.y),biome:c.biome});
  const signPlan=[
   [107,426,0,'Refuge road','Hearthguard Refuge ↙ · Willowcross ↗ · Goldmeadow via the western lane'],
   [205,366,0,'Reedfen crossing','Willowcross W · Fenwatch Gate E · danger 4 ahead'],
   [365,366,1,'Copper Road Pass','Reedwater SW · Copper Road Fort NE · danger 7 ahead'],
   [548,428,2,'Sapphire Pass','Copperfall W · Sapphire Crossing E · danger 10 ahead'],
   [617,252,3,'Whitecap ascent','Moonbrook S · Frostgate N · danger 13 ahead'],
   [536,207,4,'Thornward Pass','Frostgate E · Thornward Gate W · danger 16 ahead'],
   [350,209,5,'Iron Road crossing','Mossford E · Emberwatch W · danger 19 ahead'],
   [181,78,6,'Lastlight Gate','Slagcross E · Lastlight W · danger 22 ahead']
  ];
  for(let [x,y,b,name,detail] of signPlan){let best=null;for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){let a=x+dx,z=y+dy,j=idx(a,z);if(inside(a,z)&&roadMask[j]&&map[j]&&(!best||Math.hypot(dx,dy)<best.d))best={x:a,y:z,d:Math.hypot(dx,dy)};}if(best)objects.push({id:'sign-'+b,type:'world-sign',name,detail,x:px(best.x),y:px(best.y),biome:b});}
  const avoid=new Uint8Array(WW*WH);for(let o of [...objects,...npcs]){let tx=Math.floor(o.x/T),ty=Math.floor(o.y/T);for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(inside(tx+dx,ty+dy)&&dx*dx+dy*dy<6)avoid[idx(tx+dx,ty+dy)]=1;}
  for(let y=2;y<WH-2;y++)for(let x=2;x<WW-2;x++){
   let i=idx(x,y),v=terrain[i],b=biome[i],roll=h(x,y,b),kindName=null,sz=64;
   if([0,8,9,11,12,13].includes(v)&&!urbanMask[i]&&!avoid[i]){
    let woods=(Math.sin(x*.21)+Math.cos(y*.18)+Math.sin((x+y)*.1))*.035+(v===12?.20:v===7?-.12:v===13?-.05:-.035);
    if(roll>.96-woods*.67){kindName=b===2||b===6?(roll>.97?'tree':'rock'):'tree';sz=b===4?128:b===5?140:b===3?120:104;}
    else if(roll>.90-woods*.65){kindName=v===8?'reeds':'bush';sz=72;}
    else if(roll>.86-woods*.62){kindName=b===4||b===7||b===3?'crystal':'rock';sz=76;}
    else if(roll>.81-woods*.65){kindName=v===7?'grain':'flower';sz=51;}
   }else if(v===7&&roll>.94){kindName='grain';sz=49;}else if(v===0&&urbanMask[i]&&roll>.83){kindName=roll>.968?'tree':'flower';sz=roll>.968?104:48;
   }else if(v===3&&roll>.87){kindName=b===4||b===7?'crystal':'rock';sz=106;}
   else if(v===2&&roll>.69&&!roadMask[i]&&[i-1,i+1,i-WW,i+WW].some(j=>terrain[j]!==2&&terrain[j]!==5&&map[j])){kindName='shore';sz=45+Math.floor(roll*34);}
   if(kindName){scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:b+'/'+kindName+'/'+Math.floor(h(x,y,8)*3),size:sz});}
  }
  // Deliberate gardens and exterior furnishings; these are visually grouped, not scattered across roads.
  // Cosmetic only: do not alter collision or quest routes in existing saves.
  const occupiedDecor=new Set(scenery.map(o=>o.tx+','+o.ty));
  function townDecor(t,x,y,name,size,allowPaving=false){
   if(!inside(x,y)||!map[idx(x,y)]||roadMask[idx(x,y)]||avoid[idx(x,y)]||occupiedDecor.has(x+','+y))return false;
   let k=terrain[idx(x,y)];if(!allowPaving&&![0,6,7,8,9,11,12,13].includes(k))return false;
   if(buildings.some(b=>b.town===t.id&&Math.abs(b.tx-x)<=1&&Math.abs(b.ty-y)<=1))return false;
   scenery.push({x:px(x),y:px(y),tx:x,ty:y,name:t.biome+'/'+name+'/0',size});occupiedDecor.add(x+','+y);return true;
  }
  for(let t of towns){
   const candidates=buildings.filter(b=>b.town===t.id);
   for(let o of candidates){
    let dx=o.tx-t.x,dy=o.ty-t.y;
    for(let sign of [-1,1]){
     const bx=o.tx+sign*(o.type==='hall'||o.type==='forge'?3:2),by=o.ty+1;
     let kind=o.type==='forge'?'logs':o.type==='inn'?'table':o.type==='market'?'crate':o.type==='tower'?'lantern':'garden';
     if(!townDecor(t,bx,by,kind,kind==='table'?70:kind==='logs'?62:52,true))townDecor(t,bx,o.ty-1,kind,kind==='table'?65:52,true);
    }
    if(o.type==='house'&&Math.abs(dx)>2&&Math.abs(dy)>2){let a=o.tx+(dx>0?2:-2),b=o.ty+2;townDecor(t,a,b,'fence',71);}
   }
   for(let [dx,dy,k,size] of [[-6,-1,'shrub',46],[6,-1,'shrub',46],[-4,3,'well',78],[4,3,'table',70],[-2,-4,'lantern',50],[2,-4,'lantern',50],[-1,4,'garden',54],[1,4,'garden',54]])townDecor(t,t.x+dx,t.y+dy,k==='shrub'?'bush':k,size,true);
  }
  // Audit connected ground, making only isolated objectives reachable with short local trails.
  function flood(){const reached=new Uint8Array(WW*WH),q=new Int32Array(WW*WH);let start=idx(towns[0].x,towns[0].y),head=0,tail=1;q[0]=start;reached[start]=1;while(head<tail){let i=q[head++],x=i%WW,y=Math.floor(i/WW);for(let j of [x?i-1:-1,x<WW-1?i+1:-1,y?i-WW:-1,y<WH-1?i+WW:-1])if(j>=0&&map[j]&&!reached[j]){reached[j]=1;q[tail++]=j;}}return reached;}
  let reached=flood();
  for(let o of [...towns,...portals,...landmarks,...camps])if(!reached[idx(o.x,o.y)]){
   let dest=null;for(let radius=3;radius<=110&&!dest;radius++)for(let dy=-radius;dy<=radius&&!dest;dy++)for(let dx=-radius;dx<=radius;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==radius)continue;let x=o.x+dx,y=o.y+dy;if(inside(x,y)&&reached[idx(x,y)]&&regionAt(x,y)===o.biome){dest={x,y};break;}}
   if(!dest)dest=towns.find(t=>reached[idx(t.x,t.y)]);road(o,dest,1);reached=flood();
  }
  for(let i=scenery.length-1;i>=0;i--)if(scenery[i].name.includes('/wall/')&&map[idx(scenery[i].tx,scenery[i].ty)])scenery.splice(i,1);
  const paintedData={terrain,biome,map,npcs,objects,scenery,buildings,roadMask};
  PaintedRealm.apply(paintedData,towns);
  Realm.decorate({terrain,biome,map,npcs,objects,scenery,buildings,towns,landmarks,portals,camps});
  for(let list of [scenery,buildings])for(let i=list.length-1;i>=0;i--)if(!PaintedRealm.keepScenery(list[i]))list.splice(i,1);
  // Index scenery by chunk so distant world details add no per-frame work.
  const sceneCells=new Map();for(let o of scenery)o.decor=true;for(let o of buildings)o.building=true;for(let o of [...scenery,...buildings]){
   let key=Math.floor(o.tx/16)+','+Math.floor(o.ty/16);if(!sceneCells.has(key))sceneCells.set(key,[]);sceneCells.get(key).push(o);
  }
  // Visual-only town landscaping: grass-filled courtyards, narrower paths and organic plazas.
  let visualTerrain=terrain.slice();for(let t of towns.filter(t=>t.biome===0&&t.kind==='city'))for(let y=t.y-t.ry;y<=t.y+t.ry;y++)for(let x=t.x-t.rx;x<=t.x+t.rx;x++){let i=idx(x,y),dx=Math.abs(x-t.x),dy=Math.abs(y-t.y);if(terrain[i]===4||terrain[i]===14){if(dx<=2&&dy<=2)visualTerrain[i]=14;else if(roadMask[i]||dx<=1||dy<=1)visualTerrain[i]=1;else if(Math.sin(x*.34+y*.25)+Math.cos(y*.26-x*.17)>-.3)visualTerrain[i]=0;else visualTerrain[i]=1;}}
  geography={terrain,visualTerrain,biome,map,scenery,buildings,npcs,objects,kind,roads,sceneCells,roadConnections:paintedData.roadConnections};return geography;
 }
 function blit(c,type,key,x,y,w,hg=w){let im=worldImages[type],index=WORLD_ART[type]?.[key];if(!im||!im.complete||!im.naturalWidth||index===undefined)return false;let n=type==='tiles'?32:96,cols=type==='tiles'?16:8;c.drawImage(im,index%cols*n,Math.floor(index/cols)*n,n,n,Math.round(x),Math.round(y),Math.round(w),Math.round(hg));return true;}
 function ready(){return Object.keys(worldImages).length===2&&Object.values(worldImages).every(im=>im.complete&&im.naturalWidth>0);}
 function chunk(cx,cy){
  let g=build(),key=cx+','+cy+','+ready()+','+RealmVisual.ready();if(cache.has(key)){let hit=cache.get(key);hit.stamp=++stamp;return hit.canvas;}
  // Recycle least-recently-used surfaces instead of accumulating detached canvases on mobile.
  const limit=mobileGraphics?12:30;let c;
  if(cache.size>=limit){let old=[...cache.entries()].sort((a,b)=>a[1].stamp-b[1].stamp)[0];c=old[1].canvas;cache.delete(old[0]);}
  else{c=document.createElement('canvas');c.width=c.height=16*T;}
  let cc=c.getContext('2d');cc.setTransform(1,0,0,1,0,0);cc.globalAlpha=1;cc.globalCompositeOperation='source-over';cc.imageSmoothingEnabled=true;cc.fillStyle='#151e27';cc.fillRect(0,0,16*T,16*T);
  for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++){let x=cx*16+xx,y=cy*16+yy;if(x>=WW||y>=WH||x<0||y<0){cc.fillStyle='#151e27';cc.fillRect(xx*T,yy*T,T,T);continue;}
   let i=y*WW+x,b=g.biome[i],k=g.kind[g.terrain[i]],v=Math.floor(h(x,y,b+2)*8);if(!RealmVisual.surfaceTile(cc,g,x,y,xx*T,yy*T,T)&&!blit(cc,'tiles',b+'/'+k+'/'+v,xx*T,yy*T,T)){cc.fillStyle=Realm.tileColor(b,g.terrain[i]);cc.fillRect(xx*T,yy*T,T,T);}
  }
  cache.set(key,{canvas:c,stamp:++stamp});return c;
 }
 function releaseGraphics(){PaintedRealm.releaseGraphics();for(let {canvas:c} of cache.values()){c.width=1;c.height=1;}cache.clear();}
 function graphicsStats(){return {chunks:cache.size,limit:mobileGraphics?12:30,painted:PaintedRealm.streamingStats()};}
 let prefetchPending=false;function ground(c,ox,oy,w,hg){
  PaintedRealm.stream(ox,oy,w,hg);
  const size=16*T;for(let cy=Math.floor(oy/size);cy<=Math.floor((oy+hg)/size);cy++)for(let cx=Math.floor(ox/size);cx<=Math.floor((ox+w)/size);cx++)if(cx>=0&&cy>=0&&cx*16<WW&&cy*16<WH)if(!PaintedRealm.covers(cx*size,cy*size,size,size))RealmVisual.drawChunk(c,chunk(cx,cy),cx*size,cy*size,size);
  PaintedRealm.paint(c,ox,oy,w,hg);
  if(typeof requestIdleCallback==='function'&&!prefetchPending&&run?.mode==='world'&&!paused){
   let vx=(run.player.x-(run.prefetchX??run.player.x)),vy=(run.player.y-(run.prefetchY??run.player.y));run.prefetchX=run.player.x;run.prefetchY=run.player.y;
   if(Math.abs(vx)+Math.abs(vy)>.3){let cx=Math.floor((vx>0?ox+w+size*.35:ox-size*.35)/size),cy=Math.floor((vy>0?oy+hg+size*.35:oy-size*.35)/size);if(Math.abs(vx)>Math.abs(vy))cy=Math.floor((oy+hg*.5)/size);else cx=Math.floor((ox+w*.5)/size);
    let key=cx+','+cy+','+ready()+','+RealmVisual.ready();if(cx>=0&&cy>=0&&cx*16<WW&&cy*16<WH&&!cache.has(key)){prefetchPending=true;requestIdleCallback(d=>{prefetchPending=false;if(d.timeRemaining()>7&&run?.mode==='world'&&!paused&&!cache.has(key))chunk(cx,cy);});}
   }
  }
 }
 function scenery(ox,oy,w,hg){let g=build(),pad=190,on=o=>o.x>ox-pad&&o.x<ox+w+pad&&o.y>oy-pad&&o.y<oy+hg+pad,found=[];for(let cy=Math.floor((oy-pad)/(16*T));cy<=Math.floor((oy+hg+pad)/(16*T));cy++)for(let cx=Math.floor((ox-pad)/(16*T));cx<=Math.floor((ox+w+pad)/(16*T));cx++)for(let o of g.sceneCells.get(cx+','+cy)||[])if(on(o))found.push(o);return found.concat(PaintedRealm.patches(ox,oy,w,hg)).sort((a,b)=>RealmVisual.depthY(a)-RealmVisual.depthY(b));}
 function drawScenery(c,o){if(o.paintedPatch){PaintedRealm.drawPatch(c,o);return;}let key=o.building?o.type+'/'+o.variant:o.name,sz=o.size;if(!RealmVisual.scenery(c,o)&&!blit(c,'props',key,o.x-sz/2,o.y-sz*.79,sz)){c.fillStyle='#394c40';c.fillRect(o.x-8,o.y-18,16,20);}}
 function drawObject(c,o,artBlit){
  if(RealmVisual.object(c,o,artBlit))return true;
  if(o.type==='world-sign'){RealmVisual.prop(c,o.biome,'banner',0,o.x,o.y,58);if(dist(o,run.player)<130){c.font='bold 10px system-ui';c.textAlign='center';c.fillStyle='#ffe1ae';c.fillText(o.name,o.x,o.y-34);}return true;}
  if(o.type==='world-npc'){let cl={quest:'vanguard',inn:'monk',shop:'ranger',bank:'oracle'}[o.role];let d=dist(o,run.player)<120?Art.direction(Math.atan2(run.player.y-o.y,run.player.x-o.x)):0;artBlit(c,'sprites','hero/'+cl+'/'+d+'/0',o.x-26,o.y-44,52,52);if(PaintedRealm.at(o.x,o.y)&&dist(o,run.player)>180)return true;c.font='bold 9px system-ui';c.textAlign='center';c.fillStyle='#181c23d9';let w=c.measureText(o.name).width+5;c.fillRect(o.x-w/2,o.y-49,w,12);c.fillStyle=o.role==='quest'?'#f7d88b':'#e1d9c7';c.fillText(o.name,o.x,o.y-40);if(o.role==='quest'&&quests.some(q=>q.town===o.town&&!profile.world.quests[q.id]||(q.destination||q.town)===o.town&&profile.world.quests[q.id]?.status==='active'&&profile.world.quests[q.id].progress>=q.goal)){c.fillStyle='#ffd783';c.font='bold 14px system-ui';c.fillText('!',o.x,o.y-54);}return true;}
  if(o.type==='world-portal'||o.type==='world-camp'||o.type==='world-landmark'){let key=o.type==='world-portal'?'portal/'+(o.biome%4):o.type==='world-camp'?'camp/'+(o.biome%4):o.biome+'/ruin/0';let detailed=o.type==='world-portal'?RealmVisual.painted(c,'details','arch',o.x,o.y,112,126,17):o.type==='world-landmark'?RealmVisual.painted(c,'details','pillar',o.x,o.y,60,106,12):false;if(!detailed&&!RealmVisual.prop(c,o.biome,o.type==='world-portal'?'portal':o.type==='world-camp'?'tent':'obelisk',0,o.x,o.y,112))blit(c,'props',key,o.x-42,o.y-66,84);c.fillStyle='#f0d9a0';c.font='bold 10px system-ui';c.textAlign='center';if(dist(o,run.player)<180)c.fillText(o.name,o.x,o.y-46);return true;}return false;
 }
 // Stable logical instances: painted districts override the wilderness grid.
 // Global coordinates remain authoritative for collision, quests and old saves.
 const ZONE_TILES=32;
 function zoneAt(x,y){let scene=PaintedRealm.at(x,y);if(scene)return 'paint:'+scene.d.id;return 'wild:'+Math.max(0,Math.min(Math.ceil(WW/ZONE_TILES)-1,Math.floor(x/(T*ZONE_TILES))))+':'+Math.max(0,Math.min(Math.ceil(WH/ZONE_TILES)-1,Math.floor(y/(T*ZONE_TILES))));}
 function syncZone(r){let id=zoneAt(r.player.x,r.player.y),changed=r.surfaceZone!==id;r.surfaceZone=id;if(changed){r.path=null;r.pathOrigin=-1;}return changed;}
 // Suspend whole camp groups, not individual members: otherwise killing the last
 // nearby enemy could incorrectly award credit while its companions are unloaded.
 function suspendCamps(r){let groups=new Map();for(let e of r.enemies)if(e.hp>0&&e.camp){if(!groups.has(e.camp))groups.set(e.camp,[]);groups.get(e.camp).push(e);}let dormant=r.dormantCamps||(r.dormantCamps={});for(let [id,es] of groups)if(es.every(e=>dist(e,r.player)>=930)){dormant[id]=es;r.enemies=r.enemies.filter(e=>e.camp!==id);}}
 function restoreCamp(r,c){let es=r.dormantCamps?.[c.id];if(!Array.isArray(es))return false;delete r.dormantCamps[c.id];let live=es.filter(e=>e&&e.hp>0&&passable(e.x,e.y,Math.max(4,e.r-2)));if(!live.length)return false;r.enemies.push(...live);return true;}
 function makeWorldObjects(extra=[]){let g=build();return [...g.npcs,...g.objects].map(o=>({...o})).concat(extra.filter(o=>o&&!o.used&&['loot','gold','ember','flask'].includes(o.type)).slice(-200));}
 function enter(returning=false){
  const g=build(),t=townBy(profile.world.lastTown)||townBy('hearth'),saved=returning?run.worldTravel:null;
  W=WW;H=WH;run.mode='world';run.surfaceVersion=5;run.floor=1;run.map=g.map.slice();run.rooms=[];run.seen=Array.isArray(saved?.seen)&&saved.seen.length===WW*WH?saved.seen:Array(WW*WH).fill(false);
  let arrival=!saved&&PaintedRealm.arrival(t);run.player.x=saved?.x??arrival?.x??px(t.x);run.player.y=saved?.y??arrival?.y??px(t.y);if(!passable(run.player.x,run.player.y)){let near=PaintedRealm.relocate(run.player.x,run.player.y);if(near)Object.assign(run.player,near);else{let portal=portals[run.startBiome||0];run.player.x=saved?px(portal.x):px(t.x);run.player.y=saved?px(portal.y):px(t.y);let spot=PaintedRealm.relocate(run.player.x,run.player.y);if(!passable(run.player.x,run.player.y)&&spot)Object.assign(run.player,spot);}}run.player.invul=1.2;run.sanctum=null;
  run.biome=regionAt(run.player.x/T,run.player.y/T);run.startBiome=run.biome;run.mounted=false;
  run.enemies=[];run.dormantCamps=saved?.dormantCamps||{};syncZone(run);run.objects=makeWorldObjects(saved?.drops||[]);for(let o of run.objects)if(!o.type.startsWith('world-')&&!passable(o.x,o.y,3)){o.x=run.player.x;o.y=run.player.y;}run.projectiles=[];run.fx=[];run.mines=[];run.allies=[];run.path=null;run.pathOrigin=-1;run.floorKills=0;run.needed=0;run.bossFloor=false;run.bossDead=true;run.worldTravel=null;run.petX=run.player.x;run.petY=run.player.y;run.worldPulse=0;elapsed=0;hudTown=null;cam.x=run.player.x;cam.y=run.player.y;releaseGraphics();discoverTown(safeAt(run.player.x,run.player.y)||t);if(typeof Art!=='undefined')Art.reset();notify(returning?'Returned to the surface':'Welcome to the Emberreach. Follow roads to settlements.');save();
 }
 function resume(){build();W=WW;H=WH;run.map=geography.map.slice();if(!passable(run.player.x,run.player.y)){let near=PaintedRealm.relocate(run.player.x,run.player.y);if(near)Object.assign(run.player,near);else{let t=townBy(profile.world.lastTown)||townBy('hearth');run.player.x=px(t.x);run.player.y=px(t.y);let spot=PaintedRealm.relocate(run.player.x,run.player.y);if(!passable(run.player.x,run.player.y)&&spot)Object.assign(run.player,spot);}}if(run.surfaceMigrated){for(let o of run.objects||[])if(!passable(o.x,o.y,3)){o.x=run.player.x;o.y=run.player.y;}delete run.surfaceMigrated;}run.enemies=run.enemies.filter(e=>passable(e.x,e.y,Math.max(4,e.r-2)));run.petX=run.player.x;run.petY=run.player.y;run.mounted=false;if(run.seen?.length!==WW*WH)run.seen=Array(WW*WH).fill(false);run.objects=makeWorldObjects(run.objects||[]);for(let o of run.objects){if(!o.type.startsWith('world-')&&!passable(o.x,o.y,3)){let near=PaintedRealm.relocate(o.x,o.y);Object.assign(o,near||{x:run.player.x,y:run.player.y});}}syncZone(run);elapsed=0;hudTown=null;releaseGraphics();if(typeof Art!=='undefined')Art.reset();}
 function discoverTown(t){if(!t)return;if(!profile.world.discovered.includes(t.id)){profile.world.discovered.push(t.id);notify('Discovered '+t.name);}profile.world.lastTown=t.id;for(let q of activeQuests())if(q.kind==='travel'&&q.destination===t.id)progress(q);}
 function activeQuests(){let active=quests.filter(q=>profile.world.quests[q.id]?.status==='active');active.forEach(refreshSpecial);return active;}
 function progress(q,amount=1){let st=profile.world.quests[q.id];if(!st||st.status!=='active'||st.progress>=q.goal)return;st.progress=Math.min(q.goal,st.progress+amount);if(st.progress>=q.goal)notify('Quest complete: '+q.title+' — speak to '+townBy(q.destination||q.town).leader+'.');}
 function localTown(point,bi){return towns.filter(t=>t.biome===bi).reduce((a,b)=>!a||Math.hypot(px(b.x)-point.x,px(b.y)-point.y)<Math.hypot(px(a.x)-point.x,px(a.y)-point.y)?b:a,null);}
 function campTown(c){return localTown({x:px(c.x),y:px(c.y)},c.biome);}
 function onKill(e){
  if(!run)return;let bi=e.worldBiome??run.biome;
  if(run.mode==='world'){
   if(!e.child){let c=camps.find(c=>c.id===e.camp),nearest=c?campTown(c):localTown(e,bi);for(let q of activeQuests())if(q.kind==='kill'&&q.biome===bi&&q.town===nearest?.id)progress(q);}
   if(e.roadGroup&&!run.enemies.some(a=>a.roadGroup===e.roadGroup&&a.hp>0)){run.earnedObjective=true;run.gold+=4+bi*2;Realm.faction(bi,5+bi);notify('Road made safe · reputation earned');}
   if(e.camp&&!run.enemies.some(a=>a.camp===e.camp&&a.hp>0)){let c=camps.find(c=>c.id===e.camp);if(c){for(let q of activeQuests())if(q.kind==='camp'&&q.target===c.id)progress(q);profile.world.camps[c.id]=Date.now();Realm.faction(bi,12+bi*2);run.gold+=Math.floor((25+bi*12)*.5);run.embers+=1+Math.floor(bi/2);profile.stats.gold+=Math.floor((25+bi*12)*.5);if(Math.random()<.45)run.objects.push({id:uid(),type:'loot',x:e.x,y:e.y,item:makeItem(regions[bi].danger,run.stats.luck,undefined,undefined,'treasure')});notify('Camp cleared · gold, embers and reputation');}}
  }else if(e.kind==='boss'&&!e.minorGuardian){
   let key='region-'+run.biome;profile.world.bosses[key]=(profile.world.bosses[key]||0)+1;
   for(let q of activeQuests())if(q.kind==='boss'&&q.biome===run.biome)progress(q);
  }
 }
 function campReady(c){return Date.now()-(profile.world.camps[c.id]||0)>=480000;}
 function tick(dt){if(!run||run.mode!=='world')return;elapsed+=dt;let p=run.player;syncZone(run);let bi=regionAt(p.x/T,p.y/T);if(bi!==run.biome){run.biome=bi;notify('Entered '+regions[bi].name+' · danger '+regions[bi].danger);}
  if(elapsed<.24)return;elapsed=0;
  const prior=run.roadPoint;run.roadPoint={x:p.x,y:p.y};if(prior){let d=dist(prior,p);if(d<150&&!safeAt(p.x,p.y))run.roadDistance=(run.roadDistance||0)+d;}
  if(!safeAt(p.x,p.y)&&run.roadDistance>(run.roadNext||1500)&&!run.enemies.some(e=>e.hp>0&&dist(p,e)<330)&&run.enemies.length<=26){
   let g=build(),i=Math.floor(p.y/T)*WW+Math.floor(p.x/T),road=[1,4,5,14].includes(g.terrain[i]),spots=[];
   if(road)for(let j=0;j<18&&spots.length<3;j++){let a=j*Math.PI/9+run.time*.3,pt={x:p.x+Math.cos(a)*rand(150,210),y:p.y+Math.sin(a)*rand(150,210)};if(passable(pt.x,pt.y,10)&&!safeAt(pt.x,pt.y)&&lineClear(p,pt)&&spots.every(z=>dist(z,pt)>30))spots.push(pt);}
   if(spots.length>=2){run.roadDistance=0;run.roadNext=int(1900,3400);let group=uid(),pool=D.biomes[bi].monsters.slice(0,4);for(let pt of spots){let e=makeEnemy(pick(pool),pt);e.roadGroup=group;e.worldBiome=bi;e.alert=true;e.name='Roadside '+e.name;run.enemies.push(e);}notify('Roadside ambush!');}
  }
  let t=safeAt(p.x,p.y);if(t){if(hudTown!==t.id){hudTown=t.id;discoverTown(t);save();}}else hudTown=null;
  // Active creatures are tightly bounded to nearby camps, avoiding a huge world-wide AI loop.
  suspendCamps(run);run.enemies=run.enemies.filter(e=>e.hp>0&&(e.camp||dist(e,p)<930));
  for(let c of camps){if(!campReady(c)||Math.hypot(px(c.x)-p.x,px(c.y)-p.y)>500||run.enemies.some(e=>e.camp===c.id)||run.enemies.length>=32)continue;
   if(restoreCamp(run,c))continue;let previous=run.biome;run.biome=c.biome;let count=c.kind==='training'?3:c.kind==='lair'?6+Math.floor(c.biome/2):c.kind==='ruins'?4+Math.floor(c.biome/3):3+Math.floor(c.biome/2);
   for(let j=0;j<count;j++){let x=px(c.x)+int(-50,50),y=px(c.y)+int(-50,50);if(!passable(x,y,8)){x=px(c.x);y=px(c.y);}let pool=D.biomes[c.biome].monsters,types=c.kind==='training'?pool.slice(0,2):c.kind==='lair'?pool.slice(-5):c.kind==='ruins'?pool.slice(1):pool.slice(0,4);let e=makeEnemy(pick(types),{x,y});e.camp=c.id;e.worldBiome=c.biome;run.enemies.push(e);}run.biome=previous;
  }
  if(run.objects.length>build().objects.length+build().npcs.length+200){let staticO=run.objects.filter(o=>o.type.startsWith('world-')),drops=run.objects.filter(o=>!o.type.startsWith('world-')&&!o.used).slice(-200);run.objects=[...staticO,...drops];}
 }
 function promptLabel(o){let extension=Realm.label(o);if(extension)return extension;if(o.type==='world-sign')return 'Read road sign';if(o.type==='world-npc')return o.role==='quest'?'Talk · quests':o.role==='shop'?'Browse shop':o.role==='inn'?'Rest at inn':'Access bank';if(o.type==='world-portal')return 'Enter '+o.name;if(o.type==='world-landmark')return 'Inspect '+o.name;if(o.type==='world-camp')return 'Inspect camp';return null;}
 function interact(){let p=run.player,os=run.objects.filter(o=>!o.used&&dist(p,o)<49&&(o.type.startsWith('world-')||o.type==='loot')).sort((a,b)=>dist(p,a)-dist(p,b)),o=os[0];if(!o||!o.type.startsWith('world-'))return false;if(Realm.interact(o))return true;
  if(o.type==='world-sign'){modal('<h2>'+esc(o.name)+'</h2><p>'+esc(o.detail)+'</p><button class="primary wide" onclick="hideModal()">Continue</button>');return true;}
  if(o.type==='world-npc'){actionTown=townBy(o.town);if(o.role==='quest')questModal(actionTown.id);else if(o.role==='shop')shopModal(actionTown.id);else if(o.role==='inn')innModal(actionTown.id);else bankModal(actionTown.id);}
  else if(o.type==='world-portal'){let z=portals.find(x=>x.id===o.portal);modal('<div class="eyebrow">DUNGEON ENTRANCE</div><h2>'+esc(z.name)+'</h2><p>'+esc(D.biomes[z.biome].desc)+'. A guardian awaits on every floor; a major guardian guards every fifth floor. Your carried equipment and currency remain with you. Return via a dungeon beacon to the same entrance.</p><div class="caption">Effective starting depth '+(1+z.biome*4)+' · '+esc(difficultyInfo().name)+'</div><button class="primary wide" onclick="World.descend(\''+z.id+'\')">Enter dungeon</button><button class="wide" onclick="hideModal()">Stay outside</button>');}
  else if(o.type==='world-landmark'){let l=landmarks.find(x=>x.id===o.landmark);if(!profile.world.landmarks.includes(l.id))profile.world.landmarks.push(l.id);for(let q of activeQuests())if(q.kind==='visit'&&q.target===l.id)progress(q);save();modal('<div class="eyebrow">LANDMARK DISCOVERED</div><h2>'+esc(l.name)+'</h2><p>An ancient relic of '+esc(regions[l.biome].name)+'. Your survey is recorded in the quest journal.</p><button class="primary wide" onclick="hideModal()">Continue exploring</button>');}
  else if(o.type==='world-camp'){let c=camps.find(x=>x.id===o.camp);notify(campReady(c)?'Enemies lurk around this camp. Clear it for a reward.':'Camp cleared. Wildlife returns in time.');}
  return true;
 }
 function descend(id){if(!run||run.mode!=='world')return;let o=portals.find(x=>x.id===id);if(!o||Math.hypot(run.player.x-px(o.x),run.player.y-px(o.y))>65)return;
  Realm.dismount();releaseGraphics();for(let e of run.enemies)if(e.camp&&e.hp>0){let d=run.dormantCamps||(run.dormantCamps={});(d[e.camp]||(d[e.camp]=[])).push(e);}run.worldTravel={surfaceVersion:5,x:run.player.x,y:run.player.y,seen:run.seen,dormantCamps:run.dormantCamps||{},drops:run.objects.filter(o=>!o.type.startsWith('world-')&&!o.used).slice(-200)};delete run.dormantCamps;run.startBiome=o.biome;run.biome=o.biome;run.floor=1;generateFloor();hideModal(true);showGame();save();
 }
 function surfacePrompt(){modal('<h2>Return to the surface?</h2><p>You will return to the overworld entrance with your carried loot and gold. Visit a settlement banker to secure it permanently.</p><button class="primary wide" onclick="World.surface()">Return to Emberreach</button><button class="wide" onclick="hideModal()">Keep exploring</button>');}
 function surface(){if(!run?.worldTravel)return;enter(true);hideModal(true);showGame();save();}
 function nearbyTown(id){let t=townBy(id);return run?.mode==='world'&&t&&safeAt(run.player.x,run.player.y)?.id===id?t:null;}
 function questModal(id){let t=nearbyTown(id);if(!t)return;actionTown=t;modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>'+esc(t.leader)+'</h2><p>'+esc(t.detail)+'</p>'+quests.filter(q=>q.town===id||q.destination===id&&profile.world.quests[q.id]?.status==='active').map(q=>{refreshSpecial(q);let st=profile.world.quests[q.id],p=st?.progress||0,complete=st?.status==='active'&&p>=q.goal&&(!q.destination||q.destination===id);return '<div class="item"><div class="name">'+esc(q.title)+'</div><small>'+esc(q.text)+'</small><p class="small">Reward: '+q.gold+' gold · '+q.embers+' embers</p>'+(st?.status==='claimed'?'<span class="tag">Completed</span>':st?'<div class="progress"><i style="width:'+clamp(p/q.goal*100,0,100)+'%"></i></div><div class="row space"><span>'+p+' / '+q.goal+'</span><button '+(complete?'':'disabled')+' onclick="World.claim(\''+q.id+'\')">Turn in</button></div>':'<button onclick="World.accept(\''+q.id+'\')">Accept quest</button>')+'</div>';}).join('')+'<button class="wide" onclick="Realm.ledger()">Crown Saga & faction ledger</button><button class="wide" onclick="hideModal()">Return to town</button>');}
 function accept(id){let q=questBy(id);if(!q||!nearbyTown(q.town)||profile.world.quests[id])return;profile.world.quests[id]={status:'active',progress:0};if(q.kind==='visit'&&profile.world.landmarks.includes(q.target))progress(q);if(q.kind==='travel')run.trackedQuest=q.id;refreshSpecial(q);save();questModal(q.town);}
 function claim(id){let q=questBy(id),st=profile.world.quests[id];if(q)refreshSpecial(q);if(!q||!nearbyTown(q.destination||q.town)||st?.status!=='active'||st.progress<q.goal)return;if(q.kind==='delivery'){if(!Realm.has(q.target,q.goal))return;Realm.material(q.target,-q.goal);}st.status='claimed';run.earnedObjective=true;profile.gold+=q.gold;profile.embers+=q.embers;Realm.faction(q.biome,30+q.biome*4);let unlocked=gainMastery(run.hero,40+q.biome*15);recalc();save();if(unlocked)showAscension(run.hero,true);else questModal(q.destination||q.town);}
 function money(){return Math.floor((run?.gold||0)+profile.gold);}
 function pay(cost){if(cost<0||money()<cost)return false;let carried=Math.min(cost,run.gold);run.gold-=carried;profile.gold-=cost-carried;return true;}
 function stock(t){run.shopStock??={};let st=run.shopStock[t.id];if(!st||Date.now()-st.time>600000){let items=Array.from({length:t.kind==='city'?5:3},(_,i)=>makeItem(Math.min(regions[t.biome].danger,Math.max(1,profile.stats.deepest+2)),0,slots[(t.biome+i)%slots.length],i===0&&t.biome>=1?1:0));run.shopStock[t.id]={time:Date.now(),items};}return run.shopStock[t.id].items;}
 function shopModal(id){let t=nearbyTown(id);if(!t)return;actionTown=t;let items=stock(t);save();modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>'+esc(t.shop)+'</h2><p>Shop supplies and regional equipment. Pay from carried gold first, then banked gold. Stock refreshes every ten minutes.</p><div class="row space"><b>'+money()+' gold available</b><button '+(money()<45||run.player.flasks>=5?'disabled':'')+' onclick="World.buy(\''+id+'\',\'flask\')">Health flask · 45</button></div>'+items.map(i=>cardItem(i,'<button '+(money()<itemBaseValue(i)*2||run.pack.length>=48?'disabled':'')+' onclick="World.buy(\''+id+'\',\''+i.id+'\')">Buy · '+itemBaseValue(i)*2+' gold</button>')).join('')+'<div class="divider"></div><h3>Sell from your pack</h3>'+run.pack.filter(i=>!run.initialGearIds.includes(i.id)).map(i=>cardItem(i,'<button onclick="World.sellItem(\''+id+'\',\''+i.id+'\')">Sell · '+itemValue(i)+' gold</button>')).join('')+'<button class="wide" onclick="Realm.ledger()">Workshop & professions</button><button class="wide" onclick="hideModal()">Leave shop</button>');}
 function buy(tid,id){let t=nearbyTown(tid);if(!t)return;if(id==='flask'){if(run.player.flasks>=5||!pay(45))return;run.player.flasks++;}else{let a=stock(t),i=a.findIndex(x=>x.id===id);if(i<0||run.pack.length>=48||!pay(itemBaseValue(a[i])*2))return;collectItem(a.splice(i,1)[0]);}save();shopModal(tid);}
 function sellItem(tid,id){if(run?.pack.find(i=>i.id===id)?.locked)return;if(!nearbyTown(tid)||run.initialGearIds.includes(id))return;let i=run.pack.findIndex(x=>x.id===id);if(i<0)return;run.gold+=itemValue(run.pack[i]);run.pack.splice(i,1);save();shopModal(tid);}
 function innModal(id){let t=nearbyTown(id);if(!t)return;let cost=18+t.biome*4;modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>Travelers’ inn</h2><p>Rest by the hearth. Restore health and energy for '+cost+' gold. You have '+money()+' gold available.</p><button class="primary wide" '+(money()<cost?'disabled':'')+' onclick="World.rest(\''+id+'\')">Rest and recover</button><button class="wide" onclick="hideModal()">Leave inn</button>');}
 function rest(id){let t=nearbyTown(id);if(!t||!pay(18+t.biome*4))return;run.player.hp=run.stats.hp;run.player.energy=run.stats.energy;save();hideModal();notify('Rested and restored.');}
 function bankModal(id){let t=nearbyTown(id);if(!t)return;modal('<div class="eyebrow">'+esc(t.name.toUpperCase())+'</div><h2>Company bank</h2><p>Deposit carried gold, embers and unequipped loot. Deposited items are safe even if you fall later. Equipped new gear remains carried until your journey ends.</p><div class="stats-grid"><div><small>Gold</small><b>'+run.gold+'</b></div><div><small>Embers</small><b>'+run.embers+'</b></div><div><small>Pack</small><b>'+run.pack.length+'</b></div></div><button class="primary wide" onclick="World.bank(\''+id+'\')">Deposit valuables</button><button class="wide" onclick="World.endJourney(\''+id+'\')">End journey safely & return to keep menu</button><button class="wide" onclick="hideModal()">Leave bank</button>');}
 function bank(id){if(!nearbyTown(id))return;profile.gold+=run.gold;profile.embers+=run.embers;run.gold=0;run.embers=0;let room=300-profile.stash.length,ids=new Set(run.initialGearIds),deposit=run.pack.filter(i=>!ids.has(i.id)).slice(0,Math.max(0,room)),moved=new Set(deposit.map(i=>i.id));profile.stash.push(...deposit);run.pack=run.pack.filter(i=>!moved.has(i.id));save();bankModal(id);}
 function endJourney(id){if(!nearbyTown(id))return;discoverTown(townBy(id));finishRun(true);}
 function compass(dx,dy){const a=Math.atan2(dy,dx);return ['E','SE','S','SW','W','NW','N','NE'][Math.round((a+2*Math.PI)/(Math.PI/4))%8];}
 function nearest(){let p=run.player;return [...towns].sort((a,b)=>Math.hypot(px(a.x)-p.x,px(a.y)-p.y)-Math.hypot(px(b.x)-p.x,px(b.y)-p.y))[0];}
 function hud(){let t=safeAt(run.player.x,run.player.y),r=regions[run.biome],near=nearest(),q=activeQuests().length;setHUDText('floorName',t?t.name:(PaintedRealm.at(run.player.x,run.player.y)?.d.name||'Emberreach · '+r.name));let objective=t?'Safe · '+q+' quests · '+build().npcs.filter(n=>n.town===t.id&&n.role!=='quest').map(n=>({inn:'Inn',shop:'Shop',bank:'Bank'}[n.role])+' '+compass(n.x-run.player.x,n.y-run.player.y)).join(' · '):'Danger '+r.danger+' · '+near.name+' '+compass(px(near.x)-run.player.x,px(near.y)-run.player.y)+' · '+Math.round(Math.hypot(px(near.x)-run.player.x,px(near.y)-run.player.y)/T)+' tiles'+(run.mounted?' · Mounted':'');let tracked=quests.find(q=>q.id===run.trackedQuest&&profile.world.quests[q.id]?.status==='active');if(tracked){let p=run.player,o=questTargets(tracked).filter(Boolean).sort((a,b)=>Math.hypot(px(a.x)-p.x,px(a.y)-p.y)-Math.hypot(px(b.x)-p.x,px(b.y)-p.y))[0];if(o)objective='Quest: '+tracked.title+' · '+compass(px(o.x)-p.x,px(o.y)-p.y)+' '+Math.round(Math.hypot(px(o.x)-p.x,px(o.y)-p.y)/T)+' tiles';}setHUDText('runObjective',objective);}
 function minimap(){let g=build(),p=run.player,tx=Math.floor(p.x/T),ty=Math.floor(p.y/T),scale=4,rx=16,ry=13;mc.fillStyle='#121b23';mc.fillRect(0,0,128,104);for(let y=-ry;y<ry;y++)for(let x=-rx;x<rx;x++){let xx=tx+x,yy=ty+y;if(xx<0||xx>=WW||yy<0||yy>=WH)continue;let i=yy*WW+xx,k=g.terrain[i];mc.fillStyle=Realm.tileColor(g.biome[i],k);mc.fillRect((x+rx)*scale,(y+ry)*scale,scale,scale);}for(let o of [...towns,...portals,...landmarks,...camps]){let dx=o.x-tx,dy=o.y-ty;if(Math.abs(dx)<rx&&Math.abs(dy)<ry){mc.fillStyle=o.kind?'#f9dc9e':o.id.startsWith('portal')?'#c7a4ff':'#eee1ba';mc.fillRect((dx+rx)*scale-1,(dy+ry)*scale-1,5,5);}}for(let o of g.npcs){let dx=Math.floor(o.x/T)-tx,dy=Math.floor(o.y/T)-ty;if(Math.abs(dx)<rx&&Math.abs(dy)<ry){mc.fillStyle={quest:'#ffe59b',inn:'#83d7ba',shop:'#eaa672',bank:'#8ec5ed'}[o.role];mc.fillRect((dx+rx)*scale-1,(dy+ry)*scale-1,4,4);}}mc.fillStyle='#fff';mc.fillRect(62,50,4,4);}
 function zoomMap(btn){let c=$('journeyMap');let large=c.style.width!=='100%'&&c.style.width!=='';c.style.width=large?'100%':Math.max(960,c.width)+'px';c.style.maxWidth=large?'100%':'none';if(btn)btn.textContent=large?'Zoom map':'Fit map';}
 function mapModal(surface=false,focus='world'){
  if(!run)return;if(run.mode==='dungeon'&&!surface){let sc=Math.min(720/W,552/H),width=Math.round(W*sc),height=Math.round(H*sc);modal('<div class="eyebrow">DUNGEON CARTOGRAPHY</div><h2>Floor '+run.floor+' · '+esc(D.biomes[run.biome].name)+'</h2><p>'+run.floorKills+' / '+run.needed+' foes defeated · '+run.rooms.length+' chambers</p><canvas id="journeyMap" width="'+width+'" height="'+height+'" style="width:100%;height:auto;border:1px solid #77644f" aria-label="Explored dungeon floor"></canvas><p>Gold: stairs · green: return beacon · violet: services · white: your position. Unexplored areas remain hidden.</p><button class="wide" onclick="World.mapModal(true)">View surface world map</button><button class="primary wide" onclick="hideModal()">Continue exploring</button>');let c=$('journeyMap');if(!c?.getContext)return;c.width=width;c.height=height;let m=c.getContext('2d');m.fillStyle='#0b1017';m.fillRect(0,0,width,height);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(run.seen[y*W+x]){m.fillStyle=run.map[y*W+x]?'#ada08a':'#403a3d';m.fillRect(x*sc,y*sc,Math.ceil(sc),Math.ceil(sc));}for(let o of run.objects)if(!o.used&&['exit','stairs','merchant','shrine'].includes(o.type)&&run.seen[Math.floor(o.y/T)*W+Math.floor(o.x/T)]){m.fillStyle=o.type==='exit'?'#9de6ad':o.type==='stairs'?'#eed68d':'#c8a9eb';m.fillRect(o.x/T*sc-3,o.y/T*sc-3,6,6);}m.fillStyle='#fff';m.beginPath();m.arc(run.player.x/T*sc,run.player.y/T*sc,4,0,Math.PI*2);m.fill();return;}
let active=activeQuests(),pos=run.mode==='world'?run.player:run.worldTravel?{x:run.worldTravel.x,y:run.worldTravel.y}:null;
  let chosen=focus==='world'?-1:clamp(Math.floor(Number(focus)||0),0,7);focus=chosen<0?'world':String(chosen);
  let g=build(),bounds={x:0,y:0,w:WW,h:WH};
  if(chosen>=0){let minX=WW,minY=WH,maxX=0,maxY=0;for(let y=0;y<WH;y++)for(let x=0;x<WW;x++)if(g.biome[y*WW+x]===chosen){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}bounds={x:Math.max(0,minX-8),y:Math.max(0,minY-8),w:Math.min(WW,maxX+9)-Math.max(0,minX-8),h:Math.min(WH,maxY+9)-Math.max(0,minY-8)};}
  const sc=Math.min(1152/bounds.w,780/bounds.h),width=Math.round(bounds.w*sc),height=Math.round(bounds.h*sc);
  modal('<div class="eyebrow">THE EMBERREACH · WORLD ATLAS</div><h2>'+(chosen>=0?esc(regions[chosen].name):'The realm and its roads')+'</h2><label class="small" for="regionSelect">Map scale</label><select id="regionSelect" onchange="World.mapModal(true,this.value)"><option value="world" '+(chosen<0?'selected':'')+'>Whole continent</option>'+regions.map((r,i)=>'<option value="'+i+'" '+(chosen===i?'selected':'')+'>'+esc(r.name)+' · danger '+r.danger+'</option>').join('')+'</select><div class="map-scroll"><canvas id="journeyMap" width="'+width+'" height="'+height+'" aria-label="World atlas with roads, settlements and quest locations" style="width:100%;height:auto;border:1px solid #77644f;border-radius:5px"></canvas></div><button class="quiet wide" onclick="World.zoomMap(this)">Zoom map</button><div class="atlas-key"><span>■ City / town</span><span style="color:#e7d4a3">● Village / outpost</span><span style="color:#e0adef">◆ Dungeon</span><span>✧ Landmark</span><span style="color:#ef997e">• Enemy camp</span><span style="color:#ffe59b">○ Quest</span><span style="color:#fff">▲ You</span></div><p class="caption">'+(chosen<0?'The main roads connect regions through bridges, mountain passes and guarded gates. Choose a regional map for local sites.':'Follow the roads to safe settlements. Venture into the wilderness to find camps, ruins and concealed locations.')+'</p><button class="wide" onclick="Realm.ledger()">Expedition ledger · factions, professions & story</button><h3>Quest journal</h3>'+(active.length?active.map(q=>{let st=profile.world.quests[q.id],z=st.progress>=q.goal?townBy(q.destination||q.town):q.destination?townBy(q.destination):townBy(q.town);return '<div class="item"><b>'+esc(q.title)+'</b><small>'+esc(q.text)+'</small><div class="row space"><span>'+st.progress+'/'+q.goal+' · '+esc(z.name)+'</span><button onclick="World.trackQuest(\''+q.id+'\',\''+focus+'\')">'+(run.trackedQuest===q.id?'Untrack':'Track')+'</button></div></div>';}).join(''):'<p>No active quests. Talk to a quest giver at a settlement.</p>')+'<h3>Settlements · '+profile.world.discovered.length+'/'+towns.length+'</h3><div class="grid">'+towns.filter(t=>chosen<0||t.biome===chosen).map(t=>'<div class="tile"><b>'+esc(t.name)+'</b><small class="caption">'+esc(regions[t.biome].name)+' · '+esc(t.kind)+' · danger '+regions[t.biome].danger+'</small><div class="small">'+(profile.world.discovered.includes(t.id)?'Discovered':'Unvisited')+'</div></div>').join('')+'</div><button class="primary wide" onclick="hideModal()">Continue journey</button>');
  let c=$('journeyMap');if(!c?.getContext)return;c.width=width;c.height=height;let m=c.getContext('2d'),chart=RealmVisual.atlasBitmap(g);
  m.imageSmoothingEnabled=true;m.drawImage(chart,bounds.x,bounds.y,bounds.w,bounds.h,0,0,width,height);
  const X=x=>(x-bounds.x)*sc,Y=y=>(y-bounds.y)*sc,visible=o=>o&&o.x>=bounds.x&&o.x<bounds.x+bounds.w&&o.y>=bounds.y&&o.y<bounds.y+bounds.h&&(chosen<0||o.biome===chosen);
  function label(text,x,y,sz=11,col='#f8e1b5'){m.font='bold '+sz+'px Georgia, serif';m.textAlign='center';m.lineWidth=3;m.strokeStyle='#192129';m.strokeText(text,x,y);m.fillStyle=col;m.fillText(text,x,y);}
  if(chosen<0)for(let [i,r] of regions.entries()){let a=[[120,393],[291,332],[454,407],[629,391],[648,155],[461,176],[249,166],[90,96]][i];label(r.name.toUpperCase(),X(a[0]),Y(a[1]),13,'#efe0bb');label('DANGER '+r.danger,X(a[0]),Y(a[1])+11,9,'#e3d2aa');}
  if(chosen>=0)for(let cp of camps.filter(visible)){m.fillStyle=campReady(cp)?'#ee9277':'#9caaa2';m.beginPath();m.arc(X(cp.x),Y(cp.y),3,0,Math.PI*2);m.fill();if(sc>=3.1)label(cp.name,X(cp.x),Y(cp.y)+11,9,'#e7c6ab');}
  for(let l of landmarks.filter(visible)){m.fillStyle='#f8dfa4';let x=X(l.x),y=Y(l.y);m.fillRect(x-1,y-4,2,8);m.fillRect(x-4,y-1,8,2);if(chosen>=0)label(l.name,x,y-7,10);}
  for(let p of portals.filter(visible)){m.fillStyle='#e0adef';let x=X(p.x),y=Y(p.y);m.beginPath();m.moveTo(x,y-5);m.lineTo(x+5,y);m.lineTo(x,y+5);m.lineTo(x-5,y);m.closePath();m.fill();if(chosen>=0)label(p.name,x,y-9,10,'#edd3ff');}
  for(let t of towns.filter(visible)){let x=X(t.x),y=Y(t.y),city=['city','town'].includes(t.kind);m.fillStyle='#23292c';m.beginPath();m.arc(x,y,city?6:4,0,Math.PI*2);m.fill();m.fillStyle=profile.world.discovered.includes(t.id)?'#ffe1a3':'#d2bd91';if(city)m.fillRect(x-3,y-3,7,7);else{m.beginPath();m.arc(x,y,2.6,0,Math.PI*2);m.fill();}label(t.name,x,y-8,city?12:10);}
  for(let q of active)for(let o of questTargets(q).filter(visible)){m.strokeStyle='#ffe59b';m.lineWidth=run.trackedQuest===q.id?3:1.5;m.beginPath();m.arc(X(o.x),Y(o.y),8,0,Math.PI*2);m.stroke();}
  if(chosen>=0){for(let o of [...Realm.specials,...Realm.sites].filter(z=>z.type!=='world-secret'||profile.realm.secrets.includes(z.id)).map(z=>({x:z.tx,y:z.ty,biome:z.biome,type:z.type})).filter(visible)){m.fillStyle=o.type==='world-boss'?'#dc6e65':o.type==='world-rare'?'#8cddd5':'#eed68d';m.fillRect(X(o.x)-2,Y(o.y)-2,4,4);}}
  if(pos&&pos.x/T>=bounds.x&&pos.x/T<bounds.x+bounds.w&&pos.y/T>=bounds.y&&pos.y/T<bounds.y+bounds.h){let x=X(pos.x/T),y=Y(pos.y/T);m.fillStyle='#fff';m.beginPath();m.moveTo(x,y-8);m.lineTo(x+6,y+6);m.lineTo(x-6,y+6);m.closePath();m.fill();m.strokeStyle='#191d26';m.stroke();}
  m.strokeStyle='#d6bc82';m.lineWidth=2;m.strokeRect(1,1,width-2,height-2);label('N ↑',width-21,21,13);
 }
 function questTargets(q){let st=profile.world.quests[q.id],to=o=>o?{x:o.tx,y:o.ty,biome:o.biome}:null;
  if(!st)return [];if(st.progress>=q.goal)return [townBy(q.destination||q.town)];if(q.kind==='travel')return [townBy(q.target)];if(q.kind==='camp')return [camps.find(c=>c.id===q.target)];if(q.kind==='boss')return [portals[q.biome]];if(q.kind==='visit')return [landmarks.find(l=>l.id===q.target)];if(q.kind==='kill')return camps.filter(c=>c.biome===q.biome&&campTown(c)?.id===q.town&&campReady(c));if(q.kind==='incident')return Realm.sites.filter(o=>o.id==='event-'+q.target).map(to);if(q.kind==='rare')return Realm.specials.filter(o=>o.id==='rare-'+q.target).map(to);if(q.kind==='delivery')return Realm.resources.filter(o=>o.biome===q.biome&&RD.professions.find(p=>p.id===o.profession)?.material===q.target).map(to);return [];
 }
 function trackQuest(id,focus='world'){if(!run||profile.world.quests[id]?.status!=='active')return;run.trackedQuest=run.trackedQuest===id?null:id;save();mapModal(true,focus);}
 return {zoneAt,syncZone,suspendCamps,restoreCamp,regions,towns,portals,landmarks,camps,quests,arterialRoute,roadPlan,questTargets,trackQuest,build,regionAt,safeAt,enter,resume,releaseGraphics,graphicsStats,tick,onKill,interact,promptLabel,descend,surfacePrompt,surface,ground,scenery,drawScenery,drawObject,hud,minimap,mapModal,zoomMap,accept,claim,questModal,shopModal,buy,sellItem,rest,innModal,bank,bankModal,endJourney};
})();
