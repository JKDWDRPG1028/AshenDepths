const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname);const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const elements={},storage=new Map(),noop=()=>{};
const dims={world:[880,530],minimap:[128,104]};
const eventMap={};const actionButtons=[['attack','touchAttack'],['attack','barAttack'],['skill1','barSkill'],['skill2','barSkill2'],['screenSkill','screenSkill'],['dodge','barDodge'],['potion','barPotion'],['interact','barInteract']];
function el(id){
 if(elements[id])return elements[id];
 let o=dims[id]?createCanvas(...dims[id]):{};
 Object.assign(o,{id,hidden:id==='game'||id==='modal',style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},textContent:'',innerHTML:'',querySelector:()=>el(id+'child'),getBoundingClientRect:()=>({width:dims[id]?.[0]||800,height:dims[id]?.[1]||500,left:0,top:0}),addEventListener:(k,f)=>{eventMap[id+':'+k]=f},hasPointerCapture:()=>false,setPointerCapture:noop,click:noop});
 elements[id]=o;return o;
}
const loaded=[];class Image extends NativeImage{set src(v){super.src=fs.readFileSync(path.join(root,v));loaded.push(this)}}
const document={body:el('body'),getElementById:el,querySelectorAll:(selector)=>selector==='[data-action]'?actionButtons.map(([a,id])=>{const b=el(id);b.dataset.action=a;return b;}):[],addEventListener:noop,createElement:t=>t==='canvas'?createCanvas(1,1):el('created')};
const window={devicePixelRatio:2,addEventListener:(k,f)=>{eventMap['window:'+k]=f},getSelection:()=>({removeAllRanges:noop})};
const context=vm.createContext({console,document,window,Image,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame:noop,confirm:()=>true,Math,Date,Number,Array,Set,Object,String,JSON,Error,Blob,URL,setTimeout,navigator:{},location:{protocol:'file:',hostname:''}});
for(let f of ['data.js','art-atlas.js','world-atlas.js','realm-data.js','ascension.js','spell-fx.js','game.js','art-motion.js','art-renderer.js','painted-realm.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const t=s=>vm.runInContext(s,context);
(async()=>{await Promise.all(loaded.map(i=>i.decode()));
assert(t('Art.ready()&&Art.directionalReady()&&Art.animationReady()'),'Directional atlas failed to load');
console.log('PASS all front, profile and rear atlases decoded');
const audit=createCanvas(256,256),ac=audit.getContext('2d'),crypto=require('crypto');context.auditCanvas=ac;
const keys=t('D.classes.map(c=>"hero/"+c.id).concat(Object.keys(D.enemies).map(k=>"enemy/"+k),Array.from({length:8},(_,i)=>"boss/"+i),Array.from({length:8},(_,i)=>"worldboss/"+i),Array.from({length:8},(_,i)=>"rare/"+i),["pet/fox","pet/raven","pet/wolf","pet/wisp","pet/golem"])');
for(const actor of keys){
 const hashes=[];
 for(let d=0;d<4;d++){
  let k=actor+"/"+d+"/0";ac.clearRect(0,0,256,256);assert(t('Art.blit(auditCanvas,"sprites",'+JSON.stringify(k)+',32,32,192,192)'),k+' missing');
  let pixels=ac.getImageData(0,0,256,256).data,opaque=0,clear=0;
  for(let i=3;i<pixels.length;i+=4){opaque+=pixels[i]>100;clear+=pixels[i]===0;}
  assert(opaque>700&&clear>1000,k+' bad alpha or blank');
  hashes[d]=crypto.createHash('sha256').update(Buffer.from(pixels)).digest('hex');
 }
 assert(hashes[0]!==hashes[1]&&hashes[0]!==hashes[2]&&hashes[1]!==hashes[2],actor+' lacks distinct front, side or rear');
}
console.log('PASS '+keys.length*4+' directional sprite keys; front, side and rear are distinct for every painted actor');
// Use the real in-game blitter to make a compact, four-direction verification sheet.
const preview=createCanvas(900,1045),pv=preview.getContext('2d');context.previewCanvas=pv;
pv.fillStyle='#141719';pv.fillRect(0,0,900,1045);pv.fillStyle='#e7d6b4';pv.font='bold 24px Georgia';pv.textAlign='left';pv.fillText('Ashen Depths  •  Directional artwork',26,37);
const sample=[['hero/vanguard','Vanguard'],['hero/monk','Monkey-Fist Monk'],['hero/cleric','Cleric'],['hero/paladin','Paladin'],['rare/4','Ivoryfang'],['boss/7','Void dragon']];
const dirs=[2,1,0,3],labels=['North · back','East · profile','South · ¾ front','West · profile'];pv.textAlign='center';pv.font='bold 15px Georgia';
dirs.forEach((d,i)=>{pv.fillStyle='#c9b68f';pv.fillText(labels[i],265+i*168,68);});
sample.forEach(([id,name],row)=>{let y=83+row*157;pv.fillStyle=row%2?'#1a1d20':'#202327';pv.fillRect(12,y,876,153);pv.textAlign='left';pv.font='bold 15px Georgia';pv.fillStyle='#d5c09b';pv.fillText(name,25,y+78);
 dirs.forEach((d,i)=>{let x=265+i*168;pv.fillStyle='#07090b66';pv.beginPath();pv.ellipse(x,y+131,39,6,0,0,Math.PI*2);pv.fill();t('Art.blit(previewCanvas,"sprites",'+JSON.stringify(id+"/"+d+"/0")+','+(x-74)+','+(y-3)+',148,148)');});
});
fs.writeFileSync('/tmp/ashen-direction-preview.png',preview.toBuffer('image/png'));
t('startRun("templar",0,1);update(.016);draw()');
assert(t('canvas.width>view.w&&canvas.height>view.h&&canvas.width*canvas.height<=1360000'),'HiDPI canvas budget');
console.log('PASS high-density renderer without altered logical view size');
 // Verify the real movement renderer, including sticky mouse aim left over from combat.
t('run.player.attack=0;mouse.aim=true;keys={w:true};update(.016);draw()');assert(t('Art.currentFacing()===2'),'north movement fails');
t('keys={};draw()');assert(t('Art.currentFacing()===2'),'idle loses north facing');
for(const [k,d] of [['d',1],['s',0],['a',3]]){t('keys={'+k+':true};update(.016);draw()');assert(t('Art.currentFacing() === '+d),'wrong movement facing: '+k);}
t('keys={d:true};run.player.dir=-Math.PI/2;run.player.attack=run.stats.rate;draw()');assert(t('Art.currentFacing()===2'),'attack does not face aimed north');
t('run.player.attack=0;keys={};mouse.aim=false;Art.faceAction(Math.PI,.22);draw()');assert(t('Art.currentFacing()===3'),'skill does not face aimed west');
t('keys={};Art.reset();draw()');
console.log('PASS real movement, idle facing and attack/skill direction, including stale pointer aim');
t('keys={d:true};run.player.attack=0;anim+=.04;update(.04);draw()');
assert(t('Art.currentAnimation().mode==="walk"'),'moving hero did not use walking animation');
let stride=t('Art.currentAnimation().phase');
t('anim+=.04;update(.04);draw()');assert(t('Art.currentAnimation().phase')>stride,'gait phase not distance-driven');
t('keys={};anim+=.05;draw()');assert(t('Art.currentAnimation().mode==="idle"'),'standing hero did not idle');
let idle=t('Art.currentAnimation().phase');t('anim+=.2;draw()');assert(t('Art.currentAnimation().phase')>idle,'standing idle did not advance');
t('run.player.attack=0;attack();draw()');assert(t('Art.currentAnimation().mode==="attack"'),'actual basic attack did not trigger pose');
t('anim+=.08;draw()');assert(t('Art.currentAnimation().phase')>.05,'actual basic attack did not animate');
t('keys={d:true};anim+=.035;update(.035);draw()');
assert(t('Art.currentAnimation().mode==="walk"&&Number.isFinite(Art.currentAnimation().attackPhase)'),'attack interrupts moving legs');
let movingStrikePhase=t('Art.currentAnimation().phase');
t('anim+=.035;update(.035);draw()');
assert(t('Art.currentAnimation().mode==="walk"&&Art.currentAnimation().phase')>movingStrikePhase,'moving attack gait failed to progress');
t('keys={};run.player.attack=0;anim+=.6;draw()');
assert(t('Art.currentAnimation().mode==="idle"'),'stop does not settle to breathing idle');
assert(t('Art.actorSize({},true)===60&&Art.actorSize({type:"rat",r:7},false)===36&&Art.actorSize({kind:"boss"},false)>60'),'actor scale hierarchy not applied');
console.log('PASS actual walk, idle, attack and simultaneous movement+attack, smaller proportionate actors');
t('let directionEnemy=run.enemies[0];directionEnemy.x=run.player.x+18;directionEnemy.y=run.player.y+38;directionEnemy.alert=false;directionEnemy.telegraph=0;directionEnemy.swing=0;run.seen.fill(true);draw();directionEnemy.y-=5;draw()');
assert(t('Art.currentFacing(directionEnemy.id)===2'),'north-moving enemy forced sideways');
t('directionEnemy.telegraph=.4;directionEnemy.kind="charge";directionEnemy.chargeAngle=Math.PI;draw()');assert(t('Art.currentFacing(directionEnemy.id)===3'),'charge wind-up does not face charge direction');
t('Art.passiveFacing("audit-companion",0,0);');assert(t('Art.passiveFacing("audit-companion",0,-4).dir===2'),'follower north');
console.log('PASS north-moving enemies, charge telegraph heading and follower north facing');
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
eventMap['barSkill:pointerup'](action);
t('profile.settings.screenSkills.monk="r";run.player.r=0;run.player.energy=run.stats.energy;updateHud()');
eventMap['joystick:pointerdown'](j);eventMap['touchAttack:pointerdown'](a);
let floating=evt(44,600,200);eventMap['screenSkill:pointerdown'](floating);
assert(t('run.player.r>0&&joyPointer===22&&attackPointer===11&&!$("screenSkill").hidden'));
let rc=t('run.player.r');eventMap['screenSkill:click']({...floating,detail:1});assert(t('run.player.r')===rc);
eventMap['screenSkill:pointerup'](floating);eventMap['joystick:pointerup'](j);eventMap['touchAttack:pointerup'](a);
t('profile.settings.screenSkills.monk="off";run.player.r=0;updateHud();action("screenSkill")');assert(t('$("screenSkill").hidden&&run.player.r===0'));
context.effectsCanvas=ac;ac.clearRect(0,0,256,256);
t('for(const [i,k] of Object.keys({arrow:1,steel:1,fire:1,ice:1,storm:1,holy:1,poison:1,nature:1,void:1,blood:1,rune:1,arcane:1}).entries())SpellFX.projectile(effectsCanvas,{x:36+i%4*65,y:20+Math.floor(i/4)*50,vx:300,vy:0,r:5,ally:true,visual:k},.4);SpellFX.chest(effectsCanvas,{x:50,y:185},.4);SpellFX.effect(effectsCanvas,{type:"ring",visual:"holy",x:140,y:190,radius:35,life:.3,max:.5},.4)');
assert(ac.getImageData(0,0,256,256).data.some((p,i)=>i%4===3&&p>0),'Effects render blank');
console.log('PASS remappable screen skill, cooldown, independent three-touch input, off switch');
console.log('PASS independent multi-touch IDs, capture loss, action buttons, selection and context menu suppression');

})().catch(e=>{console.error(e);process.exitCode=1})
