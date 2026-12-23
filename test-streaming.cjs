const fs=require('fs'),vm=require('vm'),assert=require('assert');
let requests=[];class Image{set src(v){requests.push(v);this.complete=true;this.naturalWidth=1536;}}
const c=vm.createContext({Image,T:32});vm.runInContext(fs.readFileSync('painted-realm.js','utf8'),c);const t=s=>vm.runInContext(s,c);
t('PaintedRealm.config([{id:"hearth",x:40,y:40},{id:"lantern",x:240,y:240}])');assert.equal(requests.length,0);
t('PaintedRealm.stream(1280,1280,400,400)');assert.deepEqual(requests,['painted-hearth.webp']);assert(t('PaintedRealm.ready()'));
t('PaintedRealm.stream(7680,7680,400,400)');assert.deepEqual(requests,['painted-hearth.webp','painted-lantern.webp']);assert.equal(t('PaintedRealm.streamingStats().resident.join()'),'lantern');
t('PaintedRealm.stream(1280,1280,400,400)');assert.equal(requests.length,3);assert.equal(t('PaintedRealm.streamingStats().resident.join()'),'hearth');
t('PaintedRealm.releaseGraphics()');assert.equal(t('PaintedRealm.streamingStats().resident.length'),0);console.log('PASS lazy load, distant eviction, revisit, graphics release');
