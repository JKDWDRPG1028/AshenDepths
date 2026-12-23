const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const elements={},storage=new Map(),noop=()=>{};
const ctx2d=new Proxy({measureText:s=>({width:s.length*7}),createRadialGradient:()=>({addColorStop:noop})},{get:(t,k)=>t[k]||noop});
function el(id){return elements[id]??= {id,hidden:id==='game'||id==='modal',style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},textContent:'',innerHTML:'',querySelector:()=>el(id+'child'),getContext:()=>ctx2d,getBoundingClientRect:()=>({width:800,height:500,left:0,top:0}),addEventListener:noop,hasPointerCapture:()=>false,setPointerCapture:noop,click:noop};}
const document={body:el('body'),getElementById:el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el('created')};
const window={addEventListener:noop};
const context=vm.createContext({console,document,window,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:noop,confirm:()=>true,Math,Date,Number,Array,Set,Object,String,JSON,Error,Blob,URL,setTimeout,navigator:{},location:{protocol:'file:',hostname:''}});
for(let f of ['data.js','art-atlas.js','world-atlas.js','realm-data.js','ascension.js','spell-fx.js','game.js','art-motion.js','art-renderer.js','painted-realm.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),context,{filename:f});
function test(code){return vm.runInContext(code,context)}
function expect(code,label){assert(test(code),label);console.log('PASS',label);}
expect('D.classes.length===19&&Object.keys(D.enemies).length===63&&NEW_ENEMY_IDS.every(id=>D.biomes.some(b=>b.monsters.includes(id)))','19 classes, 63 enemies, all 12 new enemies in region pools');
test('startRun("wraith",0,1);run.enemies=[];run.player.hp=50;let target=makeEnemy("gaoler",{x:run.player.x+25,y:run.player.y});target.hp=target.maxhp=9999;run.enemies=[target];for(let i=0;i<8;i++){run.player.attack=0;attack()}');
expect('run.player.souls===5&&target.hp<target.maxhp&&run.hero==="wraith"','Actual Wraith scythe attacks gather capped souls');
test('let hpBefore=run.player.hp,enemyBefore=target.hp;run.player.r=0;run.player.energy=run.stats.energy;useSkill("r")');
expect('run.player.souls===0&&run.player.hp>hpBefore&&target.hp<enemyBefore&&run.fx.some(f=>f.type==="cast-glyph"&&f.visual==="spectral")','Requiem consumes charges, damages, heals, and casts spectral effect');
test('run.enemies=[];run.player.souls=5;run.player.r=0;run.player.energy=run.stats.energy;let noTargetHP=run.player.hp;useSkill("r")');
expect('run.player.hp===noTargetHP&&run.player.souls===0','Requiem cannot heal without hitting an enemy');
test('run.player.q=0;run.player.energy=run.stats.energy;useSkill("q")');
expect('run.player.q>0&&run.player.invul>=.5&&run.fx.some(f=>f.type==="beam"&&f.visual==="spectral")','Grave Passage has a spectral trail and brief protection');
expect('(()=>{for(let i=1;i<=16;i++){run.floor=i;generateFloor();let bosses=run.enemies.filter(e=>e.kind==="boss");if(bosses.length!==1||run.bossDead||!run.bossFloor||bosses[0].minorGuardian!==(i%5!==0)||!passable(bosses[0].x,bosses[0].y))return false;}return true})()','Every generated floor has exactly one reachable guardian; major every fifth');
test('run.floor=1;generateFloor();let stair=run.objects.find(o=>o.type==="stairs");run.player.x=stair.x;run.player.y=stair.y;run.floorKills=run.needed;run.objects=[stair];interact()');
expect('run.floor===1&&!run.bossDead','Stairs are blocked even with enough kills until guardian is dead');
test('let lesser=run.enemies.find(e=>e.minorGuardian);let prevUnlock=profile.unlocked,prevMastery=hero("wraith").xp;damageEnemy(lesser,1e7,false);while(run.levelChoices)takeTalent(0)');
expect('run.bossDead&&run.minorGuardians===1&&profile.unlocked===prevUnlock&&hero("wraith").xp===prevMastery+28','Minor guardian yields 8 kill + 20 bonus XP without premature region unlock');
test('run.floor=2;generateFloor();run.enemies=run.enemies.filter(e=>e.kind!=="boss");delete run.guardianRules;run.bossFloor=false;run.bossDead=true;save();run=null;resumeRun()');
expect('run.enemies.filter(e=>e.kind==="boss").length===1&&!run.bossDead&&run.guardianRules===3','Old suspended dungeon gains one guardian without regenerating floor');
test('save();run=null;resumeRun()');
expect('run.enemies.filter(e=>e.kind==="boss").length===1','Resuming again does not duplicate guardian');
test('run.floor=1;run.stats.gold=0;run.difficulty=1;let victim=makeEnemy("rat",{x:run.player.x,y:run.player.y});victim.hp=1;run.enemies=[victim];run.objects=[];damageEnemy(victim,100,false)');
expect('run.objects.find(o=>o.type==="gold").amount>=1&&run.objects.find(o=>o.type==="gold").amount<=3&&itemValue(makeItem(1,0,"weapon",0))===3','Enemy gold reduced to 40%, gear sale price 35% (min 1)');
test('run=null;localStorage.removeItem(RKEY);profile=defaultProfile();selected=profile.selected="wraith";hero("wraith").xp=6400;hero("monk").xp=900;hero("wraith").gear.weapon=makeItem(1,0,"weapon",0);profile.realm.talents.wraith=[1,0,0,0,0,0,0,0,0];profile.gold=250;profile.world.discovered=["lantern"];let generic=makeItem(1,0,"ring",0),set=Realm.setItem("wraith","weapon",23);profile.stash=[generic,set];profile.realm.setsFound=[set.setId];Ascension.ensure("wraith");startRun("wraith",0,1);suspendRun();resetPrompt(false);$("resetPhrase").value="wrong"');
expect('!confirmReset(false)&&hero("wraith").xp===6400&&!!getSavedRun()','Wrong reset phrase has no destructive effect');
test('$("resetPhrase").value="RESET WRAITH";confirmReset(false)');
expect('mastery("wraith")===1&&hero("monk").xp===900&&profile.gold===250&&profile.world.discovered[0]==="lantern"&&profile.stash.length===1&&profile.stash[0].id===generic.id&&!Object.keys(hero("wraith").gear).length&&!getSavedRun()&&Ascension.pending("wraith").length===0','Class reset erases only chosen class progress, gear and matching suspended journey');
test('resetPrompt(true);$("resetPhrase").value="RESET ALL";confirmReset(true)');
expect('profile.gold===80&&profile.embers===0&&profile.world.discovered.length===0&&profile.stash.length===0&&mastery("monk")===1&&profile.selected==="vanguard"&&!getSavedRun()','Whole-game reset restores initial profile and deletes only game save');
console.log('ALL HOLLOW CROWN TESTS PASSED');
