const C='trip-v76';
const CORE=['./','./index.html','./config.js','./private.json','./manifest.webmanifest','./logo-192.png','./logo-512.png','./logo-180.png',
'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{mode:u.startsWith('http')?'no-cors':'same-origin'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
const fromCache=r=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html')).then(m=>m||caches.match('./'));
const netFirst=(r,ms)=>{const net=fetch(r).then(x=>{if(x.ok&&!x.redirected&&x.type==='basic'){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x});
 const slow=new Promise(z=>setTimeout(z,ms)).then(()=>fromCache(r)).then(m=>m||net);
 return Promise.race([net.catch(()=>fromCache(r).then(m=>m||Response.error())),slow])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname.endsWith('googleapis.com')&&!u.hostname.startsWith('fonts'))return;
 if(r.mode==='navigate'||u.pathname.endsWith('config.js')){e.respondWith(netFirst(r,3500));return}
 if(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname.startsWith('fonts.')||u.hostname==='cdnjs.cloudflare.com'){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))}});
