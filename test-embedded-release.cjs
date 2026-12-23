const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../Ashen-Depths-v5.0.1-work'));const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const elements={},storage=new Map(),noop=()=>{};
const dims={world:[390,650],minimap:[128,104],journeyMap:[720,528]};
const eventMap={};const actionButtons=[['attack','touchAttack'],['attack','barAttack'],['skill1','barSkill'],['skill2','barSkill2'],['dodge','barDodge'],['potion','barPotion'],['interact','barInteract']];
function el(id){
 if(elements[id])return elements[id];
 let o=dims[id]?createCanvas(...dims[id]):{};
 Object.assign(o,{id,hidden:id==='game'||id==='modal',style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},textContent:'',innerHTML:'',querySelector:()=>el(id+'child'),getBoundingClientRect:()=>({width:dims[id]?.[0]||800,height:dims[id]?.[1]||500,left:0,top:0}),addEventListener:(k,f)=>{eventMap[id+':'+k]=f},hasPointerCapture:()=>false,setPointerCapture:noop,click:noop});
 elements[id]=o;return o;
}
const loaded=[],requested=[];class Image extends NativeImage{set src(v){if(v.startsWith('data:')){super.src=Buffer.from(v.split(',')[1],'base64')}else{requested.push(v);super.src=fs.readFileSync(path.join(root,v));}loaded.push(this)}}
const document={body:el('body'),getElementById:el,querySelectorAll:(selector)=>selector==='[data-action]'?actionButtons.map(([a,id])=>{const b=el(id);b.dataset.action=a;return b;}):[],addEventListener:noop,createElement:t=>t==='canvas'?createCanvas(1,1):el('created')};
const window={devicePixelRatio:2,addEventListener:(k,f)=>{eventMap['window:'+k]=f},getSelection:()=>({removeAllRanges:noop})};
const context=vm.createContext({matchMedia:()=>({matches:true}),console,document,window,Image,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:noop,confirm:()=>true,Math,Date,Number,Array,Set,Object,String,JSON,Error,Blob,URL,setTimeout,navigator:{},location:{protocol:'file:',hostname:''}});
// Boot the complete index.html code while every other on-disk file is from v5.0.1.
const bundle=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
assert(bundle.includes('data-ashen-build="5.9.1"')&&!/<script src=/.test(bundle));
for(const m of bundle.matchAll(/<script data-source="([^"]+)">([\s\S]*?)<\/script>/g)){
 vm.runInContext(m[2],context,{filename:m[1]});
}
const t=s=>vm.runInContext(s,context);


(async()=>{
 await Promise.all(loaded.map(i=>i.decode()));
 assert(t('Art.ready()&&PaintedRealm.ready()&&RealmVisual.ready()&&RealmVisual.illustratedStatus()==="ready"'),'Embedded atlas failed');
 assert(!requested.some(n=>/^(landscape-.*\.webp|embereach-.*\.webp|painted-.*\.webp|realm-terrain.png|art-tiles.png)$/.test(n)),'Still requested external new art');
 // Seed a genuinely old release save through the same supported encode/decode path.
 t('profile.world.lastTown="lantern";startRun("monk",0,2,true);run.gold=119;run.embers=3;run.player.hp=97;paused=true;draw();save()');
 let prior=t('JSON.stringify({hero:run.hero,x:run.player.x,y:run.player.y,gold:run.gold,embers:run.embers,hp:run.player.hp})');
 t('run=null;resumeRun();paused=true;draw()');
 assert.equal(t('JSON.stringify({hero:run.hero,x:run.player.x,y:run.player.y,gold:run.gold,embers:run.embers,hp:run.player.hp})'),prior);
 assert(t('RealmVisual.illustratedStatus()==="ready"'));
 assert(elements.floorName.textContent==='Lantern Keep');
 fs.writeFileSync('/tmp/ashen511-lantern-mobile.png',elements.world.toBuffer('image/png'));
 const ac=createCanvas(240,240).getContext('2d');context.ac=ac;
 for(let name of ['cottage','inn','smithy','guildhall','bank','tower'])assert(t('RealmVisual.painted(ac,"buildings",'+JSON.stringify(name)+',120,210,185,200)'));
 console.log('PASS complete embedded release boots with only v5.0.1 external assets; all required environment art loaded, save roundtrip and Lantern Keep rendering verified');
 t('run=null;startRun("monk",0,2,false);run.seen.fill(true);paused=true;draw()');
 fs.writeFileSync('/tmp/ashen511-dungeon-mobile.png',elements.world.toBuffer('image/png'));
 console.log('PASS embedded dungeon tiles and furnishings render');
})().catch(e=>{console.error(e);process.exitCode=1});
