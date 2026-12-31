/* Keeps the site on the device, so that it opens without internet.
   The page and the questions: the newest from the network, or the copy when there is no answer in time.
   Everything else: the copy first. When any file changes, change VERSION here and the ?v= in index.html (they must match). */
const VERSION='20261231a',CACHE='interviewprep-'+VERSION,WAIT=3000,V='?v='+VERSION;
const FILES=['./','preguntas.json','orales.json','manifest.webmanifest','icon.svg','icons/icon-192.png','icons/apple-touch-icon.png',
 ...['estilos.css','arte.js','numeros.js','ia.js','chat.js','calculo.js','sala.js','portada.js','red.js','juego.js','app.js','instalar.js'].map(f=>f+V),
 ...['libre-caslon-text','red-hat-display','red-hat-text'].flatMap(f=>[`fonts/${f}-latin.woff2`,`fonts/${f}-latin-ext.woff2`])];
const HOME=new URL('./',self.location).href,LIVE=/\/(preguntas|orales)\.json$/;

self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('interviewprep-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));

// The network, unless it fails or takes too long and there is a copy
let late=0; // after one long wait, the next files do not wait again
async function newest(key){const copy=await caches.match(key,{cacheName:CACHE}),ask=fetch(key,{cache:'no-cache'});
 if(!copy)return ask;ask.catch(()=>{});let t;
 try{const r=await Promise.race([ask,new Promise((_,no)=>t=setTimeout(()=>{late=Date.now();no()},Date.now()-late<20000?300:WAIT))]);late=0;return r.ok?r:copy}catch{return copy}finally{clearTimeout(t)}}

self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!u.href.startsWith(HOME))return; // Claude and other sites go straight to the network
 if(r.mode==='navigate'){const p=u.origin+u.pathname;if(p===HOME||p===HOME+'index.html')e.respondWith(newest(HOME));return}
 if(LIVE.test(u.pathname)){e.respondWith(newest(u.origin+u.pathname));return}
 e.respondWith(caches.match(r,{cacheName:CACHE}).then(c=>c||fetch(r)))});
