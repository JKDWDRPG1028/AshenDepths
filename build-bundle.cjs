// Produce a complete deployment shell from the source files. No dependencies.
const fs=require('fs'),path=require('path'),base=__dirname,read=name=>fs.readFileSync(path.join(base,name),'utf8');
let html=read('index.html');
const art=['dimensional-heroes.png','pixel-actors.png','stride-darkelf.webp','stride-tinkerer.webp','stride-deepdwarf.webp','rig-darkelf.webp','rig-tinkerer.webp','rig-deepdwarf.webp','hero-darkelf-walk-south.webp','realm-terrain.png','art-tiles.png','landscape-buildings.webp','landscape-details.webp','landscape-dungeon.webp','wraith-poses.webp','new-bestiary.webp','wraith-portrait.webp','embereach-scenery.webp','embereach-materials.webp','embereach-banner.webp'];
const embedded=Object.fromEntries(art.map(name=>[name,'data:image/'+(name.endsWith('.webp')?'webp':'png')+';base64,'+fs.readFileSync(path.join(base,name)).toString('base64')]));
const scripts=['data.js','art-atlas.js','world-atlas.js','realm-data.js','ascension.js','spell-fx.js','game.js','art-motion.js','art-renderer.js','painted-realm.js','world.js','realm-atlas.js','realm-art.js','realm.js','ui.js'];
const wrap=(body,label)=>'<script data-source="'+label+'">\n'+body.replace(/<\/script/gi,'<\\/script')+'\n</script>';
const status=`(()=>{
 const badge=document.getElementById('artStatus');
 function checkArtwork(){
  const status=RealmVisual.illustratedStatus();
  const painted=PaintedRealm.status();const state=status==='error'||painted==='error'?'error':status==='ready'&&painted==='ready'&&Art.ready()?'ready':'loading';
  badge.dataset.state=state;
  badge.textContent='v8.4.0-boss-tactics · '+(state==='ready'?'Art ready':state==='error'?'Art load error':'Loading art');
  setTimeout(checkArtwork,state==='loading'?200:1000);
 }
 checkArtwork();
})();`;
let block='<!-- ASHEN BUNDLE START -->\n'+wrap('const ASHEN_EMBEDDED_ART=Object.freeze('+JSON.stringify(embedded)+');','embedded-art')+'\n'+scripts.map(name=>wrap(read(name),name)).join('\n')+'\n'+wrap(status,'art-status')+'\n<!-- ASHEN BUNDLE END -->';
if(html.includes('<!-- ASHEN BUNDLE START -->'))html=html.replace(/<!-- ASHEN BUNDLE START -->[\s\S]*?<!-- ASHEN BUNDLE END -->/,()=>block);
else html=html.replace(/<script src="data\.js"><\/script>[\s\S]*?<script src="ui\.js"><\/script>/,()=>block);
const css='<style data-source="style.css">\n'+read('style.css').replace(/embereach-banner\.webp/g,embedded['embereach-banner.webp'])+'\n</style>';
html=html.replace(/<link rel="stylesheet" href="style\.css">|<style data-source="style\.css">[\s\S]*?<\/style>/,()=>css).replace(/<html lang="en"(?: data-ashen-build="[^"]+")?>/,'<html lang="en" data-ashen-build="8.4.0-boss-tactics">');
if(!html.includes('data-ashen-build="8.4.0-boss-tactics"')||!html.includes('<!-- ASHEN BUNDLE START -->')||/<script src=/.test(html))throw Error('Bundle construction failed');
fs.writeFileSync(path.join(base,'index.html'),html);
console.log('Bundled HTML',Buffer.byteLength(html),'bytes with embedded environment and new actor images');
