'use strict';
const VERSION=__BUILD_VERSION__,CORE=__CORE_ASSETS__,ART=__ART_ASSETS__;
const PREFIX='codex-hive-kids-',CACHE=PREFIX+VERSION,BASE=new URL(self.registration.scope);
const core=new Set(CORE),art=new Set(ART);
function relative(url){if(url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return null;return url.pathname.slice(BASE.pathname.length);}
function canonical(path){return new URL(path,BASE).href;}
function safeRequest(path){return new Request(canonical(path),{credentials:'omit',cache:'reload',redirect:'error'});}
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{await cache.addAll(CORE.map(safeRequest));}catch(e){await caches.delete(CACHE);throw e;}await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
const req=event.request,url=new URL(req.url),path=relative(url);
if(req.method!=='GET'||path===null)return;
if(req.mode==='navigate'&&(path===''||path==='index.html')){event.respondWith(caches.open(CACHE).then(c=>c.match(canonical('index.html'))).then(hit=>hit||fetch(safeRequest('index.html'))));return;}
if(!core.has(path)&&!art.has(path))return;
if(url.search&&!/^\?v=[a-zA-Z0-9-]+$/.test(url.search))return;
event.respondWith((async()=>{const c=await caches.open(CACHE),key=canonical(path),hit=await c.match(key);if(hit)return hit;const response=await fetch(safeRequest(path));if(response.ok)await c.put(key,response.clone());return response;})());
});