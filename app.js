{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const {INK,icon,mark,TEAM,bust,tile,mini,cube,TURN,CITY,PAT,ROOMS,CUP,ring,puff}=ART,W='#fff',CATS=[ // key, name, colour, text on that colour, short name
 ['acc','Accounting','#f0714c',INK],['val','Valuation & DCF','#2f6fed',W,'Valuation'],['ev','EV & Equity Value','#f5a9c8',INK,'EV bridge'],['ma','M&A','#7a56d0',W],
 ['lbo','LBO & Private Equity','#1fae96',INK,'LBO & PE'],['rx','Restructuring','#b3243f',W],['sec','Sectors','#b5cc3a',INK],['mkt','Markets','#74c8ee',INK],
 ['mac','Macro','#0e6b5c',W],['geo','Politics & Geopolitics','#8fd19e',INK,'Geopolitics'],['idx','Stock Indices','#1d3f8f',W,'Indices'],['ind','Industry & Energy','#8a5a2b',W,'Industry'],
 ['dea','Deals in the News','#c9400b',W,'Deals'],['bt','Brainteasers','#c2349b',W],['mm','Mental Maths','#3c4a63',W,'Mental maths'],['fit','Behavioural','#f6b234',INK]];
const LV=['Easy to hard','Foundations','Intermediate','Advanced','Final round'],PASS=.8;
const MIX=['mix','Mixed',INK,W],cat=k=>CATS.find(c=>c[0]===k)||MIX,short=c=>c[4]||c[1],num=n=>n.toLocaleString('en-GB');
const SETS=[['mix','Interview mix',['acc','val','ma','lbo','mac','dea','bt','mm','fit']],['jpm','J.P. Morgan',['fit','acc','val','ev','lbo','sec','mac','bt'],'JPM'],['tec','Technicals',['acc','val','ev','ma','lbo','rx','sec']],
 ['news','Macro & news',['mkt','mac','geo','idx','ind','dea']],['all','Everything',CATS.map(c=>c[0])],['own','Choose',null]];
// Banks that candidates named: a plate of our own with the ticker and the name, not their logos
const BANKS={JPM:['J.P. Morgan','#5a3e2b'],MS:['Morgan Stanley','#1b5aa6'],PJT:['PJT Partners','#0b5d66'],BAC:['Bank of America','#23408e'],LAZ:['Lazard','#2d3138'],SAN:['Santander','#c8101e'],UBS:['UBS','#a3122a'],JEF:['Jefferies','#31465f']};
const plate=(t,r)=>`<span class="plate" style="--b:${BANKS[t][1]}"><b>${t}</b><span>${BANKS[t][0]}${r?`<small>${r}</small>`:''}</span></span>`,at=(q,t)=>q.banco?.some(b=>b[0]===t);
// Interviews that took place, in the order of `guion` in preguntas.json
const REAL=[{t:'Superday: the LBO',b:'JPM'},{t:'Superday: how banks work',b:'JPM'},{t:'Superday: macro and costs',b:'JPM'},{t:'First round',b:'JPM'},{t:'Project finance and a merger'},{t:'Relative valuation and fit'}];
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
const live=g=>{if(!g||g.v!==3||!g.F.every(k=>CATS.some(c=>c[0]===k)))return null;g=clone(g);g.p.forEach(p=>p.fav??=[1,1]);return g}; // games from older versions are dropped
async function cloud(){where(HERE);
 try{const[db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);const id=await user?.id();if(!db||!id)return;
  ref=db.doc('data/users/'+id+'/progreso');
  ref.onSnapshot(s=>{const d=s.exists?s.data():{};if(!s.metadata?.fromCache)remote=merge(blank(),d);
   const m=merge(P,d);if(canon(m)!==canon(P)){const g=m.game[1]>P.game[1];P=m;local();
    if(g&&!$('card').open&&!moving){G=live(P.game[0]);if(view==='partida')partida()}
    if(view==='practica')practica()}
   if(remote){where(ACC);push()}},()=>where(HERE))}catch{}}

const pool=(c,l)=>Q.filter(q=>(c==='mix'||q.categoria===c)&&(!l||q.nivel===l)),byBank=t=>Q.filter(q=>at(q,t));
const good=a=>a.filter(q=>P.q[q.id]?.[2]).length,fails=()=>Q.filter(q=>P.q[q.id]&&!P.q[q.id][2]);
const fresh=a=>shuf(a).sort((x,y)=>(P.q[x.id]?.[2]||0)-(P.q[y.id]?.[2]||0));
const rise=a=>a.sort((x,y)=>x.nivel-y.nivel);

/* ---------- pages ---------- */
const PAGES={inicio:'',sala:'interview',practica:'practice',numeros:'numbers',partida:'game',end:'practice'},NAMES={sala:'Video interview',practica:'Practice',numeros:'Numbers',partida:'Tower game',end:'Results'};
function show(v,quiet){const old=view;view=v;$('msg').hidden=true;for(const i in PAGES)$(i).hidden=i!==v;if(old==='sala'&&v!=='sala')talk.leave();if(old==='numeros'&&v!=='numeros')sum.stop();if(old==='inicio'&&v!=='inicio')home.stop();
 document.body.dataset.v=v;document.body.classList.toggle('on',v==='partida'&&!!G);document.querySelectorAll('nav [data-go]').forEach(b=>b.toggleAttribute('aria-current',b.dataset.go===(v==='end'?'practica':v)));document.title=(NAMES[v]?NAMES[v]+', ':'')+'interviewprep'+(NAMES[v]?'':': practise for banking and private equity interviews');
 if(old!==v&&!quiet){try{const h=PAGES[v];if(location.hash.slice(1)!==h)history.pushState(null,'',h?'#'+h:location.pathname+location.search)}catch{}scrollTo({top:0,behavior:'instant'})}}
function go(v,quiet){if(moving)return;R=null;if($('card').open)$('card').close();clearInterval(tick);v==='sala'?talk.open(quiet):v==='practica'?practica(quiet):v==='numeros'?sum.open(quiet):v==='partida'?partida(false,quiet):front(quiet)}
const front=quiet=>{show('inicio',quiet);home.draw()},route=()=>go(Object.keys(PAGES).find(k=>k!=='end'&&PAGES[k]===location.hash.slice(1))||'inicio',true);

/* ---------- sound: a few notes made here, off until the player turns it on ---------- */
let loud=kept('superday.sound')==='1',ac;
const TUNE={roll:[[196,.05],[233,.05],[196,.05],[262,.09]],step:[[440,.05]],lift:[[587,.08],[784,.16]],ok:[[523,.09],[659,.09],[784,.2]],no:[[247,.14],[196,.26]],toy:[[523,.08],[659,.08],[784,.08],[1047,.3]],win:[[523,.12],[523,.08],[659,.12],[784,.12],[1047,.18],[784,.1],[1047,.45]]};
function play(k){if(!loud)return;try{ac??=new AudioContext();ac.resume();let t=ac.currentTime+.01;for(const[f,d]of TUNE[k]){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+d*1.5);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*1.5);t+=d}}catch{}}
/* ---------- paper that falls when you are right ---------- */
function party(from,n){if(calm)return;const r=from.getBoundingClientRect(),b=document.createElement('div');b.className='party';b.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/2}px`;
 b.innerHTML=Array.from({length:n},(_,i)=>{const a=Math.random()*6.283,d=70+Math.random()*190;return`<i style="--x:${Math.cos(a)*d|0}px;--y:${Math.sin(a)*d*.75-60|0}px;--r:${Math.random()*900-450|0}deg;background:${CATS[i%16][2]}"></i>`}).join('');
 (from.closest('dialog')||document.body).append(b);setTimeout(()=>b.remove(),1300)}

/* ---------- the tower: node 0 is reception, then five rooms per floor from the bottom up ---------- */
const TOP=118,GH=64,ROOM=[[55,30],[87,30],[119,122],[243,30],[275,30]],LIFT={L:44.500,R:315.500};let T={F:[]};
function tower(F,name=''){const key=F+name;if(T.key===key)return;const n=F.length,fh=n<9?46:n<13?41:37,N=[{x:180,y:TOP+n*fh+28,w:102,h:34,to:[]}];
 F.forEach((c,f)=>ROOM.forEach(([x,w],r)=>N.push({c,f,r,x:x+w/2,y:TOP+(n-1-f)*fh+fh/2-1,w,h:fh-11,hq:r===2,cafe:r===(f%2?3:1),to:[]})));
 const link=(a,b)=>{N[a].to.push(b);N[b].to.push(a)};
 F.forEach((_,f)=>{const b=1+f*5;for(let r=0;r<4;r++)link(b+r,b+r+1);if(f){link(b,b-5);link(b+4,b-1)}});link(0,1);link(0,5);
 T={key,F,N,fh,H:TOP+n*fh+GH,k:fh<40?.84:1};const G0=T.H-16,y0=N[0].y,box=(d,k)=>`<rect class="${k}" x="${d.x-d.w/2}" y="${d.y-d.h/2}" width="${d.w}" height="${d.h}" rx="1.500"/>`;
 let s=PAT+`<g id="sun"><circle class="glow" r="46"/><circle class="disc" r="27"/><path class="crater" d="M-9-8h.01M8 5h.01M-4 12h.01M11-11h.01"/></g><g transform="translate(0 ${G0})">${CITY.back}</g><g transform="translate(0 ${G0-6})">${CITY.car}</g>`;
 // sign and partner's office
 s+=`<path class="pole" d="M110 58V88M250 58V88"/><rect class="board2" x="46" y="18" width="268" height="44" rx="3"/>`+(name?`<text class="sg" x="180" y="${name.length>12?50:51}" font-size="${name.length>12?27:32}" text-anchor="middle">${name}</text>`:'<svg x="64" y="20" width="232" height="40" viewBox="50 -965 6685 1175"><use href="#logo"/></svg>');
 s+=`<rect class="wall" x="102" y="78" width="156" height="42"/><rect class="slab" x="96" y="75" width="168" height="5"/><g id="roof"><rect class="rm" x="110" y="84" width="140" height="31" rx="1.500"/><text x="180" y="105.500" font-size="17" text-anchor="middle">Partner's office</text></g><path class="tr" d="M62 114c-8-2-8-15 0-18 8 3 8 16 0 18zM82 114c-7-2-7-12 0-15 7 3 7 13 0 15z"/>`;
 // walls, lifts and floors
 s+=`<rect class="wall" x="30" y="${TOP}" width="300" height="${G0-TOP}"/><rect class="shade" x="310" y="${TOP}" width="20" height="${G0-TOP}"/><rect class="slab" x="22" y="${TOP-4}" width="316" height="7"/>`;
 for(const k of['L','R'])s+=`<rect class="shaft" x="${LIFT[k]-8.500}" y="${TOP+5}" width="17" height="${G0-TOP-5}"/><g class="cab" id="cab${k}"><rect x="${LIFT[k]-7.500}" y="-${N[1].h/2}" width="15" height="${N[1].h}" rx="1.500"/><path d="M${LIFT[k]} -${N[1].h/2}v${N[1].h}"/></g>`;
 F.forEach((c,f)=>{const L=N.slice(1+f*5,6+f*5),y=L[0].y,h=L[0].h,C=cat(c),b=y+h/2;
  if(f)s+=`<rect class="slab" x="30" y="${y+fh/2-1}" width="300" height="3.500"/>`;
  s+=`<g class="fl" data-c="${c}" style="${css(C)};--d:${f*70}ms">`+L.map((d,r)=>d.hq?box(d,'plt')+`<rect class="tab" x="119" y="${y-h/2}" width="27" height="${h}" rx="1.500"/>${mark(c,132.500,y,h<27?.72:.88)}<text x="193.500" y="${y+5.200}" font-size="${[15.5,14.5,13.5,12.5][Math.max(0,short(C).length-9)]??11.5}" text-anchor="middle">${esc(short(C))}</text>`
   :box(d,'rm')+`<path class="gl" d="M${d.x-9} ${y-h/2}h8l-9 ${h}h-8z"/><g transform="translate(${d.x} ${b})">${d.cafe?CUP.replace('<path',`<path transform="translate(1 ${h/-2+10.500})"`):ROOMS[(f*2+r)%4](f*5+r)}</g>`).join('')+'</g>'});
 // reception and street
 s+=`<rect class="slab" x="30" y="${TOP+n*fh-1}" width="300" height="4"/><rect class="rm hall" x="58" y="${y0-17}" width="66" height="34"/><rect class="rm hall" x="236" y="${y0-17}" width="66" height="34"/><g transform="translate(91 ${y0+17})">${ART.folk(2,-9,5)}<path class="fu" d="M-20-12h40v12h-40z"/><path class="rl" d="M-14-6h28"/></g><g transform="translate(268 ${y0+17})">${ROOMS[3](2)}</g>${box(N[0],'plt')}<path class="slab" d="M122 ${y0-21}h116l5 5H117z"/><text x="180" y="${y0+6}" font-size="17" text-anchor="middle">Reception</text>`;
 s+=`<g transform="translate(0 ${G0})">${CITY.front}</g><g id="fw">${[[-30,150],[70,60],[300,40],[395,170],[-90,300],[450,320]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path style="--d:${i*.37}s;stroke:${CATS[i*2+(i>2)][2]}" d="${Array.from({length:12},(_,k)=>{const a=k*Math.PI/6;return`M${(Math.cos(a)*14).toFixed(1)} ${(Math.sin(a)*14).toFixed(1)}L${(Math.cos(a)*38).toFixed(1)} ${(Math.sin(a)*38).toFixed(1)}`}).join('')}"/></g>`).join('')}</g>`;
 $('tower').setAttribute('viewBox',`0 0 360 ${T.H}`);$('tower').innerHTML=s+'<g id="hits"></g><g id="toks"></g>';cab('L',y0,0);cab('R',N[N.length-1].y,0)}
const cab=(k,y,ms)=>{const e=$('cab'+k);e.style.transitionDuration=ms+'ms';e.style.transform=`translateY(${y}px)`};
const routes=(from,n)=>{const out={};(function go(p){if(p.length>n){out[p[n]]??=p;return}for(const t of T.N[p.at(-1)].to)if(!p.includes(t))go([...p,t])})([from]);return out};
const sunny=()=>{const h=$('tower').getBoundingClientRect().height,free=h?($('board').clientWidth*T.H/h-360)/2:0;$('sun').style.transform=free>70?`translate(${360+free*.45}px,70px)`:'translate(330px,96px)'}; // free sky at each side
function light(w,roof){document.querySelectorAll('.fl').forEach(g=>g.classList.toggle('lit',w.includes(g.dataset.c)));$('roof').classList.toggle('lit',!!roof);sunny()}
const foot=d=>d.y+d.h/2-15.500*T.k; // where a token stands in a room
function drawTokens(){const by={},p=G?.p||[];p.forEach((x,i)=>(by[x.pos]??=[]).push(i));
 const spot=i=>{if(p[i].up)return[281,TOP-19.500];const n=p[i].pos,L=by[n],d=T.N[n],o=L.indexOf(i)-(L.length-1)/2;return[!n?124+o*17+(L.length>2?14:0):d.hq?132.500+o*13+(L.length-1)*4:d.x+o*11,foot(d)]};
 if($('toks').children.length!==p.length)$('toks').innerHTML=p.map((_,i)=>`<g class="tok" data-i="${i}"><g class="bob">${mini(i)}</g></g>`).join('');
 const last=$('toks').querySelector(`[data-i="${G.turn}"]`);if(last&&last!==$('toks').lastChild)$('toks').append(last);
 [...$('toks').children].forEach(g=>{const i=+g.dataset.i,[x,y]=spot(i);g.style.transform=`translate(${x}px,${y}px) scale(${T.k})`;g.style.opacity=i===G.turn||G.phase==='over'?1:.82;g.classList.toggle('me',i===G.turn&&p.length>1)});
 $('hits').innerHTML=G?.phase==='move'&&!moving?G.dest.map((n,j)=>{const d=T.N[n],b=(k,x)=>`<rect x="${d.x-d.w/2-1}" y="${d.y-d.h/2-1}" width="${d.w+2}" height="${d.h+2}" rx="3" ${k} ${x||''}/>`,wide=d.w>90,cx=wide?d.x-d.w/2+2:d.x,cy=wide||by[n]?d.y-d.h/2+3:d.y;
  return`<g class="hit" data-n="${n}">${b(`fill="${wide?'none':'#fff'}" fill-opacity=".4" class="halo"`,'pointer-events="all"')}${b('class="edge"')}<circle cx="${cx}" cy="${cy}" r="11.500"/><text x="${cx}" y="${cy+5.500}" text-anchor="middle" font-size="16">${j+1}</text></g>`}).join(''):''}
// The way through the rooms as points: [x, y, lift, milliseconds]
function trip(path){const P=path.map(n=>T.N[n]),out=[];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],X=P[i+1];
  if(a.y===b.y){out.push([b.x,foot(b),0,190]);continue}
  const k=(a.r??b.r)?'R':'L',x=LIFT[k];if(out.at(-1)?.[0]!==x)out.push([x,foot(a),k,170,a.y]);out.push([x,foot(b),k,230,b.y]);if(!X||X.y===b.y||((X.r??b.r)?'R':'L')!==k)out.push([b.x,foot(b),0,170])}return out}

/* ---------- game ---------- */
let G=null,moving=false,set={n:1,names:['','','',''],dur:'r',dif:0,pre:'mix',own:['acc','val','lbo']},sure=false;
const keep=()=>{P.game=[G&&clone(G),Math.max(Date.now(),P.game[1]+1)];save()};
const me=()=>G.p[G.turn],solo=()=>G.p.length<2,who=()=>solo()?'':me().name+': ',full=p=>p.w.length===G.F.length;
const floors=()=>set.pre==='own'?CATS.map(c=>c[0]).filter(k=>set.own.includes(k)):sets()[2];
const place=n=>{const d=T.N[n];return!n?'Reception':d.cafe?'Coffee room':cat(d.c)[4]||cat(d.c)[1]};
const gives=n=>{const d=T.N[n];return!!n&&!d.cafe&&!me().w.includes(d.c)&&(d.hq||G.dur==='r')};
const hint=n=>{const d=T.N[n];return!n?'choose any department':d.cafe?'roll again':gives(n)?'wins its toy':d.hq&&G.dur==='c'?'boardroom':''};
const toy=(c,on,s)=>ART.toy(c[0],c[2],c[3],on,s);
let spins=0;
function die(n){const d=$('die');if(!d.firstChild)d.innerHTML=cube();const[x,y]=TURN[n];d.firstChild.style.transform=`rotateX(${x+spins*360-16}deg) rotateY(${y+spins*360+(n===3||n===4?0:20)}deg)${n===3||n===4?` rotateZ(${n===3?-20:20}deg)`:''}`}
function partida(focus,quiet){show('partida',quiet);$('setup').hidden=!!G;$('play').hidden=!G;if(!G)return setup();
 tower(G.F,G.bank?BANKS[G.bank][0]:'');const s=G.phase,p=me(),N=G.F.length,one=solo();light(p.w,s==='final'||s==='over');drawTokens();
 $('partida').classList.toggle('won',s==='over');if(!moving)die(G.die||6);$('die').hidden=!moving&&!['roll','move'].includes(s);let t='',b='';
 if(moving)t=`${who()}moving ${G.die}`;
 else if(s==='roll'){t=who()+(G.note||'roll to move');b='<button class="main" data-a="roll">Roll the die</button>'}
 else if(s==='move'){t=`${who()}you rolled a ${G.die}. Where to?`;b=G.dest.map((n,j)=>{const d=T.N[n],h=hint(n),c=!n||d.cafe?MIX:cat(d.c);return`<button class="dest" data-n="${n}" style="${css(c)}"><b>${j+1}</b><span>${esc(place(n))}${h?`<small>${h}</small>`:''}</span></button>`}).join('')}
 else if(s==='hub'){t=who()+'you are in reception. Choose any department';b=G.F.map(cat).map(c=>`<button class="dest" data-c="${c[0]}" style="${css(c)}"><b>${icon(c[0])}</b><span>${esc(short(c))}${G.dur==='r'&&!p.w.includes(c[0])?'<small>wins its toy</small>':''}</span></button>`).join('')}
 else if(s==='final'){t=who()+'you have a toy from every floor. The partner is ready';b='<button class="main" data-a="final">Go to the last question</button>'}
 else if(s==='q'){t=who()+'you have a question open';b='<button class="main" data-a="q">Back to the question</button>'}
 else{const r=p.ok/p.n;t=one?'You got the offer':`${p.name} gets the offer`;b=`<p style="flex-basis:100%">${p.ok} right out of ${p.n} questions (${Math.round(r*100)}%). ${r>=.9?'The partner would like you to start tomorrow.':r>=.75?'The whole floor voted for you.':r>=.6?'A good day. A bit more practice and nobody will catch you out.':'It was close. Go over your mistakes before the next one.'}</p><button class="main" data-a="new">Play again</button><button data-a="prac">Go to practice</button>`}
 $('say').textContent=t[0].toUpperCase()+t.slice(1);$('btns').innerHTML=b;$('score').className=one?'':'many';
 $('score').innerHTML=G.p.map((x,i)=>`<div class="pl ${i===G.turn&&s!=='over'&&!one?'on':''}" style="--p:${TEAM[i]}"><div class="por">${bust(i,s==='over'&&x.up?'ok':'',TEAM[i])}</div><div><b>${esc(x.name)}</b><span class="soft">${x.n?`${x.ok} right out of ${x.n}${x.st>1?`, ${x.st} in a row`:''}`:'No questions yet'}</span></div><strong aria-label="${x.w.length} of ${N} deal toys">${x.w.length}/${N}</strong><div class="toys">${G.F.map(k=>toy(cat(k),x.w.includes(k),one?(N>9?44:52):32)).join('')}</div></div>`).join('');
 $('rules').innerHTML=['Each floor is a department, and lifts at both ends join the floors. Each room or floor that you move counts as one step.',
  G.dur==='r'?'Quick game: a right answer in any room wins that floor\'s deal toy, the trophy that bankers get when a deal closes.':'Classic game: you win a deal toy, the trophy that bankers get when a deal closes, only in the boardroom, the wide room in the middle of each floor.',
  'If you are right, you roll again. If you are wrong, '+(one?'you carry on, but it counts in your score.':'the next player rolls.'),
  'Every question has a time limit, and when the answer is a number you type it.','You have two favours: an analyst, who rules out two answers or shows you four options, and a new question. Three right in a row bring one back.',
  G.lvl?`All the questions are at ${LV[G.lvl]} level.`:'Questions get harder as you win toys.','The coffee room gives you a free roll. In reception you choose the department.',
  'With a toy from every floor, the partner asks a last question. Answer it and you get the offer.',
  one?'Your answers count towards your progress in Practice, except when the analyst helps you.':'Games with several players do not count towards your progress.'].map(x=>`<li>${x}</li>`).join('');
 $('newg').innerHTML=s==='over'?'':sure?'<span>Leave this game?</span><button data-a="new">Yes, start another</button><button data-a="no">No</button>':'<button class="link" data-a="ask">New game</button>';
 if(focus)$('btns').querySelector('button')?.focus({preventScroll:true})}
const sets=()=>SETS.find(s=>s[0]===set.pre)||SETS[0];
// The night before: every floor of the tower is lit
function setup(){const b=(on,v,t,x='')=>`<button aria-pressed="${on}" data-v="${v}" ${x}>${t}</button>`,F=floors(),n=F.length,B=sets()[3];$('partida').classList.remove('won');
 if(n)tower(F,B?BANKS[B][0]:'');light(F,true);$('toks').innerHTML=$('hits').innerHTML='';
 $('pre').innerHTML=SETS.map(s=>b(set.pre===s[0],s[0],`<b>${s[1]}</b><small>${s[2]?s[2].length+' floors'+(s[3]?', real topics':''):'3 to 16 floors'}</small><i>${(s[2]||set.own).slice(0,8).map(k=>`<u style="${css(cat(k))}">${icon(k,15)}</u>`).join('')}</i>`)).join('');
 $('own').hidden=set.pre!=='own';$('own').innerHTML=CATS.map(c=>b(set.own.includes(c[0]),c[0],icon(c[0],18)+esc(short(c)),`style="${css(c)}"`)).join('');
 $('np').innerHTML=[1,2,3,4].map(i=>b(set.n===i,i,i)).join('');
 $('names').innerHTML=set.n>1?set.names.slice(0,set.n).map((v,i)=>`<input id="nm${i}" style="--p:${TEAM[i]}" maxlength="18" autocomplete="off" aria-label="Name ${i+1}" placeholder="Team ${i+1}" value="${esc(v)}">`).join(''):'';
 $('dur').innerHTML=b(set.dur==='r','r',`Quick<small>any room, about ${Math.round(n*1.850)}</small>`)+b(set.dur==='c','c',`Classic<small>boardrooms, about ${Math.round(n*3.700)}</small>`);
 $('dif').innerHTML=LV.map((x,i)=>b(set.dif===i,i,x)).join('');$('begin').disabled=n<3;$('begin').textContent=n<3?'Choose at least 3':'Start game'}
function begin(){G={v:3,F:floors(),bank:sets()[3],dur:set.dur,lvl:set.dif,turn:0,phase:'roll',die:0,dest:[],used:[],cur:null,note:'',p:Array.from({length:set.n},(_,i)=>({name:set.n>1?set.names[i].trim()||`Team ${i+1}`:'You',w:[],ok:0,n:0,st:0,pos:0,fav:[1,1]}))};keep();partida(true);scrollTo(0,0)}
function options(){const seen={},next=n=>[1,2,3,4,5,6].filter(k=>Object.keys(routes(n,k)).some(x=>gives(+x))).length;// rolls that would win a toy from there
 const val=n=>gives(n)?99:!n&&G.dur==='r'?50:next(n)+(T.N[n].cafe?.5:0);
 const a=Object.keys(routes(me().pos,G.die)).map(n=>[+n,val(+n)]).sort(([x,v],[y,w])=>w-v||!!T.N[y].hq-!!T.N[x].hq||x-y).map(x=>x[0])
  .filter(n=>{const d=T.N[n],k=!n?'r':d.cafe?'c':d.hq&&G.dur==='c'?'h'+d.f:'f'+d.f;return seen[k]?0:seen[k]=1});// best first: one room per floor, one coffee room
 return a.slice(0,Math.max(a.filter(gives).length+2,5))}
function roll(){if(G.phase!=='roll'||moving)return;moving=true;const n=1+Math.random()*6|0;$('btns').innerHTML='';$('say').textContent='Rolling';spins++;die(n);play('roll');
 setTimeout(()=>{moving=false;G.die=n;G.note='';G.dest=options();G.phase='move';keep();partida(true)},calm?0:950)}
function move(n){if(G.phase!=='move'||moving||!G.dest.includes(n))return;const path=routes(me().pos,G.die)[n],p=me(),W=trip(path);let i=0;
 const land=()=>{moving=false;p.pos=n;G.dest=[];const d=T.N[n];
  if(d.cafe){G.phase='roll';G.note='coffee break, roll again'}else if(!n)G.phase='hub';else return deal(d.c,d.hq);
  keep();partida(true)};
 moving=true;partida();const e=$('toks').querySelector(`[data-i="${G.turn}"]`);e.classList.add('walk');
 const f=()=>{if(i>=W.length){e.classList.remove('walk');return land()}const[x,y,lift,ms,to]=W[i++];if(calm){if(lift)cab(lift,to,0);return f()}
  e.style.transitionDuration=ms+'ms';e.style.transform=`translate(${x}px,${y}px) scale(${T.k})`;if(lift)cab(lift,to,ms);play(lift?'lift':'step');setTimeout(f,ms)};f()}
// In a bank's game its own questions come first, the ones nearest to the level
function draws(c,l){const free=a=>a.filter(q=>!G.used.includes(q.id)),own=G.bank?free(pool(c,0)).filter(q=>at(q,G.bank)):[],a=free(pool(c,l));
 return own.length?fresh(own).sort((x,y)=>Math.abs(x.nivel-l)-Math.abs(y.nivel-l))[0]:fresh(a.length?a:pool(c,l))[0]||fresh(pool(c,0))[0]}
function deal(c,hq,final){const l=final?G.lvl||4:G.lvl||Math.min(4,1+(me().w.length*4/G.F.length|0)+(hq&&G.dur==='c'?1:0)),q=draws(c,l);
 G.used.push(q.id);G.cur={id:q.id,lvl:l,perm:shuf([0,1,2,3]),hq:!!hq,final:!!final};G.phase='q';keep();partida();ask()}
const finale=()=>deal(shuf(G.F)[0],false,true);
function ask(){const c=G.cur;R={game:true,mode:['game'],ids:[c.id],perm:[c.perm],i:0,log:[],pts:0,streak:0,top:0,pick:null,left:null};question()}
// Favours: 0 the analyst takes two wrong answers away, 1 another question
const FAV=[['Ask an analyst','rules out two answers'],['Swap the question','same department']];
function favour(k){const p=me(),c=G.cur;if(!R?.game||R.pick!==null||!p.fav[k])return;p.fav[k]=0;play('step');
 if(k){const q=draws(byId[c.id].categoria,c.lvl||byId[c.id].nivel);G.used.push(q.id);Object.assign(c,{id:q.id,perm:shuf([0,1,2,3]),cut:null,aid:0,four:0});keep();ask();return}
 c.aid=1;if(byId[c.id].num&&!c.four)c.four=1;else c.cut=shuf([1,2,3]).slice(0,2);keep();draw(byId[c.id]);$('opts').querySelector('button:enabled')?.focus({preventScroll:true})}
function settle(ok,q){const p=me(),c=G.cur;p.n++;p.ok+=ok;p.st=ok?(p.st||0)+1:0;let m='',won=0;G.note='';G.cur=null;G.phase='roll';
 if(ok){if(c.final){G.phase='over';p.up=1;m='The offer is yours.';won=2;if(solo())P.wins=[P.wins[0]+1,Date.now()]}
  else{if((c.hq||G.dur==='r')&&!p.w.includes(q.categoria)){p.w.push(q.categoria);m='You win the '+short(cat(q.categoria))+' toy.';won=1}
   if(p.st%3===0){const i=p.fav.indexOf(0);if(i>=0){p.fav[i]=1;m+=` ${p.st} in a row: you get ${i?'the swap':'the analyst'} back.`}}
   G.note='roll again';if(full(p)){G.phase='final';m+=' That makes a full set.'}}}
 else{if(c.final)G.phase='final';if(!solo()){G.turn=(G.turn+1)%G.p.length;G.phase=full(me())?'final':'roll';m='Next: '+me().name+'.'}else G.note='carry on, roll again'}
 keep();return[m.trim(),won]}

/* ---------- question card ---------- */
const bars=l=>`<span class="bars" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span>`; // the level, in four bars
const seat=q=>[...q.id].reduce((a,c)=>a*7+c.charCodeAt(0)&1023,3)%8; // each question always has the same interviewer
const four=q=>!q.num||(R.game&&G.cur?G.cur.four:R.four?.[R.i]); // numbers are typed unless the player asks for the four options
function question(){const q=byId[R.ids[R.i]],done=R.pick!==null,d=$('card'),c=cat(q.categoria);clearInterval(tick);paint(d,c);
 $('tag').innerHTML=icon(c[0],24)+`<b>${(R.game&&G.cur?.final?'Last question: ':'')+esc(c[1])}</b>`;$('lv').innerHTML=bars(q.nivel)+LV[q.nivel];
 $('pass').innerHTML=(q.banco||[]).map(([t,r])=>plate(t,r)).join('');
 $('quit').hidden=!!R.game;$('q').textContent=q.pregunta;$('q').className=q.pregunta.length>170?'long':'';if(!d.open)d.showModal();draw(q);
 if(done){clockTo(0,1);return}
 d.scrollTop=0;const t=secs(q),end=Date.now()+(R.left??t*1000),f=()=>{R.left=Math.max(0,end-Date.now());clockTo(R.left/1000,t);if(!R.left)answer(-1)};f();if(R.pick===null){tick=setInterval(f,200);($('typ')||$('q')).focus({preventScroll:true})}}
const clockTo=(s,t)=>{const k=$('clock');k.hidden=R.pick!==null;k.classList.toggle('low',s<=5);k.querySelector('b').textContent=Math.ceil(s);k.querySelector('.rf').style.strokeDashoffset=100-100*s/t};
const more=q=>(q.plazos?`<dl class="run"><div><dt>Short run</dt><dd>${esc(q.plazos[0])}</dd></div><div><dt>Long run</dt><dd>${esc(q.plazos[1])}</dd></div></dl>`:'');
const from=q=>[q.dato?`Figures as of ${new Date(q.dato.fecha+'-15').toLocaleDateString('en-GB',{month:'long',year:'numeric'})}. Source: ${/^https:/.test(q.dato.url)?`<a href="${esc(q.dato.url)}" target="_blank" rel="noopener">${esc(q.dato.medio)}</a>`:esc(q.dato.medio)}.`:'',q.banco?`Candidates say that this topic came up at ${q.banco.map(b=>BANKS[b[0]][0]).join(', ').replace(/, ([^,]*)$/,' and $1')}.`:q.fuente==='notas'?'This topic came up in a real interview.':''].filter(Boolean).join(' ');
const field=(n,id)=>`<label for="${id}">${n.pre?`<span>${n.pre}</span>`:''}<input id="${id}" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" aria-label="Your answer, a number" placeholder="0">${n.u?`<span>${esc(n.u.trim())}</span>`:''}</label>`;
function draw(q){const done=R.pick!==null,perm=R.perm[R.i],cut=R.game&&!done&&G.cur?.cut||[],l=R.log[R.i],typ=!four(q);
 $('who').innerHTML=tile(seat(q),!done?'':l.ok?'ok':'no');
 $('pts').textContent=R.game?(!solo()&&!done?me().name:''):`${num(R.pts)} points${R.streak>1?`, ${R.streak} in a row`:''}`;
 $('steps').innerHTML=R.game?'':R.ids.map((_,j)=>`<i class="${j<R.log.length?(R.log[j].ok?'y':'n'):j===R.i?'now':''}"></i>`).join('');
 $('steps').setAttribute('role','img');$('steps').setAttribute('aria-label',`Question ${R.i+1} of ${R.ids.length}`);
 $('opts').innerHTML=typ?(done?`<div class="typed">${l.ok?'':`<span class="n"><small>Your answer</small>${l.txt?esc(l.txt):'None in time'}</span>`}<span class="y"><small>${l.ok&&l.txt&&!same(l.txt,q)?`You said ${esc(l.txt)}. Exact answer`:'Right answer'}</small>${esc(q.opciones[q.correcta])}</span></div>`
   :`<form class="type" id="form">${field(q.num,'typ')}<button class="main">Enter</button><small>Type a number. There are no options here.</small></form>`)
  :perm.map((o,j)=>{const y=done&&o===q.correcta,n=done&&o===R.pick&&!y;return`<button data-o="${o}" class="${y?'y':n?'n':cut.includes(o)?'cut':''}" ${done||cut.includes(o)?'disabled':''}><b aria-hidden="true">${y?'✓':n?'✕':'ABCD'[j]}</b><span>${esc(q.opciones[o])}</span></button>`}).join('');
 $('help').innerHTML=done?'':R.game?FAV.map(([a,b],i)=>`<button data-k="${i}" ${me().fav[i]?'':'disabled'}><b>${a}</b><small>${!me().fav[i]?'used':typ&&!i?'shows you four options':b}</small></button>`).join(''):typ?'<button data-k="4"><b>Show me four options</b><small>it will not count as a right answer</small></button>':'';
 if(!done){$('why').innerHTML='';return}
 const h=l.ok?(R.game||l.aid?'Right. ':`Right, +${l.p} points. `):R.pick===-1?'Out of time. ':'Not quite. ';
 $('why').innerHTML=`<div class="say">${l.won===1?toy(cat(q.categoria),true,84):''}<p><strong>${esc(h+(l.m||''))}</strong>${esc(q.explicacion)}</p></div>${more(q)}<div class="foot"><p>${from(q)}</p><button class="main" id="next">${R.game?'Back to the tower':R.i+1<R.ids.length?'Next':'See the result'}</button></div>`}
const same=(t,q)=>NUM.read(t,q.num.u).some(v=>Math.abs(v-q.num.v)<1e-9);
function help(){R.four??=[];R.four[R.i]=1;draw(byId[R.ids[R.i]]);$('opts').querySelector('button').focus({preventScroll:true})}
function typed(){const q=byId[R.ids[R.i]],v=$('typ').value.trim();if(!NUM.read(v,q.num.u).length){$('form').querySelector('small').textContent=v?'That is not a number that we can read. Try something like 12.5.':'Type a number first.';$('typ').focus();return}
 answer(NUM.near(v,q.num)?q.correcta:-2,(q.num.pre||'')+v.replace(/[€$£%\s]|[a-z]+$/gi,'')+(q.num.u||''))}
function answer(o,txt){if(!$('card').open||R.pick!==null||R.game&&G.cur?.cut?.includes(o))return;clearInterval(tick);
 const q=byId[R.ids[R.i]],ok=o===q.correcta,t=Date.now(),aid=R.game?G.cur?.aid:R.four?.[R.i],mine=(!R.game||solo())&&!aid;
 R.pick=o;R.streak=ok?R.streak+1:0;R.top=Math.max(R.top,R.streak);const p=ok&&!aid?q.nivel*100+(R.streak>2?50:0):0;R.pts+=p;R.log.push({ok,o,p,txt,aid});
 if(mine){const e=P.q[q.id]||[0,0,0,0];P.q[q.id]=[e[0]+1,e[1]+ok,+ok,t]}
 if(R.game){const[m,w]=settle(ok,q);R.log[0].m=m;R.log[0].won=w}
 else{if(R.streak>P.streak[0])P.streak=[R.streak,t];R.old??=P.best[0];if(R.pts>P.best[0])P.best=[R.pts,t]}
 const w=R.log[R.i].won;save();draw(q);clockTo(0,1);play(!ok?'no':w===2?'win':w?'toy':'ok');if(ok)party($('opts').querySelector('.y'),w===2?70:w?44:22);$('next').focus({preventScroll:true});$('why').scrollIntoView({block:'nearest'})}
function next(){if(R.game){close();partida(true);return}
 if(R.i+1<R.ids.length){R.i++;R.pick=null;R.left=null;question()}else{const r=R;close();R=r;end()}}
function close(){clearInterval(tick);R=null;$('card').close()}

/* ---------- practice ---------- */
const IB=[['fit',1],['acc',1],['val',2],['ev',2],['ma',2],['mac',2],['idx',2],['dea',3],['mm',3],['bt',3],['val',4],['fit',4]];
const PE=[['fit',1],['lbo',1],['ev',2],['acc',2],['lbo',2],['sec',2],['dea',2],['mac',3],['lbo',3],['bt',3],['rx',3],['lbo',4]];
const mock=L=>{const u=[];for(const[c,l]of L)u.push(fresh(pool(c,l).filter(q=>!u.includes(q)))[0]);return u.filter(Boolean)};
const some=(f,n=10)=>rise(fresh(Q.filter(f)).slice(0,n)),many=f=>Q.filter(f).length;
const isTold=q=>q.fuente==='notas',isWhy=q=>!!q.plazos,isNews=q=>!!q.dato,isHead=q=>q.categoria==='bt'||q.categoria==='mm';
// Up to five of the last mistakes, and then questions from the subjects that go worst
const weak=()=>{const u=shuf(fails()).slice(0,5),r=CATS.map(c=>{const s=pool(c[0],0).filter(q=>P.q[q.id]);return[c[0],s.length?good(s)/s.length:.5+Math.random()*.1]}).sort((a,b)=>a[1]-b[1]);
 for(const[c]of r){if(u.length>9)break;const q=fresh(pool(c,0).filter(q=>!u.includes(q)&&q.nivel<4))[0];if(q)u.push(q)}return rise(u)};
const day=i=>Q.map(q=>[q,q.guion?.find(g=>g[0]===i)]).filter(x=>x[1]).sort((a,b)=>a[1][1]-b[1][1]).map(x=>x[0]);
const SES={smart:['Made for you','Your latest mistakes, and then the subjects where you do worst.',weak,()=>10],
 ib:['Investment banking mock','Twelve questions, from your CV to a hard valuation one.',()=>mock(IB),()=>12],
 pe:['Private equity mock','Twelve questions, with more LBO, sectors and judgement.',()=>mock(PE),()=>12],
 head:['Brainteasers and mental maths','Puzzles, probability and quick sums, from easy to hard.',()=>some(isHead),()=>many(isHead)],
 why:['What happens if','Rates, oil, tariffs or the euro move. What follows, in the short and the long run?',()=>some(isWhy),()=>many(isWhy)],
 news:['In the news','Politics, central banks, indices, industry and deals, with figures from late 2026 and their source.',()=>some(isNews),()=>many(isNews)],
 told:['Asked in real interviews','Topics that candidates told us about afterwards, at any bank.',()=>some(isTold),()=>many(isTold)],
 fails:['Your mistakes','Questions that you got wrong the last time.',()=>rise(shuf(fails()).slice(0,10)),()=>fails().length]};
const title=k=>k[0]==='d'?REAL[k[1]-1].t:k.startsWith('b:')?BANKS[k.slice(2)][0]:SES[k][0];
function choose(c,l){if(l)return shuf(fresh(pool(c,l)).slice(0,10));return[2,3,3,2].flatMap((k,i)=>fresh(pool(c,i+1)).slice(0,k))}
function practica(quiet){show('practica',quiet);
 $('real').innerHTML=`<div class="txt wide"><h1>Practice</h1><p>Start with an interview that took place. The questions come in the order in which they were asked.</p></div><div class="doors">${home.doors()}</div>`;
 $('banks').innerHTML=`<h2>By bank</h2><p>Ten questions at a time, from the ones that candidates say came up there.</p><div class="plates">${Object.keys(BANKS).map(t=>[t,byBank(t).length]).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<button data-b="${t}">${plate(t,n>1?n+' questions':'1 question')}</button>`).join('')}</div>`;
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
 ${R.ids.map((id,i)=>{const q=byId[id],x=R.log[i],s=from(q);return`<details ${x.ok?'':'open'}><summary><span class="${x.ok?'y':''}" aria-label="${x.ok?'Right':'Wrong'}">${x.ok?'✓':'✕'}</span>${esc(q.pregunta)}</summary><div>${x.ok?'':`<p class="soft">Your answer: ${x.txt?esc(x.txt):x.o<0?'none in time':esc(q.opciones[x.o])}</p>`}<p><b>${esc(q.opciones[q.correcta])}</b></p><p>${esc(q.explicacion)}</p>${more(q)}${s?`<p class="soft">${s}</p>`:''}</div></details>`}).join('')}</section></div>`;
 $('end').querySelector('h1').focus({preventScroll:true})}

/* ---------- the parts that live in their own files ---------- */
const api={$,esc,CATS,LV,css,cat,short,plate,BANKS,REAL,num,calm,shuf,ring,play,party,save,show,go,start,choose,session,byBank,secs,day,kept,put,Q:()=>Q,O:()=>O,P:()=>P,view:()=>view,pace:()=>pace,talks:k=>talk.open(false,k),sums:m=>sum.begin(m)};
const home=PORTADA(api),sum=CALCULO({...api,pad:home.pad}),talk=SALA(api);

/* ---------- events ---------- */
const press=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)f(b.dataset,b)});
const redo=(id,v)=>{setup();$(id).querySelector(`[data-v="${v}"]`)?.focus()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});addEventListener('popstate',()=>{if(Q.length&&!moving)route()});
press('pre',d=>{set.pre=d.v;redo('pre',d.v)});press('own',d=>{set.own=set.own.includes(d.v)?set.own.filter(x=>x!==d.v):[...set.own,d.v];redo('own',d.v)});
press('np',d=>{set.n=+d.v;redo('np',d.v)});press('dur',d=>{set.dur=d.v;redo('dur',d.v)});press('dif',d=>{set.dif=+d.v;redo('dif',d.v)});
$('names').oninput=e=>set.names[+e.target.id.slice(2)]=e.target.value;$('begin').onclick=begin;
const noise=()=>{$('snd').textContent=loud?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',loud)};noise();$('snd').onclick=()=>{loud=!loud;put('superday.sound',+loud);noise();play('ok')};
const actions={roll,final:()=>G.phase==='final'&&finale(),q:()=>ask(),prac:()=>practica(),ask:()=>{sure=true;partida()},no:()=>{sure=false;partida()},
 new:()=>{sure=false;G=null;keep();partida();scrollTo(0,0)}};
press('play',d=>{if(moving)return;if(d.a)actions[d.a]();else if(d.n)move(+d.n);else if(d.c&&G.phase==='hub')deal(d.c)});
$('tower').addEventListener('click',e=>{const h=e.target.closest('.hit');if(h)move(+h.dataset.n)});
press('slist',d=>session(d.s));press('real',d=>session('d'+d.d));press('banks',d=>session('b:'+d.b));press('grid',d=>start(choose(d.c,+d.l),[d.c,+d.l]));press('pace',d=>{pace=+d.v;put('interviewprep.pace',pace);practica(true);$('pace').querySelector('[aria-pressed=true]').focus()});
$('reset').onclick=()=>{wipe(true);$('reset3').focus()};$('reset3').onclick=()=>wipe(false);
$('reset2').onclick=()=>{P=blank();P.reset=Date.now();G=null;save();practica(true)};
$('quit').onclick=()=>{close();practica(true)};
$('card').addEventListener('cancel',e=>{e.preventDefault();if(R&&!R.game){close();practica(true)}else if(R&&R.pick!==null)next()});
press('opts',d=>{if(d.o)answer(+d.o)});$('opts').addEventListener('submit',e=>{e.preventDefault();typed()});press('help',d=>d.k==='4'?help():favour(+d.k));$('why').addEventListener('click',e=>{if(e.target.id==='next')next()});
$('end').addEventListener('click',e=>{const a=e.target.dataset?.a;if(!a)return;const[c,l]=R.mode;
 if(a==='home'){R=null;practica()}
 if(a==='bad')start(R.ids.filter((_,i)=>!R.log[i].ok).map(i=>byId[i]),['bad']);
 if(a==='up')start(choose(c,l+1),[c,l+1]);
 if(a==='again')c==='ses'?session(l):start(choose(c,l),[c,l])});
addEventListener('resize',()=>{if(view==='partida'&&T.N)sunny()});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.key.length!==1)return;
 const i='1234'.indexOf(e.key),k=i>=0?i:'abcd'.indexOf(e.key.toLowerCase());
 if($('card').open){if(k>=0&&R&&R.pick===null&&four(byId[R.ids[R.i]])){e.preventDefault();answer(R.perm[R.i][k])}return}
 if(view==='partida'&&G?.phase==='move'&&!moving&&+e.key>0&&G.dest[e.key-1]!==undefined)move(G.dest[e.key-1])});

/* ---------- start ---------- */
$('sky').innerHTML=[[43,104,130],[70,132,200],[91,330,120],[-7,596,170],[90,900,170],[2,1500,130],[88,1900,200],[-4,2500,170],[91,3000,140],[1,3500,190],[89,4100,160]].map(([x,y,w],i)=>puff('',`style="left:${x}%;top:${y}px;width:${w}px;animation-delay:-${i*13}s"`)).join('');
$('clock').innerHTML=ring(84)+'<b></b>';
$('foot').innerHTML=`<div class="fin"><button class="logo" data-go="inicio" aria-label="interviewprep, home"><svg viewBox="50 -965 6685 1175" aria-hidden="true"><use href="#logo"/></svg></button><nav aria-label="Pages">${['sala','practica','numeros','partida'].map(k=>`<button data-go="${k}">${NAMES[k]}</button>`).join('')}</nav><p>interviewprep is an independent study site, with no link to the banks that it names. The name plates are our own drawing, and those questions are written by us on topics that candidates say came up. News figures were checked on 25 December 2026, so check them again before your interview. Nothing here is investment advice.</p></div>`;
async function boot(s){
 try{const r=await Promise.all(['preguntas.json','orales.json'].map(f=>fetch(f)));if(!r.every(x=>x.ok))throw 0;[Q,O]=await Promise.all(r.map(x=>x.json()))}catch{$('msg').hidden=false;$('msg').innerHTML='The questions could not be loaded. <button id="retry">Try again</button>';$('retry').onclick=()=>boot(s);return}
 Q.forEach(q=>byId[q.id]=q);G=live(P.game[0]);if(G?.cur&&!byId[G.cur.id]){G.cur=null;G.phase='roll'}
 if(s?.set?.own)set=s.set;
 if(s?.view&&s.view!=='end')go(s.view,true);else if(!s?.view)route();
 if(s?.R&&!s.R.game&&s.R.ids.every(i=>byId[i])){R=clone(s.R);if(s.view==='end')end();else{practica(true);question()}}else if(s?.view==='end')practica(true);
 cloud()}
const hot=window.claude?.hot;hot?.snapshot(()=>({view,set,R}));
hot?.ready?hot.ready(boot):boot(hot?.data);
}
