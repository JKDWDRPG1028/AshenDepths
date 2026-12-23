const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(process.argv[2]||__dirname);const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const elements={},storage=new Map(),noop=()=>{};
const dims={world:[380,690],minimap:[128,104],journeyMap:[720,528]};
const eventMap={};const actionButtons=[['attack','touchAttack'],['attack','barAttack'],['skill1','barSkill'],['skill2','barSkill2'],['dodge','barDodge'],['potion','barPotion'],['interact','barInteract']];
function el(id){
 if(elements[id])return elements[id];
 let o=dims[id]?createCanvas(...dims[id]):{};
 Object.assign(o,{id,hidden:id==='game'||id==='modal',style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},textContent:'',innerHTML:'',querySelector:()=>el(id+'child'),getBoundingClientRect:()=>({width:dims[id]?.[0]||800,height:dims[id]?.[1]||500,left:0,top:0}),addEventListener:(k,f)=>{eventMap[id+':'+k]=f},hasPointerCapture:()=>false,setPointerCapture:noop,click:noop});
 elements[id]=o;return o;
}
const loaded=[];class Image extends NativeImage{set src(v){super.src=fs.readFileSync(path.join(root,v));loaded.push(this)}}
const document={body:el('body'),getElementById:el,querySelectorAll:(selector)=>selector==='[data-action]'?actionButtons.map(([a,id])=>{const b=el(id);b.dataset.action=a;return b;}):[],addEventListener:noop,createElement:t=>t==='canvas'?createCanvas(1,1):el('created')};
const window={devicePixelRatio:3,addEventListener:(k,f)=>{eventMap['window:'+k]=f},getSelection:()=>({removeAllRanges:noop})};
let observerCallback;class ResizeObserver{constructor(cb){observerCallback=cb;}observe(){}}
const matchMedia=()=>({matches:true});
const context=vm.createContext({console,document,window,Image,ResizeObserver,matchMedia,TextDecoder,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:noop,confirm:()=>true,Math,Date,Number,Array,Set,Object,String,JSON,Error,Blob,URL,setTimeout,navigator:{},location:{protocol:'file:',hostname:''}});
for(let f of ['data.js','art-atlas.js','world-atlas.js','realm-data.js','ascension.js','spell-fx.js','game.js','art-motion.js','art-renderer.js','painted-realm.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const t=s=>vm.runInContext(s,context);

(async()=>{await Promise.all(loaded.map(i=>i.decode()));
function check(code,label){assert(t(code),label);console.log('PASS',label);}
const alpha=()=>elements.world.getContext('2d').getImageData(4,4,1,1).data[3];
t('startRun("paladin",0,2,true);draw()');assert(alpha()===255,'initial gameplay should be opaque');
const oldDims=[elements.world.width,elements.world.height];dims.world[1]-=20;
observerCallback();
if(process.argv.includes('--baseline')){console.log('Original canvas after observer resized:',oldDims,'=>',[elements.world.width,elements.world.height],'alpha',alpha());assert(alpha()===0,'Expected transparent frame from pre-fix resize');return;}
assert.deepEqual([elements.world.width,elements.world.height],oldDims,'Observer must not reset canvas outside frame');
assert(alpha()===255,'Observer must leave previous frame intact');
t('paused=true;loop(1000)');
assert.notEqual(elements.world.height,oldDims[1],'Size change not applied at next paused frame');
assert(alpha()===255,'New size must have a rendered frame even when paused');
console.log('PASS resize callback preserves last rendered frame and paused resize repaints immediately');
for(let i=0;i<12;i++){const h=690+(i%3)*13;dims.world[1]=h;observerCallback();assert(alpha()===255);t('loop('+String(1016+i*16)+')');assert(alpha()===255);}
console.log('PASS repeated viewport height changes do not leave a cleared canvas');
t('paused=false;keys={d:true};run.player.invul=999;run.stats.hp=100000;run.player.hp=100000;');
for(let i=0;i<90;i++){t('anim+=.05;update(.05);draw()');assert(alpha()===255);}
console.log('PASS 90 actual walking frames remain opaque');
const ground=createCanvas(512,512);context.ground=ground.getContext('2d');
for(let i=0;i<36;i++){const x=(i%12+1)*512,y=(Math.floor(i/12)+11)*512;t('ground.setTransform(1,0,0,1,'+(-x)+','+(-y)+');World.ground(ground,'+x+','+y+',510,510)');assert.equal(ground.getContext('2d').getImageData(32,32,1,1).data[3],255);}
check('World.graphicsStats().chunks<=12&&World.graphicsStats().limit===12','Mobile map-chunk cache stays bounded while moving through 36 chunks');
t('let before=encodeRun(run);run.seen[1234]=true;let decoded=decodeRun(JSON.parse(encodeRun(run)))');
check('decoded.map.length===WW*WH&&decoded.map.every((v,i)=>v===run.map[i])&&decoded.seen[1234]===true','Map and exploration save round-trip preserves data and sees newly discovered tiles');
t('World.releaseGraphics()');check('World.graphicsStats().chunks===0','Graphics cache release');
eventMap['world:contextlost']({});const lastSize=elements.world.height;dims.world[1]=650;observerCallback();t('loop(4000)');assert.equal(elements.world.height,lastSize);
eventMap['world:contextrestored']({});t('loop(4016)');assert(alpha()===255);assert.notEqual(elements.world.height,lastSize);
console.log('PASS context loss/recovery schedules repaint and releases cached graphics');
console.log('ALL MOBILE FLICKER REGRESSION TESTS PASSED');
})().catch(e=>{console.error(e);process.exitCode=1});
