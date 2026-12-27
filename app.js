{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const {INK,icon,mark,TEAM,bust,tile,mini,cube,TURN,CITY,PAT,ROOMS,CUP,ring,puff}=ART,W='#fff',CATS=[ // key, name, colour, text on that colour, short name
 ['acc','Accounting','#f0714c',INK],['val','Valuation & DCF','#2f6fed',W,'Valuation'],['ev','EV & Equity Value','#f5a9c8',INK,'EV bridge'],['ma','M&A','#7a56d0',W],
 ['lbo','LBO & Private Equity','#1fae96',INK,'LBO & PE'],['rx','Restructuring','#b3243f',W],['sec','Sectors','#b5cc3a',INK],['mkt','Markets','#74c8ee',INK],
 ['mac','Macro','#0e6b5c',W],['geo','Politics & Geopolitics','#8fd19e',INK,'Geopolitics'],['idx','Stock Indices','#1d3f8f',W,'Indices'],['ind','Industry & Energy','#8a5a2b',W,'Industry'],
 ['dea','Deals in the News','#c9400b',W,'Deals'],['bt','Brainteasers','#c2349b',W],['mm','Mental Maths','#3c4a63',W,'Mental maths']];
const LV=['Easy to hard','Foundations','Intermediate','Advanced','Final round'],PASS=.8;
const MIX=['mix','Mixed',INK,W],cat=k=>CATS.find(c=>c[0]===k)||MIX,short=c=>c[4]||c[1],num=n=>n.toLocaleString('en-GB');
// Banks that candidates named: name, material of the plaque (body, edge, letters) and lettering. The plaques are our own, not their logos
const BANKS={JPM:['J.P. Morgan','#4c3727','#c79f5e','#f8ead0','serif'],MS:['Morgan Stanley','#0f3f7d','#8fc3f5','#fff'],PJT:['PJT Partners','#0a4853','#69c7bd','#fff'],BAC:['Bank of America','#22337c','#ee6a55','#fff'],LAZ:['Lazard','#2b2f37','#c3c8d0','#fff','serif']};
const plate=(t,r)=>{const[n,b,e,i,f]=BANKS[t];return`<span class="plate ${f||''}" style="--b:${b};--e:${e};--i:${i}"><b>${n}</b>${r?`<small>${r}</small>`:''}</span>`},at=(q,t)=>q.banco?.some(b=>b[0]===t);
// Interviews that took place, in the order of `guion` in preguntas.json
const REAL=[{t:'Superday: the LBO',b:'JPM'},{t:'Superday: how banks work',b:'JPM'},{t:'Superday: macro and costs',b:'JPM'},{t:'First round',b:'JPM'},{t:'Project finance and a merger'},{t:'Relative valuation'}];
const css=c=>`--c:${c[2]};--t:${c[3]}`,paint=(el,c)=>el.setAttribute('style',css(c));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const clone=o=>JSON.parse(JSON.stringify(o)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kept=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let Q=[],O=[],byId={},view='',R=null,tick=0,pace=+kept('interviewprep.pace',1)||1;
// Seconds for a question: mental maths always 30, and the others by what there is to read, think and work out
const THINK=[0,12,18,26,34],WORK=[0,20,35,60,90],PUZZLE=[0,20,35,50,65];
const secs=q=>{const w=(q.pregunta+(q.num?'':' '+q.opciones.join(' '))).split(/\s+/).length,l=q.nivel;
 return Math.round(pace*(q.categoria==='mm'?30:Math.min(180,Math.max(25,5*Math.round((w/3+THINK[l]+(q.num?WORK[l]:0)+(q.categoria==='bt'?PUZZLE[l]:0))/5)))))};

/* ---------- progress ----------
   q[id]=[times, right, last one right 0/1, date]; o[id]=[times, last mark out of 50 or 0, best mark, date] for spoken answers;
   n[id]=[times, right, last 0/1, date] for problems with new numbers; game=[game in progress or null, date] */
const KEY='trivial-ib-pe.v1',TOP1=['streak','best','wins','sprint','dash','ten'],MAPS=['q','o','n'],blank=()=>({q:{},o:{},n:{},reset:0,streak:[0,0],best:[0,0],wins:[0,0],sprint:[0,0],dash:[0,0],ten:[0,0],game:[null,0]});
let P=blank(),remote=null,ref=null,busy=false,again=false;
const merge=(a,b)=>{const m=blank();m.reset=Math.max(a.reset||0,b.reset||0);
 for(const s of[a,b]){for(const M of MAPS)for(const k in s[M]||{}){const v=s[M][k];if(v[3]>m.reset&&(!m[M][k]||v[3]>m[M][k][3]))m[M][k]=[...v]}
  for(const k of TOP1)if(s[k]&&s[k][1]>m.reset&&s[k][0]>m[k][0])m[k]=[...s[k]];
  if(s.game&&s.game[1]>m.reset&&s.game[1]>m.game[1])m.game=clone(s.game)}return m};
const canon=p=>JSON.stringify([p.reset,TOP1.map(k=>p[k]),p.game[1],MAPS.map(M=>Object.entries(p[M]||{}).sort((a,b)=>a[0]<b[0]?-1:1))]);
try{P=merge(blank(),JSON.parse(localStorage.getItem(KEY))||{})}catch{}
const local=()=>put(KEY,JSON.stringify(P));
const where=t=>$('where').textContent=t;
const HERE='Your progress is saved in this browser.',ACC='Your progress is saved in your Claude account.';
async function push(){if(!ref||!remote)return;if(busy){again=true;return}
 if(canon(remote)===canon(P))return;busy=true;
 try{const c=clone(P);await ref.set(c);remote=c;where(ACC)}catch{where('Your account could not be reached. Your progress is still saved in this browser.')}
 busy=false;if(again){again=false;push()}}
const save=()=>{local();push()};
async function cloud(){where(HERE);
 try{const[db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);const id=await user?.id();if(!db||!id)return;
  ref=db.doc('data/users/'+id+'/progreso');
  ref.onSnapshot(s=>{const d=s.exists?s.data():{};if(!s.metadata?.fromCache)remote=merge(blank(),d);
   const m=merge(P,d);if(canon(m)!==canon(P)){const g=m.game[1]>P.game[1];P=m;local();if(g)game.sync();
    if(view==='practica')practica()}
   if(remote){where(ACC);push()}},()=>where(HERE))}catch{}}

const pool=(c,l)=>Q.filter(q=>(c==='mix'||q.categoria===c)&&(!l||q.nivel===l)),byBank=t=>Q.filter(q=>at(q,t));
const good=a=>a.filter(q=>P.q[q.id]?.[2]).length,fails=()=>Q.filter(q=>P.q[q.id]&&!P.q[q.id][2]);
const fresh=a=>shuf(a).sort((x,y)=>(P.q[x.id]?.[2]||0)-(P.q[y.id]?.[2]||0));
const rise=a=>a.sort((x,y)=>x.nivel-y.nivel);

/* ---------- pages ---------- */
const PAGES={inicio:'',sala:'interview',practica:'practice',numeros:'numbers',partida:'game',end:'practice'},NAMES={sala:'Video interview',practica:'Practice',numeros:'Numbers',partida:'Tower game',end:'Results'};
function show(v,quiet){const old=view;view=v;$('msg').hidden=true;for(const i in PAGES)$(i).hidden=i!==v;if(old!==v)chat.stop();if(old==='sala'&&v!=='sala')talk.leave();if(old==='numeros'&&v!=='numeros')sum.stop();if(old==='inicio'&&v!=='inicio')home.stop();
 document.body.dataset.v=v;if(v!=='partida')document.body.classList.remove('on');document.querySelectorAll('nav [data-go]').forEach(b=>b.toggleAttribute('aria-current',b.dataset.go===(v==='end'?'practica':v)));document.title=(NAMES[v]?NAMES[v]+', ':'')+'interviewprep'+(NAMES[v]?'':': practise for banking and private equity interviews');
 if(old!==v&&!quiet){try{const h=v==='partida'?game.hash():PAGES[v];if(location.hash.slice(1)!==h)history.pushState(null,'',h?'#'+h:location.pathname+location.search)}catch{}scrollTo({top:0,behavior:'instant'})}}
function go(v,quiet){if(game.busy())return;R=null;if($('card').open)$('card').close();clearInterval(tick);v==='sala'?talk.open(quiet):v==='practica'?practica(quiet):v==='numeros'?sum.open(quiet):v==='partida'?game.open(quiet):front(quiet)}
const front=quiet=>{show('inicio',quiet);home.draw()},route=()=>{const h=location.hash.slice(1),r=/^room-(.*)$/i.exec(h);if(r)game.enter(r[1]);else go(Object.keys(PAGES).find(k=>k!=='end'&&PAGES[k]===h)||'inicio',true)};

/* ---------- sound: a few notes made here, off until the player turns it on ---------- */
let loud=kept('superday.sound')==='1',ac;
const TUNE={tick:[[880,.03]],join:[[523,.08],[659,.16]],turn:[[659,.1],[880,.2]],roll:[[196,.05],[233,.05],[196,.05],[262,.09]],step:[[440,.05]],lift:[[587,.08],[784,.16]],ok:[[523,.09],[659,.09],[784,.2]],no:[[247,.14],[196,.26]],toy:[[523,.08],[659,.08],[784,.08],[1047,.3]],win:[[523,.12],[523,.08],[659,.12],[784,.12],[1047,.18],[784,.1],[1047,.45]]};
function play(k){if(!loud)return;try{ac??=new AudioContext();ac.resume();let t=ac.currentTime+.01;for(const[f,d]of TUNE[k]){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+d*1.5);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*1.5);t+=d}}catch{}}
/* ---------- paper that falls when you are right ---------- */
function party(from,n){if(calm)return;const r=from.getBoundingClientRect(),b=document.createElement('div');b.className='party';b.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/2}px`;
 b.innerHTML=Array.from({length:n},(_,i)=>{const a=Math.random()*6.283,d=70+Math.random()*190;return`<i style="--x:${Math.cos(a)*d|0}px;--y:${Math.sin(a)*d*.75-60|0}px;--r:${Math.random()*900-450|0}deg;background:${CATS[i%CATS.length][2]}"></i>`}).join('');
 (from.closest('dialog')||document.body).append(b);setTimeout(()=>b.remove(),1300)}

/* ---------- question card ---------- */
// All that there is about a question that has been answered. Claude reads it, on this page or in claude.ai
function brief(i){const q=byId[R.ids[i]],l=R.log[i],p=R.perm[i],four=!q.num||R.four?.[i];
 return[`Question (${cat(q.categoria)[1]}, ${LV[q.nivel].toLowerCase()}): ${q.pregunta}`,four?`Options: ${p.map((o,j)=>`${'ABCD'[j]}) ${q.opciones[o]}`).join('; ')}`:'',`Right answer: ${q.opciones[q.correcta]}`,
  `${R.watch?'The answer of another player':'My answer'}: ${l.o===-1?'none, out of time':`${l.txt||(four?'ABCD'[p.indexOf(l.o)]+') ':'')+q.opciones[l.o]} (${l.ok?'right':'wrong'})`}`,`Explanation: ${q.explicacion}`,
  q.plazos?`In the short run: ${q.plazos[0]}\nIn the long run: ${q.plazos[1]}`:'',q.dato?`The figures are from ${asOf(q)}. Source: ${q.dato.medio}.`:''].filter(Boolean).join('\n')}
const doubt=(i,x)=>{const l=R.log[i];return['q:'+R.ids[i],{notes:brief(i),kind:l.ok?'ok':l.o===-1?'late':'no',open:null,shut:null,...x}]};
// The chat is the room next door. After a mistake it opens by itself, if both rooms fit on the screen and nobody has closed it before
let shut=false;const wide=matchMedia('(min-width:1081px)');
function door(){const d=$('doubt'),l=R?.pick!==null&&R?.log[R.i],on=!!l&&(R.chat??(!l.ok&&!R.watch&&!shut&&wide.matches)),k=on?R.ids[R.i]+(l.txt||l.o):'';$('card').classList.toggle('both',on);if(d.dataset.k===k)return;d.dataset.k=k;d.innerHTML=on?chat.html(...room())+`<div class="n2"><button id="next2">${$('next').textContent}</button></div>`:''}
const room=()=>doubt(R.i,{open(){R.chat=true;door();chat.look($('doubt').firstChild)},shut(){R.chat=false;shut=true;door();$('next').focus({preventScroll:true})}});
const held=()=>!!R&&R.pick!==null&&$('card').open&&(!R.watch||chat.busy('q:'+R.ids[R.i])); // an explanation that someone is reading, or a chat about it
const bars=l=>`<span class="bars" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span>`; // the level, in four bars
const toy=(c,won,h)=>ART.toy(c[0],c[2],c[3],won,h);
const seat=q=>[...q.id].reduce((a,c)=>a*7+c.charCodeAt(0)&1023,3)%8; // each question always has the same interviewer
const four=q=>!q.num||R.four?.[R.i]; // numbers are typed unless the player asks for the four options
function question(){const q=byId[R.ids[R.i]],done=R.pick!==null,d=$('card'),c=cat(q.categoria);clearInterval(tick);paint(d,c);
 $('tag').innerHTML=icon(c[0],24)+`<b>${(R.final?'Last question: ':'')+esc(c[1])}</b>`;$('lv').innerHTML=bars(q.nivel)+LV[q.nivel];
 $('pass').innerHTML=(q.banco||[]).map(([t,r])=>plate(t,r)).join('');
 $('quit').hidden=!!R.game&&!R.watch;$('quit').textContent=R.watch?'Hide':'Leave';$('q').textContent=q.pregunta;$('q').className=q.pregunta.length>170?'long':'';if(!d.open)d.showModal();draw(q);
 if(done){clockTo(0,1);return}
 d.scrollTop=d.firstElementChild.scrollTop=0;const t=secs(q),end=Date.now()+(R.left??t*1000),f=()=>{R.left=Math.max(0,end-Date.now());clockTo(R.left/1000,t);if(!R.left&&!R.watch)answer(-1)};f();if(R.pick===null){tick=setInterval(f,200);($('typ')||$('q')).focus({preventScroll:true})}}
const clockTo=(s,t)=>{const k=$('clock');k.hidden=R.pick!==null;k.classList.toggle('low',s<=5);k.querySelector('b').textContent=Math.ceil(s);k.querySelector('.rf').style.strokeDashoffset=100-100*s/t};
const more=q=>(q.plazos?`<dl class="run"><div><dt>Short run</dt><dd>${esc(q.plazos[0])}</dd></div><div><dt>Long run</dt><dd>${esc(q.plazos[1])}</dd></div></dl>`:'');
const asOf=q=>new Date(q.dato.fecha+'-15').toLocaleDateString('en-GB',{month:'long',year:'numeric'});
const from=q=>[q.dato?`Figures as of ${asOf(q)}. Source: ${/^https:/.test(q.dato.url)?`<a href="${esc(q.dato.url)}" target="_blank" rel="noopener">${esc(q.dato.medio)}</a>`:esc(q.dato.medio)}.`:'',q.banco?`Candidates say that this topic came up at ${q.banco.map(b=>BANKS[b[0]][0]).join(', ').replace(/, ([^,]*)$/,' and $1')}.`:q.fuente==='notas'?'This topic came up in a real interview.':''].filter(Boolean).join(' ');
const field=(n,id)=>`<label for="${id}">${n.pre?`<span>${n.pre}</span>`:''}<input id="${id}" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" aria-label="Your answer, a number" placeholder="0">${n.u?`<span>${esc(n.u.trim())}</span>`:''}</label>`;
function draw(q){const done=R.pick!==null,perm=R.perm[R.i],cut=!done&&R.cut||[],l=R.log[R.i],typ=!four(q),stop=done||R.watch;
 $('who').innerHTML=tile(seat(q),!done?'':l.ok?'ok':'no');
 $('pts').textContent=R.game?(done?'':R.who||''):`${num(R.pts)} points${R.streak>1?`, ${R.streak} in a row`:''}`;
 $('steps').innerHTML=R.game?'':R.ids.map((_,j)=>`<i class="${j<R.log.length?(R.log[j].ok?'y':'n'):j===R.i?'now':''}"></i>`).join('');
 $('steps').setAttribute('role','img');$('steps').setAttribute('aria-label',`Question ${R.i+1} of ${R.ids.length}`);
 $('opts').innerHTML=typ?(done?`<div class="typed">${l.ok?'':`<span class="n"><small>Your answer</small>${l.txt?esc(l.txt):'None in time'}</span>`}<span class="y"><small>${l.ok&&l.txt&&!same(l.txt,q)?`You said ${esc(l.txt)}. Exact answer`:'Right answer'}</small>${esc(q.opciones[q.correcta])}</span></div>`
   :R.watch?`<p class="soft waits">${esc(R.name)} has to type a number.</p>`:`<form class="type" id="form">${field(q.num,'typ')}<button class="main">Enter</button><small>Type a number. There are no options here.</small></form>`)
  :perm.map((o,j)=>{const y=done&&o===q.correcta,n=done&&o===R.pick&&!y;return`<button data-o="${o}" class="${y?'y':n?'n':cut.includes(o)?'cut':''}" ${stop||cut.includes(o)?'disabled':''}><b aria-hidden="true">${y?'✓':n?'✕':'ABCD'[j]}</b><span>${esc(q.opciones[o])}</span></button>`}).join('');
 $('help').innerHTML=done?'':R.game?R.help(typ).map(([k,a,b,on])=>`<button data-k="${k}" ${on?'':'disabled'}><b>${a}</b>${b?`<small>${b}</small>`:''}</button>`).join(''):typ?'<button data-k="4"><b>Show me four options</b><small>it will not count as a right answer</small></button>':'';
 if(!done){$('why').innerHTML='';door();return}
 const h=R.watch?`${R.name} ${l.ok?'is right':R.pick===-1?'ran out of time':'is wrong'}. `:l.ok?(R.game||l.aid?'Right. ':`Right, +${l.p} points. `):R.pick===-1?'Out of time. ':'Not quite. ';
 $('why').innerHTML=`<div class="say">${l.won===1?toy(cat(q.categoria),true,84):''}<p><strong>${esc(h+(l.m||''))}</strong>${esc(q.explicacion)}</p></div>${more(q)}<div class="foot"><p>${from(q)}</p><div class="go">${chat.button(...room())}<button class="main" id="next">${R.game?R.nextIs||'Back to the tower':R.i+1<R.ids.length?'Next':'See the result'}</button></div></div>`;door()}
const same=(t,q)=>NUM.read(t,q.num.u).some(v=>Math.abs(v-q.num.v)<1e-9);
function help(){R.four??=[];R.four[R.i]=1;draw(byId[R.ids[R.i]]);$('opts').querySelector('button').focus({preventScroll:true})}
function typed(){const q=byId[R.ids[R.i]],v=$('typ').value.trim();if(!NUM.read(v,q.num.u).length){$('form').querySelector('small').textContent=v?'That is not a number that we can read. Try something like 12.5.':'Type a number first.';$('typ').focus();return}
 answer(NUM.near(v,q.num)?q.correcta:-2,(q.num.pre||'')+v.replace(/[€$£%\s]|[a-z]+$/gi,'')+(q.num.u||''))}
function answer(o,txt){if(!$('card').open||R.watch||R.pick!==null||R.cut?.includes(o))return;clearInterval(tick);
 const q=byId[R.ids[R.i]],ok=o===q.correcta,t=Date.now(),aid=R.aid||R.four?.[R.i],mine=(!R.game||R.counts)&&!aid;
 R.pick=o;R.streak=ok?R.streak+1:0;R.top=Math.max(R.top,R.streak);const p=ok&&!aid?q.nivel*100+(R.streak>2?50:0):0;R.pts+=p;R.log.push({ok,o,p,txt,aid});
 if(mine){const e=P.q[q.id]||[0,0,0,0];P.q[q.id]=[e[0]+1,e[1]+ok,+ok,t]}
 if(R.game)Object.assign(R.log[0],R.settle(ok,q,o,txt));
 else{if(R.streak>P.streak[0])P.streak=[R.streak,t];R.old??=P.best[0];if(R.pts>P.best[0])P.best=[R.pts,t]}
 const w=R.log[R.i].won;save();draw(q);clockTo(0,1);play(!ok?'no':w===2?'win':w?'toy':'ok');if(ok)party($('opts').querySelector('.y'),w===2?70:w?44:22);$('next').focus({preventScroll:true});$('why').scrollIntoView({block:'nearest'})}
function next(){if(R.game){const f=R.back;close();f();return}
 chat.stop();
 if(R.i+1<R.ids.length){R.i++;R.pick=null;R.left=null;R.chat=undefined;question()}else{const r=R;close();R=r;end()}}
function close(){clearInterval(tick);chat.stop();R=null;$('card').close()}
// For the game: it opens a question, and changes what is on the card
const quiz=r=>{R={mode:['game'],i:0,log:[],pts:0,streak:0,top:0,pick:null,left:null,...r};question()};
const change=r=>{if(!R||!$('card').open)return;Object.assign(R,r);const q=byId[R.ids[R.i]];if(R.pick!==null){clearInterval(tick);clockTo(0,1)}draw(q);(R.pick!==null?$('next'):$('opts').querySelector('button:enabled'))?.focus({preventScroll:true});if(R.pick!==null)$('why').scrollIntoView({block:'nearest'})};

/* ---------- practice ---------- */
const IB=[['acc',1],['val',1],['ev',2],['val',2],['ma',2],['mac',2],['idx',2],['mm',3],['dea',3],['bt',3],['ma',3],['val',4]];
const PE=[['acc',1],['lbo',1],['ev',2],['val',2],['lbo',2],['sec',2],['dea',2],['mac',3],['lbo',3],['bt',3],['rx',3],['lbo',4]];
const mock=L=>{const u=[];for(const[c,l]of L)u.push(fresh(pool(c,l).filter(q=>!u.includes(q)))[0]);return u.filter(Boolean)};
const some=(f,n=10)=>rise(fresh(Q.filter(f)).slice(0,n)),many=f=>Q.filter(f).length;
const isTold=q=>q.fuente==='notas',isWhy=q=>!!q.plazos,isNews=q=>!!q.dato,isHead=q=>q.categoria==='bt'||q.categoria==='mm';
// Up to five of the last mistakes, and then questions from the subjects that go worst
const weak=()=>{const u=shuf(fails()).slice(0,5),r=CATS.map(c=>{const s=pool(c[0],0).filter(q=>P.q[q.id]);return[c[0],s.length?good(s)/s.length:.5+Math.random()*.1]}).sort((a,b)=>a[1]-b[1]);
 for(const[c]of r){if(u.length>9)break;const q=fresh(pool(c,0).filter(q=>!u.includes(q)&&q.nivel<4))[0];if(q)u.push(q)}return rise(u)};
const day=i=>Q.map(q=>[q,q.guion?.find(g=>g[0]===i)]).filter(x=>x[1]).sort((a,b)=>a[1][1]-b[1][1]).map(x=>x[0]);
const SES={smart:['Made for you','Your latest mistakes, and then the subjects where you do worst.',weak,()=>10],
 ib:['Investment banking mock','Twelve questions, from the three statements to a hard valuation one.',()=>mock(IB),()=>12],
 pe:['Private equity mock','Twelve questions, with more on LBOs, sectors and restructuring.',()=>mock(PE),()=>12],
 head:['Brainteasers and mental maths','Puzzles, probability and quick sums, from easy to hard.',()=>some(isHead),()=>many(isHead)],
 why:['What happens if','Rates, oil, tariffs or the euro move. What follows, in the short and the long run?',()=>some(isWhy),()=>many(isWhy)],
 news:['In the news','Politics, central banks, indices, industry and deals, with figures from late 2026 and their source.',()=>some(isNews),()=>many(isNews)],
 told:['Asked in real interviews','Topics that candidates told us about afterwards, at any bank.',()=>some(isTold),()=>many(isTold)],
 fails:['Your mistakes','Questions that you got wrong the last time.',()=>rise(shuf(fails()).slice(0,10)),()=>fails().length]};
const title=k=>k[0]==='d'?REAL[k[1]-1].t:k.startsWith('b:')?BANKS[k.slice(2)][0]:SES[k][0];
function choose(c,l){if(l)return shuf(fresh(pool(c,l)).slice(0,10));return[2,3,3,2].flatMap((k,i)=>fresh(pool(c,i+1)).slice(0,k))}
function practica(quiet){show('practica',quiet);
 $('real').innerHTML=`<div class="txt wide"><h1>Practice</h1><p>Start with the technical part of an interview that took place. The questions come in the order in which they were asked. The personal ones are in the video interview, where you answer out loud.</p></div><div class="doors">${home.doors()}</div>`;
 $('banks').innerHTML=`<h2>By bank</h2><p>Ten questions at a time, on topics that candidates say came up there.</p><div class="plates">${Object.keys(BANKS).map(t=>[t,byBank(t).length]).filter(b=>b[1]>4).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<button data-b="${t}">${plate(t,n+' questions')}</button>`).join('')}</div>`;
 $('slist').innerHTML=Object.entries(SES).map(([k,s])=>{const n=s[3]();return`<button data-s="${k}" ${n===0?'disabled':''}><b>${s[0]}</b><span>${k==='fails'&&!n?'Nothing to review for now.':s[1]}</span><em>${n||''}</em></button>`}).join('');
 $('grid').innerHTML='<span></span>'+[1,2,3,4].map(l=>`<span><b>${LV[l]}</b>${bars(l)}</span>`).join('')+CATS.map(c=>`<button class="cat" data-c="${c[0]}" data-l="0" style="${css(c)}" aria-label="${esc(c[1])}, easy to hard"><i class="sw"></i>${esc(short(c))}</button>`+[1,2,3,4].map(l=>{const p=pool(c[0],l),g=good(p),f=p.length?g/p.length:0;return`<button data-c="${c[0]}" data-l="${l}" class="${f>=PASS?'full':''}" style="${css(c)};--f:${f*100}%" aria-label="${esc(c[1])}, ${LV[l]}: ${g} of ${p.length} right">${g}/${p.length}</button>`}).join('')).join('');
 const v=Q.map(q=>P.q[q.id]).filter(Boolean),t=v.reduce((s,x)=>s+x[0],0),o=v.reduce((s,x)=>s+x[1],0);
 $('s1').textContent=v.length+'/'+Q.length;$('s2').textContent=(t?Math.round(o/t*100):0)+'%';$('s3').textContent=P.streak[0];$('s4').textContent=Object.values(P.o).reduce((s,x)=>s+x[0],0);$('s5').textContent=P.wins[0];
 $('pace').innerHTML=[[1,'Normal'],[1.5,'Half as much again'],[2,'Double']].map(([v,t])=>`<button aria-pressed="${pace===v}" data-v="${v}">${t}</button>`).join('');wipe(false)}
const wipe=y=>{$('reset').hidden=y;$('reset2').hidden=$('reset3').hidden=!y};
function start(qs,mode){if(!qs.length)return;R={mode,ids:qs.map(q=>q.id),perm:qs.map(()=>shuf([0,1,2,3])),i:0,log:[],pts:0,streak:0,top:0,pick:null,left:null,four:[]};if(view!=='practica')practica();question()}
const session=k=>start(k[0]==='d'?day(+k[1]):k.startsWith('b:')?rise(fresh(byBank(k.slice(2))).slice(0,10)):SES[k][2](),['ses',k]);
function end(){show('end');const n=R.log.length,ok=R.log.filter(x=>x.ok).length,f=ok/n,[c,l]=R.mode,lone=c!=='ses'&&c!=='bad';
 const up=lone&&l&&l<4&&f>=PASS,bad=R.ids.filter((_,i)=>!R.log[i].ok);
 $('end').innerHTML=`<div class="house"><section class="room pale res"><div><h1 tabindex="-1">${ok} out of ${n} right</h1><p>${lone?`${esc(cat(c)[1])}, ${LV[l].toLowerCase()}. `:c==='ses'?esc(title(l))+'. ':''}${up?`You are ready for ${LV[l+1].toLowerCase()}.`:f>=PASS?'You have this one under control.':f>=.5?'A good base. Go through the ones you missed and try again.':'Time to review. Read the explanations below and have another go.'}</p></div>
 <p><b>${num(R.pts)} points</b>${R.pts>(R.old??0)?', your best so far':''}. Longest streak: <b>${R.top}</b>.</p></section>
 <section class="room"><div class="go">${up?`<button class="main" data-a="up">Go up to ${LV[l+1].toLowerCase()}</button>`:''}${bad.length?`<button class="${up?'':'main'}" data-a="bad">Try ${bad.length===1?'the one':`the ${bad.length}`} you missed</button>`:''}${c!=='bad'?`<button class="${up||bad.length?'':'main'}" data-a="again">Another round</button>`:''}<button data-a="home">Back to practice</button></div>
 ${R.ids.map((id,i)=>{const q=byId[id],x=R.log[i],s=from(q);return`<details ${x.ok?'':'open'}><summary><span class="${x.ok?'y':''}" aria-label="${x.ok?'Right':'Wrong'}">${x.ok?'✓':'✕'}</span>${esc(q.pregunta)}</summary><div>${x.ok?'':`<p class="soft">Your answer: ${x.txt?esc(x.txt):x.o<0?'none in time':esc(q.opciones[x.o])}</p>`}<p><b>${esc(q.opciones[q.correcta])}</b></p><p>${esc(q.explicacion)}</p>${more(q)}${s?`<p class="soft">${s}</p>`:''}${chat.button(...doubt(i))}</div></details>`}).join('')}</section></div>`;
 $('end').querySelector('h1').focus({preventScroll:true})}

/* ---------- the parts that live in their own files ---------- */
const api={$,esc,CATS,LV,css,cat,short,plate,BANKS,REAL,num,calm,shuf,ring,play,party,save,show,go,start,choose,session,byBank,pool,fresh,at,secs,day,kept,put,quiz,card:change,shut:close,held,label:t=>{if(R)R.nextIs=t;for(const b of[$('next'),$('next2')])if(b)b.textContent=t},R:()=>R,byId:i=>Object.hasOwn(byId,i)?byId[i]:null,Q:()=>Q,O:()=>O,P:()=>P,view:()=>view,pace:()=>pace,
 talks:k=>talk.open(false,k),sums:m=>sum.begin(m),loud:v=>{if(v!==undefined){loud=v;put('superday.sound',+loud)}return loud}};
const chat=api.chat=CHAT({esc,connect:f=>talk.key(f)}),home=PORTADA(api),sum=CALCULO({...api,pad:home.pad}),talk=SALA(api),game=JUEGO(api);

/* ---------- events ---------- */
const press=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)f(b.dataset,b)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});addEventListener('popstate',()=>{if(Q.length&&!game.busy())route()});
press('slist',d=>session(d.s));press('real',d=>session('d'+d.d));press('banks',d=>session('b:'+d.b));press('grid',d=>start(choose(d.c,+d.l),[d.c,+d.l]));press('pace',d=>{pace=+d.v;put('interviewprep.pace',pace);practica(true);$('pace').querySelector('[aria-pressed=true]').focus()});
$('reset').onclick=()=>{wipe(true);$('reset3').focus()};$('reset3').onclick=()=>wipe(false);
$('reset2').onclick=()=>{P=blank();P.reset=Date.now();game.wipe();save();practica(true)};
$('quit').onclick=()=>{if(R?.watch)return next();close();practica(true)};
$('card').addEventListener('cancel',e=>{e.preventDefault();if(chat.typing()){document.activeElement.blur();return}
 if(R&&!R.game){close();practica(true)}else if(R&&(R.pick!==null||R.watch))next()});
press('opts',d=>{if(d.o)answer(+d.o)});$('opts').addEventListener('submit',e=>{e.preventDefault();typed()});press('help',d=>d.k==='4'?help():game.favour(d.k));for(const i of['why','doubt'])$(i).addEventListener('click',e=>{if(/^next2?$/.test(e.target.id))next()});
$('end').addEventListener('click',e=>{const a=e.target.dataset?.a;if(!a)return;const[c,l]=R.mode;
 if(a==='home'){R=null;practica()}
 if(a==='bad')start(R.ids.filter((_,i)=>!R.log[i].ok).map(i=>byId[i]),['bad']);
 if(a==='up')start(choose(c,l+1),[c,l+1]);
 if(a==='again')c==='ses'?session(l):start(choose(c,l),[c,l])});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.key.length!==1)return;
 const i='1234'.indexOf(e.key),k=i>=0?i:'abcd'.indexOf(e.key.toLowerCase());
 if($('card').open&&k>=0&&R&&!R.watch&&R.pick===null&&four(byId[R.ids[R.i]])){e.preventDefault();answer(R.perm[R.i][k])}});

/* ---------- start ---------- */
$('sky').innerHTML=[[43,104,130],[70,132,200],[91,330,120],[-7,596,170],[90,900,170],[2,1500,130],[88,1900,200],[-4,2500,170],[91,3000,140],[1,3500,190],[89,4100,160]].map(([x,y,w],i)=>puff('',`style="left:${x}%;top:${y}px;width:${w}px;animation-delay:-${i*13}s"`)).join('');
$('clock').innerHTML=ring(84)+'<b></b>';
$('foot').innerHTML=`<div class="fin"><button class="logo" data-go="inicio" aria-label="interviewprep, home"><svg viewBox="50 -965 6685 1175" aria-hidden="true"><use href="#logo"/></svg></button><nav aria-label="Pages">${['sala','practica','numeros','partida'].map(k=>`<button data-go="${k}">${NAMES[k]}</button>`).join('')}</nav><p>interviewprep is an independent study site, with no link to the banks that it names. The name plates are our own drawing, and those questions are written by us on topics that candidates say came up. News figures were checked on 25 December 2026, so check them again before your interview. Nothing here is investment advice.</p></div>`;
async function boot(s){
 try{const r=await Promise.all(['preguntas.json','orales.json'].map(f=>fetch(f,{cache:'no-cache'})));if(!r.every(x=>x.ok))throw 0;[Q,O]=await Promise.all(r.map(x=>x.json()))}catch{$('msg').hidden=false;$('msg').innerHTML='The questions could not be loaded. <button id="retry">Try again</button>';$('retry').onclick=()=>boot(s);return}
 Q.forEach(q=>byId[q.id]=q);game.boot();if(s?.set?.own)game.put(s.set);
 if(s?.view&&s.view!=='end')go(s.view,true);else if(!s?.view)route();
 if(s?.R&&!s.R.game&&s.R.ids.every(i=>byId[i])){R=clone(s.R);if(s.view==='end')end();else{practica(true);question()}}else if(s?.view==='end')practica(true);
 cloud()}
const hot=window.claude?.hot;hot?.snapshot(()=>({view,set:game.set(),R:R?.game?null:R}));
hot?.ready?hot.ready(boot):boot(hot?.data);
}
