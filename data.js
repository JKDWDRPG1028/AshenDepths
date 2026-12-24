'use strict';
const D={
 version:1,
 rarities:[
 ['Common','#b0b4b8',1,49],['Uncommon','#77c293',1.18,25],['Rare','#67b1ea',1.43,14],['Epic','#b18bf1',1.8,7],['Legendary','#f4bd68',2.25,3.3],['Mythic','#f276a8',2.85,1.4],['Ascendant','#a8ffff',3.6,.3]],
 classes:[
 {id:'vanguard',name:'Vanguard',role:'Balanced melee',glyph:'⚔',color:'#b6c2c5',hp:125,dmg:16,armor:5,speed:126,range:42,rate:.45,weapon:'Longsword',desc:'An armored blade master who strikes hard and holds the line.',q:['Shield Break','slam',16,5,'A heavy shockwave that stuns nearby enemies.'],r:['Steel Ward','guard',23,9,'Reduce incoming damage and recover a little health.']},
 {id:'ranger',name:'Ranger',role:'Ranged precision',glyph:'➶',color:'#8ab58a',hp:85,dmg:15,armor:1,speed:140,range:350,rate:.6,weapon:'Longbow',desc:'A patient marksman with rapid arrows and piercing volleys.',q:['Fan Shot','fan',15,4,'Fire five arrows in a wide arc.'],r:['Hunter’s Mark','mark',22,8,'Mark nearby foes, increasing damage against them.']},
 {id:'cutpurse',name:'Shadowblade',role:'Fast melee',glyph:'†',color:'#a38ec3',hp:90,dmg:13,armor:2,speed:151,range:49,rate:.27,weapon:'Daggers',desc:'A swift duelist who evades danger and bleeds foes dry.',q:['Umbral Step','blink',15,4,'Dash and strike everything at the destination.'],r:['Venom Ring','poison',20,8,'Release a toxic burst that damages enemies over time.']},
 {id:'pyromancer',name:'Ember Mage',role:'Area spellcaster',glyph:'✹',color:'#dc8858',hp:78,dmg:19,armor:0,speed:124,range:270,rate:.65,weapon:'Ember Staff',desc:'A fragile caster who burns through packs of monsters.',q:['Cinder Orb','orb',18,5,'Launch a fireball that explodes on impact.'],r:['Wildfire','nova',28,9,'Scorch all enemies in a wide circle.']},
 {id:'monk',name:'Monkey-Fist Monk',role:'Rapid martial arts',glyph:'拳',color:'#d8bc76',hp:105,dmg:10,armor:3,speed:149,range:43,rate:.22,weapon:'Iron Wraps',desc:'A nimble martial artist with lightning-fast unarmed combinations.',q:['Primal Barrage','flurry',14,4,'Unleash a rapid sequence of strikes around you.'],r:['Stone Palm','slam',24,7,'A staggering palm shockwave.']},
 {id:'templar',name:'Dawn Templar',role:'Defensive melee',glyph:'✚',color:'#e1c58c',hp:145,dmg:13,armor:7,speed:112,range:44,rate:.54,weapon:'Mace',desc:'A guardian of the lantern, sustained by restorative light.',q:['Radiant Pulse','heal',18,6,'Restore health and damage nearby foes.'],r:['Sanctuary','guard',24,9,'Gain a powerful protective ward.']},
 {id:'berserker',name:'Blood Reaver',role:'Heavy melee',glyph:'ᛉ',color:'#dc796a',hp:130,dmg:23,armor:2,speed:122,range:56,rate:.66,weapon:'Greataxe',desc:'A fierce raider who trades speed for devastating blows.',q:['Whirlwind','nova',17,5,'Strike targets all around you.'],r:['Blood Frenzy','fury',23,9,'Temporarily gain attack speed and lifesteal.']},
 {id:'necromancer',name:'Gravecaller',role:'Summoner',glyph:'☠',color:'#a4bca7',hp:82,dmg:14,armor:1,speed:123,range:280,rate:.61,weapon:'Bone Wand',desc:'A keeper of forbidden rites with relentless spirit allies.',q:['Raise Wraith','summon',19,6,'Summon a temporary wraith that attacks for you.'],r:['Grave Rot','poison',24,8,'Afflict a wide area with decay.']},
 {id:'frost',name:'Frost Weaver',role:'Control caster',glyph:'❄',color:'#8fd4e5',hp:87,dmg:16,armor:1,speed:125,range:290,rate:.57,weapon:'Frost Staff',desc:'A winter sorcerer who freezes enemies and controls space.',q:['Ice Ring','freeze',17,5,'Freeze nearby enemies and deal damage.'],r:['Glacial Lance','pierce',22,7,'Fire a strong piercing frost projectile.']},
 {id:'druid',name:'Briar Warden',role:'Nature summoner',glyph:'♣',color:'#8bb873',hp:102,dmg:13,armor:3,speed:127,range:245,rate:.56,weapon:'Thorn Scepter',desc:'An ancient forest protector with thorns and summoned beasts.',q:['Briar Cage','freeze',16,5,'Entangle nearby enemies.'],r:['Wild Familiar','summon',23,8,'Summon a beast spirit to fight by your side.']},
 {id:'lancer',name:'Iron Lancer',role:'Reach melee',glyph:'↑',color:'#a7bdcb',hp:112,dmg:18,armor:4,speed:126,range:80,rate:.53,weapon:'War Spear',desc:'A disciplined spear fighter specializing in spacing.',q:['Impale','pierce',14,4,'Send a piercing thrust through enemies.'],r:['Crashing Charge','blink',23,7,'Charge forward and damage foes at your destination.']},
 {id:'gunsmith',name:'Runesmith',role:'Burst ranged',glyph:'✥',color:'#c7a481',hp:95,dmg:25,armor:2,speed:119,range:315,rate:.83,weapon:'Rune Caster',desc:'An artificer who channels explosive runic bolts.',q:['Rune Mine','mine',15,4,'Place a mine that detonates when a foe approaches.'],r:['Runeburst','fan',25,8,'Fire a cone of enchanted projectiles.']},
 {id:'duelist',name:'Blade Dancer',role:'Mobile melee',glyph:'◇',color:'#e5a8bc',hp:94,dmg:14,armor:2,speed:156,range:53,rate:.31,weapon:'Sabre',desc:'An elusive swordsman who excels at moving through crowds.',q:['Silken Dash','blink',14,4,'Dash through danger and strike.'],r:['Blade Storm','flurry',24,7,'Deliver successive area strikes.']},
 {id:'storm',name:'Storm Herald',role:'Lightning caster',glyph:'ϟ',color:'#dbe488',hp:82,dmg:17,armor:1,speed:135,range:288,rate:.56,weapon:'Storm Rod',desc:'A conductor of lightning with chained attacks.',q:['Chain Arc','chain',17,4,'Lightning jumps between nearby enemies.'],r:['Thunderfall','slam',26,8,'Stun and blast enemies surrounding you.']},
 {id:'warden',name:'Beastmaster',role:'Companion fighter',glyph:'♞',color:'#bc9c79',hp:113,dmg:14,armor:3,speed:136,range:52,rate:.4,weapon:'Hunting Axe',desc:'A rugged hunter riding the momentum of loyal spirit beasts.',q:['Pack Call','summon',16,5,'Call temporary allied spirits.'],r:['Pack Fury','fury',23,8,'Boost attack speed and lifesteal.']},
 {id:'oracle',name:'Veil Oracle',role:'Support caster',glyph:'◉',color:'#b4a1e5',hp:92,dmg:15,armor:2,speed:128,range:265,rate:.58,weapon:'Astral Orb',desc:'A keeper of healing rites and celestial curses.',q:['Veil Mend','heal',16,5,'Heal and repel close enemies.'],r:['Omen','mark',22,8,'Curse nearby targets to take greater damage.']},
 {id:'cleric',name:'Cleric',role:'Ranged healer / consecration',glyph:'✦',color:'#8cd7c7',hp:94,dmg:13,armor:3,speed:125,range:245,rate:.59,weapon:'Censer of Light',desc:'A lantern priest who builds Faith through successful ranged attacks, then spends it on recovery and holy ground.',q:['Merciful Light','cleric-mend',24,7,'Restore 16% health, cleanse nearby threats with holy light; spend accumulated Faith for additional healing.'],r:['Consecration','signature',28,11,'Create a six-second sacred circle that pulses damage and restores health while you stand inside.']},
 {id:'paladin',name:'Paladin',role:'Armored melee / judgment',glyph:'✚',color:'#eacf86',hp:136,dmg:17,armor:8,speed:111,range:58,rate:.64,weapon:'Judgment Blade & Shield',desc:'A slow holy knight who marks enemies with Judgment. Guard first, then deliver a powerful shield-backed execution.',q:['Shield of Vows','paladin-vow',20,7,'Raise a short ward and mark enemies in a frontal cone.'],r:['Hammer of Judgment','signature',26,9,'Deliver a sweeping holy strike; marked enemies take extra damage and are briefly stunned.']}
 ,{id:'wraith',name:'Wraith',role:'Spectral reaper / soul magic',glyph:'☽',color:'#7ee5de',hp:102,dmg:16,armor:2,speed:145,range:72,rate:.49,weapon:'Soulreaper Scythe',desc:'A crowned spirit of the fallen kingdom. Hover above the ground, harvest souls with sweeping scythe strikes and unleash them in a spectral requiem.',q:['Grave Passage','wraith-phase',18,5,'Glide forward through danger with a brief ethereal ward and strike at your destination.'],r:['Soul Requiem','wraith-requiem',26,9,'Spend up to 5 harvested souls to blast and chill enemies. Restore health only when the blast hits.']}
 ],
 biomes:[
 {name:'The Candlecrypt',desc:'Forgotten burial passages',floor:'#343536',wall:'#4a5051',edge:'#70716c',accent:'#c2a068',monsters:['rat','husk','bone','archer','warden'],boss:'The Sepulcher Knight'},
 {name:'Mirebound Vaults',desc:'Flooded chambers and poison pools',floor:'#293e36',wall:'#41544a',edge:'#67866d',accent:'#94bf6a',monsters:['slime','toad','spore','mire','bog'],boss:'The Root Devourer'},
 {name:'The Sundered Forge',desc:'Magma-lit halls of shattered iron',floor:'#44332d',wall:'#61473c',edge:'#9b7158',accent:'#ea8651',monsters:['imp','brute','ember','sentinel','golem'],boss:'The Cinder Colossus'},
 {name:'Hollow Observatory',desc:'A ruined temple to distant stars',floor:'#303345',wall:'#454964',edge:'#747ea6',accent:'#9cacee',monsters:['wisp','seer','shade','astral','watcher'],boss:'The Blind Astronomer'},
 {name:'Glacier Ossuary',desc:'Ice-sealed tombs and frozen spirits',floor:'#29404a',wall:'#486578',edge:'#86a9bd',accent:'#94dfef',monsters:['frost','wraith','ice','wolf','warden'],boss:'The Pale Sovereign'},
 {name:'Thorn Cathedral',desc:'Nature has reclaimed a sunken cathedral',floor:'#383c2d',wall:'#4e593a',edge:'#879162',accent:'#c0c76d',monsters:['thorn','spore','wolf','mire','beetle'],boss:'The Briar Matriarch'},
 {name:'The Obsidian Reach',desc:'Ancient black stone and corrupted flame',floor:'#382d37',wall:'#53405a',edge:'#916983',accent:'#e28ca8',monsters:['shade','cultist','imp','watcher','brute'],boss:'The Obsidian Prince'},
 {name:'The Starless Deep',desc:'The last threshold before the void',floor:'#242b3d',wall:'#414a68',edge:'#737ba0',accent:'#d5afff',monsters:['astral','seer','wraith','golem','watcher'],boss:'The Lantern Eater'}
 ],
 enemies:{
 rat:['Crypt Rat','skirmish',24,6,86,'#a68a76'],husk:['Restless Husk','melee',38,9,57,'#77856a'],bone:['Bone Soldier','melee',45,10,63,'#ded1ae'],archer:['Bone Slinger','ranged',32,8,50,'#c1b6a4'],warden:['Crypt Guardian','tank',76,14,42,'#8595a0'],slime:['Mire Slime','melee',52,11,45,'#7db878'],toad:['Swamp Leaper','skirmish',42,10,87,'#9da76c'],spore:['Spore Caster','ranged',35,10,45,'#ad9f73'],mire:['Mire Horror','melee',65,14,58,'#698c77'],bog:['Bog Sentinel','tank',101,16,39,'#6f8c60'],imp:['Cinder Imp','skirmish',39,14,97,'#da804c'],brute:['Iron Brute','tank',115,24,43,'#b28d81'],ember:['Ember Witch','ranged',49,15,49,'#efad69'],sentinel:['Forged Sentinel','melee',82,17,62,'#a4a1a1'],golem:['Rune Golem','tank',130,24,37,'#a49bce'],wisp:['Astral Wisp','skirmish',40,12,94,'#95b9ec'],seer:['Lantern Seer','ranged',56,16,53,'#b4a4d9'],shade:['Umbral Shade','skirmish',55,13,90,'#9775b1'],astral:['Astral Hunter','melee',68,18,71,'#ad9be3'],watcher:['The Watcher','ranged',73,20,48,'#d5b6d8'],frost:['Frost Stalker','melee',65,18,65,'#b2d2dc'],wraith:['Ice Wraith','skirmish',58,16,80,'#a1c8db'],ice:['Icebound Guard','tank',115,23,43,'#b7e4ef'],wolf:['Hollow Wolf','skirmish',60,15,102,'#a0b4b2'],thorn:['Thornbound','melee',83,17,59,'#8bab62'],beetle:['Iron Beetle','tank',112,21,46,'#b2ae74'],cultist:['Void Acolyte','ranged',68,19,56,'#c38ea4']
 },
 affixes:[['Vigorous','hp',8],['Brutal','dmg',3],['Fortified','armor',2],['Swift','speed',6],['Keen','crit',.045],['Vampiric','leech',.025],['Resonant','energy',9],['Lucky','luck',.06]],
 prefixes:['Weathered','Ironroot','Duskwoven','Lantern','Oathbound','Gravesong','Sunken','Moon-forged','Stormcarved','Hollow','Gilded','Frostbitten','Emberlit','Starfall'],
 bases:{weapon:['Edge','Fang','Wand','Spear','Blade','Bow','Wraps','Staff','Scepter','Axe','Hammer','Runebolt'],armor:['Mail','Vest','Mantle','Breastplate','Tunic','Hauberk'],helm:['Circlet','Hood','Helm','Mask','Crown'],boots:['Greaves','Boots','Treads','Sabatons'],ring:['Band','Signet','Loop','Seal'],relic:['Talisman','Idol','Charm','Lantern','Shard','Totem']},
 buildings:[
 ['barracks','War College','⚔','Damage to all heroes','dmg',3],['infirmary','Herbalist','✚','Maximum health','hp',12],['smithy','Ironworks','◆','Armor','armor',2],['academy','Runic Archive','✦','Maximum energy','energy',10],['scout','Wayfarer Lodge','➶','Movement speed','speed',5],['vault','Relic Vault','◈','Loot rarity bonus','luck',.035],['cistern','Alchemist','⚗','Starting health flasks','potions',1],['market','Trade Hall','¤','Gold from kills','gold',.12],['sanctum','Astral Shrine','☾','Starting experience','startxp',15],['menagerie','Spirit Kennels','♞','Companion damage','pet',2],['outpost','Surveyor Tower','⌖','Extra detected minimap radius','view',1],['gate','Return Beacon','↟','Retain more loot on defeat','retain',.07]
 ],
 pets:[
 ['none','No companion','—',0,'Travel alone.'],['fox','Ember Fox','✧',45,'Rapid spirit bolts.'],['raven','Dusk Raven','⌁',65,'Long-ranged strikes.'],['wolf','Ash Wolf','♞',85,'Powerful melee attacks.'],['wisp','Lantern Wisp','✦',100,'Restores health occasionally.'],['golem','Pebble Golem','◆',125,'Slow but heavy attacks.']
 ],
 talents:[
 ['Force','dmg',3,'Attack damage +3'],['Vitality','hp',18,'Max health +18 and heal 18'],['Armorcraft','armor',2,'Armor +2'],['Fleet Feet','speed',9,'Movement speed +9'],['Precision','crit',.08,'Critical chance +8%'],['Drain','leech',.045,'Lifesteal +4.5%'],['Focus','energy',15,'Max energy +15'],['Fortune','luck',.10,'Loot rarity bonus +10%'],['Quick Hands','rate',.08,'Attack interval −8%'],
 ['Recovery','regen',.7,'Recover 0.7 health per second'],['Scholar','xpGain',.15,'Experience gained +15%'],['Refill','potions',2,'Gain two health flasks'],['Channeling','energyRegen',.65,'Energy regeneration +0.65 per second'],['Spellcraft','skillPower',.10,'Skill damage +10%'],['Discipline','skillCD',.05,'Skill cooldown reduction +5%'],['Reach','range',12,'Attack range +12'],['Awareness','view',1,'Exploration vision +1 tile'],['Prosperity','gold',.10,'Gold gain +10%']
 ],
 achievements:[
 ['first','First Embers','Defeat your first foe','kills',1,5],['slayer','Grave Sweeper','Defeat 100 foes','kills',100,30],['thousand','Night’s End','Defeat 1,000 foes','kills',1000,120],['boss','Giant Breaker','Defeat a boss','bosses',1,20],['deep','Deep Walker','Reach floor 10','deepest',10,40],['abyss','Beyond the Light','Reach floor 25','deepest',25,100],['loot','Relic Hunter','Collect 100 pieces of gear','items',100,45],['escape','Home Again','Extract successfully 5 times','extracts',5,35],['legend','A New Legend','Find legendary or rarer gear','legends',1,25],['craft','Artisan','Forge 10 items','crafted',10,40],['rich','Golden Hands','Collect 5,000 gold','gold',5000,60],['company','The Expedition Company','Embark 25 times','runs',25,50]
 ]
};
// Three class-specific mastery paths per hero, each with 33 ranks.
D.paths={
 vanguard:[['Sword Discipline','dmg',.55],['Iron Bulwark','armor',.3],['Shield Mastery','skillPower',.018]],
 ranger:[['Eagle Eye','crit',.007],['Trailcraft','speed',.5],['Arrowcraft','skillPower',.023]],
 cutpurse:[['Silent Edge','crit',.008],['Shadowfoot','speed',.65],['Toxic Arts','skillPower',.019]],
 pyromancer:[['Ember Lore','dmg',.65],['Fire Channel','energy',1.2],['Inferno Rite','skillPower',.025]],
 monk:[['Iron Fist','dmg',.42],['Rooted Stance','armor',.22],['Primal Flow','skillCD',.008]],
 templar:[['Sunlit Mace','dmg',.45],['Oath of Stone','hp',2.1],['Dawn Rites','skillPower',.02]],
 berserker:[['Blood Edge','dmg',.72],['War Hunger','leech',.004],['Ravager','skillCD',.006]],
 necromancer:[['Bonecraft','dmg',.48],['Soul Vessel','energy',1.3],['Grave Dominion','skillPower',.025]],
 frost:[['Winter Lore','dmg',.52],['Glacierhide','armor',.23],['Cold Focus','skillCD',.007]],
 druid:[['Thorncraft','dmg',.48],['Heartwood','hp',2.2],['Wild Communion','skillPower',.022]],
 lancer:[['Spear Doctrine','dmg',.6],['Long Stride','speed',.5],['Charge Mastery','skillCD',.006]],
 gunsmith:[['Rune Etching','dmg',.73],['Core Capacitor','energy',1.4],['Detonation','skillPower',.021]],
 duelist:[['Sabre Art','crit',.008],['Dance Step','speed',.65],['Silken Flow','skillCD',.008]],
 storm:[['Arc Lore','dmg',.58],['Storm Vessel','energy',1.3],['Thunder Rites','skillPower',.026]],
 warden:[['Pack Instinct','dmg',.52],['Beast Bond','pet',.4],['Wild Fury','skillCD',.007]],
 oracle:[['Astral Wisdom','dmg',.5],['Veil Mending','regen',.055],['Fateweaving','skillPower',.024]],
 cleric:[['Scripture of Mercy','energy',1.25],['Pilgrim’s Resolve','hp',1.8],['Sanctuary Rite','skillPower',.022]],
 paladin:[['Judgment Edge','dmg',.56],['Oathbound Plate','armor',.28],['Sacred Discipline','skillCD',.008]],
 wraith:[['Soulblade','dmg',.58],['Veil Drift','speed',.5],['Requiem Mastery','skillPower',.023]]
};
// Additional regional enemy families with distinct combat behaviors.
Object.assign(D.enemies,{
 bell:['Bellkeeper','healer',40,7,46,'#b19e79'],mourn:['Mourning Knight','charge',58,13,68,'#9a9798'],scarab:['Tomb Scarab','splitter',38,8,73,'#af9c7b'],
 ooze:['Caustic Ooze','splitter',65,13,39,'#91be71'],reed:['Reed Stalker','ambush',52,14,83,'#8eab86'],moss:['Moss Shaman','healer',59,10,47,'#b9c38a'],
 slag:['Slagrunner','bomber',48,20,86,'#d08362'],hammer:['Hammer Revenant','charge',94,20,52,'#bc867b'],coal:['Coalbound','splitter',70,14,53,'#7e8a87'],
 starling:['Starling Sprite','ambush',56,18,98,'#abb6f0'],prism:['Prism Adept','healer',75,13,48,'#a999d7'],meteor:['Meteor Husk','bomber',83,23,68,'#cc9fac'],
 snow:['Snowbound Leaper','charge',78,19,75,'#c4e1ed'],crystal:['Crystal Brood','splitter',83,17,45,'#9dc7e4'],mist:['Mist Caller','healer',72,15,48,'#a7d8e1'],
 bramble:['Bramble Runner','ambush',78,19,102,'#a9ba74'],bloom:['Blight Bloom','bomber',89,24,56,'#c6ae72'],root:['Root Speaker','healer',100,14,43,'#91ad79'],
 hound:['Obsidian Hound','charge',98,25,90,'#bf8d92'],crackle:['Cracklefiend','bomber',100,29,67,'#dba0bb'],mask:['Mask of Night','ambush',83,23,110,'#bca2da'],
 null:['Null Sentinel','splitter',140,26,48,'#9f9fd6'],hollow:['Hollow Apostle','healer',125,21,56,'#c7b8e8'],rift:['Rift Stalker','charge',125,28,95,'#8d96d1']
});
[['bell','mourn','scarab'],['ooze','reed','moss'],['slag','hammer','coal'],['starling','prism','meteor'],['snow','crystal','mist'],['bramble','bloom','root'],['hound','crackle','mask'],['null','hollow','rift']].forEach((a,i)=>D.biomes[i].monsters.push(...a));

// v2.0 rarity ladder. Existing seven rarity indices are preserved for older saves.
// [label, color, power scalar, relative base weight, minimum effective depth]
const LOOT_LADDER=[
 ['Common','#b0b4b8',1,57,1],['Uncommon','#77c293',1.18,26,1],['Rare','#67b1ea',1.43,11,1],
 ['Epic','#b18bf1',1.80,4.5,2],['Legendary','#f4bd68',2.25,1.2,4],['Mythic','#f276a8',2.85,.35,8],
 ['Ascendant','#a8ffff',3.60,.13,12],['Ethereal','#d4a4ff',4.35,.065,18],['Celestial','#ffe9a6',5.15,.031,25],
 ['Primordial','#83e39c',6.05,.015,35],['Eclipse','#f5825c',7.05,.0075,45],['Sovereign','#8da3ff',8.20,.0036,60],
 ['Transcendent','#f6a3ed',9.45,.0017,75],['Eternal','#fff4df',11,.00075,95]
];
D.rarities=LOOT_LADDER;
D.difficulties=[
 {name:'Adventurer',hp:1.28,dmg:1.24,speed:1.06,gold:1,luck:0,desc:'Demanding, forgiving enough to learn.'},
 {name:'Veteran',hp:1.58,dmg:1.48,speed:1.12,gold:1.25,luck:.10,desc:'Recommended · stronger enemies, better rewards.'},
 {name:'Nightmare',hp:1.85,dmg:1.72,speed:1.16,gold:1.55,luck:.22,desc:'Brutal combat and rarer finds.'},
 {name:'Abyssal',hp:2.30,dmg:2.05,speed:1.22,gold:1.85,luck:.35,desc:'Endgame challenge for established heroes.'}
];

// New original bestiary (appended; legacy actor indices stay stable).
const NEW_ENEMY_IDS=['gaoler','mycocorpse','marshleech','forgebound','quartzspider','veilbanshee','frostboar','thornent','gargoyle','ashcultist','carrioncrawler','voidknight'];
Object.assign(D.enemies,{
 gaoler:['Chain Gaoler','charge',72,14,52,'#9b9a90'],mycocorpse:['Sporebound Corpse','healer',58,11,49,'#bd9d5b'],
 marshleech:['Blackwater Leech','melee',64,14,68,'#758d82'],forgebound:['Furnace Automaton','tank',143,26,40,'#cb8f54'],
 quartzspider:['Amethyst Widow','splitter',76,18,73,'#b29aca'],veilbanshee:['Veil Banshee','ranged',66,17,62,'#d1e6df'],
 frostboar:['Rime Tusk','charge',106,23,84,'#b5dfec'],thornent:['Bramble Ancient','tank',149,24,38,'#889752'],
 gargoyle:['Winged Gargoyle','ambush',98,22,92,'#9b9a97'],ashcultist:['Ash Hierophant','healer',88,18,54,'#ba8fde'],
 carrioncrawler:['Crimson Carrion Crawler','bomber',100,27,76,'#c16e56'],voidknight:['Voidblade Knight','charge',152,29,66,'#8e92cf']
});
[['gaoler','gargoyle'],['mycocorpse','marshleech','carrioncrawler'],['forgebound','gaoler'],['quartzspider','veilbanshee','ashcultist'],['frostboar','veilbanshee'],['thornent','mycocorpse','quartzspider'],['gargoyle','ashcultist','carrioncrawler'],['voidknight','veilbanshee','quartzspider']].forEach((a,i)=>D.biomes[i].monsters.push(...a));
const FLOOR_GUARDIANS=['Crypt Gatekeeper','Mirebound Warden','Ashen Forgekeeper','Astral Custodian','Rimebound Sentinel','Thorn Cathedral Keeper','Obsidian Dreadguard','Starless Watchman'];
// Four different lesser guardian bodies per region, with the original major
// boss retaining its own design and encounter on every fifth floor.
const GUARDIAN_FORMS=[
 ['gaoler','warden','mourn','gargoyle'],['marshleech','bog','mycocorpse','carrioncrawler'],
 ['forgebound','hammer','sentinel','golem'],['quartzspider','veilbanshee','prism','watcher'],
 ['frostboar','ice','wraith','crystal'],['thornent','beetle','root','bramble'],
 ['gargoyle','ashcultist','hound','carrioncrawler'],['voidknight','null','hollow','rift']
];

D.classes.push({...D.classes.find(c=>c.id==="cutpurse"),id:"darkelf",name:"Dark Elf Bladesman",desc:"Underground specialist: Dark Elf Bladesman",q:["Shadow Volley","fan",16,5,"Underground combat technique."],r:["Night Step","blink",24,9,"Signature cavern ability."]});
D.classes.push({...D.classes.find(c=>c.id==="gunsmith"),id:"tinkerer",name:"Gnome Tinkerer",desc:"Underground specialist: Gnome Tinkerer",q:["Clockwork Mine","mine",16,5,"Underground combat technique."],r:["Arc Burst","chain",24,9,"Signature cavern ability."]});
D.classes.push({...D.classes.find(c=>c.id==="vanguard"),id:"deepdwarf",name:"Deep Dwarf Miner",desc:"Underground specialist: Deep Dwarf Miner",q:["Stonebreaker","slam",16,5,"Underground combat technique."],r:["Granite Guard","guard",24,9,"Signature cavern ability."]});
D.classes.push({...D.classes.find(c=>c.id==="oracle"),id:"psion",name:"Cerebral Devourer",desc:"Underground specialist: Cerebral Devourer",q:["Mind Lance","pierce",16,5,"Underground combat technique."],r:["Psychic Ring","nova",24,9,"Signature cavern ability."]});for(let [id,base] of Object.entries({darkelf:'cutpurse',tinkerer:'gunsmith',deepdwarf:'vanguard',psion:'oracle'}))D.paths[id]=D.paths[base].map(x=>x.slice());

