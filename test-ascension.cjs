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
expect('D.classes.length===19 && D.biomes.length===8','Content counts');
expect('Ascension.catalog.length===320&&Ascension.catalog.filter(p=>!p.owner).length===92&&D.classes.every(c=>Ascension.catalog.filter(p=>p.owner===c.id).length===12)&&new Set(Ascension.catalog.map(p=>p.id)).size===320&&Ascension.catalog.every(p=>p.text&&!p.text.includes("undefined"))','320 named passives with 92 universal and 12 per class');
expect('(()=>{for(let seed=0;seed<100;seed++)for(let c of D.classes){let h=hero(c.id);h.xp=980100;h.ascension={prestige:0,seed,drafts:[]};let a=Ascension.ensure(c.id,false);if(a.drafts.length!==20||new Set(a.drafts.flatMap(x=>x.offers)).size!==60||a.drafts.some(d=>d.offers.some(k=>!Ascension.eligible(c.id,d.level).some(p=>p.id===k))))return false;let raw=JSON.stringify(a);h.ascension=Ascension.restore(c.id,JSON.parse(raw),100);if(JSON.stringify(Ascension.ensure(c.id,false))!==raw)return false;}return true})()','1,900 complete deterministic class drafts, unique offers, rarity gates, reload stability');
test('profile=defaultProfile();hero("monk").xp=1600;Ascension.ensure("monk");showAscension("monk")');
expect('Ascension.pending("monk").length===1&&$("modalBody").innerHTML.includes("Choose permanently")','level 5 choice appears');
expect('!Ascension.choose("monk","invalid")&&Ascension.choose("monk",Ascension.pending("monk")[0].offers[1])&&Ascension.pending("monk").length===0&&Ascension.owned("monk").length===1','invalid selection rejected and only one valid choice accepted');
expect('(()=>{let h=hero("monk"),old=h.ascension.drafts[0].offers.slice();gainMastery("monk",980100);let a=Ascension.ensure("monk");return a.drafts.length===20&&a.drafts.slice(1).every(d=>d.offers.every(p=>!old.includes(p)))})()','earlier three retired for entire character');
test('for(let d of Ascension.pending("monk"))Ascension.choose("monk",d.offers[0]);hero("monk").gear.weapon=makeItem(4,0,"weapon",1);profile.gold=4321;profile.world.discovered=["lantern"];save()');
expect('Ascension.owned("monk").length===20&&Ascension.owned("ranger").length===0&&JSON.stringify(loadProfile(JSON.parse(JSON.stringify(profile))).heroes.monk.ascension)===JSON.stringify(hero("monk").ascension)','20 learned per hero, separate classes and profile round trip');
expect('Ascension.prestige("monk")&&hero("monk").xp===0&&hero("monk").gear.weapon&&hero("monk").ascension.prestige===1&&Ascension.owned("monk").length===0&&profile.gold===4321&&profile.world.discovered[0]==="lantern"','prestige resets power while preserving gear and world');
test('hero("monk").xp=0;startRun("monk",0,2);run.enemies=[];run.fx=[];run.projectiles=[];run.allies=[]');
expect('rareChestPoint(run.rooms.slice(1),()=>.002)===null&&rareChestPoint(run.rooms.slice(1),()=>.001)!==null','exact 0.2% rare-chest boundary and reachable location');
test('let point=rareChestPoint(run.rooms.slice(1),()=>0);let relic={type:"relic-chest",id:"test-relic",...point};run.objects.push(relic);let initialObjects=run.objects.length,chests=profile.stats.relicChests;openRelicChest(relic)');
expect('relic.used&&run.objects.length===initialObjects+3&&profile.stats.relicChests===chests+1&&run.objects[initialObjects].item.rarity===relicChestTier(depthFor())&&run.objects.slice(initialObjects).every(o=>D.rarities[o.item.rarity][4]<=depthFor())&&!openRelicChest(relic)','rare chest rewards obey depth gates and cannot be reopened');
expect('decodeRun(JSON.parse(encodeRun(run))).objects.find(o=>o.id==="test-relic").used','opened-chest state persists');
test('profile.settings.screenSkills.monk="r";updateHud()');
expect('screenSkill("monk")==="r"&&screenSkill("cleric")==="q"&&loadProfile(JSON.parse(JSON.stringify(profile))).settings.screenSkills.monk==="r"','per-class skill preference persists');
test('run.player.energy=run.stats.energy;run.player.r=0;action("screenSkill")');
expect('run.player.r>0&&run.fx.some(f=>f.type==="cast-glyph")','assigned skill executes with cast VFX');
test('profile.settings.screenSkills.monk="off";run.player.r=0;action("screenSkill");updateHud()');
expect('run.player.r===0&&$("screenSkill").hidden','screen skill can be disabled');
test('run=null;localStorage.removeItem(RKEY);profile=defaultProfile();let A=hero("vanguard");let stat=Ascension.catalog.find(p=>p.name==="Hardened Veteran");let base=buildStats("vanguard",{});A.ascension={seed:2,prestige:0,drafts:[{level:5,offers:[stat.id,"all-01","all-03"],choice:stat.id}]}');
expect('buildStats("vanguard",{}).hp>base.hp','selected stat passive applies actual combat stats');
test('hero("vanguard").xp=980100;let lsCard=Ascension.catalog.find(p=>p.name==="Last Stand");hero("vanguard").ascension={seed:2,prestige:0,drafts:[{level:85,offers:[lsCard.id,"all-01","all-03"],choice:lsCard.id}]};startRun("vanguard",0,2);hideModal();run.enemies=[];run.player.invul=0;run.player.hp=2;hurt(9000)');
expect('run&&run.player.hp===1&&run.player.invul>0','Last Stand actually prevents a lethal hit');
test('run.player.invul=0;hurt(9000)');
expect('run===null','Last Stand cooldown prevents immediate repeated survival');
console.log('ALL ASCENSION TESTS PASSED');
