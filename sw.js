// Private Local Station. It hands out the apps only while you are logged in on this phone.
const ID='48d5o1o532l1c6q6w',C='lock-'+ID,CORE=['./','icon-192.png','icon-512.png','app.webmanifest','station.bin'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(async u=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);await c.put(new URL(u,location).href,r)}))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(lock|station-\d)/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* The lock. Your email and password make the key; without it the station is only scrambled bytes. Nothing is sent anywhere. */
const LK=(()=>{
  const te=new TextEncoder(),td=new TextDecoder(),b64=b=>{b=new Uint8Array(b);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)},u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n)),clean=e=>e.trim().toLowerCase();
  const stretch=async(email,pass,salt,n)=>new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode(salt+'|'+clean(email)),iterations:n},await crypto.subtle.importKey('raw',te.encode(pass.normalize('NFC')),'PBKDF2',false,['deriveBits']),256));
  const aes=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
  const seal=async(k,d)=>{const iv=rnd(12),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,d)),o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return o};
  const open=async(k,b)=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},k,b.subarray(12)));
  const go=(m,f)=>new Promise((ok,no)=>{const r=indexedDB.open('station-lock',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onerror=()=>no(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction('k',m),q=f(t.objectStore('k'));t.oncomplete=()=>{d.close();ok(q&&q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}}});
  const get=k=>go('readonly',s=>s.get(k)),put=(k,v)=>go('readwrite',s=>s.put(v,k)),del=k=>go('readwrite',s=>s.delete(k));
  const parse=b=>{if(td.decode(b.subarray(0,4))!=='LSV1')throw Error('The station file is damaged. Upload it again.');const n=new DataView(b.buffer,b.byteOffset).getUint32(4,true);return{h:JSON.parse(td.decode(b.subarray(8,8+n))),at:8+n}};
  return{te,td,b64,u8,rnd,clean,stretch,aes,seal,open,get,put,del,parse}})();

let bin=null;const load=()=>bin??=(async()=>{const c=await caches.open(C),u=new URL('station.bin',location).href,r=await c.match(u)||await fetch(u);const b=new Uint8Array(await r.arrayBuffer());return{b,...LK.parse(b)}})().catch(e=>{bin=null;throw e});
let ix=null;async function file(name){const s=await LK.get('s').catch(()=>null);if(!s||s.id!==ID||Date.now()-s.alive>120000)return null;const B=await load();ix??=JSON.parse(LK.td.decode(await LK.open(s.key,LK.u8(B.h.idx))));const f=ix[name];if(!f)return new Response('Not found',{status:404});const d=await LK.open(s.key,B.b.subarray(B.at+f.o,B.at+f.o+f.l));return new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':f.t,'Cache-Control':'no-store'}})}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),root=new URL('./',location);if(e.request.method!=='GET')return;
  if(u.origin!==location.origin){if(/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname))e.respondWith(caches.open('station-libs').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r})));return}
  if(!u.pathname.startsWith(root.pathname))return;const name=u.pathname.slice(root.pathname.length);
  if(name==='app.webmanifest'){const id=u.searchParams.get('app'),n=id?u.searchParams.get('name')||'Station app':'Local Station',start=id?'./?app='+encodeURIComponent(id):'./';e.respondWith(new Response(JSON.stringify({id:start,name:n,short_name:n.slice(0,18),start_url:start,scope:'./',display:'standalone',background_color:'#ffffff',theme_color:'#d9301a',icons:[192,512].map(n=>({src:'icon-'+n+'.png',sizes:n+'x'+n,type:'image/png',purpose:'any'}))}),{headers:{'Content-Type':'application/manifest+json'}}));return}
  if(name==='sw.js')return;
  if(!name||name==='index.html'||/^icon-|^station\.bin$/.test(name)){const k=new URL(name==='index.html'?'./':name||'./',location).href;e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||fetch(e.request)));return}
  const nav=e.request.mode==='navigate',top=nav&&e.request.destination==='document',home=()=>Response.redirect(root.href+u.search,302);
  if(top&&name!=='station.html'){e.respondWith(home());return}
  e.respondWith(file(name).catch(()=>null).then(r=>r||(top?home():nav?new Response('<!doctype html><meta name="viewport" content="width=device-width"><body style="font:16px system-ui;padding:24px">Locked. Log in, then tap Restart.',{headers:{'Content-Type':'text/html'}}):new Response('Locked',{status:403}))));
});
