// Actual Canvas rendering audit for living character animation and optional preview.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),crypto=require('crypto'),{createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const root=__dirname,loaded=[];
class Image extends NativeImage{set src(file){super.src=fs.readFileSync(path.join(root,file));loaded.push(this);}}
const sandbox=vm.createContext({Image,document:{createElement:()=>createCanvas(1,1)},anim:0,console,Math,Date,Number,Array,Set,Object,String,JSON,Error});
for(let file of ['data.js','art-atlas.js','art-motion.js','art-renderer.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox,{filename:file});
const t=s=>vm.runInContext(s,sandbox),canvas=createCanvas(256,256),ctx=canvas.getContext('2d');sandbox.out=ctx;
function draw(actor,dir,mode,phase){ctx.clearRect(0,0,256,256);assert(t('Art.blit(out,"sprites",'+JSON.stringify(actor+'/'+dir+'/0')+',32,32,192,192,'+JSON.stringify({mode,phase,priority:true})+')'));return Buffer.from(ctx.getImageData(0,0,256,256).data);}
const hash=a=>crypto.createHash('sha256').update(a).digest('hex');
function diff(a,b,y0,y1){let n=0;for(let y=y0;y<y1;y++)for(let x=0;x<256;x++){let i=(y*256+x)*4;if(Math.abs(a[i+3]-b[i+3])+Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)n++;}return n;}
(async()=>{await Promise.all(loaded.map(i=>i.decode()));assert(t('Art.animationReady()'));let classes=t('D.classes.map(c=>c.id)'),count=0;
for(let cls of classes)for(let dir=0;dir<4;dir++){
 let id='hero/'+cls,rest=draw(id,dir,'idle',.05),breath=draw(id,dir,'idle',.25),strideA=draw(id,dir,'walk',.25),strideB=draw(id,dir,'walk',.75),strike=draw(id,dir,'attack',.42),recovery=draw(id,dir,'attack',.97);
 assert(hash(rest)!==hash(breath),id+' idle frozen '+dir);assert(diff(strideA,strideB,132,224)>40,id+' legs frozen '+dir);assert(diff(strike,recovery,35,145)>80,id+' upper body frozen '+dir);assert(diff(strike,rest,35,145)>80,id+' no gesture '+dir);
 for(let pixels of [rest,breath,strideA,strideB,strike,recovery]){let n=0;for(let i=3;i<pixels.length;i+=4)n+=pixels[i]>100;assert(n>500,id+' blank pose '+dir);}
 count++;
}
console.log('PASS '+count+' class/direction combinations: visible idle, lower-body gait, upper-body attack and recovery');
for(let id of ['enemy/wolf','enemy/slime','enemy/wisp','enemy/bone','rare/3','boss/7','pet/raven','pet/fox']){
 for(let mode of ['idle','walk','attack'])assert(hash(draw(id,1,mode,.23))!==hash(draw(id,1,mode,.67)),id+' frozen '+mode);
}
console.log('PASS creature locomotion, attacks and idle: quadrupeds, humanoids, hovering and winged creatures');
let st=t('ArtMotion.stats()');assert(st.frames<=st.cap&&st.cells<=60&&st.built>300);console.log('PASS bounded animation cache',st);
if(process.env.PREVIEW){
 let dest=process.env.PREVIEW;fs.mkdirSync(dest,{recursive:true});let p=createCanvas(660,575),g=p.getContext('2d');sandbox.g=g;
 let rows=[['hero/vanguard','Vanguard'],['hero/monk','Monkey-Fist Monk'],['hero/ranger','Ranger']];
 let modes=['idle','walk','attack'];
 for(let frame=0;frame<32;frame++){
  let clock=frame/32;g.fillStyle='#15181b';g.fillRect(0,0,p.width,p.height);g.font='bold 19px Georgia';g.textAlign='center';g.fillStyle='#e7d6b4';g.fillText('ASHEN DEPTHS  ·  LIVING ANIMATION',330,28);
  for(let c=0;c<3;c++){g.font='14px Georgia';g.fillStyle='#c3b08f';g.fillText(['Idle breathing','Walking stride','Weapon / skill'][c],110+c*220,55);}
  for(let r=0;r<3;r++){let [actor,name]=rows[r],y=66+r*169;g.fillStyle=r%2?'#1b1e21':'#202327';g.fillRect(8,y,644,163);
   g.font='13px Georgia';g.fillStyle='#d8c4a2';g.fillText(name,110,y+153);g.fillText(name,330,y+153);g.fillText(name,550,y+153);
   for(let c=0;c<3;c++){let x=110+c*220;g.fillStyle='#0b0d0f';g.beginPath();g.ellipse(x,y+133,35,5,0,0,Math.PI*2);g.fill();let phase=c===0?clock:c===1?clock*2:clock*2%1,mode=modes[c];t('Art.blit(g,"sprites",'+JSON.stringify(actor+'/1/0')+','+(x-72)+','+(y+11)+',144,144,'+JSON.stringify({mode,phase,priority:true})+')');}
  }
  fs.writeFileSync(path.join(dest,'frame-'+String(frame).padStart(2,'0')+'.png'),p.toBuffer('image/png'));
 }
}
})().catch(e=>{console.error(e);process.exitCode=1});
