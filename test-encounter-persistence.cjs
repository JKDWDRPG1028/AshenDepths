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


expect(`(()=>{startRun('darkelf',0,2,true);let s=PaintedRealm.scenes().find(s=>s.t.wilderness);Object.assign(run.player,PaintedRealm.relocate(s.left+s.w/2,s.top+s.h/2));World.tick(.3);let e=run.enemies[0];if(!e)return false;e.hp=e.maxhp*.37;let hp=e.hp,id=e.id;for(let i=0;i<10;i++)World.tick(.3);if(!run.enemies.some(z=>z.id===id&&z.hp===hp))return false;let town=PaintedRealm.scenes().find(z=>!z.t.wilderness),pos={x:run.player.x,y:run.player.y};Object.assign(run.player,PaintedRealm.relocate(town.left+town.w/2,town.top+town.h/2));World.tick(.3);if(run.enemies.some(z=>z.id===id))return false;Object.assign(run.player,pos);World.tick(.3);return run.enemies.some(z=>z.id===id&&z.hp===hp)})()`,'enemy identity and health survive repeated ticks and cavern round trip');
expect(`(()=>{let s=PaintedRealm.at(run.player.x,run.player.y),e=makeEnemy(D.biomes[run.biome].monsters[0],{x:run.player.x,y:run.player.y});e.instanceId=s.d.id;e.specialId='regression-special';e.hp*=.4;let hp=e.hp;run.enemies.push(e);for(let i=0;i<10;i++)World.tick(.3);return run.enemies.some(z=>z.id===e.id&&z.hp===hp)})()`,'special enemy survives ordinary population cap');
