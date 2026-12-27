/* The home page: a bank cut open in the sky, with one way to practise on each floor. */
const PORTADA=A=>{
const{$,esc,CATS,css,cat,short,plate,BANKS,num,go,start,choose,talks,byBank,secs}=A,{puff,balls,desk,street,ring,bust,toy,cube,mini,TURN}=ART;
let H=null,D=null,tick=0,seen=[];

/* ---------- the roof: a question that you can answer at once ---------- */
const easy=()=>A.Q().filter(q=>q.nivel<3&&['acc','val','ev','lbo','ma','mac','mkt'].includes(q.categoria)&&!q.dato&&q.pregunta.length<118&&Math.max(...q.opciones.map(o=>o.length))<25);
function roof(q){const L=easy();q??=L.find(q=>q.id==='lbo-2-01')||L[0];H={q,o:A.shuf([0,1,2,3]),pick:null};seen.push(q.id);talk()}
function talk(){const{q,o,pick}=H,done=pick!==null,ok=pick===q.correcta;
 $('ra').innerHTML=`<div class="bub"><p class="${done?'soft':'ques'}">${esc(done?q.pregunta:q.pregunta)}</p>${done?`<p><b>${ok?'Right.':'Not quite.'}</b> ${esc(q.explicacion)}</p>`:''}</div><div class="head">${bust(4,!done?'':ok?'ok':'no')}</div>`;
 $('rb').innerHTML=`<div class="bub mine">${done?`<div class="four">${[pick,...(ok?[]:[q.correcta])].map(i=>`<span class="${i===q.correcta?'y':'n'}">${esc(q.opciones[i])}</span>`).join('')}</div><button class="sun" data-h="next">Another question</button>`:`<div class="four">${o.map(i=>`<button data-o="${i}">${esc(q.opciones[i])}</button>`).join('')}</div>`}</div><div class="head">${bust(1,done&&ok?'ok':'')}</div>`}

/* ---------- fourth floor: a sum on the wall ---------- */
function wall(k){D={q:NUM.sum(k||1),v:'',end:0,done:false};clearInterval(tick);wallDraw()}
function wallDraw(){const d=D,u=d.q.num;$('wq').textContent=d.q.pregunta;$('wv').textContent=(u.pre||'')+(d.v||'')+(d.v?u.u||'':'');$('wv').classList.toggle('empty',!d.v);
 $('wk').querySelector('[data-k="="]').textContent=d.done?'Next':'Enter';$('wall').className='calc '+(d.done?d.ok?'y':'n':'');
 $('wn').innerHTML=d.done?`<b>${d.ok?'Right.':d.v?`It is ${NUM.show(u)}.`:`Out of time. It is ${NUM.show(u)}.`}</b> ${esc(d.q.explicacion)}`:d.end?'':'The clock starts with your first key.';if(!d.end)clock(30)}
const clock=s=>{$('wt').querySelector('.rf').style.strokeDashoffset=100-s/.3;$('wt').querySelector('b').textContent=Math.ceil(s)};
function wallKey(k){const d=D;if(d.done){if(k==='=')wall(1+(Math.random()*2|0));return}
 if(!d.end){d.end=Date.now()+3e4;tick=setInterval(()=>{const l=Math.max(0,d.end-Date.now())/1e3;clock(l);if(!l){clearInterval(tick);d.done=true;d.ok=false;d.v='';wallDraw()}},100)}
 if(k==='='){if(!d.v)return;clearInterval(tick);d.done=true;d.ok=NUM.near(d.v,d.q.num)}else if(k==='<')d.v=d.v.slice(0,-1);else if(d.v.length<9)d.v+=k;wallDraw()}

const KEYS=['7','8','9','4','5','6','1','2','3','.','0','<'];
const pad=()=>KEYS.map(k=>`<button data-k="${k}" ${k==='<'?'aria-label="Delete"':''}>${k==='<'?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8.500 5H21v14H8.500L3 12zM11.500 9l6 6M17.500 9l-6 6"/></svg>':k}</button>`).join('')+'<button class="eq" data-k="=">Enter</button>';

function draw(){const Q=A.Q(),O=A.O(),n=t=>O.filter(q=>q.tipo===t).length,say=(k,i)=>O.filter(q=>q.tipo===k)[i]?.pregunta||'';
 const T=[['fit','Behavioural',say('fit',0)],['tec','Technical',say('tec',1)],['mkt','Markets and deals',say('mkt',0)]];
 const BK=Object.keys(BANKS).map(t=>[t,byBank(t).length]).filter(b=>b[1]>2).sort((a,b)=>b[1]-a[1]);
 $('inicio').innerHTML=`
<section class="hero"><div class="lead"><h1>Walk in knowing what they will ask</h1><p>Practise for investment banking and private equity interviews in Europe. Answer on camera and get feedback, do the sums against the clock, and go through questions from real interviews.</p><div class="go"><button class="main" data-go="sala">Start a video interview</button><button data-go="practica">Practise questions</button></div></div>
 <div class="roof"><div class="turn" id="ra"></div><div class="turn b" id="rb"></div>${desk()}</div></section>
<div class="tower"><div class="top" aria-hidden="true"><i class="hut"></i><i class="mast"></i><i class="pot"></i></div>
<div class="house big"><div class="lift" aria-hidden="true"><div class="cab"><b id="cabn">5</b><svg viewBox="-16 -20 32 38">${mini(0)}</svg><i></i></div></div>
<section class="floor f5" data-f="5"><div class="room navy video"><div class="txt"><h2>Answer on camera, like the real thing</h2><p>Many banks open with a recorded video interview. The question appears, you get 30 seconds to think, and then you talk to a lens. Do it here first. Claude reads what you said and tells you what worked, what was wrong and what you left out.</p>
  <ul class="sets">${T.map(([k,t,e])=>`<li><button data-v="${k}"><b>${t}</b><span>${esc(e)}</span></button></li>`).join('')}</ul><button class="sun" data-go="sala">Start a video interview</button></div>
  <div class="shot" aria-hidden="true"><div class="mon"><p>${esc(say('tec',1))}</p><div class="cam">${bust(6)}<span class="rec">Recording 0:42</span><span class="wave">${'<i></i>'.repeat(22)}</span></div></div>
  <div class="note"><b>Example of feedback</b><dl><div><dt>Accuracy</dt><dd style="--n:4"></dd></div><div><dt>Structure</dt><dd style="--n:3"></dd></div><div><dt>Depth</dt><dd style="--n:2"></dd></div><div><dt>Delivery</dt><dd style="--n:4"></dd></div></dl><p><b>Change first:</b> you never said how the debt is repaid. Free cash flow pays it down, and that is part of the return.</p></div></div></div>
</section>
<section class="floor f4" data-f="4"><div class="room pitch"><div class="txt"><h2>How many footballs fit in the Bernabéu?</h2><p>${n('siz')} market sizing questions to think through out loud. What counts is your structure, your assumptions and your sums, not the exact number.</p><button class="main" data-v="siz">Try market sizing</button></div><div class="heap">${balls(420,8)}</div></div>
 <div class="room sunny"><div class="txt"><h2>Thirty seconds, no multiple choice</h2><p>Type the answer, as you would have to say it. New numbers every time, in ${NUM.SUMS.length} kinds of sum and ${NUM.PROB.length} kinds of longer problem: EV bridges, WACC, accretion, LBO returns, recoveries. Each one shows its steps.</p>
  <div class="go"><button class="main" data-n="ten">Ten sums</button><button data-n="dash">60-second sprint</button><button data-n="prob">Longer problems</button></div></div>
  <div class="calc" id="wall"><div class="scr"><div><p id="wq"></p><output id="wv"></output></div><div id="wt">${ring(76)}<b></b></div></div><p id="wn" aria-live="polite"></p><div class="pad" id="wk">${pad()}</div></div></div></section>
<section class="floor f3" data-f="3"><div class="room hall"><div class="txt wide"><h2>Behind each door, a real interview</h2><p>The technical part of six interviews, as candidates told them and in the same order. Open a door to walk in.</p></div>
  <div class="doors">${doors()}</div>
  <div class="txt wide row"><p>Or practise with every question that we know came up at one bank.</p><div class="plates">${BK.map(([t,k])=>`<button data-b="${t}">${plate(t,k+' questions')}</button>`).join('')}</div></div></div></section>
<section class="floor f2" data-f="2"><div class="room pale"><div class="txt wide"><h2>${num(Q.length)} questions on one shelf</h2><p>Fifteen subjects, from the first accounting question to final-round LBOs, macro, politics and brainteasers. Every answer is explained, and if the explanation is not enough, you can ask Claude about it. Each question has its own time limit. Take a folder to start.</p></div>
  <div class="shelf">${CATS.map((c,i)=>`<button data-c="${c[0]}" style="${css(c)};--h:${[0,14,5,20,9,16,3,12][i*5%8]}px" aria-label="${esc(c[1])}, ${Q.filter(q=>q.categoria===c[0]).length} questions"><span>${esc(short(c))}</span><i>${Q.filter(q=>q.categoria===c[0]).length}</i></button>`).join('')}</div>
  <div class="go"><button class="main" data-go="practica">See all the ways to practise</button></div></div></section>
<section class="floor f1" data-f="1"><div class="room lobby"><div class="txt"><h2>Or climb the bank and play for it</h2><p>A board game for one to four players, on one screen or online with each of you at home. Roll the die and the lift takes you to a department. Get its question right and you win its deal toy. With the full set, the partner asks you one last question.</p><button class="main" data-go="partida">Play the tower game</button></div>
  <div class="prize" aria-hidden="true"><div class="toys">${CATS.filter((_,i)=>[0,1,4,8,10,12,13].includes(i)).map(c=>toy(c[0],c[2],c[3],true,118)).join('')}<div class="dice">${cube()}</div></div></div></div></section>
</div>${street()}</div>`;
 const d=$('inicio').querySelector('.dice .cube'),[x,y]=TURN[5];d.style.transform=`rotateX(${x-18}deg) rotateY(${y+28}deg)`;roof();wall();watch()}
const doors=()=>A.REAL.map((r,i)=>{const q=A.day(i+1);return`<button class="door" data-d="${i+1}" style="--b:${r.b?BANKS[r.b][1]:'#45588f'}"><span class="gap"><i>${esc(q[0]?.pregunta||'')}</i></span><span class="leaf">${r.b?plate(r.b):'<b>Bank not given</b>'}<i></i></span><span class="cap"><strong>${esc(r.t)}</strong><small>${r.b?BANKS[r.b][0]+', ':''}${q.length}&nbsp;questions</small></span></button>`}).join('');

/* ---------- the lift shows the floor that is in the middle of the screen ---------- */
let io=null;function watch(){io?.disconnect();if(!('IntersectionObserver'in window))return;io=new IntersectionObserver(L=>{for(const e of L)if(e.isIntersecting)$('cabn').textContent=e.target.dataset.f},{rootMargin:'-49% 0px -49% 0px'});document.querySelectorAll('.floor').forEach(f=>io.observe(f))}

$('inicio').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.o&&H.pick===null){H.pick=+d.o;talk();$('rb').querySelector('[data-h]').focus({preventScroll:true})}
 else if(d.h){const L=easy().filter(q=>!seen.includes(q.id));if(!L.length)seen=[];roof(A.shuf(L.length?L:easy())[0]);$('rb').querySelector('button').focus({preventScroll:true})}
 else if(d.k)wallKey(d.k);else if(d.v)talks(d.v);else if(d.n)A.sums(d.n);else if(d.d)A.session('d'+d.d);else if(d.b)A.session('b:'+d.b);else if(d.c)start(choose(d.c,0),[d.c,0])});
// The keyboard also writes on the wall while it is on screen
addEventListener('keydown',e=>{if($('inicio').hidden||!D||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||/INPUT|TEXTAREA/.test(e.target.tagName))return;const r=$('wall').getBoundingClientRect();if(r.top>innerHeight*.75||r.bottom<innerHeight*.25)return;
 const k=/^\d$/.test(e.key)?e.key:e.key==='.'||e.key===','?'.':e.key==='Backspace'?'<':e.key==='Enter'&&!(e.target.closest?.('button')&&!e.target.closest('#wk'))?'=':'';if(k){e.preventDefault();wallKey(k)}});
return{draw,doors,pad,stop:()=>clearInterval(tick)}};
