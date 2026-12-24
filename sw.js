'use strict';
// Known-release shell, with all world art and executable code embedded in index.html.
const VERSION='8.2.0-illustrated-preview',CACHE='ashen-depths-'+VERSION+'-'+self.registration.scope;
const ROOT=new URL('./',self.registration.scope),SHELL=new URL('index.html?v='+VERSION,ROOT).href;
const ASSETS=['pixel-actors.png','rig-darkelf.webp','rig-tinkerer.webp','rig-deepdwarf.webp','hero-darkelf-walk-south.webp','realm-landscape.png','realm-creatures.png','realm-banner.png','art-props.png','art-characters.png','art-portraits.png','art-keep.png','world-tiles.png','world-props.png','dark-heroes.webp','dark-bestiary.webp','dark-heroes-north.webp','dark-heroes-east.webp','dark-bestiary-north.webp','dark-bestiary-east.webp','dark-portraits.webp','dark-actions-south.webp','dark-actions-east.webp','dark-actions-north.webp','dark-gait-south.webp','dark-gait-east.webp','dark-gait-north.webp','icon.png','icon-192.png','icon-512.png','manifest.webmanifest'];
const within=url=>url.origin===ROOT.origin&&url.pathname.startsWith(ROOT.pathname);
async function install(){
 const cache=await caches.open(CACHE);
 // Demand a fresh and matching shell before this worker can become active.
 const response=await fetch(SHELL,{cache:'reload'});
 if(!response.ok||!(await response.clone().text()).includes('data-ashen-build="8.2.0-illustrated-preview"'))throw Error('Waiting for matching release');
 await cache.put(SHELL,response);
 await Promise.allSettled(ASSETS.map(async name=>{let url=new URL(name,ROOT).href,res=await fetch(url,{cache:'reload'});if(res.ok)await cache.put(url,res)}));
 await self.skipWaiting();
}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Don't clear localStorage or other projects' caches. Evict only cache entries for this game path.
 for(let key of await caches.keys()){
  if(!key.startsWith('ashen-depths-')||key===CACHE)continue;
  let cache=await caches.open(key),requests=await cache.keys();
  for(let request of requests)if(within(new URL(request.url)))await cache.delete(request);
  if(!(await cache.keys()).length)await caches.delete(key);
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 let url=new URL(e.request.url);
 if(e.request.method!=='GET'||!within(url))return;
 if(e.request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL('index.html',ROOT).pathname)){
  e.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{
    let res=await fetch(e.request,{cache:'no-store'});
    if(res.ok){let text=await res.clone().text();
     // Never replace the verified shell with an outdated partial CDN response.
     if(text.includes('data-ashen-build="8.2.0-illustrated-preview"'))await cache.put(SHELL,res.clone());
     else if(!/data-ashen-build="[^"]+"/.test(text))return await cache.match(SHELL)||res;
     return res;
    }
    return await cache.match(SHELL)||res;
   }catch{return await cache.match(SHELL)||Response.error()}
  })());return;
 }
 if(!ASSETS.includes(url.pathname.slice(ROOT.pathname.length)))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE),cached=await cache.match(e.request);
  if(cached)return cached;
  try{const res=await fetch(e.request,{cache:'reload'});if(res.ok)await cache.put(e.request,res.clone());return res}catch{return Response.error()}
 })());
});
