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

// Helpers use actual game actions, not a separate Ascension simulation.
const t=test;
const reset=(id='vanguard',world=false)=>t(`run=null;localStorage.removeItem(SKEY);localStorage.removeItem(RKEY);profile=defaultProfile();paused=false;hideModal(true,true);startRun("${id}",0,2,${world})`);
reset();t('finishRun(true)');
expect('profile.stats.extracts===0&&hero("vanguard").xp===0','zero-kill exit cannot award permanent or contract credit');
reset();t('finishRun(false)');
expect('profile.stats.deaths===1&&hero("vanguard").xp===0','zero-kill abandon has no mastery reward');
reset();t('profile.stash=Array.from({length:300},()=>makeItem(1,0,"ring",0));let treasure=makeItem(23,0,"weapon",4);run.pack=[treasure];finishRun(true)');
expect('profile.stash.length===301&&profile.stash.some(i=>i.id===treasure.id)&&$("modalBody").innerHTML.includes("overflow")','overflow retains Legendary, warning shown');
expect('loadProfile(JSON.parse(localStorage.getItem(SKEY))).stash.length===301','overflow survives reload');
t('treasure.locked=true;let n=profile.stash.length;sell(treasure.id)');
expect('profile.stash.length===n','locked items cannot be sold');
reset('monk');t('run.xp=xpNeed()-1;let p=run.player,e=makeEnemy("rat",{x:p.x+12,y:p.y});e.hp=1;run.enemies=[e];damageEnemy(e,100,false);let offers=JSON.stringify(run.talentOffers)');
expect('paused&&run.levelChoices===1&&getSavedRun().kills===1&&getSavedRun().level===2&&JSON.stringify(getSavedRun().talentOffers)===offers','actual level up saves progress and exact offers');
t('run=null;resumeRun()');expect('paused&&JSON.stringify(run.talentOffers)===offers','same temporary offers after resume');
t('takeTalent(0)');expect('!paused&&run.levelChoices===0&&!run.talentOffers','temporary choice consumed once');
reset('necromancer');t('run.enemies=[];useSkill("q");let z=run.player;run.projectiles.push({x:z.x+20,y:z.y,vx:-210,vy:0,r:5,dmg:10,ally:false,life:1});run.mines.push({x:z.x,y:z.y,life:10,dmg:12});let q=run.player.q;suspendRun();resumeRun()');
expect('run.projectiles.length===1&&run.allies.length===2&&run.mines.length===1&&run.player.q===q','resume retains hostile shots, summons, mines and cooldown');
expect('(()=>{let z=run.player;for(let i=0;i<100;i++){let a={x:z.x+int(-70,70),y:z.y+int(-70,70)};placeSummon(a);if(!passable(a.x,a.y,5))return false;}return true})()','summons always relocate onto valid ground');
reset('ranger');t('run.objects=[];let w=run.player;let arrowTarget=makeEnemy("rat",{x:w.x+13.25,y:w.y});arrowTarget.hp=arrowTarget.maxhp=100;arrowTarget.r=4;arrowTarget.stun=2;run.enemies=[arrowTarget];shot(w.x,w.y,0,10,530,300,{basic:true,r:2});update(.05)');
expect('arrowTarget.hp<100','swept projectile crosses and damages target at 50 ms frame step');
reset();t('let room=run.rooms[0],bx=room.cx,by=room.cy;run.player.x=(bx-1+.5)*T;run.player.y=(by+.5)*T;run.map[by*W+bx]=0;let boss=makeEnemy("warden",{x:(bx+1+.5)*T,y:run.player.y},true);run.player.invul=0;let hp=run.player.hp;bossAttack(boss)');
expect('!lineClear(run.player,boss)&&run.player.hp===hp','boss direct damage cannot pass through solid wall');
reset();t('run.player.invul=100;for(let i=0;i<5;i++){let foe=makeEnemy("rat",{x:run.player.x+12,y:run.player.y});foe.hp=1;run.enemies=[foe];damageEnemy(foe,100,false);while(run.levelChoices)takeTalent(0);}daily()');
expect('profile.stats.kills-profile.contract.base.kills===5','five kills before opening Contracts are credited');
t('let before=hero("vanguard").xp;finishRun(true)');
expect('profile.stats.extracts===1&&hero("vanguard").xp===before+12','qualified extract still earns reward');
reset('monk',true);t('let hunts=World.quests.filter(x=>x.kind==="kill"&&x.biome===0);for(let h of hunts)profile.world.quests[h.id]={status:"active",progress:0};let camp=World.camps[0];run.player.x=(camp.x+.5)*T;run.player.y=(camp.y+.5)*T;let enemy=makeEnemy("rat",{x:run.player.x+10,y:run.player.y});enemy.camp=camp.id;enemy.worldBiome=0;enemy.hp=1;run.enemies=[enemy];damageEnemy(enemy,100,false)');
expect('hunts.reduce((v,x)=>v+profile.world.quests[x.id].progress,0)===1','one wilderness kill only counts toward local hunt');
t('let worldBoss=makeEnemy("warden",{x:run.player.x+12,y:run.player.y},true);worldBoss.worldBoss=true;worldBoss.specialId="test-world-boss";worldBoss.hp=1;run.enemies=[worldBoss];let xp=hero("monk").xp;damageEnemy(worldBoss,10000,false)');
expect('profile.stats.worldBosses===1&&hero("monk").xp===xp+88&&profile.stats.bosses===0','world bosses get distinct stats and meaningful mastery');
reset();expect('(()=>{for(let j=1;j<=8;j++){run.floor=j;generateFloor();let o=run.objective;if(run.enemies.filter(e=>e.kind==="boss").length!==1||run.needed>Math.ceil(run.floorTotal*.5))return false;if(o.mode==="sigils"&&run.objects.filter(o=>o.type==="seal").length!==3)return false;if(o.mode==="elites"&&run.enemies.filter(e=>e.objectiveElite).length!==2)return false;if(o.mode==="treasure"&&run.objects.filter(o=>o.objectiveTreasure).length!==2)return false;run.floorKills=run.needed;run.bossDead=true;if(o.goal&&floorReady())return false;o.progress=o.goal;if(!floorReady())return false;}return true})()','four objective types with mandatory reachable guardian and extra objective gates');
console.log('ALL FOUNDATION TESTS PASSED');
