'use strict';
const CACHE='ashen-depths-v3.0.0';
const FILES=['./','./index.html','./style.css','./data.js','./realm-data.js','./realm.js','./realm-art.js','./realm-landscape.png','./realm-creatures.png','./realm-banner.png','./realm-terrain.png','./realm-atlas.js','./game.js','./ui.js','./art-atlas.js','./art-renderer.js','./art-characters.png','./art-tiles.png','./art-props.png','./art-portraits.png','./art-keep.png','./world-atlas.js','./world.js','./world-tiles.png','./world-props.png','./icon.png','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ashen-depths-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok&&res.type==='basic')caches.open(CACHE).then(c=>c.put(e.request,res.clone()));return res;}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())));
});
