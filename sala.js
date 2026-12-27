/* The video interview: choose, check the camera, think, answer, look at it again and get feedback. The recording never leaves the browser. */
const SALA=A=>{
const{$,esc,plate,BANKS,shuf,ring,show,save,kept,put,play}=A,{bust,tile}=ART,box=$('sala');
const TYPE={fit:'Behavioural',tec:'Technical',siz:'Market sizing',mkt:'Markets and deals'};
const SETS={first:['First-round screen','Two about you, two technical and one market sizing'],fit:['Behavioural','Your CV, motivation, teamwork, mistakes'],tec:['Technical','Accounting, valuation, M&A and LBOs, explained out loud'],
 siz:['Market sizing','Footballs in the Bernabéu, petrol stations in Spain'],mkt:['Markets and deals','Rates, indices, a deal that you followed'],jpm:['J.P. Morgan','Questions that candidates were asked there']};
const HOW={video:'Video',voice:'Voice only',write:'Writing'};
let set={k:'first',n:5,how:'video',lang:'en',read:true,pics:true,f:'fit'},S=null,M=null,tick=0,run=0,dict=null,srBad=false,dictBad=false;
try{set={...set,...JSON.parse(kept('interviewprep.room','{}'))}}catch{}
const keep=()=>put('interviewprep.room',JSON.stringify(set)),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let asked2=false,fresh=true;const hook=()=>{if(asked2||!window.claude?.use)return;asked2=true;window.claude.use('dictation').then(d=>dict=d).catch(()=>{})};hook();
const mmss=s=>`${s/60|0}:${String(Math.floor(s%60)).padStart(2,'0')}`,sleep=ms=>new Promise(r=>setTimeout(r,ms)),wide=q=>TYPE[q.tipo];
const cam=()=>S?.how==='video';

/* ---------- choosing ---------- */
function open(quiet,k){leave();show('sala',quiet);if(k&&SETS[k]){set.k=k;if(TYPE[k])set.f=k;keep()}lobby()}
function lobby(){hook();const back=fresh&&Date.now()-kept('interviewprep.asked',0)<18e4;fresh=false;put('interviewprep.asked',''); // only right after the page loaded again for the permission
 const O=A.O(),P=A.P(),b=(on,n,v,t)=>`<button aria-pressed="${on}" data-${n}="${v}">${t}</button>`,L=O.filter(q=>!set.f||q.tipo===set.f);
 box.innerHTML=`<div class="house"><section class="room plan"><div class="intro"><h1>Video interview</h1><p>It works like the recorded interviews that banks use. You see the question, you have a moment to think, and then you answer before the time runs out. Afterwards you watch it, compare it with what a strong answer has, and ask Claude for feedback.</p>
  <div class="face" aria-hidden="true"><div class="cam">${bust(4)}</div></div></div>
 <div class="form"><fieldset><legend>Questions</legend><div class="picks" id="vk">${Object.entries(SETS).map(([k,s])=>b(set.k===k,'k',k,`<b>${s[0]}</b><small>${s[1]}</small>`)).join('')}</div></fieldset>
 <div class="two"><fieldset><legend>How many</legend><div class="seg" id="vn">${[1,3,5].map(n=>b(set.n===n,'n',n,n)).join('')}</div></fieldset><fieldset><legend>You answer in</legend><div class="seg" id="vl">${b(set.lang==='en','l','en','English')}${b(set.lang==='es','l','es','Spanish')}</div></fieldset></div>
 <fieldset><legend>With</legend><div class="seg" id="vh">${Object.entries(HOW).map(([k,t])=>b(set.how===k,'h',k,t)).join('')}</div></fieldset>
 ${set.how==='write'?'':`<label class="tick"><input type="checkbox" id="vr" ${set.read?'checked':''}>The interviewer reads each question aloud</label>`}
 ${back&&set.how!=='write'?'<p class="notice" role="status">If you have just allowed the camera and the microphone, the page had to load again. Go to the room once more and it will work.</p>':''}<button class="main big2" data-go3="1">${set.how==='write'?'Start':'Go to the room'}</button></div></section>
 <section class="room pale" id="vfb"></section>
 <section class="room"><h2>Or pick one question</h2><div class="chips" id="vf">${Object.entries(TYPE).map(([k,t])=>b(set.f===k,'f',k,`${t} ${O.filter(q=>q.tipo===k).length}`)).join('')}${b(!set.f,'f','','All '+O.length)}</div>
 <ul class="qs">${L.map(q=>{const p=P.o[q.id];return`<li><button data-q="${q.id}"><span>${esc(q.pregunta)}</span>${q.banco?`<em>${q.banco.map(b=>BANKS[b[0]][0]).join(', ')}</em>`:''}<small>${p?p[2]?`best ${(p[2]/10).toFixed(1)} out of 5`:'answered':`${mmss(q.hablar)} to answer`}</small></button></li>`}).join('')}</ul></section></div>`;connect()}
// Where the feedback comes from, and what is sent
async function connect(){const m=await IA.mode(),el=$('vfb');if(!el)return;const pr='The recording stays in this browser, and it is gone when you leave the page. For the feedback, Claude receives the text of your answer, a few measurements and, only if you want, three still pictures.';
 el.innerHTML=`<div><h2>Feedback from Claude</h2><p>${m==='app'?'It is ready: it uses your own Claude account, and it asks for your permission the first time.':m==='key'?'It is connected with your own Anthropic API key.':m==='web'?'Connect it with your own Anthropic API key, or copy a text and paste it into a chat with Claude. Without it you can still record, watch yourself and compare your answer with the key points.':'Copy a text from the results and paste it into a chat with Claude.'} ${pr}</p></div>${m==='web'?'<button class="main" data-key="1">Connect Claude</button>':m==='key'?'<button data-key="1">Change or delete the key</button>':''}`}
function keyBox(then){const d=$('link'),has=IA.key();d.innerHTML=`<form method="dialog"><h2 id="linkh">Connect Claude</h2><p>This site has no server and no accounts, so Claude runs here on your own Anthropic API key. It is saved only in this browser and sent only to Anthropic. Feedback on an answer costs a few cents of a dollar, and a message in a chat about one.</p>
 <ol><li>Create a key in the <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener">Claude Console</a>, with a low spending limit.</li><li>Paste it here.</li></ol>
 <label for="kk">API key</label><input id="kk" type="password" autocomplete="off" spellcheck="false" placeholder="${has?'A key is saved. Paste another to replace it':'sk-ant-'}">
 <label class="tick"><input type="checkbox" id="ks" checked>Remember it in this browser. Leave it empty on a shared computer</label><p id="ke" role="alert"></p>
 <div class="go"><button class="main" value="ok">Save the key</button>${has?'<button value="del">Delete the key</button>':''}<button value="no">Cancel</button></div></form>`;
 d.onclose=()=>{d.onclose=null;const v=d.returnValue;d.returnValue='';if(v==='del')IA.dropKey();if($('vfb'))connect();then?.(v==='ok')};
 d.querySelector('form').onsubmit=e=>{const b=e.submitter?.value||'ok';if(b!=='ok')return;const k=$('kk').value.trim();if(!/^sk-ant-\S{20,}$/.test(k)){e.preventDefault();$('ke').textContent='That does not look like an Anthropic key. They start with sk-ant-.';$('kk').focus();return}IA.saveKey(k,$('ks').checked)};d.showModal()}
function pickSet(){const O=A.O(),P=A.P(),f=t=>shuf(O.filter(t)).sort((a,b)=>(P.o[a.id]?.[0]||0)-(P.o[b.id]?.[0]||0)),t=k=>f(q=>q.tipo===k),n=set.n;
 if(set.k==='first'){const[a,b,c]=[t('fit').filter(q=>q.id!=='fit-01'),t('tec'),t('siz')];return n===1?[b[0]]:n===3?[a[0],b[0],c[0]]:[O.find(q=>q.id==='fit-01')||a[1],b[0],a[0],b[1],c[0]]}
 return(set.k==='jpm'?f(q=>q.banco?.some(b=>b[0]==='JPM')):t(set.k)).slice(0,n)}

/* ---------- the room ---------- */
function begin(qs){leave();S={qs,i:0,how:set.how,lang:set.lang,takes:[],phase:'',id:++run};show('sala');quiet(true);S.how==='write'?think():check()}
const top=()=>`<div class="bar"><span>Question ${S.i+1} of ${S.qs.length}</span><span class="soft2">${wide(q())}</span><button class="link" data-x="1">Leave</button></div>`,q=()=>S.qs[S.i];
const asked=(face='')=>`<div class="asked"><div class="who ${face}">${tile(4,'')}</div><div class="bub">${q().banco?`<div class="pl2">${q().banco.map(b=>plate(b[0],b[1])).join('')}</div>`:''}<h2 id="vq" tabindex="-1">${esc(q().pregunta)}</h2></div></div>`;
const room=h=>{box.innerHTML=`<div class="house"><section class="room navy studio">${h}</section></div>`;scrollTo({top:0,behavior:'instant'})};
const quiet=on=>document.body.classList.toggle('quiet',on); // on a phone the tab bar hides while you answer
const mirror=()=>`<div class="me">${cam()?'<video id="vv" autoplay muted playsinline></video>':`<div class="mic">${bust(1)}</div>`}<div class="lev" id="vb" aria-hidden="true">${'<i></i>'.repeat(24)}</div><span class="rec" id="rec" hidden></span></div>`;
async function check(){const id=S.id;S.phase='check';room(`<div class="bar"><span>Before you start</span><button class="link" data-x="1">Leave</button></div><div class="stage"><div><h2>${cam()?'Can you see and hear yourself?':'Can we hear you?'}</h2><p id="vm" role="status">The browser asks for permission. Choose Allow.</p><div class="go" id="vg"></div></div>${mirror()}</div>`);
 try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw{name:'none'};if(window.claude)put('interviewprep.asked',Date.now());
  const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:cam()&&{width:{ideal:1280},height:{ideal:720},facingMode:'user'}});
  put('interviewprep.asked','');if(S?.id!==id){s.getTracks().forEach(t=>t.stop());return}M={s,lv:[],pics:[]};if(cam()){$('vv').srcObject=s}hear();
  $('vm').textContent=`Say a sentence. The bars should move.${cam()?' Put the camera at the height of your eyes, with the light in front of you.':''}`;$('vg').innerHTML='<button class="sun" data-t="1">I am ready</button>';$('vg').firstChild.focus()}
 catch(e){setTimeout(()=>put('interviewprep.asked',''),8000);if(S?.id!==id)return;const n=e?.name;$('vm').textContent=n==='NotFoundError'?`We could not find a ${cam()?'camera and a microphone':'microphone'} on this device.`:n==='none'?'This browser cannot record. Try a recent Chrome, Edge or Safari.':`The ${cam()?'camera or the microphone is':'microphone is'} not available here. Allow it in the browser and try again${window.claude?', or open this page in Chrome or Safari instead of the Claude app':''}.`;
  $('vg').innerHTML=`<button class="sun" data-again="1">Try again</button>${cam()?'<button data-h2="voice">Use only my voice</button>':''}<button data-h2="write">Answer in writing</button>`}}
// How loud you are, for the bars and to find the pauses
function hear(){try{const c=new AudioContext(),a=c.createAnalyser(),d=new Float32Array(1024);a.fftSize=1024;c.createMediaStreamSource(M.s).connect(a);c.resume();M.ctx=c;M.beat=setInterval(()=>{a.getFloatTimeDomainData(d);let s=0;for(const x of d)s+=x*x;const v=Math.sqrt(s/d.length);if(S?.phase==='answer')M.lv.push(v);
 const b=$('vb');if(b){(M.bars??=[]).push(v);if(M.bars.length>24)M.bars.shift();[...b.children].forEach((x,i)=>x.style.height=Math.min(100,8+(M.bars[i]||0)*700)+'%')}},100)}catch{}}

function clock(sec,end){clearInterval(tick);S.T=sec;S.end=Date.now()+sec*1e3;const f=()=>{const l=Math.max(0,S.end-Date.now())/1e3,k=$('vt');if(!k)return clearInterval(tick);k.querySelector('b').textContent=mmss(Math.ceil(l));k.querySelector('.rf').style.strokeDashoffset=100-100*l/S.T;k.classList.toggle('low',l<=10);if(!l){clearInterval(tick);end()}};f();tick=setInterval(f,100)}
const tongue=()=>S.lang==='es'?'es':'en',gone=e=>/not_granted|unavailable/.test(e?.code);
/* Inside Claude the transcript comes from its dictation, which asks for permission the first time. Ask before the first question, not in the middle of an answer. */
function ready(){if(!dict||dictBad||S.how==='write'||S.asked)return think();S.asked=true;const id=S.id;$('vm').textContent='One more permission, for the transcript of your answers. Choose Allow if Claude asks.';$('vg').innerHTML='';
 Promise.race([dict.start({language:tongue()}),sleep(2e4).then(()=>{throw{code:'slow'}})]).catch(e=>{if(gone(e))dictBad=true}).then(()=>dict.stop().catch(()=>{})).then(()=>{if(S?.id===id&&S.phase==='check')think()})}
const dial='<div class="clock" id="vt">'+ring(132)+'<b></b></div>';
async function think(){const id=S.id,Q=q(),i=S.i;S.phase='think';live(true);
 if(S.how==='write'){room(`${top()}<div class="stage w"><div>${asked()}<label for="vw" class="vis">Your answer</label><textarea id="vw" placeholder="Write as you would say it"></textarea></div><div class="ctl">${dial}<p>Think and write.</p><button class="sun" data-done="1">Finish</button></div></div>`);S.phase='answer';S.from=Date.now();$('vw').focus({preventScroll:true});clock(Math.round((Q.pensar+Q.hablar*2)*A.pace()),done);return}
 room(`${top()}<div class="stage"><div>${asked(set.read?'talks':'')}<div class="ctl">${dial}<div><p id="vm" role="status">${set.read?'Listen to the question.':'Time to think. You can take notes on paper.'}</p><button class="sun" data-rec="1">Start my answer now</button></div></div></div>${mirror()}</div>`);
 if(cam())$('vv').srcObject=M.s;const p=Math.round(Q.pensar*A.pace());$('vt').querySelector('b').textContent=mmss(p);$('vq').focus({preventScroll:true});
 if(set.read){await Promise.race([say(Q.pregunta),sleep(4000+Q.pregunta.split(' ').length*520)]);if(S?.id!==id||S.i!==i||S.phase!=='think')return;hush();box.querySelector('.who').classList.remove('talks');$('vm').textContent='Time to think. You can take notes on paper.'}
 clock(p,()=>answer(false))}
/* The voice of the interviewer: Claude's inside Claude, and the browser's elsewhere */
let tts;async function say(t){try{if(window.claude){tts??=await window.claude.use('tts');if(tts)return await tts.speak(t,{language:'en'})}const s=window.speechSynthesis;if(!s)return;const v=s.getVoices().filter(v=>/^en/.test(v.lang)),u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.voice=v.find(v=>/en-GB/.test(v.lang)&&/Google|Natural|Daniel|Serena|Kate/.test(v.name))||v.find(v=>/en-GB/.test(v.lang))||v[0]||null;s.cancel();await new Promise(r=>{u.onend=u.onerror=r;s.speak(u)})}catch{}}
const hush=()=>{try{window.speechSynthesis?.cancel();tts?.stop?.()}catch{}};

function answer(click){if(S.phase!=='think')return;hush();clearInterval(tick);S.phase='answer';S.from=Date.now();M.lv=[];M.pics=[];M.txt={a:[],live:'',on:false};
 const T=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4'],V=['audio/webm;codecs=opus','audio/mp4','audio/webm'],mt=(cam()?T:V).find(t=>MediaRecorder.isTypeSupported?.(t));
 M.ch=[];M.rec=new MediaRecorder(M.s,{...(mt&&{mimeType:mt}),...(cam()&&{videoBitsPerSecond:1200000})});M.rec.ondataavailable=e=>e.data.size&&M.ch.push(e.data);M.rec.start(1000);
 listen(click);if(cam()){snap();M.cam=setInterval(snap,3000)}
 room(`${top()}<div class="stage"><div>${asked()}<div class="ctl">${dial}<div><p id="vm"></p><button class="sun" data-done="1">Finish my answer</button></div></div></div>${mirror()}</div>`);if(cam())$('vv').srcObject=M.s;const r=$('rec');r.hidden=false;r.textContent='Recording';heard();box.querySelector('[data-done]').focus({preventScroll:true});clock(Math.round(q().hablar*A.pace()),done)}
/* The transcript, made by the browser while you speak */
const heard=()=>{const m=$('vm');if(!m||S?.phase!=='answer')return;m.innerHTML=M.txt.on?'Look at the camera, not at the question.':dict&&!dictBad&&!M.dict?'<button data-dict="1">Turn on the transcript</button>':'Look at the camera. There is no transcript here, so afterwards you can note down what you said.'};
function listen(click){const T=M.txt;if(window.claude){if(dict&&!dictBad&&click)dictate();return} // the browser's own recognition would ask and reload the page there
 if(SR&&!srBad){try{const r=M.sr=new SR();r.lang=S.lang==='es'?'es-ES':'en-GB';r.continuous=true;r.interimResults=true;
   r.onresult=e=>{let l='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)T.a.push(x[0].transcript.trim());else l+=x[0].transcript}T.live=l};
   r.onerror=e=>{if(!/no-speech|aborted/.test(e.error)){srBad=true;T.on=false;heard()}};r.onend=()=>{r.over=true;r.gone?.();if(M?.sr===r&&S?.phase==='answer'&&!srBad)try{r.over=false;r.start()}catch{}};r.start();T.on=true}catch{srBad=true}}}
function dictate(){if(S?.phase!=='answer'||M.dict)return;const T=M.txt,m=M,off=()=>{if(M===m){M.dict=false;T.on=false;heard()}};M.off?.forEach(f=>f?.());M.dict=true;T.on=true;
 M.off=[dict.onPartial(({text})=>T.live=text),dict.onFinal(({text})=>{if(text.trim())T.a.push(text.trim());T.live=''}),dict.onState(({state,reason})=>{if(state==='idle'&&reason!=='stopped'&&S?.phase==='answer')off()})];
 dict.start({language:tongue()}).catch(e=>{if(gone(e))dictBad=true;off()});heard()}
async function snap(){const v=$('vv');if(!v?.videoWidth)return;const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*v.videoHeight/v.videoWidth);c.getContext('2d').drawImage(v,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.7));if(b&&M)M.pics.push(b)}

async function done(){if(S.phase!=='answer')return;const id=S.id;clearInterval(tick);S.phase='saving';const used=Math.min((Date.now()-S.from)/1e3,S.T),Q=q();let t={q:Q,how:S.how,lang:S.lang,used,limit:S.T,self:[]};
 if(S.how==='write')t.text=$('vw').value.trim();
 else{clearInterval(M.cam);const m=$('vm');if(m)m.textContent='Saving your answer.';const r=M.rec,end=new Promise(k=>r.onstop=k);try{r.stop()}catch{}
  await Promise.all([Promise.race([end,sleep(3000)]),M.sr&&!srBad&&!M.sr.over?Promise.race([new Promise(k=>{M.sr.gone=k;try{M.sr.stop()}catch{k()}}),sleep(1500)]):0,M.dict?Promise.race([dict.stop().catch(()=>{}),sleep(2500)]):0]);
  if(S?.id!==id)return;M.off?.forEach(f=>f?.());t.text=[...M.txt.a,M.txt.live].join(' ').replace(/\s+/g,' ').trim();t.heard=!!t.text;const b=new Blob(M.ch,{type:r.mimeType||(cam()?'video/webm':'audio/webm')});t.url=b.size?URL.createObjectURL(b):'';
  const n=M.pics.length;t.pics=n>2?[.2,.5,.85].map(x=>M.pics[Math.min(n-1,x*n|0)]):[...M.pics];Object.assign(t,pauses(M.lv));M.sr=M.dict=null}
 if(S.takes[S.i]?.url)URL.revokeObjectURL(S.takes[S.i].url);S.takes[S.i]=t;if(!Q.de){const P=A.P(),e=P.o[Q.id]||[0,0,0,0];P.o[Q.id]=[e[0]+1,e[1],e[2],Date.now()];save()}review()}
function pauses(L){if(L.length<10)return{};const s=[...L].sort((a,b)=>a-b),g=Math.max(.01,s[s.length*.15|0]*3),on=L.map(v=>v>g),a=on.indexOf(true),b=on.lastIndexOf(true);if(a<0)return{quiet:true};let m=0,c=0,n=0;for(let i=a;i<=b;i++){if(on[i]){c=0}else m=Math.max(m,++c);if(on[i])n++}return{first:a/10,pause:m/10}}

/* ---------- looking at it again ---------- */
const FILL={en:/\b(um+|uh+|er+m*|like|you know|basically|actually|sort of|kind of|i mean|right)\b/gi,es:/(^|[\s,.])(eh+|em+|o sea|bueno|pues|en plan|digamos|este|vale|como que)(?=[\s,.]|$)/gi};
function facts(t){const w=t.text?t.text.split(/\s+/).length:0,o=[];o.push(['Time used',`${mmss(t.used)} of ${mmss(t.limit)}`]);o.push(['Words',String(w)]);
 if(t.how!=='write'&&w>15&&t.used>5){const p=Math.round(w/(t.used/60));o.push(['Pace',`${p} words a minute${p<110?', slow':p>170?', fast':''}`]);const f=(t.text.match(FILL[t.lang])||[]).length;o.push(['Possible fillers',String(f)])}
 if(t.pause>0)o.push(['Longest pause',`${t.pause.toFixed(1)} s`]);if(t.first>2)o.push(['Silence before you spoke',`${t.first.toFixed(1)} s`]);if(t.quiet)o.push(['Sound','almost none']);return o}
const live=on=>M?.s?.getTracks().forEach(t=>t.enabled=on); // the camera rests while you look at your answer
function review(){S.phase='review';clearInterval(tick);live(false);const t=S.takes[S.i],Q=t.q,P=Q.puntos||[],w=t.how==='write',last=S.i+1>=S.qs.length;
 box.innerHTML=`<div class="house"><section class="room navy studio">${top()}<div class="stage back"><div>${asked()}<dl class="facts" id="vx"></dl></div>${w?'':`<div class="me">${t.url?t.how==='video'?`<video id="vp" controls playsinline src="${t.url}"></video>`:`<div class="mic">${bust(1)}</div><audio controls src="${t.url}"></audio>`:'<p>The recording could not be saved.</p>'}</div>`}</div></section>
 <section class="room said"><div><h2>What you said</h2><p class="soft">${w?'You can still change it.':t.heard?'This was written down while you spoke. Correct what it misheard, because the feedback is based on this text.':'There is no transcript this time. Write down what you said, in a few lines, to get feedback on it.'}</p><label for="va" class="vis">Your answer</label><textarea id="va">${esc(t.text)}</textarea><div id="vfb2"></div></div>
 ${P.length?`<div class="self"><h2>What a strong answer has</h2><p class="soft">Tick what you did.</p><ul>${P.map((p,i)=>`<li><label class="tick"><input type="checkbox" data-self="${i}" ${t.self[i]?'checked':''}>${esc(p)}</label></li>`).join('')}</ul>${Q.error?`<p><b>Common mistake.</b> ${esc(Q.error)}</p>`:''}${Q.modelo?`<details><summary>${Q.tipo==='siz'?'One way to work it out':'An example of a good answer'}</summary>${Array.isArray(Q.modelo)?`<ol>${Q.modelo.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:`<p>${esc(Q.modelo)}</p>`}${Q.dato?`<p>${Q.dato.rango?`<b>Reasonable range: ${esc(Q.dato.rango)}.</b> `:''}${esc(Q.dato.texto||'')} ${Q.dato.url?`<a href="${esc(Q.dato.url)}" target="_blank" rel="noopener">${esc(Q.dato.medio)}</a>`:''}</p>`:''}</details>`:''}</div>`:''}</section>
 <section class="room pale" id="vai" aria-live="polite"></section>
 <section class="room pale" id="vq2">${A.chat.html(...doubt())}</section>
 <section class="room next"><button data-t="1">${w?'Write it again':'Record it again'}</button><button class="main" data-next="1">${last?'See the summary':'Next question'}</button></section></div>`;
 const v=$('vp');if(v)v.onloadedmetadata=()=>{if(v.duration===1/0){v.currentTime=1e7;v.ontimeupdate=()=>{v.ontimeupdate=null;v.currentTime=0}}};count();feedback();$('vq').focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})}
const count=()=>{$('vx').innerHTML=facts(S.takes[S.i]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')};
// What Claude needs for a chat about it. In claude.ai the answer stays out, because it would travel in an address
function doubt(){const t=S.takes[S.i],q=t.q,a=[`Question (${IA.KIND[q.tipo]}, answered ${t.how==='write'?'in writing':'out loud'}): ${q.pregunta}`,q.puntos?.length?`What a strong answer has: ${q.puntos.join('; ')}`:'',q.error?`Common mistake: ${q.error}`:'',q.modelo?`Example of a good answer: ${[].concat(q.modelo).join(' ')}`:'',q.dato?`Real figure: ${[q.dato.rango,q.dato.texto].filter(Boolean).join('. ')}`:''].filter(Boolean);
 return[`v:${S.id}:${S.i}`,{pub:a.join('\n'),notes:()=>[...a,t.text?`My answer: ${t.text}`:'',t.fb?`Feedback that I got: ${t.fb.verdict} To change: ${t.fb.fix.join(' ')}`:''].filter(Boolean).join('\n'),kind:'talk'}]}
const request=t=>({type:t.q.tipo,how:t.how,lang:t.lang,q:t.q.pregunta,points:t.q.puntos,trap:t.q.error,model:t.q.modelo,check:t.q.dato&&[t.q.dato.rango,t.q.dato.texto].filter(Boolean).join('. '),measures:facts(t).map(([a,b])=>`${a}: ${b}`),text:t.text});
async function feedback(msg){const el=$('vai'),t=S.takes[S.i],m=await IA.mode();if(!el?.isConnected)return;if(t.fb)return result(t);
 const pic=t.pics?.length&&(m==='app'||m==='key');
 el.innerHTML=`<h2>Feedback from Claude</h2>${msg?`<p class="alert" role="alert">${esc(msg)}</p>`:''}<p>${m==='web'?'Connect Claude with your API key to get it here, or copy the text and paste it into any chat with Claude.':m==='copy'?'Copy the text and paste it into a chat with Claude. It has the question, your answer and how to mark it.':'Marks from 1 to 5, what to change first, facts to correct, a stronger version of your answer and the next question that they would ask you.'}</p>
 ${pic?`<label class="tick"><input type="checkbox" id="vz" ${set.pics?'checked':''}>Send three still pictures too, for comments on framing, light and eye line</label>`:''}
 <div class="go">${m==='app'||m==='key'?'<button class="main" data-ask="1">Get feedback</button>':m==='web'?'<button class="main" data-key2="1">Connect Claude</button>':''}<button class="${m==='copy'?'main':''}" data-copy="1">Copy the text for Claude</button></div><p id="vc" role="status"></p>`}
async function ask(){const t=S.takes[S.i],el=$('vai'),id=S.id,i=S.i;if(!t.text.trim()){feedback('There is no answer to mark yet. Write what you said in the box above.');$('va').focus();return}
 const pics=$('vz')?.checked?t.pics:[],ctl=t.ctl=new AbortController();el.innerHTML='<h2>Claude is reading your answer</h2><p>It usually takes between ten seconds and one minute.</p><div class="load" aria-hidden="true"><i></i></div><button data-stop="1">Stop</button>';
 try{t.fb=await IA.ask(request(t),{signal:ctl.signal,images:pics});t.avg=t.fb.marks.reduce((s,m)=>s+m.mark,0)/t.fb.marks.length;if(!t.q.de){const P=A.P(),e=P.o[t.q.id]||[1,0,0,0],v=Math.round(t.avg*10);P.o[t.q.id]=[e[0],v,Math.max(e[2],v),Date.now()];save()}if(S?.id===id&&S.i===i&&S.phase==='review'){result(t);play('ok')}}
 catch(e){if(S?.id===id&&S.i===i&&S.phase==='review')feedback(e?.text??'Claude could not answer this time. Try again in a moment.')}}
function result(t){const f=t.fb,L=(h,a,c='')=>a.length?`<div class="${c}"><h3>${h}</h3><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'';
 $('vai').innerHTML=`<div class="grade"><div><h2>${t.avg.toFixed(1)} out of 5</h2><p>${esc(f.verdict)}</p></div><dl class="marks">${f.marks.map(m=>`<div><dt>${esc(m.name)}</dt><dd><i style="--n:${m.mark}" role="img" aria-label="${m.mark} out of 5"></i></dd><p>${esc(m.why)}</p></div>`).join('')}</dl></div>
 <div class="cols">${L('Change this first',f.fix.map(esc),'fix')}${L('What worked',f.good.map(esc))}${L('Facts to correct',f.wrong.map(w=>`${w.said?`<s>${esc(w.said)}</s> `:''}${esc(w.right)}`))}${L('What was missing',f.missed.map(esc))}</div>
 ${f.better?`<div class="better"><h3>A stronger version of your answer</h3>${f.better.split(/\n+/).map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}
 ${f.follow?`<div class="follow"><div><h3>They would now ask you</h3><p>${esc(f.follow)}</p></div><button class="main" data-fol="1">Answer it</button></div>`:''}<p class="soft">Written by Claude, which can be wrong. Check the facts that matter.</p>`}
function summary(){S.phase='sum';stopMedia();quiet(false);const L=S.takes.filter(Boolean),M2=L.filter(t=>t.fb),by={};M2.forEach(t=>t.fb.marks.forEach(m=>(by[m.name]??=[]).push(m.mark)));const w=Object.entries(by).map(([k,a])=>[k,a.reduce((x,y)=>x+y)/a.length]).sort((a,b)=>a[1]-b[1]),avg=M2.length?M2.reduce((s,t)=>s+t.avg,0)/M2.length:0;
 box.innerHTML=`<div class="house"><section class="room pale"><h1 tabindex="-1">${avg?`${avg.toFixed(1)} out of 5 on average`:`${L.length} ${L.length===1?'answer':'answers'} recorded`}</h1><p class="in">${w.length?`Work on ${w[0][0].toLowerCase()} first: it is your lowest mark, ${w[0][1].toFixed(1)}. Your best is ${w.at(-1)[0].toLowerCase()}, ${w.at(-1)[1].toFixed(1)}.`:'Go back to any of them to watch it, tick what you covered or get feedback.'}</p></section>
 <section class="room"><ul class="qs">${S.takes.map((t,i)=>t?`<li><button data-see="${i}"><span>${esc(t.q.pregunta)}</span><small>${mmss(t.used)}${t.avg?`, ${t.avg.toFixed(1)} out of 5`:''}</small></button></li>`:'').join('')}</ul><div class="go"><button class="main" data-more="1">Another interview</button><button data-x="1">Change the settings</button></div></section></div>`;box.querySelector('h1').focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})}

/* ---------- leaving ---------- */
function stopMedia(){clearInterval(tick);hush();if(!M)return;clearInterval(M.beat);clearInterval(M.cam);try{M.rec?.state==='recording'&&M.rec.stop()}catch{}try{M.sr?.abort?.()}catch{}if(M.dict)dict.stop().catch(()=>{});M.s?.getTracks().forEach(t=>t.stop());M.ctx?.close().catch(()=>{});M=null}
function leave(){quiet(false);stopMedia();S?.takes.forEach(t=>{t?.ctl?.abort();if(t?.url)URL.revokeObjectURL(t.url)});S=null;run++}
const again=()=>{const t=S.takes[S.i];t?.ctl?.abort();if(t)t.fb=null;if(S.how==='write')return think();M?.s?.active?think():check()};

box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,re=(id)=>{keep();lobby();$(id).querySelector('[aria-pressed=true]').focus({preventScroll:true})};
 if(d.k){set.k=d.k;re('vk')}else if(d.n){set.n=+d.n;re('vn')}else if(d.l){set.lang=d.l;re('vl')}else if(d.h){set.how=d.h;re('vh')}else if(d.f!==undefined){set.f=d.f;re('vf')}
 else if(d.go3)begin(pickSet());else if(d.q)begin([A.O().find(q=>q.id===d.q)]);else if(d.key)keyBox();else if(d.key2)keyBox(ok=>feedback(ok?'':undefined));
 else if(d.x){leave();lobby();scrollTo({top:0,behavior:'instant'})}else if(d.again)check();else if(d.h2){S.how=d.h2;d.h2==='write'?(stopMedia(),think()):check()}
 else if(d.t)S.phase==='check'?ready():again();else if(d.rec)answer(true);else if(d.done)done();else if(d.dict)dictate();
 else if(d.ask)ask();else if(d.stop)S.takes[S.i].ctl?.abort();else if(d.copy)copy();
 else if(d.next){S.takes[S.i]?.ctl?.abort();if(S.i+1<S.qs.length){S.i++;S.takes[S.i]?review():S.how==='write'||M?.s?.active?think():check()}else summary()}
 else if(d.fol){const t=S.takes[S.i];S.qs.splice(S.i+1,0,{id:t.q.id+'+',de:t.q.id,tipo:t.q.tipo,pregunta:t.fb.follow,pensar:20,hablar:90});S.takes.splice(S.i+1,0,undefined);S.i++;S.how==='write'||M?.s?.active?think():check()}
 else if(d.see!==undefined){S.i=+d.see;review()}else if(d.more)begin(pickSet())});
box.addEventListener('change',e=>{const t=e.target;if(t.id==='vr'){set.read=t.checked;keep()}else if(t.id==='vz'){set.pics=t.checked;keep()}else if(t.dataset.self)S.takes[S.i].self[t.dataset.self]=t.checked});
box.addEventListener('input',e=>{if(e.target.id==='va'){S.takes[S.i].text=e.target.value.trim();count()}});
async function copy(){const t=IA.paste(request(S.takes[S.i]));let ok=true;try{await navigator.clipboard.writeText(t)}catch{ok=false}const el=$('vc');if(!el)return;if(ok)el.innerHTML='Copied. Paste it into <a href="https://claude.ai/new" target="_blank" rel="noopener">a new chat with Claude</a>.';else{el.innerHTML='<label for="vcp">Copy this text and paste it into a chat with Claude.</label><textarea id="vcp" readonly></textarea>';$('vcp').value=t;$('vcp').select()}}
return{open,leave,key:keyBox}};
