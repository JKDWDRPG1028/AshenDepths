'use strict';
// Paths of Ascension. Original, permanent, independently drafted class builds.
// Every entry below uses an implemented stat, condition or bounded combat event.
const Ascension=(()=>{
 const tiers=[
  {name:'Common',color:'#b9b5aa',weight:45,min:5},
  {name:'Uncommon',color:'#78bc86',weight:28,min:5},
  {name:'Rare',color:'#78a9ec',weight:17,min:15},
  {name:'Epic',color:'#b58beb',weight:7.5,min:35},
  {name:'Legendary',color:'#efb55e',weight:2,min:60},
  {name:'Mythic',color:'#ee81aa',weight:.5,min:85}
 ];
 const percent=n=>Math.round(n*1000)/10+'%';
 const statsText={damage:'damage',health:'maximum health',armor:'armor',speed:'movement speed',rate:'attack interval reduction',crit:'critical chance (percentage points)',critPower:'critical damage multiplier bonus',leech:'lifesteal (percentage points)',energy:'maximum energy',regen:'health per second',energyRegen:'energy per second',skill:'skill damage',skillCD:'skill cooldown reduction',skillCost:'skill energy cost reduction',dodgeCD:'dodge cooldown reduction',dodgeCost:'dodge energy cost reduction',flask:'maximum-health restoration from flasks',pet:'companion damage',summonPower:'summon damage',summonLife:'summon duration',range:'basic attack range',trait:'class mechanic strength',guard:'ward duration',view:'vision tiles',healPower:'active-skill and Ascension healing',healPenalty:'active-skill, flask and Ascension healing penalty'};
 const flat=new Set(['energy','regen','energyRegen','view']);
 const condText={always:'',boss:'against guardians and world bosses',elite:'against elite enemies',rare:'against rare monsters',isolated:'against an enemy with no other living enemy within 85 units',crowded:'when at least two other enemies are within 85 units of the target',near:'against targets within 55 units',far:'against targets farther than 160 units',full:'against full-health targets',execute:'against targets below 20% health',wounded:'against targets below half health',marked:'against marked targets',poisoned:'against poisoned targets',chilled:'against chilled or stunned targets',lowHp:'while below 35% health',highHp:'while above 80% health',guarded:'while your ward is active',fury:'while Frenzy is active',highEnergy:'while above 75% energy',lowEnergy:'while below 30% energy',noPet:'while you have no active companion or summons',withPet:'while a companion or summon is active',basic:'with basic attacks',skill:'with both active skills',q:'with your first active skill',r:'with your second active skill',companion:'with companion or summon damage',afterDodge:'for 2 seconds after dodging',afterCast:'for 3 seconds after casting',sameTarget:'after at least 3 consecutive basic hits against the same target',combo:'on every fourth basic hit',faith:'while you have at least 4 Faith before casting',sanctum:'while inside your Consecration',moving:'while moving',stationary:'while stationary',nearFull:'when above 84% health before the cast'};
 const eventText={hit:'Successful direct hits',crit:'Critical direct hits',kill:'Defeating a foe',cast:'Casting an active skill',dodge:'Dodging',hurt:'Taking damage',flask:'Using a health flask',lethal:'Surviving a lethal blow'};
 const actText=(a,v,o)=>({
  heal:'restore '+percent(v)+' maximum health',energy:'restore '+v+' energy',ward:'grant a '+v+'s ward',invul:'grant '+v+'s of invulnerability',
  buffDmg:'grant '+percent(v)+' damage for '+(o.duration||4)+'s',buffRate:'reduce attack interval by '+percent(v)+' for '+(o.duration||4)+'s',buffSpeed:'grant '+percent(v)+' movement speed for '+(o.duration||4)+'s',buffResist:'reduce damage taken by '+percent(v)+' for '+(o.duration||4)+'s',
  vuln:'expose the target to '+percent(v)+' more damage for '+(o.duration||3)+'s',mark:'mark the target for '+v+'s',poison:'poison the target for '+v+'s',chill:'chill the target for '+v+'s',stun:'stagger the target for '+v+'s (bosses resist)',
  strike:'deal an extra '+percent(v)+' of the triggering hit to the target',burst:'release a '+(o.radius||60)+'-unit burst dealing '+percent(v)+' of damage to up to '+(o.targets||3)+' nearby foes',chain:'arc '+percent(v)+' of the hit to another foe within '+(o.radius||100)+' units',reduceQ:'reduce first-skill cooldown by '+v+'s',reduceR:'reduce second-skill cooldown by '+v+'s',reduceBoth:'reduce both skill cooldowns by '+v+'s',reduceDodge:'reduce dodge cooldown by '+v+'s',summon:'call a temporary spirit for '+v+'s (maximum 3 spirits)',lastStand:'leave you at 1 HP instead of dying',faith:'restore '+v+' Faith (maximum 6)'
 })[a]||'';
 const catalog=[],byId=new Map();
 const S=(name,r,stat,v)=>({name,r,e:{type:'stat',stat,v},text:'Gain '+(flat.has(stat)?v:percent(v))+' '+statsText[stat]+'.'});
 const M=(name,r,cond,v)=>({name,r,e:{type:'damage',cond,v},text:'Deal '+percent(v)+' additional damage '+condText[cond]+'.'});
 const R=(name,r,cond,v)=>({name,r,e:{type:'resist',cond,v},text:'Take '+percent(v)+' less damage '+condText[cond]+'.'});
 const P=(name,r,event,act,v,cd=0,cond='always',o={})=>({name,r,e:{type:'proc',event,act,v,cd,cond,...o},text:eventText[event]+(cond!=='always'?' ('+condText[cond]+')':'')+(o.every?' — every '+o.every+' qualifying events':o.chance?' — '+percent(o.chance)+' chance':'')+': '+actText(act,v,o)+(cd?' (cooldown '+cd+'s)':'')+'.'});
 const B=(name,r,...entries)=>({name,r,e:entries.flatMap(p=>Array.isArray(p.e)?p.e:[p.e]),text:entries.map(p=>p.text).join(' ')});
 const universal=[
 // 28 stat foundations; deliberately modest and capped with existing build systems.
 S('Iron Skin',0,'armor',.08),S('Hardened Veteran',0,'health',.065),S('Fleetfoot',0,'speed',.05),S('Tireless',0,'skillCost',.08),
 S('Keen Edge',0,'crit',.022),S('Steady Pulse',0,'regen',.20),S('Deep Reservoir',0,'energy',8),S('Sure Foot',0,'dodgeCost',.12),
 S('Weapon Familiarity',0,'damage',.045),S('Focused Casting',0,'skill',.055),S('Watchful Eye',0,'view',1),S('Measured Breath',0,'energyRegen',.65),
 S('Quick Reflexes',1,'dodgeCD',.11),S('Savage Precision',1,'critPower',.12),S('Flowing Form',1,'rate',.055),S('Mender’s Touch',1,'flask',.045),
 S('Far Reach',1,'range',.08),S('Bound Companion',1,'pet',.10),S('Patient Invocation',1,'summonLife',.15),S('Spirit Mentor',1,'summonPower',.11),
 S('Steadfast Ward',1,'guard',.10),S('Arcane Economy',1,'skillCD',.06),S('Vital Fang',1,'leech',.012),S('Ancestral Technique',1,'trait',.08),
 B('Tempered Vessel',2,S('',0,'health',.075),S('',0,'armor',.10)),B('Mind Like Water',2,S('',0,'energy',12),S('',0,'skillCost',.07)),
 B('Swift Current',2,S('',0,'speed',.055),S('',0,'dodgeCD',.08)),B('Perfected Method',3,S('',0,'rate',.07),S('',0,'skill',.08)),
 // 26 situational combat and defense choices.
 M('Overwhelming Force',0,'elite',.08),M('Giant Slayer',1,'boss',.12),M('Predator',0,'isolated',.15),M('First Blood',0,'full',.15),
 M('Executioner’s Instinct',1,'execute',.12),M('Cold Pursuit',0,'chilled',.085),M('Close Quarters',0,'near',.065),M('Distant Thunder',0,'far',.075),
 M('Bloodied Blade',1,'lowHp',.12),M('Steady Hand',0,'highHp',.06),M('Judicious Aim',0,'marked',.08),M('Venom Sympathy',1,'poisoned',.10),
 M('Relentless',1,'sameTarget',.10),M('Battle Rhythm',1,'combo',.15),M('Lone Warrior',1,'noPet',.11),M('Beast Bond',1,'companion',.16),
 M('Arcane Conversion',2,'highEnergy',.12),M('Desperate Ingenuity',2,'lowEnergy',.14),M('Fury Unbound',2,'fury',.13),M('Runic Followthrough',2,'afterCast',.12),
 M('Rippling Passage',2,'afterDodge',.12),M('Crowdbreaker',2,'crowded',.11),R('Stoneheart',1,'guarded',.12),R('Defiance',1,'lowHp',.12),
 R('Veteran’s Poise',2,'highHp',.09),B('Cursed Strength',3,M('',0,'always',.12),{e:{type:'stat',stat:'healPenalty',v:.12},text:'Healing from Ascension, flasks and active skills is reduced by 12%.'}),
 // 30 active event passives. Each event has a bounded effect and cooldown.
 P('Emberheart',2,'hit','burst',.48,3,'always',{every:8,radius:62,visual:'fire'}),
 P('Armor Breaker',1,'hit','vuln',.10,4,'basic',{every:3,duration:3}),
 P('Blood Frenzy',1,'kill','buffRate',.12,6,'always',{duration:4}),
 P('Momentum',0,'kill','reduceDodge',.4,3),
 P('Second Wind',1,'kill','heal',.025,7,'lowHp'),
 P('Guardian’s Resolve',0,'dodge','buffResist',.10,4,'always',{duration:2.5}),
 P('Windwalker',0,'dodge','buffSpeed',.12,4,'always',{duration:2}),
 P('Adrenaline',0,'crit','energy',5,3),
 P('Retaliation',1,'hurt','burst',.40,5,'always',{radius:60,visual:'steel',targets:2}),
 P('Frostblood',1,'hit','chill',1.8,3,'always',{chance:.18,visual:'ice'}),
 P('Echoing Strike',2,'hit','strike',.48,3,'basic',{chance:.17}),
 P('Thunderbound',2,'crit','chain',.55,3,'always',{radius:110,visual:'storm'}),
 P('Explosive Demise',3,'kill','burst',.65,5,'always',{radius:75,visual:'fire'}),
 P('Death’s Mark',1,'hit','mark',2.5,5,'full'),
 P('Soul Harvest',2,'kill','energy',9,4),
 P('Soulbound',2,'kill','buffResist',.12,6,'always',{duration:4}),
 P('Unbroken Spirit',2,'hurt','buffResist',.15,60,'lowHp',{duration:4}),
 P('Last Stand',5,'lethal','lastStand',1,120),
 P('Flow State',2,'cast','reduceBoth',.65,5),
 P('Purification',1,'hurt','invul',.28,18,'lowHp'),
 P('Renewal Draught',0,'flask','energy',12,8),
 P('Tenacious Step',0,'dodge','energy',3,3),
 P('Fortitude',1,'hurt','ward',.8,12,'lowHp'),
 P('Open Wound',2,'crit','poison',2.2,5),
 P('Storm’s Answer',3,'hurt','chain',.60,7,'always',{radius:125,visual:'storm'}),
 P('Ashen Echo',3,'cast','burst',.38,8,'always',{radius:85,visual:'arcane'}),
 P('Rite of the Lantern',3,'kill','summon',7,14,'elite'),
 P('Blood Magic',4,'cast','bloodEmpower',.15,7,'highHp',{duration:4}), // description refined below
 P('Oath of Renewal',4,'flask','reduceBoth',2,30),
 P('Sovereign Will',5,'cast','buffDmg',.18,14,'always',{duration:5}),
 P('Unbroken Flow',2,'hit','buffRate',.10,5,'basic',{every:5,duration:3}),
 P('Soulbound',3,'kill','summon',6,18,'always',{chance:.22,visual:'spectral'}),
 P('Divine Retribution',2,'hit','burst',.42,5,'afterDodge',{radius:70,targets:3,visual:'holy'}),
 B('Blood Pact',3,M('',0,'lowHp',.20),{e:{type:'stat',stat:'healPenalty',v:.12},text:'Active healing is 12% weaker.'}),
 P('Stormfire Convergence',3,'hit','chain',.55,5,'chilled',{radius:110,visual:'fire'}),
 P('Venom Frost',2,'hit','chill',1.5,4,'poisoned'),
 P('Crown of Frost',4,'crit','burst',.65,8,'chilled',{radius:94,targets:4,visual:'frost'}),
 P('Rite of Passage',2,'dodge','ward',.8,6)
 ];
 // Class-bound passive suites have 12 original choices each. Different
 // class mechanics, conditions, skills and triggers create distinct builds.
 const C={
 vanguard:[
  M('Shieldmaster',0,'guarded',.10),S('Forged Plating',0,'armor',.12),P('Hold the Line',0,'hurt','ward',.45,9),
  M('Sword Discipline',0,'basic',.065),P('Shield Bash',1,'hit','stun',.55,5,'guarded',{every:3}),P('Iron Rally',1,'cast','heal',.035,8,'q'),
  R('Bulwark of Steel',1,'guarded',.09),P('Unyielding Footing',2,'dodge','ward',1.2,9),M('Guardian’s Edge',2,'boss',.14),
  P('Bastion’s Reprisal',3,'hurt','burst',.60,6,'guarded',{radius:76,visual:'steel'}),B('Living Fortress',4,S('',0,'guard',.25),R('',0,'guarded',.13)),P('Titan’s Vow',5,'cast','buffResist',.22,14,'r',{duration:4})
 ],
 ranger:[
  S('Longbow Discipline',0,'range',.10),M('Highland Hunter',0,'far',.12),S('Quiver of Wind',0,'rate',.045),M('Hunter’s Marksmanship',0,'marked',.075),
  P('Piercing Instinct',1,'hit','chain',.35,3,'basic',{radius:85,chance:.22,visual:'arrow'}),P('Kestrel Step',1,'dodge','buffSpeed',.15,5,'always',{duration:3}),P('Fletched Focus',1,'crit','energy',6,4,'far'),
  P('Snaretip',2,'hit','chill',2.1,4,'far',{every:3,visual:'nature'}),M('Dragon Hunter',2,'boss',.14),
  P('Volley of Thorns',3,'cast','burst',.50,7,'q',{radius:94,visual:'nature'}),B('Eagle’s Patience',4,M('',0,'far',.16),S('',0,'crit',.035)),P('Starfall Archer',5,'crit','chain',.80,4,'far',{radius:150,visual:'arrow'})
 ],
 cutpurse:[
  M('Venomcraft',0,'poisoned',.09),S('Quiet Steps',0,'speed',.055),M('Dagger’s Kiss',0,'execute',.10),P('Siphoning Edge',0,'kill','energy',4,5),
  P('Crimson Shadows',1,'dodge','buffDmg',.11,4,'always',{duration:2}),P('Viper Fang',1,'crit','poison',3,4,'basic'),P('Hidden Footfall',1,'cast','reduceDodge',.6,5,'q'),
  M('Back Alley Killer',2,'isolated',.15),P('Nightblade',2,'hit','vuln',.10,5,'poisoned',{every:4,duration:4}),
  P('Venom Cascade',3,'kill','burst',.57,5,'poisoned',{radius:72,visual:'poison'}),B('Phantom’s Return',4,S('',0,'dodgeCD',.16),M('',0,'afterDodge',.16)),P('Black Lotus',5,'cast','buffRate',.20,12,'r',{duration:5})
 ],
 pyromancer:[
  S('Kindling',0,'skill',.07),M('Firestarter',0,'full',.075),S('Coalheart',0,'energy',10),M('Heatwave',0,'crowded',.08),
  P('Living Inferno',1,'hit','burst',.30,4,'basic',{every:5,radius:58,visual:'fire'}),P('Ember Siphon',1,'kill','energy',7,4),M('Blazing Orb',1,'q',.13),
  P('Cinder Step',2,'dodge','burst',.35,5,'always',{radius:65,visual:'fire'}),P('Flame Temper',2,'crit','reduceQ',.8,5),
  P('Phoenix Spark',3,'hurt','ward',1.5,25,'lowHp'),B('Furnace Lord',4,M('',0,'crowded',.16),S('',0,'skillCD',.08)),P('Solar Rupture',5,'cast','burst',.78,12,'r',{radius:110,visual:'fire',targets:4})
 ],
 monk:[
  M('Iron Fists',0,'sameTarget',.08),S('Conditioned Form',0,'armor',.09),S('Swift Hands',0,'rate',.055),S('Centered Breath',0,'energyRegen',.70),
  P('Monkey Step',1,'dodge','buffRate',.13,5,'always',{duration:2.5}),P('Leopard’s Kiss',1,'crit','strike',.32,3,'basic'),P('Breaking Palm',1,'hit','vuln',.09,5,'combo',{duration:4}),
  M('Unbroken Sequence',2,'combo',.20),P('Rooted Stance',2,'hurt','buffResist',.13,10,'near',{duration:3}),
  P('Iron Palm Shock',3,'cast','burst',.52,8,'r',{radius:76,visual:'steel'}),B('Master of Forms',4,S('',0,'trait',.14),M('',0,'afterDodge',.14)),P('Thousand Hands',5,'hit','buffRate',.20,8,'basic',{every:12,duration:4})
 ],
 templar:[
  S('Lantern Armor',0,'armor',.11),S('Holy Endurance',0,'health',.07),M('Light’s Edge',0,'marked',.08),S('Restorative Prayer',0,'regen',.28),
  P('Sacred Bulwark',1,'cast','ward',1.25,6,'q'),P('Merciful Strike',1,'hit','heal',.018,5,'lowHp',{every:4}),R('Consecrated Plate',1,'guarded',.10),
  P('Dawn Rekindled',2,'kill','heal',.035,8,'elite'),P('Beacon’s Grace',2,'cast','energy',12,7,'r'),
  P('Light’s Refuge',3,'hurt','buffResist',.19,30,'lowHp',{duration:4}),B('Sunlit Oath',4,S('',0,'guard',.24),S('',0,'healPower',.14)),P('Dawn Eternal',5,'lethal','lastStand',1,150)
 ],
 berserker:[
  M('Wrath Incarnate',0,'lowHp',.13),S('Battle Scars',0,'health',.065),M('Cleaving Might',0,'crowded',.075),S('Ravenous Edge',0,'leech',.009),
  P('Red Haze',1,'kill','buffRate',.14,6,'always',{duration:4}),P('Frenzy Feast',1,'hit','heal',.023,5,'fury',{every:5}),M('Cruel Momentum',1,'fury',.12),
  P('Reaver’s Roar',2,'cast','burst',.48,6,'q',{radius:78,visual:'blood'}),M('Blood for Blood',2,'wounded',.13),
  P('Rage Unshackled',3,'hurt','buffDmg',.17,10,'lowHp',{duration:5}),B('Crimson Tyrant',4,M('',0,'lowHp',.19),S('',0,'critPower',.16)),P('Crimson Eclipse',5,'kill','buffRate',.24,12,'elite',{duration:6})
 ],
 necromancer:[
  S('Undying Legion',0,'summonLife',.18),S('Grave Pact',0,'summonPower',.13),M('Death’s Servant',0,'poisoned',.08),S('Hollow Vessel',0,'energy',10),
  P('Bone Offering',1,'kill','summon',6,12,'always'),P('Wraith Caller',1,'cast','reduceR',.8,6,'q'),M('Grave Host',1,'companion',.13),
  P('Death’s Whisper',2,'kill','energy',10,5,'marked'),P('Rot Spreader',2,'hit','poison',2.8,5,'always',{every:4}),
  P('Soul Detonation',3,'kill','burst',.65,7,'withPet',{radius:82,visual:'void'}),B('Lord of Wraiths',4,S('',0,'summonLife',.22),S('',0,'summonPower',.18)),P('Grave Sovereign',5,'cast','summon',12,15,'q')
 ],
 frost:[
  M('Shatter',0,'chilled',.11),S('Iceblood',0,'energyRegen',.65),S('Frozen Focus',0,'skill',.065),M('Winter’s Reach',0,'far',.07),
  P('Rime Needle',1,'crit','chill',2.6,4,'always',{visual:'ice'}),P('Ice Mantle',1,'cast','ward',1.2,7,'q'),P('Hail Step',1,'dodge','buffResist',.12,5,'always',{duration:2}),
  M('Deep Freeze',2,'chilled',.13),P('Glacial Echo',2,'hit','strike',.43,4,'chilled',{chance:.20}),
  P('Hailstorm',3,'kill','burst',.54,6,'chilled',{radius:85,visual:'ice'}),B('Permafrost',4,M('',0,'chilled',.17),S('',0,'skillCD',.075)),P('Winter’s Crown',5,'cast','burst',.78,12,'q',{radius:120,visual:'ice',targets:4})
 ],
 druid:[
  S('Wild Growth',0,'regen',.30),S('Ancient Bark',0,'armor',.10),S('Spirit Grove',0,'summonLife',.17),M('Thorned Ground',0,'chilled',.08),
  P('Ancient Roots',1,'crit','stun',.55,5,'always',{visual:'nature'}),P('Sapling Ally',1,'kill','summon',5,13),P('Green Renewal',1,'cast','heal',.035,7,'q'),
  M('Pack of the Wild',2,'withPet',.10),P('Feral Bloom',2,'cast','energy',11,6,'r'),
  P('Briarburst',3,'hit','burst',.50,6,'chilled',{every:4,radius:80,visual:'nature'}),B('Heart of Elderroot',4,S('',0,'summonPower',.19),S('',0,'health',.10)),P('Worldroot Spirit',5,'cast','summon',13,15,'r')
 ],
 lancer:[
  S('Spear Reach',0,'range',.14),M('Perfect Point',0,'basic',.07),S('Marching Steel',0,'speed',.04),M('Piercing Guard',0,'elite',.08),
  P('Impalement',1,'hit','vuln',.11,5,'basic',{every:3,duration:3}),P('Lance Rebound',1,'cast','reduceDodge',.7,5,'r'),P('Steel Point',1,'crit','strike',.37,4,'basic'),
  M('Mounted Memory',2,'afterDodge',.15),M('Unerring Thrust',2,'q',.17),
  P('Linebreaker',3,'cast','burst',.59,7,'r',{radius:72,visual:'steel'}),B('Spear of Dominion',4,S('',0,'trait',.13),M('',0,'elite',.12)),P('Dragon Impaler',5,'hit','strike',.85,7,'boss',{every:5})
 ],
 gunsmith:[
  S('Runic Bore',0,'range',.085),S('Calibrated Trigger',0,'rate',.06),S('Etched Chamber',0,'energy',9),M('Shaped Charge',0,'elite',.08),
  P('Volatile Runes',1,'hit','burst',.34,5,'basic',{every:4,radius:59,visual:'rune'}),P('Glyph Refill',1,'crit','energy',8,4),M('Mine Master',1,'q',.14),
  P('Quick Chamber',2,'kill','reduceQ',.7,5),P('Runic Deflector',2,'dodge','ward',1,8),
  P('Runic Cascade',3,'cast','burst',.53,7,'r',{radius:86,visual:'rune'}),B('Arcane Gunsmith',4,S('',0,'rate',.09),S('',0,'skill',.12)),P('Singularity Cartridge',5,'crit','burst',.82,8,'always',{radius:106,visual:'rune',targets:4})
 ],
 duelist:[
  S('Silken Footwork',0,'dodgeCD',.105),M('Saber Discipline',0,'basic',.07),S('Dancer’s Grace',0,'speed',.055),M('Perfect Distance',0,'near',.075),
  P('Dance of Steel',1,'dodge','buffRate',.14,5,'always',{duration:3}),P('Riposte Rhythm',1,'crit','reduceDodge',.6,4,'basic'),M('Counterstroke',1,'afterDodge',.13),
  P('Passing Blade',2,'cast','buffSpeed',.14,6,'q',{duration:3}),P('Silver Needle',2,'hit','strike',.40,4,'sameTarget',{chance:.20}),
  P('Saber Tempest',3,'cast','burst',.53,7,'r',{radius:76,visual:'steel'}),B('Blade Ballet',4,S('',0,'dodgeCD',.14),S('',0,'critPower',.17)),P('Thousand Cuts',5,'hit','buffRate',.23,9,'afterDodge',{every:5,duration:5})
 ],
 storm:[
  S('Charged Mind',0,'energyRegen',.75),M('Storm’s Reach',0,'far',.08),S('Static Affinity',0,'crit',.025),M('Conductive Foes',0,'chilled',.09),
  P('Living Storm',1,'hit','chain',.38,4,'basic',{every:3,radius:115,visual:'storm'}),P('Static Return',1,'crit','energy',6,4),P('Shock Step',1,'dodge','burst',.32,5,'always',{radius:65,visual:'storm'}),
  M('Thunder Channel',2,'q',.16),P('Charged Vessel',2,'cast','reduceQ',.8,7,'r'),
  P('Stormfront',3,'crit','chain',.62,5,'always',{radius:140,visual:'storm'}),B('Thunder King',4,S('',0,'trait',.16),S('',0,'skill',.11)),P('Tempest Unbound',5,'cast','burst',.76,12,'r',{radius:112,visual:'storm',targets:4})
 ],
 warden:[
  S('Alpha Bond',0,'pet',.13),S('Spirit Pack',0,'summonLife',.16),M('Tracking Instinct',0,'marked',.10),S('Trailblazer',0,'speed',.045),
  P('Alpha’s Command',1,'hit','buffDmg',.10,6,'withPet',{every:5,duration:4}),P('Howling Call',1,'cast','summon',6,13,'q'),M('Hunter’s Pack',1,'companion',.16),
  P('Pack Feast',2,'kill','heal',.028,6,'withPet'),M('Feral Fury',2,'fury',.15),
  P('Spirit Hunt',3,'kill','summon',9,12,'elite'),B('Lord of the Pack',4,S('',0,'summonPower',.20),S('',0,'pet',.18)),P('Primal Alpha',5,'cast','buffRate',.22,12,'r',{duration:5})
 ],
 oracle:[
  S('Astral Vessel',0,'energy',12),M('Fated Strike',0,'marked',.095),S('Veil Harmony',0,'skill',.065),S('Resonant Mend',0,'healPower',.09),
  P('Veil Between Worlds',1,'cast','ward',1.15,7),P('Omen’s Return',1,'kill','energy',7,5,'marked'),P('Fate’s Thread',1,'crit','mark',2.7,5,'basic'),
  P('Dreamer’s Step',2,'dodge','invul',.45,8),M('Doom Foretold',2,'marked',.14),
  P('Starward',3,'cast','buffResist',.17,10,'q',{duration:4}),B('Seer of the Veil',4,S('',0,'trait',.15),S('',0,'skillCD',.08)),P('Threads of Fate',5,'cast','reduceBoth',2.2,12,'r')
 ],
 cleric:[
  S('Hallowed Prayer',0,'healPower',.12),S('Faith’s Vessel',0,'energy',10),M('Radiant Touch',0,'sanctum',.08),S('Pilgrim’s Endurance',0,'health',.06),
  P('Divine Intervention',1,'cast','ward',1.35,8,'nearFull'),P('Fount of Faith',1,'crit','faith',1,5,'basic'),P('Blessed Renewal',1,'cast','energy',9,8,'q'),
  M('Sanctified Ground',2,'sanctum',.14),P('Litany of Mercy',2,'cast','heal',.055,9,'faith'),
  P('Hallowed Ground',3,'cast','buffResist',.17,10,'r',{duration:5}),B('Saint’s Covenant',4,S('',0,'healPower',.20),S('',0,'trait',.12)),P('Lantern’s Mercy',5,'lethal','lastStand',1,150)
 ],
 paladin:[
  M('Righteous Judgment',0,'marked',.095),S('Blessed Steel',0,'armor',.10),S('Vowkeeper',0,'guard',.13),M('Holy Weapon',0,'basic',.07),
  P('Oath of the Shield',1,'cast','heal',.035,7,'q'),P('Judgment’s Reward',1,'kill','energy',7,5,'marked'),M('Justicar’s Hammer',1,'r',.13),
  R('Divine Aegis',2,'guarded',.13),P('Smite of Conviction',2,'hit','strike',.48,4,'marked',{every:4}),
  P('Radiant Verdict',3,'cast','burst',.58,8,'r',{radius:90,visual:'holy'}),B('Knight of the Dawn',4,S('',0,'trait',.14),R('',0,'guarded',.14)),P('Crown of Judgment',5,'cast','buffDmg',.21,12,'r',{duration:5})
 ],
 wraith:[
  M('Scythe of the Veil',0,'basic',.075),S('Phantom Celerity',0,'speed',.065),M('Soulrend',0,'r',.10),S('Hollow Crown',0,'energy',9),
  P('Gravewalker',1,'cast','ward',.85,8,'q'),P('Spectral Hunger',1,'kill','energy',5,5),M('Grave Passage Mastery',1,'q',.13),
  R('Ethereal Form',2,'near',.10),P('Soul Echo',2,'hit','strike',.42,5,'basic',{every:4}),
  P('Dirge of the Departed',3,'cast','burst',.65,9,'r',{radius:85,visual:'spectral'}),B('Regent of the Veil',4,S('',0,'trait',.16),S('',0,'skill',.08)),P('Deathless Monarch',5,'lethal','lastStand',1,150)
 ]
 };
 function register(p,owner=null,i=0){
  const id=(owner||'all')+'-'+String(i+1).padStart(2,'0'),effects=Array.isArray(p.e)?p.e:[p.e];
  let text=p.text;
  if(p.name==='Blood Magic')text='Casting above 80% health spends 4% maximum health (never lethal) to grant 15% damage for 4s. 7s cooldown.';
  if(p.name==='Purification')text='Taking damage below 35% health grants 0.28s invulnerability. 18s cooldown.';
  if(p.name==='Divine Intervention')text='Casting while above 84% health grants a 1.35s protective ward. 8s cooldown.';
  // Healing power is an implemented stat; fill its text for bundles.
  text=text.replace(/undefined\./g,'active-skill and Ascension healing.');
  const card=Object.freeze({id,owner,name:p.name,rarity:p.r,text,effects});catalog.push(card);byId.set(id,card);
 }
 for(let [id,base] of Object.entries({darkelf:'cutpurse',tinkerer:'gunsmith',deepdwarf:'vanguard',psion:'oracle'}))C[id]=C[base];universal.forEach((p,i)=>register(p,null,i));for(let [id,list] of Object.entries(C))list.forEach((p,i)=>register(p,id,i));
 if(universal.length!==92||Object.keys(C).length!==23||Object.values(C).some(c=>c.length!==12)||catalog.length!==368)throw Error('Invalid Ascension catalog size '+universal.length+'/'+catalog.length);
 const eligible=(id,level)=>catalog.filter(p=>(!p.owner||p.owner===id)&&tiers[p.rarity].min<=level);
 const fresh=(prestige=0)=>({prestige,seed:Math.floor(Math.random()*4294967296)>>>0,drafts:[]});
 function restore(id,raw,level=1){
  let a=fresh(Math.max(0,Math.min(9999,Math.floor(Number(raw?.prestige)||0))));
  if(Number.isInteger(raw?.seed)&&raw.seed>=0&&raw.seed<=4294967295)a.seed=raw.seed>>>0;
  const seen=new Set();for(let [i,d] of (Array.isArray(raw?.drafts)?raw.drafts.slice(0,20):[]).entries()){
   const milestone=(i+1)*5;
   if(d?.level!==milestone||milestone>level||!Array.isArray(d.offers)||d.offers.length!==3||new Set(d.offers).size!==3)break;
   if(d.offers.some(k=>{const p=byId.get(k);return !p||p.owner&&p.owner!==id||tiers[p.rarity].min>milestone||seen.has(k);}))break;
   if(d.choice!=null&&!d.offers.includes(d.choice))break;
   // A choice cannot be made ahead of an unresolved earlier draft.
   const choice=a.drafts.some(x=>!x.choice)?null:d.choice||null;
   a.drafts.push({level:milestone,offers:[...d.offers],choice});d.offers.forEach(k=>seen.add(k));
  }
  return a;
 }
 function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
 function weighted(pool,random){let groups=tiers.map((_,i)=>pool.filter(p=>p.rarity===i)),total=groups.reduce((s,g,i)=>s+(g.length?tiers[i].weight:0),0),n=random()*total;
  for(let i=0;i<groups.length;i++)if(groups[i].length&&(n-=tiers[i].weight)<0)return groups[i][Math.floor(random()*groups[i].length)];
  return pool[pool.length-1];
 }
 function ensure(id,write=true){
  const h=hero(id),level=mastery(id);let changed=false;
  if(!h.ascension){h.ascension=fresh();changed=true;}
  const a=h.ascension,seen=new Set(a.drafts.flatMap(d=>d.offers));
  for(let m=(a.drafts.length+1)*5;m<=level&&m<=100;m+=5){
   const random=rng((a.seed^Math.imul(m,0x9e3779b1))>>>0);let pool=eligible(id,m).filter(p=>!seen.has(p.id)),offers=[];
   for(let j=0;j<3;j++){
    const signature=j===0&&m%10===0?pool.filter(p=>p.owner===id):[],p=weighted(signature.length?signature:pool,random);
    if(!p)throw Error('Ascension pool exhausted for '+id+' at '+m);
    offers.push(p.id);seen.add(p.id);pool=pool.filter(x=>x.id!==p.id);
   }
   // The signature card is not always in the same position.
   for(let j=2;j>0;j--){let k=Math.floor(random()*(j+1));[offers[j],offers[k]]=[offers[k],offers[j]];}
   a.drafts.push({level:m,offers,choice:null});changed=true;
  }
  if(changed&&write)save();
  return a;
 }
 function pending(id){return ensure(id).drafts.filter(d=>!d.choice);}
 function choose(id,key){let a=ensure(id),d=a.drafts.find(x=>!x.choice);if(!d||!d.offers.includes(key))return false;d.choice=key;if(run?.hero===id)recalc();save();return true;}
 function owned(id){return (hero(id).ascension?.drafts||[]).filter(d=>d.choice).map(d=>byId.get(d.choice)).filter(Boolean);}
 const ownedCache=new WeakMap();
 function effects(id){const h=hero(id),key=h.ascension?.drafts.map(x=>x.choice||'').join('|')||'',hit=ownedCache.get(h);if(hit?.key===key)return hit.effects;const list=owned(id).flatMap(p=>p.effects.map((e,i)=>({...e,key:p.id+':'+i})));ownedCache.set(h,{key,effects:list});return list;}
 function prestige(id){
  if(run||getSavedRun()||mastery(id)<100||pending(id).length)return false;
  const h=hero(id);h.ascension=fresh((h.ascension?.prestige||0)+1);h.xp=0;h.perks=[0,0,0];delete h.masteryReceipt;if(profile.realm?.talents)delete profile.realm.talents[id];save();return true;
 }
 const statCap={damage:.32,health:.36,armor:.44,speed:.18,rate:.22,crit:.12,critPower:.38,leech:.045,energy:30,regen:1.3,energyRegen:3,skill:.30,skillCD:.18,skillCost:.24,dodgeCD:.24,dodgeCost:.28,flask:.12,pet:.34,summonPower:.36,summonLife:.48,range:.25,trait:.30,guard:.35,view:2,healPower:.28,healPenalty:.25};
 function applyStats(id,s){
  let a={};for(let e of effects(id))if(e.type==='stat')a[e.stat]=(a[e.stat]||0)+e.v;
  const v=k=>Math.min(statCap[k]??.3,a[k]||0);
  s.hp*=1+v('health');s.dmg*=1+v('damage');s.armor*=1+v('armor');s.speed*=1+v('speed');s.rate*=1-v('rate');s.crit+=v('crit');s.leech+=v('leech');s.energy+=v('energy');s.regen+=v('regen');s.skillPower+=v('skill');s.skillCD+=v('skillCD');s.range*=1+v('range');s.trait=(s.trait||0)+v('trait');s.view+=v('view');
  for(let k of ['critPower','energyRegen','skillCost','dodgeCD','dodgeCost','flask','pet','summonPower','summonLife','guard','healPower','healPenalty'])s['asc'+k[0].toUpperCase()+k.slice(1)]=v(k);
  return s;
 }
 function state(r){return r.ascState??={cool:{},counts:{},buffs:{},dodgeAt:-1e9,castAt:-1e9,lastTarget:null,streak:0};}
 function buff(r,key){const b=state(r).buffs[key];return b&&b.until>r.time?b.v:0;}
 function addBuff(r,key,v,duration){let b=state(r).buffs[key],old=b&&b.until>r.time?b.v:0;state(r).buffs[key]={v:Math.min(.25,Math.max(v,old)),until:r.time+duration};}
 const direct=s=>s==='basic'||s==='q'||s==='r';
 function condition(r,e,cond,source,extra={}){
  if(!cond||cond==='always')return true;let p=r.player,s=r.stats,z=state(r);
  switch(cond){
   case 'boss':return e?.kind==='boss';case 'elite':return !!e?.elite;case 'rare':return !!e?.rare;
   case 'isolated':case 'crowded':{if(!e)return false;let n=r.enemies.filter(q=>q!==e&&q.hp>0&&dist(e,q)<85).length;return cond==='isolated'?n===0:n>=2;}
   case 'near':return e?dist(p,e)<55:r.enemies.some(q=>q.hp>0&&dist(p,q)<55);case 'far':return !!e&&dist(p,e)>160;
   case 'full':return !!e&&(extra.beforeHp??e.hp)>=e.maxhp*.999;case 'execute':return !!e&&(extra.beforeHp??e.hp)<e.maxhp*.2;case 'wounded':return !!e&&(extra.beforeHp??e.hp)<e.maxhp*.5;
   case 'marked':return !!e&&e.mark>0;case 'poisoned':return !!e&&e.poison>0;case 'chilled':return !!e&&(e.chill>0||e.stun>0);
   case 'lowHp':return p.hp<s.hp*.35;case 'highHp':return p.hp>s.hp*.8;case 'guarded':return p.guard>0;case 'fury':return p.fury>0;
   case 'highEnergy':return p.energy>s.energy*.75;case 'lowEnergy':return p.energy<s.energy*.3;case 'noPet':return r.pet==='none'&&r.allies.length===0;case 'withPet':return r.pet!=='none'||r.allies.length>0;
   case 'basic':return source==='basic';case 'skill':return source==='q'||source==='r';case 'q':return source==='q';case 'r':return source==='r';case 'companion':return source==='pet'||source==='summon';
   case 'afterDodge':return r.time-z.dodgeAt<=2;case 'afterCast':return r.time-z.castAt<=3;case 'sameTarget':return source==='basic'&&z.streak>=3;case 'combo':return source==='basic'&&z.streak>=1&&(p.combo||0)%4===0;
   case 'faith':return extra.faith>=4;case 'sanctum':return !!r.sanctum&&dist(p,r.sanctum)<105;case 'nearFull':return (extra.hpBefore??p.hp)>s.hp*.84;
   case 'moving':return movementAngle()!==null;case 'stationary':return movementAngle()===null;
  }return false;
 }
 function beforeDamage(r,e,d,source){
  if(source==='asc-proc')return d;
  if(source==='basic'){let z=state(r);z.streak=z.lastTarget===e.id?Math.min(20,z.streak+1):1;z.lastTarget=e.id;}
  let bonus=buff(r,'damage')+(e.ascVuln>0?(e.ascVulnPower||0):0);
  for(let p of effects(r.hero))if(p.type==='damage'&&condition(r,e,p.cond,source))bonus+=p.v;
  return d*(1+Math.min(.46,bonus));
 }
 function reduceDamage(r,amount){let bonus=buff(r,'resist');for(let p of effects(r.hero))if(p.type==='resist'&&condition(r,null,p.cond,'hurt'))bonus+=p.v;return amount*(1-Math.min(.32,bonus));}
 const skillCost=(r,sk)=>Math.max(1,Math.ceil(sk[2]*(1-(r.stats.ascSkillCost||0))));
 const dodgeCost=r=>Math.max(1,Math.ceil(15*(1-(r.stats.ascDodgeCost||0))));
 const healFactor=r=>(1+(r.stats.ascHealPower||0))*(1-(r.stats.ascHealPenalty||0));
 function heal(r,amount){if(r.player.hp<=0)return;r.player.hp=Math.min(r.stats.hp,r.player.hp+amount*healFactor(r));}
 const rate=r=>1-buff(r,'rate'),speed=r=>1+buff(r,'speed');
 function visual(r,x,y,radius,color,kind='arcane'){if(r.fx.length<180)r.fx.push({type:'ring',x,y,radius,color,visual:kind,life:.42,max:.42});}
 const colors={fire:'#ff9757',storm:'#e7e49b',ice:'#a7edff',nature:'#a2d487',poison:'#9cdd7c',steel:'#efc58c',rune:'#b1dbed',holy:'#ffe5a2',void:'#bc98e5',blood:'#ef817a',arrow:'#d4c29a',arcane:'#cdb0f2'};
 function execute(r,p,ctx){
  let me=r.player,s=r.stats,e=ctx.e,v=p.v,kind=p.visual||'arcane',col=colors[kind]||colors.arcane,life=p.duration||4;
  const dmg=Math.min(s.dmg*1.6,Math.max(0,ctx.d||s.dmg)*v);
  const target=e&&e.hp>0?e:null;
  switch(p.act){
   case 'heal':heal(r,s.hp*v);break;case 'energy':me.energy=Math.min(s.energy,me.energy+v);break;case 'ward':me.guard=Math.max(me.guard,v*(1+(s.ascGuard||0)));break;case 'invul':me.invul=Math.max(me.invul,v);break;
   case 'buffDmg':addBuff(r,'damage',v,life);break;case 'buffRate':addBuff(r,'rate',v,life);break;case 'buffSpeed':addBuff(r,'speed',v,life);break;case 'buffResist':addBuff(r,'resist',v,life);break;
   case 'vuln':if(target){target.ascVuln=Math.max(target.ascVuln||0,p.duration||3);target.ascVulnPower=Math.max(target.ascVulnPower||0,v);}else return false;break;
   case 'mark':if(target)target.mark=Math.max(target.mark||0,v);else return false;break;case 'poison':if(target)target.poison=Math.max(target.poison||0,v);else return false;break;
   case 'chill':if(target)target.chill=Math.max(target.chill||0,v);else return false;break;case 'stun':if(target)target.stun=Math.max(target.stun||0,target.kind==='boss'?Math.min(.18,v):v);else return false;break;
   case 'strike':if(!target)return false;damageEnemy(target,dmg,false,false,'asc-proc');visual(r,target.x,target.y,22,col,kind);break;
   case 'burst':case 'chain':{let origin=e||me,radius=p.radius||60,list=r.enemies.filter(z=>z.hp>0&&(p.act!=='chain'||z!==e)&&dist(origin,z)<radius&&lineClear(origin,z)).sort((a,b)=>dist(origin,a)-dist(origin,b)).slice(0,p.act==='chain'?1:p.targets||3);if(!list.length)return false;for(let z of list){damageEnemy(z,dmg,false,false,'asc-proc');if(p.act==='chain'&&r.fx.length<180)r.fx.push({type:'beam',x:origin.x,y:origin.y,x2:z.x,y2:z.y,color:col,visual:kind,life:.28,max:.28});}if(p.act==='burst')visual(r,origin.x,origin.y,radius,col,kind);break;}
   case 'reduceQ':me.q=Math.max(0,me.q-v);break;case 'reduceR':me.r=Math.max(0,me.r-v);break;case 'reduceBoth':me.q=Math.max(0,me.q-v);me.r=Math.max(0,me.r-v);break;case 'reduceDodge':me.dodge=Math.max(0,me.dodge-v);break;
   case 'summon':if(r.allies.length>=3)return false;summon({x:me.x,y:me.y,life:v*(1+(s.ascSummonLife||0)),atk:0,damage:s.dmg*.35*(1+(s.ascSummonPower||0)),color:col,ascModified:true});visual(r,me.x,me.y,38,col,kind);break;
   case 'bloodEmpower':if(me.hp<=s.hp*.8)return false;me.hp=Math.max(1,me.hp-s.hp*.04);addBuff(r,'damage',v,life);break;
   case 'faith':me.faith=Math.min(6,(me.faith||0)+v);break;
   case 'lastStand':me.hp=1;me.invul=Math.max(me.invul,.55);visual(r,me.x,me.y,68,'#ffe4ab','holy');notify('Ascension · survived a lethal strike');break;
   default:return false;
  }
  return true;
 }
 function event(r,event,ctx={}){
  if(!r||run!==r||r.mode==='world'&&typeof World!=='undefined'&&World.safeAt(r.player.x,r.player.y))return false;
  let z=state(r),fired=false;
  for(let p of effects(r.hero)){if(p.type!=='proc'||p.event!==event||!condition(r,ctx.e,p.cond,ctx.source,ctx))continue;
   if(p.every){z.counts[p.key]=(z.counts[p.key]||0)+1;if(z.counts[p.key]%p.every)continue;}
   if((z.cool[p.key]||0)>r.time||p.chance&&Math.random()>=p.chance)continue;
   if(execute(r,p,ctx)){z.cool[p.key]=r.time+p.cd;fired=true;if(event==='lethal')break;}
  }return fired;
 }
 function afterHit(r,e,d,crit,source,killed,beforeHp){
  if(source==='asc-proc'||run!==r)return;
  let ctx={e,d,source,beforeHp};
  if(direct(source)){event(r,'hit',ctx);if(crit)event(r,'crit',ctx);}
  if(killed)event(r,'kill',ctx);
 }
 function adjustAllies(r){for(let a of r.allies)if(!a.ascModified){a.life*=1+(r.stats.ascSummonLife||0);a.damage=(a.damage||r.stats.dmg*.65)*(1+(r.stats.ascSummonPower||0));a.ascModified=true;}}
 function castDone(r,source,before){let p=r.player,s=r.stats;state(r).castAt=r.time;if(p.guard>before.guard)p.guard*=1+(s.ascGuard||0);if(p.hp>before.hp&&healFactor(r)!==1)p.hp=Math.min(s.hp,before.hp+(p.hp-before.hp)*healFactor(r));adjustAllies(r);event(r,'cast',{source,hpBefore:before.hp,faith:before.faith,d:s.dmg});}
 function dodgeDone(r){state(r).dodgeAt=r.time;event(r,'dodge',{d:r.stats.dmg});}
 function hitGuard(r,old){if(r.player.guard>old)r.player.guard*=1+(r.stats.ascGuard||0);adjustAllies(r);}
 return {tiers,catalog,byId,eligible,fresh,restore,ensure,pending,choose,owned,prestige,applyStats,beforeDamage,reduceDamage,afterHit,event,skillCost,dodgeCost,heal,healFactor,rate,speed,castDone,dodgeDone,hitGuard,adjustAllies,condition,effects};
})();
