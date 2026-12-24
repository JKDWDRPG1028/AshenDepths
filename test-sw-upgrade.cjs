const fs=require('fs'),vm=require('vm'),assert=require('assert');
const handlers={},origin='https://test.invalid',scope=origin+'/AshenDepths/',oldRoot=origin+'/OtherGame/';
const shell=fs.readFileSync('index.html','utf8');
const cachesMap=new Map();
const urlOf=x=>typeof x==='string'?new URL(x,scope).href:x.url||x.href;
const caches={async open(key){if(!cachesMap.has(key))cachesMap.set(key,new Map());const map=cachesMap.get(key);return {async put(req,res){map.set(urlOf(req),res.clone())},async match(req){return map.get(urlOf(req))?.clone()},async keys(){return Array.from(map.keys()).map(url=>({url}))},async delete(req){return map.delete(urlOf(req))}}},async keys(){return [...cachesMap.keys()]},async delete(key){return cachesMap.delete(key)}};
let online=true,stale=false,network=[],claimed=false,skipped=false;
const self={registration:{scope},addEventListener:(name,fn)=>handlers[name]=fn,clients:{claim:async()=>{claimed=true}},skipWaiting:async()=>{skipped=true}};
const fetch=async(req,options)=>{const url=urlOf(req);network.push({url,cache:options?.cache});if(!online)throw Error('offline');return new Response(url.includes('index.html')||url.includes('fresh')?stale?'old release without marker':shell:'unchanged asset',{status:200})};
const context=vm.createContext({URL,Response,Promise,Error,caches,self,fetch});
vm.runInContext(fs.readFileSync('sw.js','utf8'),context);
async function fire(name){let p;handlers[name]({waitUntil:x=>p=x});return await p}
async function navigate(u){let p;handlers.fetch({request:{url:u,mode:'navigate',method:'GET'},respondWith:x=>p=x});return await(await p).text()}
(async()=>{
 let old=await caches.open('ashen-depths-v5.0.1');await old.put(scope+'index.html',new Response('old'));await old.put(scope+'world.js',new Response('old'));await old.put(oldRoot+'index.html',new Response('unrelated'));
 await fire('install');assert(skipped);assert(network.some(r=>r.url.endsWith('index.html?v=7.12.0-painted-stride')&&r.cache==='reload'));
 await fire('activate');assert(claimed);assert(!await old.match(scope+'index.html'));assert(!await old.match(scope+'world.js'));assert(await old.match(oldRoot+'index.html'));
 assert.equal(await navigate(scope+'?fresh=1'),shell);assert(network.at(-1).cache==='no-store');
 stale=true;assert.equal(await navigate(scope+'?fresh=2'),shell,'Old CDN response should not overwrite current shell');
 online=false;assert.equal(await navigate(scope+'?fresh=3'),shell,'Offline navigation should use verified embedded shell');
 console.log('PASS cache migration preserves unrelated files; fresh network shell, stale CDN response rejection and offline fallback verified');
})().catch(e=>{console.error(e);process.exitCode=1});
