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
 assert(t('PaintedRealm.ready()&&RealmVisual.ready()&&Art.ready()'));
 const check=(x,label)=>{assert(t(x),label);console.log('PASS',label);};
 const cap=(name)=>{fs.writeFileSync('/tmp/ashen55-'+name+'.png',elements.world.toBuffer('image/png'))};
 t('profile.world.lastTown="hearth";startRun("paladin",0,2,true);update(.016);draw()');cap('hearth');
 check('World.safeAt(run.player.x,run.player.y).id==="hearth"&&passable(run.player.x,run.player.y)','Fresh hero spawns on painted clearing');
 t('profile.settings.zoom="scenic";resize();draw()');cap('hearth-wide');
 t('run=null;profile.world.lastTown="lantern";startRun("monk",0,2,true);update(.016);draw()');cap('lantern');
 t('profile.settings.zoom="scenic";resize();draw()');cap('lantern-wide');
 const info=t(`(()=>{let out=[];for(let s of PaintedRealm.scenes()){
  const world=(u,v)=>({x:s.left+u*s.sx,y:s.top+v*s.sy});
  let start=PaintedRealm.arrival(s.t),step=4,szx=Math.ceil(s.w/step)+5,szy=Math.ceil(s.h/step)+5,left=s.left-2*step,top=s.top-2*step,grid=new Uint8Array(szx*szy),q=[],seen=new Set(),pos=(i)=>({x:left+i%szx*step,y:top+Math.floor(i/szx)*step}),ix=(p)=>Math.round((p.y-top)/step)*szx+Math.round((p.x-left)/step);
  const startI=ix(start);q.push(startI);seen.add(startI);
  for(let k=0;k<q.length;k++){let i=q[k],x=i%szx,y=Math.floor(i/szx);for(let j of [x>0?i-1:-1,x<szx-1?i+1:-1,y>0?i-szx:-1,y<szy-1?i+szx:-1]){
   if(j<0||seen.has(j))continue;let p=pos(j);if(!passable(p.x,p.y))continue;seen.add(j);q.push(j);
  }}
  const connected=p=>{let i=ix(p);return [-1,0,1,-szx,szx,-szx-1,-szx+1,szx-1,szx+1].some(n=>seen.has(i+n));};
  let objects=World.build().npcs.filter(o=>o.town===s.t.id).map(o=>({name:o.name,passable:passable(o.x,o.y),reachable:connected(o)}));
  const pts=s.t.id==='lantern'?{bridgeWest:world(106,450),bridgeEast:world(354,477),northExit:world(780,12),eastExit:world(1520,446),southExit:world(758,1011),water:world(230,595),house:world(600,447)}:{bridgeWest:world(42,370),bridgeEast:world(221,424),northExit:world(774,12),eastExit:world(1520,532),southExit:world(749,1008),water:world(250,142),house:world(443,312)};
  let features={};for(let [name,p] of Object.entries(pts))features[name]={passable:passable(p.x,p.y),reachable:connected(p)};
  out.push({id:s.t.id,reachableSamples:seen.size,objects,features});
 }return out})()`);console.log(JSON.stringify(info,null,2));
 for(let s of info){assert(s.objects.every(o=>o.passable&&o.reachable),s.id+' service path failed');for(let [key,p] of Object.entries(s.features))if(key==='house'||key==='water')assert(!p.passable,s.id+' '+key+' should block');else assert(p.reachable,s.id+' '+key+' unreachable');}
 console.log('PASS collision matches painted roads, bridges, water, terrain exits and civic services');
 // Use the actual joystick/update movement loop to walk onto and across the bridge.
 t('let city=PaintedRealm.scenes().find(s=>s.t.id==="lantern");run.player.x=city.left+588;run.player.y=city.top+510;profile.settings.zoom="auto";resize();cam.x=run.player.x;cam.y=run.player.y;draw()');cap('lantern-bridge');
 let frames=0;
 for(const [x,y] of [[530,508],[455,495],[388,478],[356,473],[320,462],[269,450],[222,449],[174,448],[120,451],[80,455]]){
  let count=0;while(t(`Math.hypot(city.left+${x}-run.player.x,city.top+${y}-run.player.y)`)>4&&count++<70){
   t(`(()=>{let dx=city.left+${x}-run.player.x,dy=city.top+${y}-run.player.y,a=Math.hypot(dx,dy),dt=Math.min(.05,a/run.stats.speed);joy.x=dx/a;joy.y=dy/a;anim+=dt;update(dt);draw();})()`);
   if(count%2===0&&x>=120&&process.argv.includes('--frames')){let c=createCanvas(720,485);c.getContext('2d').drawImage(elements.world,0,0,720,485);fs.mkdirSync('/tmp/ashen55-walk',{recursive:true});fs.writeFileSync('/tmp/ashen55-walk/frame-'+String(frames++).padStart(4,'0')+'.png',c.toBuffer('image/png'));}
  }
  assert(count<70,'Actual movement stuck crossing bridge at '+x+','+y);
 }
 t('joy.x=joy.y=0;draw()');cap('lantern-bridge-crossed');
 check('run.player.x<city.left+86&&passable(run.player.x,run.player.y)','Actual joystick movement crosses bridge without clipping through water');
 check('(()=>{let f=viewOrigin(),p=run.player;mouse.aim=true;mouse.x=p.x-f.x+60;mouse.y=p.y-f.y;let a=aim();mouse.aim=false;return Math.abs(a)<.000001})()','Aiming uses the scenic camera offset');

 t('let oldGold=run.gold;run.gold=333;run.embers=8;run.player.x=city.left+600;run.player.y=city.top+447;run.objects.push({id:"legacy-paint-loot",type:"gold",x:run.player.x,y:run.player.y,amount:22});save();run=null;resumeRun()');
 check('run.gold===333&&run.embers===8&&passable(run.player.x,run.player.y)&&run.objects.some(o=>o.id==="legacy-paint-loot"&&passable(o.x,o.y,3))','Upgrade repairs obstructed saved coordinates and preserves carried gold and ground loot');
 t('profile.settings.zoom="auto";resize();draw()');
 console.log("ALL PAINTED ENVIRONMENT TESTS PASSED");
})().catch(e=>{console.error(e);process.exitCode=1});
