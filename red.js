/* Online rooms. This site has no server of its own, so the players' browsers talk to each other through public MQTT servers.
   Every message is encrypted with a key that comes from the room code: the servers only carry noise.
   All of them are used at the same time, so a game goes on while at least one works. */
const RED=(()=>{
const HUBS=['wss://test.mosquitto.org:8081/mqtt','wss://mqtt.eclipseprojects.io/mqtt','wss://broker.emqx.io:8084/mqtt'];
const LETTERS='ABCDEFGHJKMNPQRSTUVWXYZ23456789',SIZE=8,STAY=6*3600; // no I, L, O, 0 or 1; servers forget a room six hours after its last move
const enc=new TextEncoder(),dec=new TextDecoder();
const id=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>LETTERS[b%LETTERS.length]).join('');
const tidy=t=>{const c=String(t).toUpperCase().replace(/[^A-Z0-9]/g,'');return c.length===SIZE&&[...c].every(x=>LETTERS.includes(x))?c:''};
const able=()=>!!(window.WebSocket&&window.crypto?.subtle);

/* ---------- MQTT 5, only the packets that a room needs ---------- */
const text=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
const pack=(type,body)=>{const n=[];let l=body.length;do{const d=l%128;l=l/128|0;n.push(l?d|128:d)}while(l);return new Uint8Array([type,...n,...body])};
const hello=()=>pack(0x10,[...text('MQTT'),5,2,0,40,0,...text('ip-'+id(14))]); // clean start, 40 seconds of silence allowed
const listen=topic=>pack(0x82,[0,1,0,...text(topic+'/+'),4]); // 4: do not send me what I say
const post=(topic,data,stay)=>pack(stay?0x31:0x30,[...text(topic),...(stay?[5,2,0,0,STAY>>8,STAY&255]:[0]),...data]);
const PING=new Uint8Array([0xc0,0]),BYE=new Uint8Array([0xe0,0]);
const size=(b,i)=>{let l=0,m=1,d;do{if(i>=b.length)return null;d=b[i++];l+=(d&127)*m;m*=128}while(d&128&&m<=2097152);return[l,i]};
// Cuts what arrives into packets: one frame can hold several, or only a piece
const reader=on=>{let buf=new Uint8Array(0);return more=>{let b=new Uint8Array(buf.length+more.length),i=0;b.set(buf);b.set(more,buf.length);
 while(i<b.length){const s=size(b,i+1);if(!s||s[1]+s[0]>b.length)break;on(b[i],b.subarray(s[1],s[1]+s[0]));i=s[1]+s[0]}buf=b.slice(i);return buf.length<1e5}};

// One server: it connects, listens to the room, and comes back by itself when the line drops
function hub(url,topic,on){let ws=null,ping=0,timer=0,wait=1000,ready=false,over=false,heard=0;
 function open(){clearTimeout(timer);if(over||ws&&ws.readyState<2)return;let w;try{w=ws=new WebSocket(url,'mqtt')}catch{return later()}
  w.binaryType='arraybuffer';const slow=setTimeout(()=>w.close(),20000);
  const read=reader((type,b)=>{heard=Date.now();const t=type>>4;
   if(t===2){if(b[1])w.close();else w.send(listen(topic))}
   else if(t===9){if(b[b.length-1]>127)return w.close();clearTimeout(slow);ready=true;wait=1000;ping=setInterval(()=>{if(Date.now()-heard>45000)w.close();else w.send(PING)},15000);on.line()}
   else if(t===3){const n=b[0]<<8|b[1],p=size(b,2+n+(type&6?2:0));if(p)on.data(b.slice(p[1]+p[0]))}});
  w.onopen=()=>w.send(hello());w.onmessage=e=>{if(ws===w&&!read(new Uint8Array(e.data)))w.close()};
  w.onclose=()=>{clearTimeout(slow);if(ws!==w)return;clearInterval(ping);if(ready){ready=false;on.line()}later()}}
 function later(){if(over)return;clearTimeout(timer);timer=setTimeout(open,wait);wait=Math.min(wait*2,20000)}
 // A phone that was asleep can keep a line that looks open and is dead: we ask, and with no answer we start again
 function test(){const w=ws,t=Date.now();try{w.send(PING)}catch{}setTimeout(()=>{if(over||ws!==w||!ready||heard>=t)return;ready=false;clearInterval(ping);ws=null;try{w.close()}catch{}on.line();wait=1000;open()},4000)}
 open();
 return{send:p=>{if(ready)ws.send(p)},ready:()=>ready,wake(){if(over)return;if(ready)test();else if(!ws||ws.readyState>1){wait=1000;open()}},
  close(){over=true;clearTimeout(timer);try{if(ready)ws.send(BYE);ws.close()}catch{}}}}

/* ---------- a room ---------- */
async function secret(code){const m=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveBits']);
 const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('interviewprep.room.1'),iterations:200000},m,384));
 return{key:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),topic:'interviewprep/'+Array.from(b.slice(32),x=>x.toString(16).padStart(2,'0')).join('')}}
// on.msg(kind, data) for each new message; on.line(n) with the number of servers that work, each time it changes
async function join(code,on){const{key,topic}=await secret(code),seen=[];let shut=false,H=[];
 const seal=async(kind,data)=>{const n=id(8),iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify([n,kind,data])))),o=new Uint8Array(12+c.length);seen.push(n);o.set(iv);o.set(c,12);return o};
 const data=async b=>{if(b.length<29||b.length>50000)return;let m;try{m=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))))}catch{return}
  if(shut||!Array.isArray(m)||seen.includes(m[0]))return;seen.push(m[0]);if(seen.length>400)seen.splice(0,100);on.msg(m[1],m[2])};
 const up=()=>H.filter(h=>h.ready()).length,wake=()=>{if(!document.hidden)H.forEach(h=>h.wake())},out=p=>H.forEach(h=>h.send(p));
 H=HUBS.map(u=>hub(u,topic,{data,line:()=>shut||on.line(up())}));
 document.addEventListener('visibilitychange',wake);window.addEventListener('online',wake);
 return{up,say:async(kind,d)=>out(post(topic+'/e',await seal(kind,d))),keep:async d=>out(post(topic+'/s',await seal('s',d),true)), // a kept message reaches whoever arrives later
  forget:()=>out(post(topic+'/s',[],true)),close(){shut=true;document.removeEventListener('visibilitychange',wake);window.removeEventListener('online',wake);H.forEach(h=>h.close())}}}
return{able,id,tidy,join}})();
