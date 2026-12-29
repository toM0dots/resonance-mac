'use strict';
const prefix='resonance:'+self.registration.scope+':';
const key=prefix+'4fb1c6299378be07';
const assets=['./','./index.html','./icon-192.png','./icon-512.png','./manifest.webmanifest'].map(path=>new URL(path,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(xs=>Promise.all(xs.filter(x=>x.startsWith(prefix)&&x!==key).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&assets.includes(e.request.url))e.respondWith(caches.open(key).then(cache=>cache.match(e.request).then(r=>r||fetch(e.request))))});
