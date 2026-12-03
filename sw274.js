'use strict';
const CACHE='suburbia-shell-496a';
const shell=['game/index.html','game/menu273.css','game/mobile274.css','game/menu273.js','game/news473.js','game/locale474.js','game/news473.css','game/news.json','game/styles.css','game/ui299.css','game/ui300.css','game/assets/ui/dock300.webp','pwa274.js','game/assets/menu273/street.webp','game/assets/menu273/cast283.webp','game/assets/menu273/logo.webp','manifest.webmanifest','app/icon-192.png','app/icon-512.png'];
const base=self.registration.scope, urls=new Set(shell.map(p=>new URL(p,base).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(shell.map(p=>new URL(p,base).href))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('suburbia-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||event.request.headers.has('Range'))return;
 const u=new URL(event.request.url);u.search='';
 if(!urls.has(u.href))return;
 event.respondWith((async()=>{try{const r=await fetch(event.request);if(r.ok){const c=await caches.open(CACHE);await c.put(u.href,r.clone());}return r;}catch(e){const c=await caches.open(CACHE);return (await c.match(u.href))||Response.error();}})());
});
