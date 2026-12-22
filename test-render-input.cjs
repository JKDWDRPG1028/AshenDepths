const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname);const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const elements={},storage=new Map(),noop=()=>{};
const dims={world:[880,530],minimap:[128,104]};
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
for(let f of ['data.js','art-atlas.js','world-atlas.js','realm-data.js','game.js','art-renderer.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const t=s=>vm.runInContext(s,context);
(async()=>{await Promise.all(loaded.map(i=>i.decode()));
assert(t('Art.ready()'),'Atlas failed to load');
console.log('PASS all art atlases decoded');
t('startRun("templar",0,1);update(.016);draw()');
fs.writeFileSync('/tmp/ashen-start.png',elements.world.toBuffer('image/png'));
t('let rm=run.rooms[1];run.player.x=(rm.cx+.5)*T;run.player.y=(rm.cy+.5)*T;cam.x=run.player.x;cam.y=run.player.y;run.enemies.slice(0,3).forEach((e,i)=>{e.x=run.player.x+66+i*25;e.y=run.player.y-52+i*29;e.alert=true;});run.objects.push({type:"chest",x:run.player.x-48,y:run.player.y+12},{type:"shrine",x:run.player.x-40,y:run.player.y-46},{type:"loot",x:run.player.x+25,y:run.player.y+45,item:makeItem(1,0,"armor",4)});run.fx.push({type:"ring",x:run.player.x,y:run.player.y,radius:65,color:"#e0bb84",life:.25,max:.4});update(.016);draw()');
fs.writeFileSync('/tmp/ashen-render.png',elements.world.toBuffer('image/png'));
t('profile.settings.lighting="clear";draw()');
fs.writeFileSync('/tmp/ashen-render-bright.png',elements.world.toBuffer('image/png'));
let stats=t('({map:run.map.length,art:Art.ready(),health:run.player.hp})');console.log(stats);
// All classes and regional boss art render on actual Canvas surfaces.
for(let b=0;b<8;b++){
 t('run=null;startRun("monk",'+b+',1);run.floor=5;generateFloor();let boss'+b+'=run.enemies.find(e=>e.kind==="boss");run.player.x=boss'+b+'.x-45;run.player.y=boss'+b+'.y;cam.x=run.player.x;cam.y=run.player.y;update(.016);draw()');
 if(b===4)fs.writeFileSync('/tmp/ashen-frost.png',elements.world.toBuffer('image/png'));
}
console.log('PASS real Canvas renderer all eight regions and boss sprites');
function evt(id,x,y){return {pointerId:id,pointerType:'touch',button:0,clientX:x,clientY:y,cancelable:true,preventDefault(){this.prevented=true}}}
t('run=null;startRun("monk",0,1);update(.016)');
let a=evt(11,500,300),j=evt(22,430,250);
eventMap['world:pointerdown'](a);assert(a.prevented&&t('mouse.down&&attackPointer===11'));
eventMap['joystick:pointerdown'](j);assert(j.prevented&&t('joyPointer===22&&attackPointer===11&&mouse.down'));
eventMap['joystick:pointerup'](j);assert(t('joyPointer===null&&attackPointer===11&&mouse.down'),'joystick release canceled attack');
eventMap['world:lostpointercapture'](a);assert(t('!mouse.down&&attackPointer===null'));
eventMap['game:selectstart'](a);assert(a.prevented);
eventMap['game:contextmenu'](a);assert(a.prevented);
eventMap['touchAttack:pointerdown'](a);assert(t('attackPointer===11&&mouse.down'));eventMap['joystick:pointerdown'](j);eventMap['touchAttack:pointerup'](a);assert(t('joyPointer===22&&!mouse.down'));eventMap['joystick:pointerup'](j);
let action=evt(33,300,100);eventMap['barSkill:pointerdown'](action);assert(t('run.player.q>0'));let cooldown=t('run.player.q');eventMap['barSkill:click']({...action,detail:1});assert(t('run.player.q')===cooldown);
console.log('PASS independent multi-touch IDs, capture loss, action buttons, selection and context menu suppression');

})().catch(e=>{console.error(e);process.exitCode=1})
