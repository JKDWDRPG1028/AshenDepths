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


expect(`(()=>{World.build();let s=PaintedRealm.scenes()[0];return World.zoneAt(s.left+1,s.top+1)==='paint:'+s.d.id&&World.zoneAt(1,1)==='wild:0:0'&&World.zoneAt(32*T+1,1)==='wild:1:0'})()`,'painted and wilderness zone identities');
expect(`(()=>{let r={player:{x:1,y:1},path:[1],pathOrigin:1};World.syncZone(r);r.path=[2];let same=!World.syncZone(r)&&r.path[0]===2;r.player.x=32*T+1;return same&&World.syncZone(r)&&r.path===null&&r.player.x===32*T+1})()`,'boundary transition preserves coordinates and invalidates stale path once');
test('startRun("vanguard",0,2,true)');
expect(`(()=>{let c=World.camps[0],p=run.player,e=makeEnemy('rat',{x:p.x,y:p.y});e.camp=c.id;e.hp=7;let other={...e,id:'other',x:p.x+1200};run.enemies=[e,other];World.suspendCamps(run);if(run.enemies.length!==2)return false;p.x+=4000;World.suspendCamps(run);if(run.enemies.length||run.dormantCamps[c.id].length!==2)return false;save();let restored=getSavedRun();return restored.dormantCamps[c.id][0].hp===7&&restored.dormantCamps[c.id].length===2})()`,'camp groups suspend atomically and survive actual save encoding');
expect(`(()=>{let c=World.camps[0],p=PaintedRealm.arrival(World.towns.find(t=>t.id==='hearth'));run.enemies=[];run.dormantCamps={[c.id]:[{id:'test',x:p.x,y:p.y,hp:7,r:4}]};return World.restoreCamp(run,c)&&run.enemies[0].hp===7&&!World.restoreCamp(run,c)&&run.enemies.length===1})()`,'camp restore consumes snapshot once');
