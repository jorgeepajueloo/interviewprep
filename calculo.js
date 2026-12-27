/* The numbers page: sums and problems with a typed answer and a clock. */
const CALCULO=A=>{
const{$,esc,CATS,css,cat,short,ring,play,party,save,show,pad,shuf}=A;
const MODES={ten:['Ten sums','30 seconds each'],dash:['Sprint','60 seconds in all'],prob:['Longer problems','five, with their own time']},LEVEL=['Mixed','Easy','Medium','Hard'],PLEVEL=['Mixed','Foundations','Intermediate','Advanced','Final round'];
let rounds=0,S=null,set={mode:'ten',lvl:0,topic:''},tick=0,wait=0;
const topics=()=>CATS.filter(c=>NUM.PROB.some(p=>p[1]===c[0])),levels=()=>set.mode==='prob'?PLEVEL:LEVEL;
const frame=(l,r)=>$('numeros').innerHTML=`<div class="house"><section class="room sunny nums"><div id="nl">${l}</div>${r}</section></div>`;
const calc=(q,v,extra)=>{const u=q?.num||{};return`<div class="calc" id="nc"><div class="scr"><output id="nv" class="${v?'':'empty'}" aria-label="Your answer">${v?esc((u.pre||'')+v+(u.u||'')):''}</output><div class="clock" id="nt">${ring(84)}<b></b></div></div>${extra}</div>`};

/* ---------- before a round ---------- */
function open(quiet){stop();S=null;show('numeros',quiet);menu()}
function menu(){const P=A.P(),b=(on,k,v,t)=>`<button aria-pressed="${on}" data-${k}="${v}">${t}</button>`,done=Object.values(P.n),right=done.reduce((s,x)=>s+x[1],0),all=done.reduce((s,x)=>s+x[0],0);if(set.lvl>=levels().length)set.lvl=0;
 frame(`<h1>Numbers</h1><p class="in">Every answer is typed, as you would have to say it in the room. The numbers are new each time, and you see how to do the ones that you miss.</p>
 <fieldset><legend>What do you want to practise?</legend><div class="seg" id="nm">${Object.entries(MODES).map(([k,m])=>b(set.mode===k,'m',k,`${m[0]}<small>${m[1]}</small>`)).join('')}</div></fieldset>
 ${set.mode==='prob'?`<fieldset><legend>Subject</legend><div class="chips" id="ns">${b(!set.topic,'s','','All of them')}${topics().map(c=>b(set.topic===c[0],'s',c[0],esc(short(c)))).join('')}</div></fieldset>`:''}
 <fieldset><legend>Level</legend><div class="seg" id="nd">${levels().map((t,i)=>b(set.lvl===i,'l',i,t)).join('')}</div></fieldset>
 <button class="main big2" data-go2="1">Start</button>`,
 `<div class="calc idle"><dl><div><dt>Best sprint</dt><dd>${P.dash[0]||'0'}</dd></div><div><dt>Best of ten sums</dt><dd>${P.ten[0]||'0'}</dd></div><div><dt>Problems right</dt><dd>${right}/${all}</dd></div></dl><div class="pad" aria-hidden="true">${pad().replace(/<button/g,'<button tabindex="-1"')}</div></div>`)}

/* ---------- a round ---------- */
// What Claude needs for a chat about a sum or a problem
const doubt=x=>[`n:${S.id}:${S.log.indexOf(x)}`,{kind:x.ok?'ok':x.txt?'sum':'late',notes:[`Question (${x.q.categoria?cat(x.q.categoria)[1]:'mental maths, without a calculator'}): ${x.q.pregunta}`,`Right answer: ${NUM.show(x.q.num)}`,`My answer: ${x.txt?`${x.txt} (${x.ok?'right':'wrong'})`:'none, out of time'}`,x.q.pasos?`How to do it: ${x.q.pasos.join('; ')}`:`Explanation: ${x.q.explicacion}`].join('\n')}];
function begin(mode){stop();if(MODES[mode])set.mode=mode;if(set.lvl>=levels().length)set.lvl=0;show('numeros');const m=set.mode;S={id:++rounds,m,i:0,n:m==='ten'?10:m==='prob'?5:1/0,log:[],stop:m==='dash'?Date.now()+6e4*A.pace():0,ids:[]};next()}
function make(){if(S.m!=='prob')return NUM.sum(set.lvl);for(let i=0;i<60;i++){const q=NUM.problem(set.topic,i<40?set.lvl:0);if(q&&(!S.ids.includes(q.id)||i>30))return q}}
// A new question starts in view, also after reading a long explanation or a chat
const top=()=>scrollTo({top:0,behavior:'instant'}),aim=()=>{const r=$('nq').getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-60)innerWidth<901?scrollTo({top:scrollY+r.top-88,behavior:'instant'}):top()};
function next(){A.chat.stop();const q=make();S.q=q;S.ids.push(q.id);S.v='';S.st='in';S.t=(S.m==='prob'?q.t:30)*A.pace();S.from=Date.now();S.end=S.stop||S.from+S.t*1e3;draw();aim();clearInterval(tick);tick=setInterval(run,100);run()}
function run(){const l=Math.max(0,S.end-Date.now())/1e3,T=S.stop?60*A.pace():S.t,k=$('nt');if(!k)return stop();k.querySelector('b').textContent=Math.ceil(l);k.querySelector('.rf').style.strokeDashoffset=100-100*l/T;k.classList.toggle('low',l<=5);if(!l)S.stop?finish():check(true)}
function draw(){const q=S.q,sum=S.m!=='prob',d=S.st!=='in',ok=S.log.at(-1)?.ok;
 frame(`<div class="bar"><span>${S.m==='dash'?`${S.log.filter(x=>x.ok).length} right`:`${S.i+1} of ${S.n}`}</span>${S.m==='dash'?'':`<div class="steps">${Array.from({length:S.n},(_,j)=>`<i class="${j<S.log.length?(S.log[j].ok?'y':'n'):j===S.i?'now':''}"></i>`).join('')}</div>`}<button class="link" data-x="1">Leave</button></div>
 ${sum?'':`<p class="sub">${esc(cat(q.categoria)[1])}, ${PLEVEL[q.nivel].toLowerCase()}</p>`}<h2 class="${sum?'sum':'prob'}" id="nq" tabindex="-1">${esc(q.pregunta)}</h2>`,
 calc(q,S.v,d&&S.m!=='dash'?`<div class="sol" aria-live="polite"><h3>${ok?'Right':S.log.at(-1).txt?'Not quite':'Out of time'}</h3><p class="is">${esc(NUM.show(q.num))}</p>${q.pasos?`<ol>${q.pasos.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:`<p>${esc(q.explicacion)}</p>`}${NUM.range(q.num)?`<p class="soft">${esc(NUM.range(q.num))}</p>`:''}<button class="sun" data-k="=">${S.i+1<S.n?'Next':'See the result'}</button></div>`
  :`<div class="pad">${pad()}</div>`)+(d&&S.m!=='dash'?`<div class="qa">${ok?A.chat.button(...doubt(S.log.at(-1))):A.chat.html(...doubt(S.log.at(-1)))}</div>`:''));
 if(d)$('nc').classList.add(ok?'y':'n');if(d&&S.m!=='dash'){$('nt').innerHTML='';$('nc').querySelector('.sol button').focus({preventScroll:true})}}
function check(late){if(S.st!=='in')return;const q=S.q,ok=!late&&NUM.near(S.v,q.num);S.log.push({q,ok,txt:S.v&&(q.num.pre||'')+S.v+(q.num.u||''),s:(Date.now()-S.from)/1e3});S.st='done';play(ok?'ok':'no');
 if(S.m==='prob'){const P=A.P(),e=P.n[q.id]||[0,0,0,0];P.n[q.id]=[e[0]+1,e[1]+ok,+ok,Date.now()];save()}
 if(S.m==='dash'){if(ok){next();return}S.v=String(NUM.n(q.num.v));draw();clearTimeout(wait);wait=setTimeout(()=>S?.m==='dash'&&S.st==='done'&&next(),1100);return}
 clearInterval(tick);draw();if(ok)party($('nv'),16)}
function key(k){if(!S||S.st==='end')return;if(S.st==='done'){if(k==='='&&S.m!=='dash')++S.i<S.n?next():finish();return}
 if(k==='='){if(S.v||S.m==='dash')check();return}S.v=k==='<'?S.v.slice(0,-1):S.v.length<11?S.v+k:S.v;const u=S.q.num,o=$('nv');o.textContent=S.v?(u.pre||'')+S.v+(u.u||''):'';o.classList.toggle('empty',!S.v)}
function finish(){stop();S.st='end';const P=A.P(),L=S.log,ok=L.filter(x=>x.ok).length,bad=L.filter(x=>!x.ok),k={dash:'dash',ten:'ten'}[S.m],best=k&&ok>P[k][0];if(best){P[k]=[ok,Date.now()];save()}const avg=L.filter(x=>x.ok).reduce((s,x)=>s+x.s,0)/(ok||1);
 $('numeros').innerHTML=`<div class="house"><section class="room sunny"><h1 tabindex="-1">${S.m==='dash'?`${ok} right in a minute`:`${ok} out of ${S.n} right`}</h1><p class="in">${best?'It is your best so far. ':''}${ok?`You took ${NUM.n(avg,1)} seconds on average for the ones that you got right.`:'It gets easier with a few rounds. Look at how each one is done.'}</p><div class="go"><button class="main" data-r="1">Another round</button><button data-x="1">Change the settings</button></div></section>
 ${bad.length?`<section class="room"><h2>The ones you missed</h2><ul class="miss">${bad.map(x=>`<li><p><b>${esc(x.q.pregunta)}</b></p><p><strong>${esc(NUM.show(x.q.num))}</strong>${x.txt?`<span class="soft">You typed ${esc(x.txt)}</span>`:'<span class="soft">No answer in time</span>'}</p>${x.q.pasos?`<ol>${x.q.pasos.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:`<p>${esc(x.q.explicacion)}</p>`}${A.chat.button(...doubt(x))}</li>`).join('')}</ul></section>`:''}</div>`;$('numeros').querySelector('h1').focus({preventScroll:true});top()}
function stop(){clearInterval(tick);clearTimeout(wait)}

$('numeros').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.k!==undefined)key(d.k);else if(d.m){set.mode=d.m;set.lvl=0;menu();$('nm').querySelector('[aria-pressed=true]').focus()}else if(d.s!==undefined){set.topic=d.s;menu();$('ns').querySelector('[aria-pressed=true]').focus()}else if(d.l){set.lvl=+d.l;menu();$('nd').querySelector('[aria-pressed=true]').focus()}
 else if(d.go2||d.r)begin();else if(d.x){S=null;stop();menu();top()}});
addEventListener('keydown',e=>{if(A.view()!=='numeros'||!S||S.st==='end'||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 const k=/^[\d/]$/.test(e.key)?e.key:e.key==='.'||e.key===','?'.':e.key==='Backspace'?'<':e.key==='Enter'?'=':'';if(!k||k==='='&&e.target.dataset?.x)return;e.preventDefault();key(k)});
return{open,begin,stop:()=>{stop();S=null}}};
