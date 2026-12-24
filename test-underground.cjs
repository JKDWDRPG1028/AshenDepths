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

expect('D.classes.length===23','23 classes retained and added');
for(let id of ['darkelf','tinkerer','deepdwarf','psion']){test(`run=null;profile=defaultProfile();startRun('${id}',0,2,true)`);expect('passable(run.player.x,run.player.y)&&World.safeAt(run.player.x,run.player.y)!=null','new class starts safely: '+id);}
expect('PaintedRealm.scenes().length===64','64 underground instances');
expect('PaintedRealm.gates().length===148','bidirectional gate count');
expect('PaintedRealm.gates().every(g=>passable(g.arrival.x,g.arrival.y))','all arrivals walkable');
expect('!passable(100,100)','outside caverns blocked');
let n=test('(()=>{let s=PaintedRealm.scenes().find(s=>s.t.wilderness);Object.assign(run.player,PaintedRealm.relocate(s.left+s.w/2,s.top+s.h/2));let p={x:run.player.x,y:run.player.y};World.townPortal();World.townPortal();return p.x===run.player.x&&p.y===run.player.y})()');assert(n);console.log('PASS portal exact return');
expect(`(()=>{let gates=PaintedRealm.gates();return PaintedRealm.scenes().every(s=>{let start=PaintedRealm.relocate(s.left+s.w/2,s.top+s.h/2),step=16,key=(x,y)=>x+','+y,q=[start],seen=new Set([key(start.x,start.y)]);for(let i=0;i<q.length;i++){let p=q[i];for(let [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){let x=p.x+dx,y=p.y+dy,k=key(x,y);if(!seen.has(k)&&PaintedRealm.at(x,y)===s&&passable(x,y)){seen.add(k);q.push({x,y});}}}return gates.filter(g=>g.from===s).every(g=>q.some(p=>Math.hypot(p.x-g.trigger.x,p.y-g.trigger.y)<32));})})()`,'all gate approaches reachable from cavern center');

expect("PaintedRealm.gates().filter(g=>g.from.d.id==='hearth'&&!g.secret).length===4",'starting cavern four exits');

expect(`(()=>{let gs=PaintedRealm.gates();return new Set(gs.map(g=>g.from.d.id+':'+g.trigger.x+','+g.trigger.y)).size===gs.length})()`,'no overlapping gate triggers');
expect(`PaintedRealm.scenes().every(s=>[[1280,0],[2559,768],[1280,1535],[0,768]].every(([x,y])=>{let wx=s.left+Math.max(1,Math.min(2558,x)),wy=s.top+Math.max(1,Math.min(1534,y));return PaintedRealm.openAt(wx,wy)===PaintedRealm.gates().some(g=>g.from===s&&Math.hypot(g.trigger.x-wx,g.trigger.y-wy)<40)}))`,'edge openings match actual connections');
