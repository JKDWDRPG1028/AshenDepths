const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(process.argv[2]||__dirname);const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const elements={},storage=new Map(),noop=()=>{};
const dims={world:[1100,740],minimap:[128,104],journeyMap:[720,528]};
const eventMap={};const actionButtons=[['attack','touchAttack'],['attack','barAttack'],['skill1','barSkill'],['skill2','barSkill2'],['dodge','barDodge'],['potion','barPotion'],['interact','barInteract']];
function el(id){
 if(elements[id])return elements[id];
 let o=dims[id]?createCanvas(...dims[id]):{};
 Object.assign(o,{id,hidden:id==='game'||id==='modal',style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},textContent:'',innerHTML:'',querySelector:()=>el(id+'child'),getBoundingClientRect:()=>({width:dims[id]?.[0]||800,height:dims[id]?.[1]||500,left:0,top:0}),addEventListener:(k,f)=>{eventMap[id+':'+k]=f},hasPointerCapture:()=>false,setPointerCapture:noop,click:noop});
 elements[id]=o;return o;
}
const loaded=[];class Image extends NativeImage{set src(v){super.src=fs.readFileSync(path.join(root,v));loaded.push(this)}}
const document={body:el('body'),getElementById:el,querySelectorAll:(selector)=>selector==='[data-action]'?actionButtons.map(([a,id])=>{const b=el(id);b.dataset.action=a;return b;}):[],addEventListener:noop,createElement:t=>t==='canvas'?createCanvas(1,1):el('created')};
const window={devicePixelRatio:1.5,addEventListener:(k,f)=>{eventMap['window:'+k]=f},getSelection:()=>({removeAllRanges:noop})};
const context=vm.createContext({console,document,window,Image,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:noop,confirm:()=>true,Math,Date,Number,Array,Set,Object,String,JSON,Error,Blob,URL,setTimeout,navigator:{},location:{protocol:'file:',hostname:''}});
for(let f of ['data.js','art-atlas.js','world-atlas.js','realm-data.js','ascension.js','spell-fx.js','game.js','art-motion.js','art-renderer.js','painted-realm.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const t=s=>vm.runInContext(s,context);

(async()=>{
 await Promise.all(loaded.map(i=>i.decode()));
 assert(t('Art.ready()&&RealmVisual.ready()'),'New environment atlases must decode');
 const g=t('World.build()');
 const crypto=require('crypto'),digest=a=>crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex');
 console.log('GEOMETRY',digest(Array.from(g.map)),digest(Array.from(g.terrain)),digest(Array.from(g.biome)),digest(g.npcs.map(o=>[o.id,o.x,o.y])),digest(g.objects.map(o=>[o.id,o.x,o.y])));
 if(process.argv.includes('--geometry'))return;
 const ac=createCanvas(256,256).getContext('2d');context.ac=ac;
 const groups={buildings:['cottage','inn','smithy','guildhall','bank','farm','cottage2','inn2','smithy2','guildhall2','bank2','market','tower','farm2','observatory','snowlodge','abbey','fortress'],details:['oak','birch','pine','willow','rocks','shrub','goldshrub','garden','logs','fence','well','table','crates','lantern','cart','wall','arch','pillar','ornatechest','crystals'],dungeon:['sarcophagus','altar','brazier','torch','bookshelf','weaponrack','chest','openchest','rubble','brokenpillar','stairs','pottery']};
 for(const [group,names] of Object.entries(groups))for(const key of names){ac.clearRect(0,0,256,256);assert(t('RealmVisual.painted(ac,'+JSON.stringify(group)+','+JSON.stringify(key)+',128,225,210,210)'),key+' missing');let p=ac.getImageData(0,0,256,256).data,paint=0,clear=0;for(let i=3;i<p.length;i+=4){paint+=p[i]>100;clear+=p[i]===0;}assert(paint>800&&clear>1000,key+' invalid sprite alpha');}
 console.log('PASS all 50 new painted assets blit with proper transparency');
 function capture(name){const c=elements.world,px=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let nonzero=0;for(let i=3;i<px.length;i+=4)nonzero+=px[i]===255;assert(nonzero>px.length/4*.99,'Unexpected transparent render');fs.writeFileSync('/tmp/ashen51-'+name+'.png',c.toBuffer('image/png'))}
 t('profile.world.lastTown="hearth";startRun("paladin",0,2,true);update(.016);cam.y-=56;draw()');capture('world');
 for(let b=0;b<8;b++){t('(()=>{let town=World.towns.find(x=>x.biome==='+b+'&&x.id!=="hearth")||World.towns.find(x=>x.biome==='+b+');run.player.x=(town.x+.5)*T;run.player.y=(town.y+.5)*T;run.biome=town.biome;cam.x=run.player.x;cam.y=run.player.y-42;draw()})()');capture('region-'+b)}
 for(let b=0;b<8;b++){t('run=null;startRun("paladin",'+b+',2,false);run.seen.fill(true);let room'+b+'=run.rooms.slice(1).sort((a,b)=>b.w*b.h-a.w*a.h)[0];run.player.x=(room'+b+'.cx+.5)*T;run.player.y=(room'+b+'.cy+.5)*T;cam.x=run.player.x;cam.y=run.player.y;draw()');capture('dungeon-'+b)}
 console.log('PASS eight settlements and eight dungeon themes rendered');
})().catch(e=>{console.error(e);process.exitCode=1})
