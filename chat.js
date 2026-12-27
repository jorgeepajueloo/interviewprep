/* A small chat with Claude about one question, next to its explanation.
   Any page can put chat.html(key, notes) or chat.button(key, notes) in its markup: the clicks, the typing and the answers are handled here.
   A conversation lasts while the page is open. Where there is no Claude to answer, each doubt opens a chat in claude.ai with the question already in it. */
const CHAT=({esc,connect})=>{
const C={}; // key: {notes: text or a function that gives it, pub: notes without personal text, kind, shut: what to do when it is closed, L: [{me, t}], live: the answer that is arriving, ctl, err, sent}
const TIPS={no:['Why is my answer wrong?','Explain it more simply','Give me an example with numbers','How do I say it in an interview?','Explain it in Spanish'],
 late:['Explain it more simply','Give me an example with numbers','How do I say it in an interview?','Explain it in Spanish'],
 ok:['Give me an example with numbers','What would they ask next?','How do I say it in an interview?','Explain it in Spanish'],
 sum:['Show me each step','Is there a faster way?','Give me a similar one','Explain it in Spanish'],
 talk:['What does a strong answer sound like?','Explain the idea behind it','What would they ask next?','Explain it in Spanish'],
 more:['Make it simpler','Another example','Test me on this']};
const HEAD={no:'Not clear yet?',late:'Not clear yet?',ok:'Want to know more?',sum:'Not clear yet?',talk:'Any doubts?'};
const read=n=>typeof n==='function'?n():n,away=()=>['web','copy'].includes(IA.now()),touch=matchMedia('(hover:none)').matches,all=k=>[...document.querySelectorAll('[data-chat]')].filter(e=>e.dataset.chat===k);
const S='h-32l-86 88-24-94C14-728 0-756 0-800v-34c0-53 43-96 96-96z',TWO=`<svg class="ii" viewBox="-20 -945 664 945" aria-hidden="true"><path d="M0-540h162V0H0z"/><path d="M96-930h94c53 0 96 43 96 96v34c0 53-43 96-96 96${S}"/><g transform="matrix(-1 0 0 1 624 0)"><path d="M0-540h162V0H0z"/><path class="s" d="M96-930h94c53 0 96 43 96 96v34c0 53-43 96-96 96${S}"/></g></svg>`; // the two letters i of the logo, talking
const G=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,UP=G('M12 19V5M5.500 11.500L12 5l6.500 6.500'),STOP=G('M7 7h10v10H7z'),OUT=G('M8 16L17 7M9 7h8v8'),X=G('M6 6l12 12M18 6L6 18');

/* ---------- what Claude writes, as safe HTML ---------- */
const words=s=>esc(s).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/\*\*/g,'').replace(/(^|[\s(])\*([^\s*][^*\n]*)\*(?=$|[\s).,;:!?])/g,'$1<i>$2</i>').replace(/`([^`\n]+)`/g,'<code>$1</code>');
function rich(t){const o=[];let list='',para=[];
 const flush=()=>{if(para.length)o.push(`<p>${para.join('<br>')}</p>`);para=[]},end=()=>{if(list)o.push(`</${list}>`);list=''};
 for(const l of t.split('\n')){const b=/^\s*[-*•]\s+(.*)/.exec(l),n=/^\s*(\d{1,2})[.)]\s+(.*)/.exec(l),h=/^\s*#{1,6}\s+(.*)/.exec(l);
  if(b||n){flush();const k=b?'ul':'ol';if(list!==k){end();o.push(n?`<ol start="${+n[1]}">`:'<ul>');list=k}o.push(`<li>${words(b?b[1]:n[2])}</li>`);continue}
  if(!l.trim()){flush();continue}
  end();if(h){flush();o.push(`<p><b>${words(h[1]).replace(/<\/?b>/g,'')}</b></p>`)}else para.push(words(l.trim()))}
 flush();end();return o.join('')}

/* ---------- what is on the screen ---------- */
const reg=(k,x)=>Object.assign(C[k]??={L:[],live:null,ctl:null,err:'',sent:0},x);
const button=(k,x,t='Ask Claude')=>{reg(k,x);return`<button class="askb" data-talk="${esc(k)}">${t}</button>`};
const first=c=>!c.L.length&&c.live===null&&!c.err;
const tip=(c,t)=>away()?`<a href="${esc(IA.link(c.pub||read(c.notes),t))}" target="_blank" rel="noopener" data-c="out">${t}${OUT}</a>`:`<button data-c="tip">${t}</button>`;
const log=c=>c.L.map(x=>`<div class="${x.me?'you':'ai'}">${x.me?`<p>${esc(x.t).replace(/\n/g,'<br>')}</p>`:rich(x.t)+(x.cut?'<p class="soft">It stops here.</p>':'')}</div>`).join('')
 +(c.live===null?'':`<div class="ai live">${c.live?rich(c.live):WAIT}</div>`)+(c.err?`<div class="ai bad" role="alert"><p>${esc(c.err)}</p>${c.lost?'<button data-c="again">Try again</button>':''}</div>`:'')
 +(c.ctl?'':`<div class="tips">${TIPS[first(c)?c.kind:'more'].map(t=>tip(c,t)).join('')}</div>`)+(c.sent&&away()?'<p class="note2" role="status">It has opened in another tab. Look at the text there and send it.</p>':'');
const WAIT='<span class="dots" role="status"><i></i><i></i><i></i><span class="vis">Claude is thinking</span></span>';
const intro=c=>away()?'Pick a doubt or write your own. It opens a chat in claude.ai that already has this question in it.':'Ask Claude anything about this question. It knows what they asked you and what you answered.';
const fine=()=>({web:'You need a Claude account there, and a free one will do. To get the answers on this page, <button class="link" data-c="key">connect your API key</button>.',copy:'You need a Claude account there, and a free one will do.',key:'It runs on your API key. <button class="link" data-c="key">Change it</button>. Claude can be wrong, so check the facts that matter.'}[IA.now()]||'It uses your own Claude account. Claude can be wrong, so check the facts that matter.');
const go=c=>c.ctl?['Stop',STOP]:away()?['Open it in claude.ai',OUT]:['Send',UP];
function html(k,x){const c=reg(k,x),[t,i]=go(c);if(IA.now()==='wait')IA.mode().then(()=>paint(k));
 return`<div class="talk ${first(c)?'new':''}" data-chat="${esc(k)}"><div class="th">${TWO}<div><h3>${HEAD[c.kind]}</h3><p>${intro(c)}</p></div><button class="x" data-c="x" aria-label="Close the chat">${X}</button></div>
 <div class="log" role="log" aria-label="Chat with Claude">${log(c)}</div>
 <form class="box"><textarea rows="1" maxlength="1500" enterkeyhint="send" aria-label="Your doubt" placeholder="Write your doubt"></textarea><button class="main" aria-label="${t}" title="${t}">${i}</button></form><p class="fine">${fine()}</p></div>`}
function paint(k){const c=C[k];for(const e of all(k)){e.classList.toggle('new',first(c));e.classList.toggle('on',!!c.ctl);e.querySelector('.log').innerHTML=log(c);e.querySelector('.th p').textContent=intro(c);e.querySelector('.fine').innerHTML=fine();
  const b=e.querySelector('.box button'),[t,i]=go(c);if(b.title!==t){b.title=t;b.setAttribute('aria-label',t);b.innerHTML=i}}}
// While the answer grows we follow it, until the doubt is at the top. After that the reader is the one who moves
function follow(k){const c=C[k];if(c.off)return;for(const e of all(k)){if(!e.offsetParent)continue;const l=e.querySelector('.log'),me=[...l.querySelectorAll('.you')].at(-1);if(!me)continue;
  const own=getComputedStyle(l).overflowY==='auto',box=own?l:e.closest('dialog')||document.scrollingElement,page=box===document.scrollingElement,r=page?{top:0,bottom:innerHeight}:box.getBoundingClientRect(),low=(own?l.lastElementChild:e).getBoundingClientRect().bottom,gap=page?innerWidth<641?[14,84]:[96,20]:[14,14];
  const d=Math.min(low-r.bottom+gap[1],me.getBoundingClientRect().top-r.top-gap[0]);if(d>0)box.scrollBy({top:d,behavior:'instant'})}}

/* ---------- a turn ---------- */
async function send(k,t){const c=C[k];t=t.trim().slice(0,1500);if(!t||c.ctl)return;const ctl=c.ctl=new AbortController();c.L.push({me:1,t});c.err='';c.lost=0;c.live='';c.off=0;paint(k);follow(k);
 const got=(t,cut)=>c.L.push({t,cut});let wrote;
 try{const r=await IA.chat(read(c.notes),c.L,{signal:ctl.signal,live:t=>{if(c.ctl!==ctl)return;c.live=t;for(const e of all(k)){const b=e.querySelector('.live');if(b)b.innerHTML=t?rich(t):WAIT}follow(k)}});got(r.text,r.cut)}
 catch(e){if(e?.part)got(e.part,1);if(e?.code==='cancelled'){if(!e.part){c.L.pop();wrote=t}}else{c.err=e?.text||'Claude could not answer this time. Try again in a moment.';c.lost=!e?.part}}
 c.live=null;c.ctl=null;paint(k);follow(k);if(wrote)for(const e of all(k)){const x=e.querySelector('textarea');if(!x.value){x.value=wrote;grow(x)}}}
const grow=x=>{x.style.height='auto';x.style.height=Math.min(x.scrollHeight,150)+'px'};
function submit(e){const k=e.dataset.chat,c=C[k],x=e.querySelector('textarea');if(c.ctl){c.ctl.abort();return}if(!x.value.trim()){x.focus();return}
 if(away()){window.open(IA.link(c.pub||read(c.notes),x.value.trim()),'_blank','noopener');c.sent=1}
 const t=x.value;x.value='';grow(x);if(away())paint(k);else send(k,t)}
document.addEventListener('submit',e=>{const t=e.target.closest('.talk');if(t){e.preventDefault();submit(t)}});
document.addEventListener('input',e=>{if(e.target.closest('.talk .box'))grow(e.target)});
document.addEventListener('keydown',e=>{const t=e.target.closest?.('.talk .box textarea');if(t&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit(t.closest('.talk'))}});
for(const w of['wheel','touchmove'])document.addEventListener(w,e=>{const t=e.target.closest?.('.talk');if(t)C[t.dataset.chat].off=1},{passive:true});
document.addEventListener('click',e=>{const o=e.target.closest('[data-talk]');if(o){const k=o.dataset.talk,c=C[k];if(c.open)return c.open();const d=document.createElement('div');d.innerHTML=html(k,{});const n=d.firstChild;o.replaceWith(n);look(n);return}
 const b=e.target.closest('.talk [data-c]');if(!b)return;const t=b.closest('.talk'),k=t.dataset.chat,c=C[k],a=b.dataset.c;
 if(a==='tip'){send(k,b.textContent);if(!touch)t.querySelector('textarea').focus({preventScroll:true})}
 else if(a==='again'){const l=c.L.pop();if(l)send(k,l.t)}
 else if(a==='out'){c.sent=1;setTimeout(()=>paint(k),300)}
 else if(a==='key')connect(()=>{c.err='';Object.keys(C).forEach(paint)});
 else if(a==='x'){c.ctl?.abort();if(c.shut)c.shut();else{const d=document.createElement('div');d.innerHTML=button(k,{});const n=d.firstChild;t.replaceWith(n);n.focus({preventScroll:true})}}});
// Brings an open chat into view. With a mouse the cursor goes to the box; on a phone that would cover the suggestions with the keyboard
function look(e){const x=e.querySelector('textarea');if(!touch)x.focus({preventScroll:true});e.scrollIntoView({block:e.closest('dialog')||innerHeight<900?'start':'nearest',behavior:'smooth'})}
return{html,button,paint,look,
 busy:k=>{const c=C[k];return!!c&&(!!c.ctl||c.L.length>0||all(k).some(e=>e.querySelector('textarea').value.trim()||e.contains(document.activeElement)))},
 typing:()=>!!document.activeElement?.closest?.('.talk .box'),stop(){for(const k in C)C[k].ctl?.abort()},_:{rich,C}}};
