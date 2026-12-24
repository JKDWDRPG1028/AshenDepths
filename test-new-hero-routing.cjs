const fs=require('fs'),vm=require('vm'),assert=require('assert');
const calls=[];class Image{constructor(){this.complete=true;this.naturalWidth=768;}}
const c=vm.createContext({Image,D:{enemies:{},classes:[]},NEW_ENEMY_IDS:[],anim:0,ArtMotion:{frame(...a){calls.push(a);return {canvas:{},pad:24,span:240}}}});
vm.runInContext(fs.readFileSync(__dirname+'/art-renderer.js','utf8'),c);
c.ctx={save(){},restore(){},translate(){},drawImage(){}};
for(const id of ['darkelf','tinkerer','deepdwarf','psion'])for(let dir=0;dir<4;dir++)for(const mode of ['walk','idle','attack']){
 c.key=`hero/${id}/${dir}/0`;c.pose={mode,phase:.25};assert(vm.runInContext('Art.blit(ctx,"sprites",key,0,0,192,192,pose)',c));const a=calls.at(-1);assert.equal(a[0],id==='darkelf'&&dir===0&&mode==='walk'?'hero-darkelf-walk-south':'hero-'+id);assert.equal(a[3],id==='darkelf'&&dir===0&&mode==='walk'?2:dir);assert.equal(a[5].dir,dir);assert.equal(a[5].mode,mode);assert.equal(a[5].phase,.25);assert.equal(a[5].form,id==='psion'?'float':'human');
}
assert.equal(calls.length,48);console.log('PASS 48 class/direction/mode combinations route to mesh animation (mock renderer, not visual test)');
