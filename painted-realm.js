'use strict';
// Original, continuous painted districts. The paths and occluders use the coordinates
// of the illustration, rather than drawing a new map out of repeated tiles.
const PaintedRealm=(()=>{
 const definitions=[
 {id:'lantern',file:'painted-lantern.webp',w:1536,h:1024,tw:48,th:32,anchor:[24,16],arrival:[710,548],
  paths:[
   [35,[[780,0],[795,54],[755,120],[714,186],[704,224],[750,261],[820,310],[892,353],[938,402],[895,443],[802,482],[713,510],[603,510],[492,489],[409,478]]],
   [26,[[409,478],[354,464],[308,453],[247,449],[182,448],[115,451],[59,458],[39,404],[39,337]]],
   [40,[[713,510],[714,571],[716,625],[758,670],[821,710],[849,770],[805,821],[750,873],[728,933],[760,1023]]],
   [37,[[938,402],[975,458],[1027,505],[1110,535],[1200,556],[1320,564],[1398,542],[1456,484],[1497,452],[1536,441]]],
   [31,[[938,402],[1002,369],[1085,334],[1160,306],[1202,283],[1264,299],[1320,333],[1380,360],[1431,418],[1456,484]]],
   [36,[[849,770],[923,738],[1005,739],[1093,682],[1135,631],[1200,556]]],
   [28,[[821,710],[784,742],[726,759],[654,772],[609,755],[579,749]]],
   [25,[[892,353],[861,321],[842,285],[832,247],[818,234]]]
  ],
  yards:[
   [[430,474],[491,468],[578,477],[650,469],[756,468],[816,455],[869,439],[911,426],[938,447],[940,487],[867,491],[806,530],[741,544],[660,532],[530,535],[425,505]],
   [[1031,509],[1116,526],[1209,544],[1306,550],[1383,546],[1430,514],[1453,545],[1431,581],[1352,600],[1273,587],[1170,605],[1092,589],[1038,555]],
   [[762,661],[814,671],[852,689],[899,697],[990,698],[1039,695],[1085,660],[1107,674],[1082,720],[1036,742],[942,759],[880,757],[845,797],[812,764],[788,712]],
   [[1149,277],[1190,265],[1248,267],[1302,286],[1287,322],[1236,332],[1174,327],[1131,321]]
  ],
  blocks:[
   [[425,420],[497,421],[511,469],[433,465]],
   [[500,397],[793,365],[864,412],[829,458],[748,479],[617,481],[537,467]],
   [[758,197],[945,192],[965,246],[930,277],[828,265],[772,255]],
   [[1096,174],[1230,169],[1260,244],[1248,268],[1181,271],[1103,246]],
   [[1020,450],[1103,421],[1147,442],[1152,504],[1085,520],[1007,490]],
   [[1137,437],[1354,421],[1411,492],[1398,539],[1283,551],[1171,531]],
   [[775,583],[853,545],[1020,553],[1085,596],[1087,663],[1011,705],[917,692],[791,642]],
   [[403,677],[460,674],[478,627],[590,624],[638,681],[624,744],[551,754],[439,743]],
   [[632,684],[769,711],[764,739],[636,712]],
   [[421,752],[617,794],[621,815],[417,777]],
   [[985,685],[1092,650],[1112,680],[1087,699],[1000,736]],
   [[615,525],[646,545],[653,578],[624,609],[602,585]]
  ],
  water:[[172,0],[335,0],[361,56],[291,122],[274,198],[336,261],[317,322],[342,392],[321,441],[346,483],[285,555],[259,638],[196,674],[190,765],[269,832],[333,910],[406,1024],[231,1024],[174,935],[110,864],[73,783],[83,701],[145,645],[175,572],[168,488],[175,407],[199,333],[137,253],[158,183],[201,117]],
  bridge:[[58,435],[123,419],[217,427],[302,439],[348,459],[347,485],[311,480],[248,465],[174,463],[117,470],[57,478]],
  services:{quest:[1206,307],inn:[656,505],shop:[943,736],bank:[1244,572]},
  occluders:[
   {depth:484,poly:[[401,445],[408,349],[466,302],[498,273],[557,252],[548,226],[577,219],[584,252],[748,229],[799,293],[810,330],[856,352],[877,399],[868,435],[822,458],[760,477],[636,491],[509,480],[430,468]]},
   {depth:269,poly:[[751,208],[756,174],[794,130],[866,124],[876,91],[896,106],[894,132],[944,163],[963,214],[950,245],[929,265],[837,262],[774,252]]},
   {depth:273,poly:[[1084,228],[1097,173],[1136,133],[1160,126],[1160,88],[1170,70],[1186,70],[1194,128],[1230,144],[1254,176],[1250,253],[1225,270],[1150,270],[1103,249]]},
   {depth:548,poly:[[1001,474],[1025,403],[1088,383],[1127,392],[1158,324],[1260,316],[1306,326],[1310,305],[1339,307],[1342,346],[1383,382],[1386,459],[1423,487],[1416,521],[1399,547],[1306,555],[1163,536],[1090,521],[1024,505]]},
   {depth:705,poly:[[744,597],[777,553],[852,489],[923,483],[963,502],[969,472],[998,469],[998,504],[1035,535],[1039,579],[1084,606],[1088,674],[1040,700],[969,706],[898,688],[813,665],[775,645]]},
   {depth:754,poly:[[402,690],[424,658],[459,596],[530,594],[530,567],[552,560],[560,612],[596,629],[642,670],[635,714],[605,744],[532,752],[443,746],[403,730]]},
   {depth:615,poly:[[568,551],[577,519],[602,503],[642,505],[675,521],[691,551],[676,581],[655,597],[648,629],[634,627],[628,594],[602,582],[578,579]]},
   {depth:843,poly:[[896,844],[893,785],[916,760],[928,722],[942,690],[955,725],[969,749],[984,795],[1004,828],[990,845]]},
   {depth:656,poly:[[1095,667],[1090,613],[1100,575],[1113,562],[1122,594],[1135,617],[1140,651]]}
  ],
  falls:[{x:215,y:593,w:75,h:92}],waterGlints:[[219,63],[223,331],[182,726],[246,880],[318,955]]
 },
 {id:'hearth',file:'painted-hearth.webp',w:1536,h:1024,tw:42,th:28,anchor:[21,14],arrival:[738,516],
  paths:[
   [31,[[0,338],[50,371],[100,394],[153,409],[207,418],[272,453],[357,475],[448,475]]],
   [40,[[448,475],[536,382],[615,308],[654,254],[690,198],[735,149],[757,86],[774,0]]],
   [40,[[939,355],[1045,326],[1134,310],[1223,286],[1274,224],[1310,156],[1364,98],[1402,43],[1421,0]]],
   [42,[[1000,512],[1098,544],[1231,566],[1353,560],[1429,543],[1536,528]]],
   [43,[[767,614],[780,701],[744,790],[713,868],[727,938],[750,1024]]],
   [29,[[710,759],[644,749],[560,724],[503,715],[454,735],[416,767]]],
   [30,[[780,701],[824,739],[866,777],[920,813],[980,807],[1059,807]]]
  ],
  yards:[
   [[209,419],[276,422],[382,382],[492,357],[556,322],[616,301],[670,330],[801,351],[941,344],[1044,326],[1096,350],[1042,410],[1034,468],[1084,515],[1054,568],[1000,624],[989,695],[925,732],[846,762],[788,810],[740,863],[685,842],[637,786],[574,770],[518,737],[468,713],[444,659],[411,615],[350,551],[272,501]],
   [[514,306],[554,315],[599,342],[537,377],[497,377],[460,348]],
   [[868,313],[949,318],[1002,330],[969,366],[876,368],[835,349]],
   [[1099,528],[1174,551],[1305,549],[1417,537],[1536,508],[1536,578],[1435,600],[1320,595],[1232,601],[1134,590],[1063,567]],
   [[405,743],[461,737],[495,756],[490,807],[456,810],[409,786]],
   [[792,739],[856,737],[892,755],[907,804],[879,821],[828,802]]
  ],
  blocks:[
   [[262,287],[328,276],[349,260],[518,254],[552,304],[548,335],[451,356],[342,362],[270,337]],
   [[843,218],[1017,169],[1188,177],[1233,218],[1234,279],[1163,298],[1032,312],[960,331],[847,321]],
   [[1113,426],[1222,382],[1348,421],[1363,480],[1325,524],[1209,539],[1103,502],[1062,469]],
   [[181,686],[226,653],[350,653],[443,684],[447,744],[406,764],[310,773],[211,747]],
   [[1016,706],[1098,686],[1216,684],[1301,744],[1292,798],[1253,832],[1168,829],[1052,800],[996,765]],
   [[610,674],[641,653],[690,657],[730,684],[735,726],[705,746],[651,737],[615,715]],
   [[888,724],[913,708],[964,722],[1002,750],[990,789],[946,799],[898,767]],
   [[137,772],[370,789],[425,843],[407,880],[158,859]],
   [[1044,458],[1053,404],[1070,389],[1091,417],[1082,466]],
   [[342,398],[363,388],[384,398],[390,429],[363,437],[335,423]]
  ],
  water:[[282,0],[365,0],[377,48],[319,93],[302,134],[282,184],[236,220],[174,260],[152,303],[109,333],[132,384],[118,428],[89,477],[59,514],[0,555],[0,439],[40,405],[32,354],[70,301],[116,254],[171,200],[202,151],[205,93],[249,44]],
  bridge:[[53,348],[106,356],[155,373],[192,392],[199,427],[175,436],[140,416],[102,404],[54,385]],
  services:{quest:[932,360],inn:[506,382],shop:[1206,555],bank:[1024,802]},
  occluders:[
   {depth:363,poly:[[259,331],[269,280],[306,242],[327,213],[327,179],[347,169],[365,177],[367,200],[468,148],[511,169],[541,213],[542,274],[563,305],[554,333],[504,344],[451,361],[367,370],[296,351]]},
   {depth:332,poly:[[831,301],[843,211],[872,171],[907,137],[906,85],[920,46],[932,36],[954,78],[960,104],[1042,83],[1090,128],[1141,118],[1143,104],[1169,97],[1179,117],[1178,204],[1226,222],[1240,259],[1231,283],[1176,300],[1036,313],[966,330],[871,330]]},
   {depth:540,poly:[[1057,482],[1071,424],[1120,380],[1154,338],[1192,326],[1275,361],[1286,338],[1312,334],[1324,355],[1320,391],[1354,430],[1357,473],[1372,496],[1343,523],[1247,541],[1147,526],[1082,509]]},
   {depth:774,poly:[[166,727],[170,664],[210,623],[211,580],[220,551],[249,558],[261,596],[342,557],[378,545],[418,584],[447,636],[460,678],[459,719],[422,752],[339,773],[240,767],[189,749]]},
   {depth:835,poly:[[998,769],[1037,670],[1081,623],[1101,594],[1173,613],[1208,607],[1238,607],[1247,626],[1247,661],[1295,704],[1309,759],[1316,796],[1287,826],[1242,835],[1164,833],[1088,811],[1018,794]]},
   {depth:749,poly:[[609,719],[618,675],[624,648],[653,628],[688,637],[721,657],[721,692],[741,713],[733,732],[701,748],[653,744],[628,736]]},
   {depth:340,poly:[[684,264],[696,188],[715,136],[746,119],[775,124],[798,110],[826,135],[848,165],[846,201],[811,234],[808,291],[773,305],[765,330],[746,330],[739,291],[723,248],[705,255]]},
   {depth:608,poly:[[53,562],[64,512],[113,478],[151,474],[182,479],[217,491],[210,523],[181,543],[173,571],[154,609],[137,609],[132,574],[106,572],[77,587]]}
  ],
  falls:[{x:325,y:25,w:72,h:48},{x:253,y:147,w:70,h:59}],waterGlints:[[279,86],[207,213],[125,306],[78,468]]
 }
 ];
 const scenes=[],images={};let configured=false;
 const inPoly=(x,y,p)=>{if(!p?.length)return false;let inside=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;};
 function distSeg(x,y,a,b){let u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,y-a[1]-v*t);}
 function onPaths(d,x,y,extra=0){return d.paths.some(([r,pts])=>pts.slice(1).some((b,i)=>distSeg(x,y,pts[i],b)<=r+extra));}
 function open(s,x,y){let d=s.d;if(inPoly(x,y,d.bridge))return true;if(d.blocks.some(p=>inPoly(x,y,p)))return false;return onPaths(d,x,y)||d.yards.some(p=>inPoly(x,y,p));}
 function config(towns){if(configured)return;configured=true;for(let d of definitions){let t=towns.find(o=>o.id===d.id);if(!t)continue;let left=(t.x-d.anchor[0])*T,top=(t.y-d.anchor[1])*T,w=d.tw*T,h=d.th*T,sx=w/d.w,sy=h/d.h;let s={d,t,left,top,w,h,sx,sy};s.patches=d.occluders.map((o,i)=>{let xs=o.poly.map(p=>p[0]),ys=o.poly.map(p=>p[1]);return {paintedPatch:true,scene:s,patch:o,id:'paint-'+d.id+'-'+i,x:left+(Math.min(...xs)+Math.max(...xs))*.5*sx,y:top+o.depth*sy,depth:top+o.depth*sy,size:Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))*Math.max(sx,sy),bounds:[left+Math.min(...xs)*sx,top+Math.min(...ys)*sy,left+Math.max(...xs)*sx,top+Math.max(...ys)*sy]};});scenes.push(s);}}
 function image(s){let im=images[s.d.id];if(!im&&typeof Image!=='undefined'){im=new Image();im.src=(typeof ASHEN_EMBEDDED_ART!=='undefined'&&ASHEN_EMBEDDED_ART[s.d.file])||s.d.file;images[s.d.id]=im;}return im;}
 function preload(){if(typeof Image!=='undefined')for(let d of definitions)if(!images[d.id]){let im=new Image();im.src=(typeof ASHEN_EMBEDDED_ART!=='undefined'&&ASHEN_EMBEDDED_ART[d.file])||d.file;images[d.id]=im;}}
 preload();
 function ready(){return definitions.every(d=>images[d.id]?.complete&&images[d.id].naturalWidth>0);}
 function status(){return ready()?'ready':definitions.some(d=>images[d.id]?.complete&&!images[d.id].naturalWidth)?'error':'loading';}
 function at(x,y){return scenes.find(s=>x>=s.left&&y>=s.top&&x<s.left+s.w&&y<s.top+s.h)||null;}
 function xy(s,x,y){return [(x-s.left)/s.sx,(y-s.top)/s.sy];}
 function openAt(x,y){let s=at(x,y);if(!s)return null;let [u,v]=xy(s,x,y);return open(s,u,v);}
 function townAt(x,y){let s=at(x,y);return s&&openAt(x,y)?s.t:null;}
 function keepScenery(o){let s=at(o.x,o.y);if(!s)return true;return false;}
 function overlap(s,x,y,w,h){return x<s.left+s.w&&x+w>s.left&&y<s.top+s.h&&y+h>s.top;}
 function covers(x,y,w,h){return scenes.some(s=>{let im=image(s),m=155*Math.max(s.sx,s.sy);return im?.complete&&im.naturalWidth&&x>=s.left+m&&y>=s.top+m&&x+w<=s.left+s.w-m&&y+h<=s.top+s.h-m;});}
 function patches(x,y,w,h){return scenes.filter(s=>overlap(s,x,y,w,h)&&image(s)?.complete&&image(s).naturalWidth).flatMap(s=>s.patches.filter(o=>{let [a,b,c,d]=o.bounds;return a<x+w&&c>x&&b<y+h&&d>y;}));}
 function nearest(s,x,y){let best=null,score=Infinity;for(let j=Math.floor(s.top/T);j<Math.ceil((s.top+s.h)/T);j++)for(let i=Math.floor(s.left/T);i<Math.ceil((s.left+s.w)/T);i++){let a=(i+.5)*T,b=(j+.5)*T;if(![[-8,-8],[8,-8],[-8,8],[8,8]].every(([dx,dy])=>openAt(a+dx,b+dy)))continue;let z=Math.hypot(a-x,b-y);if(z<score){score=z;best={x:a,y:b};}}return best;}
 function arrival(t){let s=scenes.find(s=>s.t.id===t.id);if(!s||!s.d.arrival)return null;let [u,v]=s.d.arrival;return nearest(s,s.left+u*s.sx,s.top+v*s.sy);}
 function relocate(x,y){let s=at(x,y);return s?nearest(s,x,y):null;}
 function apply(g,towns,connect){config(towns);const {map,terrain,biome,scenery,buildings,npcs,objects}=g;
  for(let s of scenes){let d=s.d,x0=s.left/T,y0=s.top/T;
   // The older surface map is retained outside the hand-painted area. Each visible
   // road, river and bridge uses the geometry of that area for collision and minimap.
   for(let y=y0;y<y0+d.th;y++)for(let x=x0;x<x0+d.tw;x++){let u=((x+.5)*T-s.left)/s.sx,v=((y+.5)*T-s.top)/s.sy,i=y*WW+x,walk=open(s,u,v);map[i]=walk?1:0;terrain[i]=inPoly(u,v,d.bridge)?5:walk?1:inPoly(u,v,d.water)?2:12;biome[i]=s.t.biome;}
   // Keep the exterior connected at every edge where the real painted trail leaves the art.
   const edge=[];
   for(let y=y0;y<y0+d.th;y++)for(let x=x0;x<x0+d.tw;x++){if(x!==x0&&x!==x0+d.tw-1&&y!==y0&&y!==y0+d.th-1)continue;if(!map[y*WW+x])continue;let ox=x===x0?-1:x===x0+d.tw-1?1:0,oy=y===y0?-1:y===y0+d.th-1?1:0;edge.push({x,y,ox,oy});}
   for(let e of edge){for(let k=1;k<=4;k++){let x=e.x+e.ox*k,y=e.y+e.oy*k,i=y*WW+x;if(at((x+.5)*T,(y+.5)*T))continue;map[i]=1;terrain[i]=terrain[i]===2?5:1;}}
   // All service NPCs keep their original identities and functions, but stand on
   // appropriate walkable forecourts in the painting.
   for(let o of npcs)if(o.town===s.t.id){let p=d.services[o.role];if(!p)continue;let dest=nearest(s,s.left+p[0]*s.sx,s.top+p[1]*s.sy);if(dest)Object.assign(o,dest);}
   for(let o of objects){if(at(o.x,o.y)!==s||openAt(o.x,o.y))continue;let p=nearest(s,o.x,o.y);if(p){Object.assign(o,p);if(o.tx!=null){o.tx=Math.floor(p.x/T);o.ty=Math.floor(p.y/T);}}}
  }
  // Remove only the legacy scenery the scene replaced; preserve distant terrain.
  for(let list of [scenery,buildings])for(let i=list.length-1;i>=0;i--)if(!keepScenery(list[i]))list.splice(i,1);
 }
 // Inside the painting the camera stays within the original artwork, instead of
 // exposing the border of a square map. Near field exits it eases back to normal tracking.
 function frame(x,y,w,h,p){let s=at(p.x,p.y);if(!s||w>s.w||h>s.h)return {x,y};let edge=Math.min(p.x-s.left,p.y-s.top,s.left+s.w-p.x,s.top+s.h-p.y),t=Math.max(0,Math.min(1,edge/140));t=t*t*(3-2*t);return {x:Math.round(x+(Math.max(s.left,Math.min(s.left+s.w-w,x))-x)*t),y:Math.round(y+(Math.max(s.top,Math.min(s.top+s.h-h,y))-y)*t)};}
 // A low-memory transition surface, created only when an old/new boundary is on
 // screen. Use a noisy feather (not a visibly rectangular cut) along the edge.
 let transition=null;
 function feather(s,im){if(transition?.id===s.d.id)return transition.canvas;if(transition){transition.canvas.width=1;transition.canvas.height=1;}let can=document.createElement('canvas');can.width=im.naturalWidth;can.height=im.naturalHeight;let ctx=can.getContext('2d');ctx.drawImage(im,0,0);let mask=document.createElement("canvas");mask.width=Math.ceil(can.width/4);mask.height=Math.ceil(can.height/4);let mc=mask.getContext("2d"),p=mc.createImageData(mask.width,mask.height);for(let y=0;y<mask.height;y++)for(let x=0;x<mask.width;x++){let a=x*4,b=y*4,e=Math.min(a,b,can.width-4-a,can.height-4-b),noise=15*Math.sin(a*.023+b*.018)+12*Math.sin(a*.061-b*.034);let t=Math.max(0,Math.min(1,(e+noise-12)/110));p.data[(y*mask.width+x)*4+3]=Math.round(255*t*t*(3-2*t));}mc.putImageData(p,0,0);ctx.globalCompositeOperation="destination-in";ctx.imageSmoothingEnabled=true;ctx.drawImage(mask,0,0,can.width,can.height);ctx.globalCompositeOperation="source-over";mask.width=1;mask.height=1;transition={id:s.d.id,canvas:can};return can;}
 function paint(c,x,y,w,h){for(let s of scenes){if(!overlap(s,x,y,w,h))continue;let im=image(s);if(!im?.complete||!im.naturalWidth)continue;let contained=x>=s.left&&y>=s.top&&x+w<=s.left+s.w&&y+h<=s.top+s.h;s.feathered=!contained;c.save();c.imageSmoothingEnabled=true;c.drawImage(contained?im:feather(s,im),s.left,s.top,s.w,s.h);c.restore();water(c,s);}}

 function polygon(c,s,p){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(s.left+x*s.sx,s.top+y*s.sy):c.moveTo(s.left+x*s.sx,s.top+y*s.sy));c.closePath();}
 function drawPatch(c,o){let s=o.scene,im=image(s);if(!im?.complete||!im.naturalWidth)return;if(s.feathered&&transition?.id===s.d.id)im=transition.canvas;c.save();polygon(c,s,o.patch.poly);c.clip();c.imageSmoothingEnabled=true;let [l,t,r,b]=o.bounds,u=(l-s.left)/s.sx,v=(t-s.top)/s.sy,sw=(r-l)/s.sx,sh=(b-t)/s.sy;c.drawImage(im,u,v,sw,sh,l,t,r-l,b-t);c.restore();}
 function water(c,s){let d=s.d,time=typeof anim==='number'?anim:0;c.save();c.translate(s.left,s.top);c.scale(s.sx,s.sy);c.lineCap='round';
  for(let a of d.falls||[])for(let k=0;k<7;k++){let f=((time*.75+k*.143)%1+1)%1,x=a.x-a.w*.43+((k*17)%Math.round(a.w*.8)),y=a.y-a.h*.5+f*a.h;c.strokeStyle='rgba(224,247,240,'+(Math.sin(f*Math.PI)*.26)+')';c.lineWidth=1.5+k%2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-3,y+5,x+2,y+10+k%4);c.stroke();}
  for(let [x,y] of d.waterGlints||[]){for(let k=0;k<3;k++){let f=(time*.3+k*.33)%1;c.strokeStyle='rgba(201,235,218,'+(.06+.14*Math.sin(f*Math.PI))+')';c.lineWidth=1;c.beginPath();c.moveTo(x-9+f*12,y+k*5+f*7);c.quadraticCurveTo(x+3+f*12,y+k*5+2+f*7,x+13+f*12,y+k*5+f*7);c.stroke();}}
  c.restore();
 }
 function releaseGraphics(){if(transition){transition.canvas.width=1;transition.canvas.height=1;transition=null;}}
 return {config,apply,ready,status,at,openAt,townAt,arrival,releaseGraphics,keepScenery,patches,covers,frame,paint,drawPatch,relocate,scenes:()=>scenes.slice(),definitions};
})();
