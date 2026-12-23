// Original pixel materials; no imported terrain or commercial game assets.
// Run with Node and @napi-rs/canvas. The 32px art matches the collision grid.
const fs=require('fs'),path=require('path'),{createCanvas}=require('@napi-rs/canvas');
const OUT=__dirname,N=32;
const PALETTES=[
 ['#9da347','#657737','#c4bf66','#d0b57e','#a6a39a','#a18a61','#598e89','#f2deb1'],
 ['#748457','#405a42','#9aab78','#aa9873','#92998a','#91734f','#497d79','#d6ce9a'],
 ['#c1a06e','#806246','#dfbc87','#d8b88b','#a39580','#b38c54','#688c87','#eacb81'],
 ['#768b86','#425a69','#9fb7ad','#b5ab9a','#8f96a8','#92887a','#4d849a','#d4d8ec'],
 ['#c8d4d0','#819ca6','#ecf3e8','#c1c5bb','#a4adb2','#a2a9a9','#598ba9','#e8f2ed'],
 ['#738d48','#405d36','#a9ad5c','#baa473','#93998a','#896e4a','#507e70','#d8d699'],
 ['#847174','#574e57','#a89388','#b0a08b','#898285','#907066','#675a75','#d3a776'],
 ['#9b86a2','#655b83','#c4aebf','#c4af9a','#a39aab','#9f8a90','#626d9d','#e6d5e7']
];
const DUNGEON=[
 ['#756e60','#bab1a0','#847b6d','#544e46','#ad9671'],
 ['#64756b','#989e83','#788476','#3c4947','#9ba36e'],
 ['#957b61','#b49a7a','#9c7d60','#604c40','#dbad78'],
 ['#6e7d8e','#a4aabe','#8292a3','#404e63','#a3b5cd'],
 ['#899caa','#b9c9d0','#8eaebf','#566c7f','#d0e0e6'],
 ['#697b5a','#a5ab8a','#839178','#415348','#b2b989'],
 ['#766b70','#9f8b88','#8f7b7c','#493e43','#c39d78'],
 ['#786f90','#aba3b9','#948ba5','#484360','#c5b6e0']
];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const color=a=>'#'+a.map(n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>color(rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*t));
const tone=(a,n)=>color(rgb(a).map(v=>v+n));
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));}
function poly(g,p,c){g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fill()}
function dot(g,x,y,c){rect(g,x,y,1,1,c)}
function tileBG(g,base,r){rect(g,0,0,32,32,base); // little coherent low-contrast wear patches, never checkerboard noise
 for(let j=0;j<14;j++){let x=Math.floor(r()*32),y=Math.floor(r()*32),w=2+~~(r()*6),h=1+~~(r()*3),c=tone(base,(r()-.5)*9);rect(g,x,y,w,h,c);if(j%3===0)rect(g,x+1,y-1,Math.max(1,w-3),1,c)}
}
function tuft(g,x,y,base,dark,light){rect(g,x,y,3,1,mix(base,dark,.45));dot(g,x,y-1,mix(base,dark,.4));dot(g,x-1,y-2,mix(base,dark,.4));dot(g,x+1,y-1,mix(base,light,.55));dot(g,x+2,y-3,mix(base,light,.7));dot(g,x+2,y-2,mix(base,light,.55));}
function flower(g,x,y,base,dark,light){dot(g,x,y+2,dark);dot(g,x,y+1,light);rect(g,x-1,y,3,1,'#f3e8c2');dot(g,x,y-1,'#f8f0d8');dot(g,x,y+1,'#e7c16f')}
function stone(g,x,y,w,h,base,r,edge,kind='slab'){
 let c=tone(base,~~(r()*14)-7),line=tone(edge,-5);
 // Pixel-shaped worn corners and shallow raised bevels, left faces sunlit, lower faces in shadow.
 rect(g,x+1,y,w-2,h,line);rect(g,x,y+1,w,h-2,line);
 rect(g,x+1,y+1,w-2,h-2,c);
 rect(g,x+2,y+1,w-4,1,tone(c,20));rect(g,x+1,y+2,1,h-4,tone(c,11));
 rect(g,x+2,y+h-2,w-4,1,tone(c,-19));rect(g,x+w-2,y+2,1,h-4,tone(c,-13));
 if(w>=11&&h>=8){rect(g,x+3,y+3,Math.max(1,~~(w*.35)),1,tone(c,8));rect(g,x+w-5,y+h-4,3,1,tone(c,-7));if(r()<.35){dot(g,x+~~(w*.45),y+~~(h*.6),tone(c,-24));dot(g,x+~~(w*.45)+1,y+~~(h*.6)+1,tone(c,-15));}}
}
function paving(g,base,r,kind='plaza',v=0,moss='#82934b'){
 const mortar=tone(base,-30);rect(g,0,0,32,32,mortar);
 if(kind==='cobble'){for(let row=-1;row<5;row++){let y=row*8;for(let x=-6+(row%2)*4;x<32;x+=8+(r()<.2?2:0))stone(g,x,y,7+~~(r()*3),8,base,r,mortar,'pebble');}}
 else {for(let row=0;row<2;row++){let y=row*16,split=(row+v)%2?10:18;stone(g,0,y,split,16,base,r,mortar);stone(g,split,y,32-split,16,base,r,mortar);}}
 if(kind==='ruins'){for(let i=0;i<4;i++){let x=~~(r()*32),y=~~(r()*32);rect(g,x,y,3,1,mix(mortar,moss,.65));dot(g,x+1,y+1,mix(base,moss,.6));}}
}
function terrain(b,k,v){
 let [grass,deep,light,road,stoneC,soil,water,accent]=PALETTES[b],r=rng(7411+b*578+k*331+v*773),c=createCanvas(N,N),g=c.getContext('2d');
 g.imageSmoothingEnabled=false;
 if([0,8,9,12].includes(k)){
  let base=k===12?mix(grass,deep,.24):k===8?mix(grass,deep,.33):grass;tileBG(g,base,r);
  for(let i=0;i<(k===12?9:5);i++)tuft(g,3+~~(r()*25),4+~~(r()*24),base,deep,light);
  if(k===9||k===0&&v===2){for(let i=0;i<(k===9?4:1);i++)flower(g,5+~~(r()*22),5+~~(r()*22),base,deep,light);}
  if(k===8){for(let i=0;i<2;i++){const x=~~(r()*22),y=~~(r()*24);poly(g,[[x,y+3],[x+2,y],[x+8,y],[x+9,y+4],[x+5,y+6],[x+1,y+5]],mix(deep,water,.65));rect(g,x+2,y+2,4,1,mix(water,light,.2));}}
 }else if(k===1||k===6){let base=k===1?road:mix(soil,road,.36);tileBG(g,base,r);for(let i=0;i<6;i++){let x=~~(r()*30),y=~~(r()*30),cc=tone(base,-15-r()*9);rect(g,x,y,1+~~(r()*3),1,cc);if(i%3===0)dot(g,x,y-1,tone(base,11));}if(k===6)for(let j=0;j<3;j++){let y=j*11+2;rect(g,~~(r()*13),y,9,1,tone(base,-5));}}
 else if(k===2){tileBG(g,water,r);for(let j=0;j<5;j++){let x=~~(r()*19),y=2+j*6;rect(g,x,y,4+~~(r()*8),1,tone(water,14));rect(g,x+2,y-1,3,1,tone(water,25));rect(g,(x+12)%25,y+2,5,1,tone(water,-10));}}
 else if(k===3){tileBG(g,mix(stoneC,deep,.27),r);for(let j=0;j<5;j++){let x=~~(r()*25)-5,y=~~(r()*24)-4,w=10+~~(r()*9),h=9+~~(r()*8),col=tone(stoneC,~~(r()*30)-11);poly(g,[[x,y+h],[x+1,y+3],[x+w*.43,y],[x+w-2,y+2],[x+w,y+h-4],[x+w-5,y+h]],tone(col,-35));poly(g,[[x+1,y+3],[x+w*.43,y],[x+w-2,y+2],[x+w*.65,y+5],[x+2,y+7]],tone(col,16));poly(g,[[x+2,y+7],[x+w*.65,y+5],[x+w,y+h-4],[x+w-5,y+h],[x+1,y+h-1]],col);rect(g,x+3,y+4,3,1,tone(col,25));}}
 else if(k===4||k===13||k===14){paving(g,k===4?mix(stoneC,road,.21):k===13?mix(stoneC,deep,.19):mix(stoneC,soil,.25),r,k===13?'ruins':k===14?'cobble':'plaza',v,grass);}
 else if(k===5){rect(g,0,0,32,32,tone(soil,-29));for(let y=0;y<32;y+=8){let base=tone(soil,~~(r()*16)-5);rect(g,0,y+1,32,6,base);rect(g,0,y+1,32,1,tone(base,23));rect(g,0,y+6,32,1,tone(base,-18));for(let j=0;j<3;j++)rect(g,~~(r()*21),y+2+~~(r()*3),4+~~(r()*7),1,tone(base,-7));dot(g,3,y+4,tone(base,-32));dot(g,28,y+4,tone(base,-32));}}
 else if(k===7){let base=mix(soil,grass,.24);tileBG(g,base,r);for(let x=2;x<32;x+=8){rect(g,x,0,2,32,tone(base,-17));for(let y=1;y<32;y+=6){rect(g,x+2,y,2,4,mix(deep,grass,.5));rect(g,x+1,y+1,1,2,light);dot(g,x+3,y,mix(light,accent,.45));}}}
 else if(k===10){let base='#6c3333';tileBG(g,base,r);for(let j=0;j<3;j++){let y=j*11+2;for(let x=0;x<32;x++){let yy=y+Math.round(Math.sin(x*.21+j)*2);rect(g,x,yy,1,3,'#a84427');dot(g,x,yy+1,'#f9ab56');}}}
 else if(k===11){let base=mix(stoneC,'#edf0e9',.56);tileBG(g,base,r);for(let j=0;j<2;j++){let x=~~(r()*27),y=~~(r()*24);poly(g,[[x,y],[x+3,y+1],[x+5,y+5],[x+2,y+7],[x-1,y+4]],mix(base,water,.28));rect(g,x,y,3,1,tone(base,14));}}
 return c;
}
function dungeon(b,kind,v){let [floor,light,base,deep,accent]=DUNGEON[b],r=rng(9192+b*987+kind*230+v*237),c=createCanvas(N,N),g=c.getContext('2d');
 if(kind===0){ // broad irregular ashlar flagstones laid across chambers
  let col=mix(floor,base,.45);
  if(b===2)col=mix(col,'#93674f',.17);if(b===4)col=mix(col,'#c7dce1',.22);
  const mortar=mix(col,deep,.65);rect(g,0,0,32,32,mortar);
  // Worn irregular old flagstones. Each row changes height and joint positions; fine texture stays subtle.
  let hh=[13,16,19,21][v%4],rows=[[0,hh],[hh,32-hh]];
  for(let j=0;j<rows.length;j++){
   let [yy,ht]=rows[j],split=[9,12,15,18,21,23][(v+j*3)%6],pieces=v%6===4&&j===0?[[0,split],[split,32-split]]:v%5===0&&j===1?[[0,32]]:[[0,split],[split,32-split]];
   for(let [xx,ww] of pieces){
    let cc=tone(col,~~(r()*20)-10);stone(g,xx,yy,ww,ht,cc,r,mortar);
    for(let k=0;k<Math.max(3,~~(ww*ht/21));k++){let sx=xx+2+~~(r()*Math.max(1,ww-4)),sy=yy+2+~~(r()*Math.max(1,ht-4));let shade=(r()-.5)*20;rect(g,sx,sy,1+~~(r()*Math.min(3,xx+ww-sx-1)),1,tone(cc,shade));}
    if((v+j)%3===1&&ww>10){let sx=xx+ww-4,sy=yy+2;rect(g,sx,sy,1,3,tone(cc,-20));rect(g,sx-2,sy+3,3,1,tone(cc,-16));dot(g,sx-2,sy+4,tone(cc,12));}
   }
  }
  if(v%5===3){for(let i=0;i<4;i++){let x=~~(r()*32),y=~~(r()*32);rect(g,x,y,3,1,mix(mortar,accent,.28));dot(g,x+1,y+1,mix(col,accent,.22));}}
  if(v%4===1){rect(g,16,5,1,6,tone(col,-16));rect(g,17,10,4,1,tone(col,-16));rect(g,20,11,1,3,tone(col,-16));}
  if(v===5||v===9){for(let j=0;j<4;j++){let x=3+~~(r()*25),y=4+~~(r()*24);dot(g,x,y,tone(col,-26));dot(g,x+1,y-1,tone(col,10));}}
 }else if(kind===1){ // thick stone top (not a flat brick carpet)
  rect(g,0,0,32,32,tone(deep,-17));
  for(let row=0;row<2;row++)for(let x=-8+(row%2)*8;x<32;x+=16)stone(g,x,row*16,16,16,base,r,deep);
  rect(g,0,0,32,2,mix(light,base,.35));rect(g,0,30,32,2,tone(deep,-12));
 }else{ // cutaway wall with coping stones above the visible vertical face
  rect(g,0,0,32,32,deep);
  for(let x=0;x<32;x+=16){stone(g,x,0,16,10,mix(light,base,.34),r,deep);rect(g,x+1,9,14,1,tone(deep,-16));}
  for(let row=0;row<3;row++)for(let x=-8+(row%2)*8;x<32;x+=16)stone(g,x,10+row*7,16,7,mix(base,deep,.22+row*.07),r,deep);
  rect(g,0,30,32,2,tone(deep,-20));rect(g,0,10,32,1,tone(deep,-12));
 }
 return c;
}
const atlas=createCanvas(16*N,30*N),a=atlas.getContext('2d');
for(let b=0;b<8;b++)for(let k=0;k<15;k++)for(let v=0;v<4;v++){let i=b*60+k*4+v;a.drawImage(terrain(b,k,v),(i%16)*N,Math.floor(i/16)*N)}
const da=createCanvas(16*N,10*N),d=da.getContext('2d');
for(let b=0;b<8;b++){for(let v=0;v<12;v++){let i=b*20+v;d.drawImage(dungeon(b,0,v),(i%16)*N,Math.floor(i/16)*N)}
for(let v=0;v<4;v++)for(let kind=1;kind<=2;kind++){let i=b*20+12+v*2+kind-1;d.drawImage(dungeon(b,kind,v),(i%16)*N,Math.floor(i/16)*N)}}
fs.writeFileSync(path.join(OUT,'realm-terrain.png'),atlas.toBuffer('image/png'));
fs.writeFileSync(path.join(OUT,'art-tiles.png'),da.toBuffer('image/png'));
console.log('Generated',atlas.width,atlas.height,da.width,da.height);
