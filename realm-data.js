'use strict';
// Ashen Depths v3: original regional lore, class mechanics, profession and faction data.
const RD={
 factions:[
  {id:'lantern',name:'Lantern Concord',color:'#e0bd77',desc:'Safeguard travelers and investigate the old ruins.',regions:[0,1],reward:'Roadward courser'},
  {id:'forge',name:'Emberwright Compact',color:'#e39d66',desc:'Reclaim ancient craft and protect the mining roads.',regions:[2,6],reward:'Ironback charger'},
  {id:'veil',name:'Veil Cartographers',color:'#a99fe3',desc:'Chart the stars and investigate strange phenomena.',regions:[3,7],reward:'Moonveil steed'},
  {id:'wild',name:'Verdant Circle',color:'#8fcba0',desc:'Protect the wilds, their waterways and hidden sanctuaries.',regions:[4,5],reward:'Snowhoof elk'}
 ],
 ranks:[[0,'Unknown'],[100,'Recognized'],[300,'Trusted'],[700,'Honored'],[1500,'Exalted']],
 mounts:[
  {id:'courser',name:'Roadward courser',speed:1.48,cost:220,faction:'lantern',rep:100,color:'#b9a078'},
  {id:'ironback',name:'Ironback charger',speed:1.58,cost:520,faction:'forge',rep:300,color:'#9b9ca2'},
  {id:'elk',name:'Snowhoof elk',speed:1.62,cost:650,faction:'wild',rep:300,color:'#c3d4d7'},
  {id:'moonveil',name:'Moonveil steed',speed:1.72,cost:960,faction:'veil',rep:700,color:'#b2aae5'}
 ],
 professions:[
  {id:'mining',name:'Mining',material:'ore',label:'Ore',verb:'Mine',icon:'⛏'},
  {id:'herbalism',name:'Herbalism',material:'herbs',label:'Herbs',verb:'Gather',icon:'✿'},
  {id:'fishing',name:'Fishing',material:'fish',label:'Fish',verb:'Fish',icon:'≈'},
  {id:'smithing',name:'Blacksmithing',material:'alloy',label:'Alloy',verb:'Forge',icon:'⚒'}
 ],
 materials:{ore:'Iron ore',herbs:'Wild herbs',fish:'River catch',alloy:'Tempered alloy',sigil:'Ancient sigils',star:'Star fragments'},
 regions:[
  {sub:'Goldleaf Farms',terrain:'Orchards, hedgerows, golden fields and limestone ruins',architecture:'Timber villages, stone ramparts and market gardens',boss:'The Root-Crowned Revenant',rare:'Silverhide Stag',secret:'Forgotten Orchard Shrine',hint:'A broken stone circle lies beyond the western orchards.',site:[18,66],secretXY:[17,87],bossXY:[45,91],rareXY:[57,86],theme:'farm',event:'The Sable Cart',merchants:'Peddler Maelin'},
  {sub:'Mirrorwater Fen',terrain:'Reed islands, deep pools, boardwalks and sunken stones',architecture:'Stilt houses, reed roofs and boat landings',boss:'The Drowned Bellkeeper',rare:'Glassscale Serpent',secret:'The Silt-Veiled Well',hint:'Look beyond the western bank near the old bell.',site:[55,127],secretXY:[35,143],bossXY:[69,158],rareXY:[74,138],theme:'marsh',event:'Flooded Causeway',merchants:'Fenn Reedhand'},
  {sub:'Rustwind Escarpment',terrain:'Ochre mesas, lava fissures, scrub and terraced quarries',architecture:'Brick workshops, smokestacks and iron gates',boss:'The Furnace Titan',rare:'Cinderhorn',secret:'The Sealed Smeltery',hint:'Seek the lonely quarry southeast of the marshal’s city.',site:[108,75],secretXY:[117,61],bossXY:[110,35],rareXY:[91,67],theme:'quarry',event:'Broken Forge Convoy',merchants:'Tallow the Smith'},
  {sub:'Moonmirror Wood',terrain:'Blue forests, small lakes and luminous crystal groves',architecture:'Copper domes, vaulted observatories, moonlit cloisters',boss:'The Astral Maw',rare:'Veilwing Moth',secret:'The Hidden Meridian',hint:'Follow the glow past the northern observatory stones.',site:[159,15],secretXY:[133,40],bossXY:[170,36],rareXY:[139,55],theme:'crystal',event:'Lost Astronomer',merchants:'Sela Starbinder'},
  {sub:'Glacierfall Basin',terrain:'Snow fields, narrow passes, frozen tarns and icy cliffs',architecture:'Heavy stone fortresses, steep roofs and frozen watchposts',boss:'The Frostbound Leviathan',rare:'Ivoryfang',secret:'The Ice-Sealed Reliquary',hint:'At the edge of the high snowfields, a cairn points east.',site:[201,42],secretXY:[231,30],bossXY:[210,60],rareXY:[192,30],theme:'ice',event:'Avalanche Rescue',merchants:'Orin Snowtrade'},
  {sub:'Elderroot Sanctuary',terrain:'Old-growth woodland, mossy arches and a winding river',architecture:'Leaf-covered stone abbeys, wooden bridges and tree shrines',boss:'The Thorn-Crowned Colossus',rare:'Verdant Basilisk',secret:'The Hollow Elder Tree',hint:'A hollow tree waits south of the sanctuary.',site:[132,153],secretXY:[137,166],bossXY:[148,132],rareXY:[114,144],theme:'grove',event:'Blighted Grove',merchants:'Rowan Mosscloak'},
  {sub:'Sableglass Barrens',terrain:'Black ridges, dry ravines, fumaroles and purple mineral fields',architecture:'Basalt bastions, pointed gatehouses and beacon towers',boss:'The Ashen Juggernaut',rare:'Obsidian Manticore',secret:'The Glass Sepulcher',hint:'Look for standing black stones north of the march.',site:[200,118],secretXY:[193,78],bossXY:[218,98],rareXY:[175,102],theme:'ash',event:'The Black Signal',merchants:'Dain Coalfoot'},
  {sub:'Starfall Wastes',terrain:'Violet dunes, fallen meteor craters and luminous fissures',architecture:'Weathered sandstone sanctuaries, obelisks and tent markets',boss:'The Last Star Devourer',rare:'Eclipse Wyrm',secret:'The Starless Vault',hint:'The last dune holds a relic beneath a broken arch.',site:[226,143],secretXY:[231,163],bossXY:[214,157],rareXY:[233,145],theme:'dune',event:'Fallen Star',merchants:'Arven Dustwalker'}
 ],
 classTraits:{
  vanguard:{name:'Shield Rhythm',desc:'Every third blade hit builds a short defensive ward. Heavy slashes cleave a wide arc.',type:'ward',set:'Bulwark of the First Lantern',style:'cleave',talent:'Iron Counter',stat:'armor',value:2},
  ranger:{name:'Steady Aim',desc:'Distant arrows deal more damage. Close targets reduce bow damage; maintain distance.',type:'distance',set:'Hawkeye Regalia',style:'arrow',talent:'Longbow Mastery',stat:'dmg',value:2},
  cutpurse:{name:'Venom Edge',desc:'Dagger strikes stack poison, and the third successful hit marks a target for execution.',type:'venom',set:'Silent Viper',style:'dagger',talent:'Deadly Toxin',stat:'crit',value:.025},
  pyromancer:{name:'Combustion',desc:'Every third fire bolt explodes in a small area, trading direct damage for burning clusters.',type:'fire',set:'Cinderheart Vestments',style:'fire',talent:'Living Flame',stat:'skillPower',value:.06},
  monk:{name:'Primal Sequence',desc:'Three quick hits empower the fourth as a stunning palm strike; close range is essential.',type:'combo',set:'Temple of the Iron Ape',style:'fist',talent:'Iron Bridge',stat:'dmg',value:1.5},
  templar:{name:'Radiant Conviction',desc:'Every fourth landed blow restores a small amount of health. Slow and heavily protected.',type:'heal',set:'Dawnward Oath',style:'mace',talent:'Sacred Vessel',stat:'hp',value:8},
  berserker:{name:'Blood Reckoning',desc:'Damage increases as your health falls. Great axe cleaves are slow but powerful.',type:'rage',set:'Bloodforged Tyrant',style:'axe',talent:'Last Stand',stat:'leech',value:.008},
  necromancer:{name:'Soul Harvest',desc:'Slain foes occasionally summon temporary bone spirits; ranged bolts are weaker alone.',type:'soul',set:'Ossuary Covenant',style:'bone',talent:'Grave Dominion',stat:'skillCD',value:.025},
  frost:{name:'Permafrost',desc:'Repeated bolts chill enemies; the third bolt briefly freezes its target.',type:'chill',set:'Glacier Sovereign',style:'ice',talent:'Winter Prison',stat:'skillPower',value:.05},
  druid:{name:'Living Thorns',desc:'Every third thorn bolt roots an enemy briefly. Guardians can be slowed but not locked.',type:'root',set:'Elderbark Communion',style:'thorn',talent:'Ancient Roots',stat:'regen',value:.12},
  lancer:{name:'Spear Distance',desc:'Strike foes at the spear tip for bonus damage; close attacks are less effective. Narrow arc.',type:'tip',set:'Pinnacle Dragoon',style:'spear',talent:'Point Discipline',stat:'dmg',value:2},
  gunsmith:{name:'Rune Chamber',desc:'Rune bolts pierce and the fourth shot bursts. Deliberate, slow heavy fire.',type:'rune',set:'Clockwork Artificer',style:'rune',talent:'Overcharged Core',stat:'energy',value:7},
  duelist:{name:'Riposte',desc:'A dodge primes the next landed strike for bonus damage. Narrow, fast dueling arcs.',type:'riposte',set:'Silken Phantom',style:'rapier',talent:'Fleetblade',stat:'speed',value:2.5},
  storm:{name:'Static Arc',desc:'Every third successful bolt arcs to a nearby enemy; specializes in groups.',type:'arc',set:'Stormborne Mantle',style:'lightning',talent:'Thunder Conduit',stat:'skillPower',value:.055},
  warden:{name:'Pack Bond',desc:'Basic attacks on marked prey are stronger; every fourth hit summons a hunting spirit.',type:'pack',set:'Wild Hunt Harness',style:'hunt',talent:'Alpha Instinct',stat:'pet',value:1.5},
  oracle:{name:'Fateweaver',desc:'Every fourth bolt marks a foe and restores energy. Weaker direct damage but potent support.',type:'fate',set:'Twilight Prophecy',style:'orb',talent:'Sight Beyond',stat:'skillCD',value:.03},
  cleric:{name:'Faith of the Lantern',desc:'Each landed bolt builds one Faith (maximum 6). Healing rites consume Faith for stronger restoration; holy ground rewards positional play.',type:'faith',set:'Vestments of the Verdant Flame',style:'holy',talent:'Absolution',stat:'energy',value:8},
  paladin:{name:'Seal of Judgment',desc:'Every third landed strike marks its target; strikes against marked foes deal increased damage. Shield vows set up a crushing Judgment.',type:'judgment',set:'Aegis of the Golden Covenant',style:'sword',talent:'Shield of the Just',stat:'armor',value:2},
  wraith:{name:'Soul Hunger',desc:'Landed scythe strikes harvest up to 5 souls. Requiem spends them for greater damage and hit-dependent healing. Hovering does not bypass terrain.',type:'spectral',set:'Regalia of the Hollow Crown',style:'spectral',talent:'Veil Conduit',stat:'skillPower',value:.05}
 },
 chain:[
  {id:'whisper',name:'I · The Unlit Crown',town:'lantern',text:'Inspect the Broken Crown and uncover the Forgotten Orchard Shrine.',kind:'discovery',need:['landmark-0','secret-0'],reward:130},
  {id:'water',name:'II · Bells Beneath Water',town:'reed',text:'Defeat the Drowned Bellkeeper and earn 100 Lantern Concord reputation.',kind:'boss',need:['worldboss-1'],rep:['lantern',100],reward:220},
  {id:'iron',name:'III · The Broken Alloy',town:'cinder',text:'Bring 12 ore and 4 tempered alloy. Train Blacksmithing to level 3.',kind:'craft',need:[12,4,3],reward:260},
  {id:'stars',name:'IV · The Meridian of Night',town:'astral',text:'Find the Hidden Meridian and defeat the Astral Maw.',kind:'siteboss',need:['secret-3','worldboss-3'],reward:400},
  {id:'winter',name:'V · The White Crown',town:'white',text:'Defeat the Pale Sovereign in the Glacier Ossuary and the Frostbound Leviathan in the world.',kind:'dual',need:[4,'worldboss-4'],reward:525},
  {id:'elder',name:'VI · The Elder’s Pact',town:'briar',text:'Find the Hollow Elder Tree and reach Trusted with the Verdant Circle.',kind:'reputation',need:['secret-5','wild',300],reward:600},
  {id:'sable',name:'VII · Glass and Shadow',town:'obsidian',text:'Defeat the Ashen Juggernaut and discover the Glass Sepulcher.',kind:'siteboss',need:['secret-6','worldboss-6'],reward:800},
  {id:'last',name:'VIII · Heir to the Lantern',town:'horizon',text:'Defeat the Last Star Devourer and find the Starless Vault. Reach dungeon floor 20.',kind:'final',need:['secret-7','worldboss-7',20],reward:1500}
 ],
 setSlots:['weapon','armor','helm','boots','ring','relic']
};
// Depth gates and exponentially thinning drop rates. Epic is never eligible in early zones.
const scarcity=[[90,1],[9,1],[.85,5],[.10,13],[.022,23],[.006,34],[.0019,46],[.0012,58],[.00075,72],[.00045,88],[.00027,105],[.00016,125],[.00009,150],[.00005,180]];
D.rarities.forEach((r,i)=>{r[3]=scarcity[i][0];r[4]=scarcity[i][1];});
D.difficulties.forEach((d,i)=>Object.assign(d,{hp:[1.48,1.95,2.47,3.15][i],dmg:[1.38,1.72,2.16,2.72][i],speed:[1.12,1.18,1.25,1.31][i],luck:[0,.06,.12,.20][i]}));
RD.classTraits["darkelf"]={...RD.classTraits["cutpurse"],set:"Dark Elf Bladesman Regalia"};
RD.classTraits["tinkerer"]={...RD.classTraits["gunsmith"],set:"Gnome Tinkerer Regalia"};
RD.classTraits["deepdwarf"]={...RD.classTraits["vanguard"],set:"Deep Dwarf Miner Regalia"};
RD.classTraits["psion"]={...RD.classTraits["oracle"],set:"Cerebral Devourer Regalia"};
for(const c of D.classes){let t=RD.classTraits[c.id];c.trait=t.name;c.traitDesc=t.desc;}
// Separate talent points from the existing three mastery paths; unlock by mastery level.
function freshRealm(){return {rep:{lantern:0,forge:0,veil:0,wild:0},prof:{mining:0,herbalism:0,fishing:0,smithing:0},materials:{ore:0,herbs:0,fish:0,alloy:0,sigil:0,star:0},mounts:[],mount:'',nodes:{},secrets:[],bosses:{},rares:{},events:{},chain:0,chainActive:false,talents:{},cartStock:{},setsFound:[],schema:1};}
function restoreRealm(src){let a=freshRealm();if(!src||typeof src!=='object')return a;const num=(v,max=1e9)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;for(let k of ['rep','prof','materials'])for(let id of Object.keys(a[k]))a[k][id]=num(src[k]?.[id]);let ids=(v,lim=200)=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&/^[a-z0-9_-]{1,64}$/.test(x)))].slice(0,lim):[];a.mounts=ids(src.mounts).filter(x=>RD.mounts.some(m=>m.id===x));a.mount=a.mounts.includes(src.mount)?src.mount:'';a.secrets=ids(src.secrets,8).filter(x=>/^secret-[0-7]$/.test(x));a.setsFound=ids(src.setsFound,D.classes.length*6);for(let k of ['nodes','bosses','rares','events','cartStock'])for(let [id,v] of Object.entries(src[k]||{}).slice(0,400))if(/^[a-z0-9_-]{1,64}$/.test(id)&&Number.isFinite(v))a[k][id]=num(v,1e15);a.chain=num(src.chain,8);a.chainActive=!!src.chainActive&&a.chain<8;for(let c of D.classes){let v=src.talents?.[c.id];if(Array.isArray(v))a.talents[c.id]=Array.from({length:9},(_,i)=>num(v[i],3));}return a;}
// A distinct signature skill per class; first skills remain familiar.
const SIGNATURES={
 vanguard:['Bulwark Counter', 'signature',23,9,'Raise a ward and break the armor of nearby enemies.'],
 ranger:['Pinning Arrow','signature',23,7,'Fire a fast piercing shot that marks and pins enemies in its path.'],
 cutpurse:['Venom Ambush','signature',22,8,'Vanish forward, release venom around your arrival, and evade briefly.'],
 pyromancer:['Meteor Sigil','signature',30,10,'Place a burning sigil just ahead, erupting when foes enter.'],
 monk:['Stone Palm','signature',22,7,'A focused forward palm strike with a devastating stagger at close range.'],
 templar:['Sanctified Ground','signature',25,10,'Heal and ward yourself; purify enemies in a close circle.'],
 berserker:['Crimson Reckoning','signature',23,9,'Enter a damaging frenzy and swing a wide axe strike.'],
 necromancer:['Soul Detonation','signature',24,8,'Detonate your summoned spirits in a damaging blast; otherwise release grave rot.'],
 frost:['Winter Spear','signature',24,8,'Pierce enemies with a freezing lance.'],
 druid:['Elder Guardian','signature',23,9,'Root close foes and summon a durable woodland spirit.'],
 lancer:['Piercing Charge','signature',22,8,'Rush along a straight path, striking each target once.'],
 gunsmith:['Triple Runeburst','signature',26,9,'Fire three penetrating rune bolts with powerful impact.'],
 duelist:['Perfect Riposte','signature',19,7,'Briefly evade incoming damage, prime a riposte and lunge into the duel.'],
 storm:['Stormcall','signature',27,9,'Strike clustered enemies with a chain of lightning strikes.'],
 warden:['Call of the Hunt','signature',23,9,'Mark the nearest prey and call two hunting spirits.'],
 oracle:['Threads of Fate','signature',24,9,'Mark and weaken enemies in a wide area while recovering energy.'],
 cleric:['Consecration','signature',28,11,'Create sacred ground for 6 seconds. It pulses holy damage to enemies and restores health while you remain in the circle.'],
 paladin:['Hammer of Judgment','signature',26,9,'Smite foes in a wide cone. Marked enemies take additional damage and stagger.']
};
for(let c of D.classes)if(SIGNATURES[c.id])c.r=SIGNATURES[c.id];

// Double the original geographic coordinates without copying terrain tiles.
for(const r of RD.regions)for(const key of ['site','secretXY','bossXY','rareXY'])r[key]=r[key].map(n=>n*2);
