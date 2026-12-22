const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname);const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const elements={},storage=new Map(),noop=()=>{};
const dims={world:[880,530],minimap:[128,104],journeyMap:[720,528]};
const eventMap={};const actionButtons=[['attack','touchAttack'],['attack','barAttack'],['skill1','barSkill'],['skill2','barSkill2'],['dodge','barDodge'],['potion','barPotion'],['interact','barInteract']];
function el(id){
 if(elements[id])return elements[id];
 let o=dims[id]?createCanvas(...dims[id]):{};
 Object.assign(o,{id,hidden:id==='game'||id==='modal',style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},textContent:'',innerHTML:'',querySelector:()=>el(id+'child'),getBoundingClientRect:()=>({width:dims[id]?.[0]||800,height:dims[id]?.[1]||500,left:0,top:0}),addEventListener:(k,f)=>{eventMap[id+':'+k]=f},hasPointerCapture:()=>false,setPointerCapture:noop,click:noop});
 elements[id]=o;return o;
}
const loaded=[];class Image extends NativeImage{set src(v){super.src=fs.readFileSync(path.join(root,v));loaded.push(this)}}
const document={body:el('body'),getElementById:el,querySelectorAll:(selector)=>selector==='[data-action]'?actionButtons.map(([a,id])=>{const b=el(id);b.dataset.action=a;return b;}):[],addEventListener:noop,createElement:t=>t==='canvas'?createCanvas(1,1):el('created')};
const window={addEventListener:(k,f)=>{eventMap['window:'+k]=f},getSelection:()=>({removeAllRanges:noop})};
const context=vm.createContext({console,document,window,Image,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:noop,confirm:()=>true,Math,Date,Number,Array,Set,Object,String,JSON,Error,Blob,URL,setTimeout,navigator:{},location:{protocol:'file:',hostname:''}});
for(let f of ['data.js','art-atlas.js','world-atlas.js','realm-data.js','ascension.js','spell-fx.js','game.js','art-motion.js','art-renderer.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const t=s=>vm.runInContext(s,context);
(async()=>{await Promise.all(loaded.map(i=>i.decode()));
assert(t('Art.ready()'),'Atlas failed to load');
function check(code,label){assert(t(code),label);console.log('PASS',label);}
check('D.rarities.length===14&&D.rarities.every((v,i)=>i===0||v[3]<D.rarities[i-1][3])','14 strictly decreasing rarity weights');
check('rarityWeights(1,0).slice(3).every(n=>n===0)&&rarityWeights(180,0).every(n=>n>0)','Depth gates for rarest gear');
check('(()=>{for(let depth of [1,12,45,95,250])for(let diff=1;diff<=4;diff++)for(let source of ["normal","boss","treasure"]){let w=rarityWeights(depth,1.2,source,diff).filter(n=>n>0);if(w.some((n,i)=>i&&n>=w[i-1]))return false;}return true;})()','Eligible weights decrease even at maximum luck and difficulty');
check('D.difficulties.length===4&&D.difficulties[3].hp>D.difficulties[1].hp','Difficulty ladder');
t('startRun("vanguard",0,2,true);update(.016);draw()');
check('run.mode==="world"&&W===WW&&H===WH&&run.map.length===168960','Enter 480×352 world');
check('World.towns.length===20&&World.portals.length===8&&World.camps.length===96&&World.quests.length===60','World content counts');
t('draw()');fs.writeFileSync('/tmp/ashen-world-city.png',elements.world.toBuffer('image/png'));
testReachability();
function testReachability(){check(`(()=>{let g=World.build(),start=Math.floor(run.player.y/T)*WW+Math.floor(run.player.x/T),seen=new Set(),q=[start];for(let head=0;head<q.length;head++){let i=q[head];if(seen.has(i)||!g.map[i])continue;seen.add(i);let x=i%WW,y=Math.floor(i/WW);if(x>0)q.push(i-1);if(x<WW-1)q.push(i+1);if(y>0)q.push(i-WW);if(y<WH-1)q.push(i+WW);}return [...g.npcs,...g.objects].every(o=>seen.has(Math.floor(o.y/T)*WW+Math.floor(o.x/T)));})()`,'All NPCs, camps, landmarks and portals reachable');}
t('World.accept("lantern-hunt");hideModal();World.accept("lantern-survey");hideModal();');
check('profile.world.quests["lantern-hunt"].status==="active"','Accept local quest');
t('let l=World.landmarks[0];run.player.x=(l.x+.5)*T;run.player.y=(l.y+.5)*T;World.interact();hideModal()');
check('profile.world.landmarks.includes("landmark-0")&&profile.world.quests["lantern-survey"].progress===1','Inspect landmark and update survey quest');
t('let c=World.camps[0];run.player.x=(c.x+.5)*T;run.player.y=(c.y+.5)*T;cam.x=run.player.x;cam.y=run.player.y;World.tick(.3);update(.016);draw()');
check('run.enemies.some(e=>e.camp==="camp-0-0")&&run.enemies.length<=32','Local camp streaming');
fs.writeFileSync('/tmp/ashen-world-wilderness.png',elements.world.toBuffer('image/png'));
t('for(let j=0;j<4;j++){let es=run.enemies.filter(e=>e.camp==="camp-0-0"&&e.hp>0);for(let e of es){damageEnemy(e,e.hp*10,false);}}while(run.levelChoices)takeTalent(0);');
check('profile.world.camps["camp-0-0"]>0&&profile.world.quests["lantern-hunt"].progress>0','Camp clear and hunt progress');
t('let home=World.towns[0];run.player.x=(home.x+.5)*T;run.player.y=(home.y+.5)*T;World.claim("lantern-survey");hideModal()');
check('profile.world.quests["lantern-survey"].status==="claimed"','Turn in completed quest');
t('profile.gold=500;World.shopModal("lantern");let p=run.shopStock.lantern.items[0];World.buy("lantern",p.id);hideModal()');
check('run.pack.length>0&&run.shopStock.lantern.items.length===4','Purchase actual stocked gear');
t('run.gold+=88;let beforeBank=profile.gold;World.bank("lantern");hideModal()');
check('run.gold===0&&profile.gold>=beforeBank+88&&profile.stash.length>0','Bank valuables safely');
t('let portal=World.portals[0];run.player.x=(portal.x+.5)*T;run.player.y=(portal.y+.5)*T;let oldX=run.player.x;let oldY=run.player.y;World.descend(portal.id)');
check('run.mode==="dungeon"&&run.worldTravel&&W===DW&&run.floor===1','Enter linked dungeon');
t('World.mapModal();hideModal()');console.log('PASS expanded dungeon floor map renders');
t('run.floor=5;generateFloor();let guardian=run.enemies.find(e=>e.kind==="boss");damageEnemy(guardian,guardian.hp*10,false);while(run.levelChoices)takeTalent(0)');
check('profile.world.bosses["region-0"]===1&&run.bossDead','Regional guardian recorded');
t('World.surface()');
check('run.mode==="world"&&W===WW&&Math.abs(run.player.x-oldX)<1&&Math.abs(run.player.y-oldY)<1','Return to original portal on surface');
t('suspendRun();resumeRun();draw()');
check('run.mode==="world"&&W===WW&&getSavedRun().map.length===WW*WH','World snapshot resumes correctly');
t('World.mapModal();hideModal()');
console.log('PASS World map/journal renders without exception');
t('finishRun(true)');
check('run===null&&W===DW&&profile.world.quests["lantern-survey"].status==="claimed"','World journey ends and persistent quest remains');
t('startRun("cleric",0,2,true);let oldTown=World.towns[0];run.map=Array(240*176).fill(1);run.seen=Array(240*176).fill(false);run.seen[84*240+36]=true;run.realmVersion=3;run.player.x=(36+.5)*T;run.player.y=(84+.5)*T;run.gold=321;run.pack=[makeItem(1,0,"weapon",0)];localStorage.setItem(RKEY,JSON.stringify(run));run=null;resumeRun();');
check('W===480&&H===352&&run.gold===321&&run.pack.length===1&&World.safeAt(run.player.x,run.player.y).id==="lantern"&&run.seen[168*480+72]','Legacy surface save migrates coordinates, exploration and carried loot');
t('finishRun(true)');
console.log('ALL WORLD TESTS PASSED');
})().catch(e=>{console.error(e);process.exitCode=1})
