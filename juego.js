/* The tower game. Each floor of the bank is a department, and the die decides where the lift stops: nobody chooses.
   It is played alone, by teams on one screen, or online with each player at home (red.js carries the messages). */
const JUEGO=A=>{
const{$,esc,CATS,LV,css,cat,short,BANKS,calm,shuf,play,party,save,kept,put}=A,{icon,mark,TEAM,bust,mini,cube,TURN,CITY,PAT,ROOMS,CUP}=ART;
const SITE='https://jorgeepajueloo.github.io/interviewprep/',CLAUDE=()=>!!window.claude; // pages inside Claude cannot open connections of their own
const SETS=[['mix','Interview mix',['acc','val','ev','ma','lbo','mac','dea','bt','mm']],['jpm','J.P. Morgan',['acc','val','ev','ma','lbo','sec','mac','bt'],'JPM'],['tec','Technicals',['acc','val','ev','ma','lbo','rx','sec']],
 ['news','Macro & news',['mkt','mac','geo','idx','ind','dea']],['all','Everything',CATS.map(c=>c[0])],['own','Choose',null]];
// The buildings: wall, trim, sign, letters. Our own drawing, in the spirit of each bank and without its logo
const LOOK={'':['#0b1f5b','#5bb4f5','#fff','#0b1f5b'],JPM:['#3a2a1e','#c79f5e','#4c3727','#f8ead0','serif'],MS:['#0f3f7d','#8fc3f5','#fff','#0f3f7d'],PJT:['#0a4853','#69c7bd','#0a4853','#fff'],BAC:['#22337c','#ee6a55','#fff','#22337c'],LAZ:['#2b2f37','#c3c8d0','#2b2f37','#fff','serif']};

/* ---------- the tower: floor 0 is reception ---------- */
const TOP=118,GH=64,ROOM=[[55,30],[87,30],[119,122],[243,30],[275,30]],LIFT={L:44.500,R:315.500};let T={F:[]};
const cafe=(f,r)=>r===(f%2?1:3),office=f=>f%2?3:1; // floors from 1: one coffee room and one office for the first round
function tower(F,b=''){const key=F+b;if(T.key===key)return;const n=F.length,fh=n<9?46:n<13?41:37,h=fh-11,H=TOP+n*fh+GH,G0=H-16,y0=TOP+n*fh+28,L=LOOK[b],stone=!!L[4];
 T={key,F,fh,H,h,k:fh<40?.84:1,y:[y0,...F.map((_,i)=>TOP+(n-1-i)*fh+fh/2-1)]};const E=$('tower');['--wl','--tr','--bd','--bi'].forEach((v,i)=>E.style.setProperty(v,L[i]));E.classList.toggle('bank',!!b);
 const box=(x,y,w,h,k)=>`<rect class="${k}" x="${x}" y="${y-h/2}" width="${w}" height="${h}" rx="1.500"/>`,name=b&&BANKS[b][0];
 let s=PAT+`<g id="sun"><circle class="glow" r="46"/><circle class="disc" r="27"/></g>${CITY.sky}<g transform="translate(0 ${G0})">${CITY.back}</g><g transform="translate(0 ${G0-6})">${CITY.car}</g>`;
 // sign, roof and partner's office
 s+=`<path class="pole" d="M110 58V88M250 58V88"/><rect class="board2" x="46" y="18" width="268" height="44" rx="3"/>`+(b?`<rect class="rim" x="51" y="23" width="258" height="34" rx="1.500"/><text class="sg ${stone?'cut':''}" x="180" y="${stone?49.5:50}" font-size="${name.length>12?26:31}" text-anchor="middle">${esc(name)}</text>`:'<svg x="64" y="20" width="232" height="40" viewBox="50 -965 6685 1175"><use href="#logo"/></svg>');
 s+=!b?'<path class="tr" d="M62 114c-8-2-8-15 0-18 8 3 8 16 0 18zM82 114c-7-2-7-12 0-15 7 3 7 13 0 15z"/>'
  :stone?`<path class="trim" d="M28 104h70v3H28zM262 104h70v3h-70z"/><path class="trim" d="${[32,42,52,62,72,82,92,266,276,286,296,306,316,326].map(x=>`M${x-2} 107h4v8h-4z`).join('')}"/><path class="mast" d="M34 104V66M326 104V66"/><path class="flag" d="M34 67c-6-3-12 3-20 0v13c8 3 14-3 20 0zM326 67c6-3 12 3 20 0v13c-8 3-14-3-20 0z"/>`
  :`<path class="mast" d="M60 114V72M53 86h14M56 78h8M304 114V84M298 92h12"/><circle class="lamp" cx="60" cy="70" r="3.500"/><path class="trim" d="M268 104h26v10h-26z"/><path class="rl" d="M273 104v10M279 104v10M285 104v10"/>`;
 s+=`<rect class="wall" x="102" y="78" width="156" height="42"/><rect class="slab" x="96" y="75" width="168" height="5"/><g id="roof"><rect class="rm" x="110" y="84" width="140" height="31" rx="1.500"/><text x="180" y="105.500" font-size="17" text-anchor="middle">Partner's office</text></g>`;
 // walls, lifts and floors
 s+=`<rect class="wall" x="30" y="${TOP}" width="300" height="${G0-TOP}"/><rect class="slab" x="22" y="${TOP-4}" width="316" height="7"/>`+(b?`<path class="trim" d="M22 ${TOP+3}h316v2H22z"/><path class="trim" d="M31.500 ${TOP+5}h2v${G0-TOP-5}h-2zM326.500 ${TOP+5}h2v${G0-TOP-5}h-2z"/>`:'');
 for(const k of['L','R'])s+=`<rect class="shaft" x="${LIFT[k]-8.500}" y="${TOP+5}" width="17" height="${G0-TOP-5}"/><g class="cab" id="cab${k}"><rect x="${LIFT[k]-7.500}" y="-${h/2}" width="15" height="${h}" rx="1.500"/><path d="M${LIFT[k]} -${h/2}v${h}"/></g>`;
 F.forEach((c,i)=>{const f=i+1,y=T.y[f],C=cat(c),t=short(C);if(i)s+=`<rect class="slab" x="30" y="${y+fh/2-1}" width="300" height="3.500"/>`;
  s+=`<g class="fl" data-c="${c}" style="${css(C)};--d:${i*70}ms">`+ROOM.map(([x,w],r)=>r===2?box(x,y,w,h,'plt')+`<rect class="tab" x="119" y="${y-h/2}" width="27" height="${h}" rx="1.500"/>${mark(c,132.500,y,h<27?.72:.88)}<text x="193.500" y="${y+5.200}" font-size="${[15.5,14.5,13.5,12.5][Math.max(0,t.length-9)]??11.5}" text-anchor="middle">${esc(t)}</text>`
   :box(x,y,w,h,'rm')+`<path class="gl" d="M${x+w/2-9} ${y-h/2}h8l-9 ${h}h-8z"/><g transform="translate(${x+w/2} ${y+h/2})">${cafe(f,r)?CUP.replace('<path',`<path transform="translate(1 ${h/-2+10.500})"`):ROOMS[(i*2+r)%4](i*5+r)}</g>`).join('')+`<rect class="edge" x="117.500" y="${y-h/2-1.500}" width="125" height="${h+3}" rx="3"/></g>`});
 // reception and street
 s+=`<rect class="slab" x="30" y="${TOP+n*fh-1}" width="300" height="4"/>${box(58,y0,66,34,'rm hall')}${box(236,y0,66,34,'rm hall')}<g transform="translate(91 ${y0+17})">${ART.folk(2,-9,5)}<path class="fu" d="M-20-12h40v12h-40z"/><path class="rl" d="M-14-6h28"/></g><g transform="translate(268 ${y0+17})">${ROOMS[3](2)}</g>${box(129,y0,102,34,'plt')}${b?`<path class="trim" d="M124.500 ${y0-17}h4v34h-4zM231.500 ${y0-17}h4v34h-4z"/>`:''}<path class="${b?'trim':'slab'}" d="M122 ${y0-21}h116l5 5H117z"/><text x="180" y="${y0+6}" font-size="17" text-anchor="middle">Reception</text>`;
 s+=`<g transform="translate(0 ${G0})">${CITY.front}</g><g id="fw">${[[-30,150],[70,60],[300,40],[395,170],[-90,300],[450,320]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path style="--d:${i*.37}s;stroke:${CATS[i*2+(i>2)][2]}" d="${Array.from({length:12},(_,k)=>{const a=k*Math.PI/6;return`M${(Math.cos(a)*14).toFixed(1)} ${(Math.sin(a)*14).toFixed(1)}L${(Math.cos(a)*38).toFixed(1)} ${(Math.sin(a)*38).toFixed(1)}`}).join('')}"/></g>`).join('')}</g>`;
 E.setAttribute('viewBox',`0 0 360 ${H}`);E.innerHTML=s+'<g id="tags"></g><g id="toks"></g>';cab('L',y0,0);cab('R',T.y[n],0)}
const cab=(k,y,ms)=>{const e=$('cab'+k);e.style.transitionDuration=ms+'ms';e.style.transform=`translateY(${y}px)`};
const sunny=()=>{if(!$('sun'))return;const h=$('tower').getBoundingClientRect().height,free=h?($('board').clientWidth*T.H/h-360)/2:0;$('sun').style.transform=free>70?`translate(${360+free*.45}px,70px)`:'translate(330px,96px)'}; // free sky at each side
function light(won,half,roof){document.querySelectorAll('.fl').forEach(g=>{g.classList.toggle('lit',won.includes(g.dataset.c));g.classList.toggle('half',half.includes(g.dataset.c));g.classList.remove('goal')});$('roof').classList.toggle('lit',!!roof);sunny()}
// Where each token stands: at reception, in the office of the first round or in the boardroom
const phone=()=>matchMedia('(max-width:900px)').matches,aim=(f,part)=>{const r=$('tower').getBoundingClientRect(),y=scrollY+r.top+r.height*T.y[f]/T.H,free=innerHeight-(phone()?$('act').offsetHeight:0);scrollTo({top:Math.max(0,y-(part?innerHeight*part:free-34)),behavior:calm?'instant':'smooth'})};
const top=()=>{if(phone()&&G)return aim(me().pos);const f=()=>scrollTo({top:0,behavior:'instant'});f();requestAnimationFrame(f)}; // twice: a smooth scroll that was still running leaves a few pixels
const foot=f=>T.y[f]+(f?T.h:34)/2-15.500*T.k;
function stand(L,i,pos=L[i].pos,rm=L[i].rm){if(L[i].up)return[281,TOP-19.500];const S=L.map((x,j)=>j).filter(j=>j===i||L[j].pos===pos&&L[j].rm===rm&&!L[j].up),o=S.indexOf(i)-(S.length-1)/2,[x,w]=ROOM[office(pos)];
 return[!pos?122+(o-(S.length-1)/2)*17:rm?132.500+o*13+(S.length-1)*4:x+w/2+o*11,foot(pos)]}
function tokens(L,turn){const E=$('toks');if(E.children.length!==L.length)E.innerHTML=L.map((_,i)=>`<g class="tok" data-i="${i}"><g class="bob">${mini(i)}</g></g>`).join('');
 const top=E.querySelector(`[data-i="${turn}"]`);if(top&&top!==E.lastChild)E.append(top);
 [...E.children].forEach(g=>{const i=+g.dataset.i,[x,y]=stand(L,i);g.style.transform=`translate(${x}px,${y}px) scale(${T.k})`;g.style.opacity=L[i].gone?.25:i===turn||turn<0||G?.phase==='over'?1:.82;g.classList.toggle('me',i===turn&&L.length>1)})}

/* ---------- the rules ----------
   G is the game: phase roll (waiting for the die), go (the lift moves), q (a question is open), final (the partner waits) or over.
   p.w are the toys won, p.h the first rounds passed (long game), p.pos the floor and p.rm 1 in the boardroom, 0 in the office. */
let G=null,moving=false,sure=false,spins=0,set={mode:'solo',n:2,names:['','','',''],dur:'r',dif:0,pre:'mix',own:['acc','val','lbo'],b:''};
const me=()=>G.p[G.turn],many=()=>G.p.length>1,full=p=>p.w.length===G.F.length,preset=()=>SETS.find(s=>s[0]===set.pre)||SETS[0];
const floors=()=>set.pre==='own'?CATS.map(c=>c[0]).filter(k=>set.own.includes(k)):preset()[2];
const mine=()=>!L||L.S.who[G.turn]?.id===L.id;
// The floors where the player still needs the toy, in the order in which the lift reaches them: up from here, and then from the bottom
const stops=p=>G.F.map((_,i)=>(p.pos+i)%G.F.length+1).filter(f=>!p.w.includes(G.F[f-1]));
const stop=(p,n)=>{const s=stops(p);return s[(n-1)%s.length]};
const board=p=>{const m=new Map;for(let n=1;n<7;n++){const f=stop(p,n);if(f)m.set(f,[...(m.get(f)||[]),n])}return[...m]}; // [floor, its numbers]
const fresh=(names,F,bank,dur,lvl)=>({v:4,F,bank,dur,lvl,turn:0,phase:'roll',die:0,to:0,rolls:0,run:0,used:[],cur:null,last:null,p:names.map(name=>({name,w:[],h:[],ok:0,n:0,st:0,pos:0,rm:1,fav:[1,1]}))});
const keep=()=>{if(L)return share();const P=A.P();P.game=[G&&JSON.parse(JSON.stringify(G)),Math.max(Date.now(),P.game[1]+1)];save()};

function begin(){if(set.mode==='net')return host();
 G=fresh(set.mode==='solo'?['You']:set.names.slice(0,set.n).map((v,i)=>v.trim()||`Team ${i+1}`),floors(),building(),set.dur,set.dif);keep();draw(true);top()}
function roll(){if(!G||G.phase!=='roll'||moving||!mine())return;G.die=1+Math.random()*6|0;G.to=stop(me(),G.die);G.rolls++;G.phase='go';keep();ride(land)}
const land=()=>{if(G?.phase==='go'&&mine())deal(G.F[G.to-1])};
// In a bank's building its own questions come first, the ones nearest to the level
function pickQ(c,l){const free=a=>a.filter(q=>!G.used.includes(q.id)),own=G.bank?free(A.pool(c,0)).filter(q=>A.at(q,G.bank)):[],a=free(A.pool(c,l));
 return own.length?A.fresh(own).sort((x,y)=>Math.abs(x.nivel-l)-Math.abs(y.nivel-l))[0]:A.fresh(a.length?a:A.pool(c,l))[0]||A.fresh(A.pool(c,0))[0]}
function deal(c,final){const p=me(),two=G.dur==='c'&&p.h.includes(c),l=final?G.lvl||4:G.lvl||Math.min(4,1+(p.w.length*4/G.F.length|0)+two),q=pickQ(c,l);
 G.used.push(q.id);G.cur={id:q.id,lvl:l,perm:shuf([0,1,2,3]),cut:[],four:0,aid:0,final:+!!final};G.phase='q';keep();draw();ask()}
const last=()=>{if(G.phase==='final'&&mine())deal(shuf(G.F)[0],true)};
function ask(){const c=G.cur;A.quiz({game:true,ids:[c.id],perm:[c.perm],four:[c.four],cut:c.cut,aid:c.aid,final:c.final,who:many()&&!L?me().name:'',counts:!!L||!many(),help:favours,settle,back})}
// Back to the tower. If someone else already has another question open, we go and watch it
const after=id=>{draw(true);if(L&&G?.phase==='q'&&!mine()&&G.cur?.id!==id)see()},back=()=>{after('');if(phone())top()};
// Favours: 0 the analyst takes two wrong answers away, 1 another question
const FAV=[['Ask an analyst','rules out two answers'],['Swap the question','same department']];
const favours=typ=>FAV.map(([a,b],i)=>[i,a,!me().fav[i]?'used':typ&&!i?'shows you four options':b,me().fav[i]]);
function favour(k){const p=me(),c=G?.cur;if(!c||!mine()||!p.fav[k])return;p.fav[k]=0;play('step');
 if(k){const q=pickQ(A.byId(c.id).categoria,c.lvl);G.used.push(q.id);Object.assign(c,{id:q.id,perm:shuf([0,1,2,3]),cut:[],aid:0,four:0});keep();ask();return}
 c.aid=1;if(A.byId(c.id).num&&!c.four)c.four=1;else c.cut=shuf([0,1,2,3].filter(i=>i!==A.byId(c.id).correcta)).slice(0,2);keep();A.card({four:[c.four],cut:c.cut,aid:1})}
function settle(ok,q,o,txt){const p=me(),c=G.cur,by=G.turn,k=q.categoria,r={k:(G.last?.k||0)+1,id:q.id,perm:c.perm,four:c.four,o,ok:+ok,txt:txt||'',by,got:'',fav:-1,next:-1};
 p.n++;p.ok+=ok;p.st=ok?p.st+1:0;G.run=ok?G.run+1:0;G.cur=null;G.last=r;G.phase='roll';let pass=!ok;
 if(ok&&c.final){r.got='offer';p.up=1;G.phase='over';pass=false}
 else if(ok){if(G.dur==='c'&&!p.h.includes(k)){p.h.push(k);r.got='round'}else{if(!p.w.includes(k))p.w.push(k);r.got='toy'}
  if(p.st%3===0){r.fav=p.fav.indexOf(0);if(r.fav>=0)p.fav[r.fav]=1}
  if(full(p))G.phase='final';else pass=G.run>2} // three in a row, and the die goes to the next player
 else if(c.final)G.phase='final';
 if(pass&&many()&&hand())r.next=G.turn;
 if(r.got==='offer'&&(L||!many())){const P=A.P();P.wins=[P.wins[0]+1,Date.now()]}
 keep();return{m:tell(r),won:r.got==='offer'?2:r.got==='toy'?1:0}}
// The die goes to the next player who is still here
function hand(){const n=G.p.length,here=i=>!L||!L.S.who[i].gone;let t=G.turn;for(let j=1;j<=n;j++){t=(G.turn+j)%n;if(here(t))break}const moved=t!==G.turn;G.turn=t;G.run=0;G.cur=null;G.phase=full(me())?'final':'roll';return moved}
// What an answer brought, said to whoever is looking
function tell(r){const you=!L||L.S.who[r.by]?.id===L.id,n=G.p[r.by].name,d=short(cat(A.byId(r.id).categoria)),o=[];
 if(r.got==='offer')o.push(you?'The offer is yours.':`${n} gets the offer.`);if(r.got==='toy')o.push(`${you?'You win':n+' wins'} the ${d} toy.`);if(r.got==='round')o.push(`${you?'You are':n+' is'} through to the second round in ${d}.`);
 if(r.fav>=0)o.push(`Three in a row: ${you?'you get':n+' gets'} ${r.fav?'the swap':'the analyst'} back.`);if(G.phase==='final'&&r.ok)o.push('That makes a full set.');
 if(r.next>=0)o.push(L&&L.S.who[r.next].id===L.id?'It is your turn.':`Next: ${G.p[r.next].name}.`);return o.join(' ')}

/* ---------- the die and the lift ---------- */
function die(n){const d=$('die');if(!d.firstChild)d.innerHTML=cube();const[x,y]=TURN[n],s=n===3||n===4;d.firstChild.style.transform=`rotateX(${x+spins*360-16}deg) rotateY(${y+spins*360+(s?0:20)}deg)${s?` rotateZ(${n===3?-20:20}deg)`:''}`}
function plan(p){const B=p&&!p.gone?board(p):[]; // what each number brings, on the wall of the tower and on the panel of the lift
 $('tags').innerHTML=B.map(([f,N])=>{const t=N.length===6?'any':N.join(' '),w=N.length===6?33:N.length*12+9;return`<g class="tag" data-f="${f}" style="${css(cat(G.F[f-1]))}" transform="translate(330 ${T.y[f]})"><path d="M0-10.500h${w-3}a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H0z"/><text x="${w/2}" y="5.500" font-size="15" text-anchor="middle">${t}</text></g>`}).join('');
 $('lift').hidden=!B.length;$('lift').innerHTML=B.map(([f,N])=>{const c=cat(G.F[f-1]);return`<li data-f="${f}" class="${short(c).length>11?'wide':''}" style="${css(c)}"><b>${N.length===6?'any':N.join(' ')}</b><span>${esc(short(c))}</span></li>`}).join('')}
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
// The die spins, the numbers are counted floor by floor, and the token takes the lift
async function ride(then){const g=G,p=me(),i=G.turn,to=G.to,rm=G.dur==='c'&&!p.h.includes(G.F[to-1])?0:1,mark=(f,k)=>document.querySelectorAll(`#tags [data-f="${f}"],#lift [data-f="${f}"]`).forEach(e=>e.classList.toggle(k,true));
 moving=true;draw();spins++;$('act').classList.add('rolling');die(G.die);play('roll');$('board').classList.add('busy');
 if(phone())aim(to,.33);
 await wait(980);$('act').classList.remove('rolling');if(G!==g)return stopRide();$('say').textContent=line();
 for(let n=1;n<=g.die;n++){document.querySelectorAll('.cnt').forEach(e=>e.classList.remove('cnt'));mark(stop(p,n),'cnt');play('tick');await wait(130)}
 mark(to,'hit');document.querySelector(`.fl[data-c="${G.F[to-1]}"]`)?.classList.add('goal');await wait(260);
 const e=$('toks').querySelector(`[data-i="${i}"]`),a=stand(G.p,i),b=stand(G.p,i,to,rm),k=to>p.pos?'R':'L',x=LIFT[k],far=d=>Math.min(520,120+Math.abs(d)*2.300);
 const legs=to===p.pos?[[Math.min(a[0]+70,250),a[1],420],[b[0],b[1],420]]:[[x,a[1],far(x-a[0]),k,T.y[p.pos]],[x,foot(to),Math.min(1300,260+Math.abs(to-p.pos)*150),k,T.y[to],1],[b[0],b[1],far(x-b[0])]];
 e?.classList.add('walk');for(const[X,Y,ms,lift,cy,up]of legs){if(lift)cab(lift,cy,calm?0:ms);e.style.transitionDuration=(calm?0:ms)+'ms';e.style.transform=`translate(${X}px,${Y}px) scale(${T.k})`;play(up?'lift':'step');await wait(ms)}
 e?.classList.remove('walk');if(e)e.style.transitionDuration='';if(G!==g)return stopRide();p.pos=to;p.rm=rm;await wait(120);stopRide();then()}
function stopRide(){moving=false;$('board').classList.remove('busy');$('act').classList.remove('rolling')}

/* ---------- what is on the screen ---------- */
const possess=n=>n+(/s$/i.test(n)?"'":"'s");
function line(){const p=me(),y=mine(),n=p.name,s=G.phase,again=G.last?.by===G.turn&&G.run>0,d=()=>short(cat(G.F[G.to-1]));
 if(s==='go')return`${!many()||L&&y?'You rolled':n+' rolled'} a ${G.die}: ${d()}`;
 if(s==='roll')return!many()?again?'Right. Roll again':G.n?'Roll again':G.last?'Carry on. Roll again':'Roll the die: the number is your department':L?y?again?'Roll again':'Your turn. Roll the die':`It is ${possess(n)} turn`:`${n}: ${again?'roll again':'roll the die'}`;
 if(s==='q')return y?(many()&&!L?n+': you':'You')+' have a question open':`${n} is answering`;
 if(s==='final')return!many()||L&&y?'You have the full set. The partner is ready for you':L?`${n} has the full set and goes to see the partner`:`${n}: you have the full set. The partner is ready`;
 return!many()||L&&G.p[G.turn].up&&y?'You got the offer':`${n} gets the offer`}
// The address of the page is the link to the room, so that a reload goes back to it
const address=()=>{try{const h='#'+(L?'room-'+L.code:'game');if(location.hash!==h)history.replaceState(null,'',h)}catch{}};
function draw(focus,quiet){A.show('partida',quiet);address();const room=!!L&&!(L.S?.ph==='game'&&seat()>=0&&G);$('setup').hidden=!!G||!!L;$('room').hidden=!room;$('play').hidden=!G||room;document.body.classList.toggle('on',!!G&&!room);
 if(room)return lobby(focus);if(!G)return setup();
 tower(G.F,G.bank);const s=G.phase,p=me(),N=G.F.length,one=!many(),y=mine(),gone=i=>!!L?.S.who[i].gone;G.p.forEach((x,i)=>x.gone=gone(i));light(p.w,p.h,s==='final'||s==='over');tokens(G.p,G.turn);
 $('partida').classList.toggle('won',s==='over');if(!moving)die(G.die||6);$('die').hidden=!['roll','go'].includes(s);$('die').classList.toggle('live',s==='roll'&&y&&!moving);plan(s==='roll'||s==='go'?p:null);
 let b='';const away=L&&!y&&s!=='over'&&!here(G.turn);
 if(moving)b='';
 else if(away)b=`<p>${esc(p.name)} is not connected.</p>${boss()===seat()?'<button data-a="skip">Skip this turn</button>':''}`;
 else if(s==='roll')b=y?'<button class="main" data-a="roll">Roll the die</button>':'';
 else if(s==='go')b=y?'<button class="main" data-a="land">Go to the question</button>':'';
 else if(s==='final')b=y?'<button class="main" data-a="last">Go to the last question</button>':'';
 else if(s==='q')b=y?'<button class="main" data-a="ask">Back to the question</button>':'<button data-a="see">Watch the question</button>';
 else{const w=G.p.find(x=>x.up)||p,r=w.n?w.ok/w.n:0;b=`<p>${w.ok} right out of ${w.n} questions (${Math.round(r*100)}%). ${r>=.9?'The partner would like a start date of tomorrow.':r>=.75?'The whole floor voted yes.':r>=.6?'A good day. A bit more practice and nobody will catch you out.':'It was close. Go over the mistakes before the next one.'}</p><button class="main" data-a="again">Play again</button><button data-a="prac">Go to practice</button>`}
 const t=moving?(L&&!y?p.name+' rolls the die':'Rolling'):line();$('say').textContent=t[0].toUpperCase()+t.slice(1);$('btns').innerHTML=b;$('score').className=one?'':'many';
 $('score').innerHTML=G.p.map((x,i)=>`<div class="pl ${i===G.turn&&s!=='over'&&!one?'on':''} ${x.gone?'gone':''}" style="--p:${TEAM[i]}"><div class="por">${bust(i,s==='over'&&x.up?'ok':'',TEAM[i])}</div><div><b>${esc(x.name)}${L&&i===seat()?' <small>you</small>':''}</b><span class="soft">${x.gone?'Left the game':L&&!here(i)?'Not connected':x.n?`${x.ok} right out of ${x.n}${x.st>1?`, ${x.st} in a row`:''}`:'No questions yet'}</span></div><strong aria-label="${x.w.length} of ${N} deal toys">${x.w.length}/${N}</strong><div class="toys">${G.F.map(k=>{const c=cat(k),w=x.w.includes(k);return`<span class="${!w&&x.h.includes(k)?'half':''}">${ART.toy(c[0],c[2],c[3],w,one?(N>9?44:52):32)}</span>`}).join('')}</div></div>`).join('');
 $('chat').hidden=!L;if(L)$('chat').innerHTML=chat()+`<p class="net ${L.up?'':'off'}">${netLine()}</p>`;
 $('rules').innerHTML=['Each floor is a department. The number that you roll is how many floors the lift goes up. It only counts the departments whose toy you still need, and after the top floor it carries on from the bottom.','The flags on the tower show where each number takes you. You do not choose: the die decides.',
  G.dur==='r'?'Quick game: one right answer wins the deal toy of that department, the trophy that bankers get when a deal closes.':'Long game: each department has two rounds. The first right answer is in the office. The second, a harder one, is in the boardroom and wins the deal toy, the trophy that bankers get when a deal closes.',
  one?'If you are wrong, you carry on, but it counts in your score.':'If you are right, you roll again, up to three times in a row. If you are wrong, the next player rolls.',
  'Every question has a time limit, and when the answer is a number you type it.','You have two favours: an analyst, who rules out two answers or shows you four options, and a new question. Three right in a row bring one back.',
  G.lvl?`All the questions are at ${LV[G.lvl]} level.`:'Questions get harder as you win toys.','With a toy from every floor, the partner asks a last question. Answer it and you get the offer.',
  one||L?'Your answers count towards your progress in Practice, except when the analyst helps you.':'Games with several players on one screen do not count towards your progress.'].map(x=>`<li>${x}</li>`).join('');
 $('newg').innerHTML=s==='over'&&!L?'':sure?`<span>Leave this game?</span><button data-a="leave">${L?'Yes, leave':'Yes, start another'}</button><button data-a="no">No</button>`:`<button class="link" data-a="sure">${L?'Leave the game':'New game'}</button>`;
 if(focus)$('btns').querySelector('button')?.focus({preventScroll:true})}

/* ---------- before the game: every floor of the tower is lit ---------- */
const building=()=>preset()[3]||set.b,btn=(on,v,t,x='')=>`<button aria-pressed="${on}" data-v="${v}" ${x}>${t}</button>`;
function setup(){const F=floors(),n=F.length,net=set.mode==='net',old=net?null:stash();$('partida').classList.remove('won');$('board').classList.remove('busy');
 if(n){tower(F,building());light(F,[],true)}['toks','tags'].forEach(i=>{if($(i))$(i).innerHTML=''});
 $('mode').innerHTML=btn(set.mode==='solo','solo','Solo')+btn(set.mode==='here','here','Same screen')+btn(net,'net','Online');
 $('crew').innerHTML=(old?.live?`<div class="notice"><p>You have an online game open.</p><button data-r="${old.code}">Go back to it</button></div>`:'')+(set.mode==='here'?`<div class="seg" id="np">${[2,3,4].map(i=>btn(set.n===i,i,i+' players')).join('')}</div><div id="names">${set.names.slice(0,set.n).map((v,i)=>`<input id="nm${i}" style="--p:${TEAM[i]}" maxlength="18" autocomplete="off" aria-label="Name ${i+1}" placeholder="Team ${i+1}" value="${esc(v)}">`).join('')}</div>`
  :net?CLAUDE()?`<p>Online games run on the website, where your friends need no account. <a href="${SITE}#game" target="_blank" rel="noopener">Open interviewprep on the web</a>, choose Online and send them the link.</p>`
   :`<p>Each player is at home, on a phone or a computer. You get a link to send to up to three friends, and they need no account.</p><div class="duo"><label for="myname">Your name</label><input id="myname" maxlength="18" autocomplete="nickname" value="${esc(kept('interviewprep.name',''))}"></div><form id="code" class="duo"><label for="codein">Do you have a room code?</label><input id="codein" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD EFGH"><button>Join</button></form>`:'');
 $('pre').innerHTML=SETS.map(s=>btn(set.pre===s[0],s[0],`<b>${s[1]}</b><small>${s[2]?s[2].length+' floors'+(s[3]?', real topics':''):`3 to ${CATS.length} floors`}</small><i>${(s[2]||set.own).slice(0,9).map(k=>`<u style="${css(cat(k))}"></u>`).join('')}</i>`)).join('');
 $('own').hidden=set.pre!=='own';$('own').innerHTML=CATS.map(c=>btn(set.own.includes(c[0]),c[0],icon(c[0],18)+esc(short(c)),`style="${css(c)}"`)).join('');
 $('bld').innerHTML=Object.keys(LOOK).map(b=>btn(building()===b,b,b?A.plate(b):'<svg viewBox="50 -965 6685 1175" aria-hidden="true"><use href="#logo"/></svg>',`aria-label="${b?BANKS[b][0]:'interviewprep'}" ${preset()[3]&&preset()[3]!==b?'disabled':''}`)).join('');
 $('dur').innerHTML=btn(set.dur==='r','r',`Quick<small>one right answer per floor, about ${Math.round(n*1.350)+1} questions</small>`)+btn(set.dur==='c','c',`Long<small>two rounds per floor, about ${Math.round(n*2.700)+1} questions</small>`);
 $('dif').innerHTML=LV.map((x,i)=>btn(set.dif===i,i,i?x:x+'<small>questions get harder as you win toys</small>')).join('');$('begin').disabled=n<3||net&&CLAUDE();$('begin').textContent=n<3?'Choose at least 3':net?'Create the room':'Start game'}

/* ---------- online: a room ----------
   L is this browser's side of the room: code, id, the link to the others and S, the state that everyone shares.
   S has a number that grows with each change, and the highest wins. Only one player writes at a time: the host in the lobby,
   and in the game the one whose turn it is, or the next one present when that player has lost the connection. */
let L=null,inbox=[];
const SAY=['Good luck','Nice one','So close','Hurry up','That was easy'],PULSE=8000,GONE=26000;
const seat=()=>L?.S?L.S.who.findIndex(w=>w.id===L.id):-1,here=i=>{const w=L.S.who[i];return!!w&&!w.gone&&(w.id===L.id||Date.now()-(L.seen[w.id]||0)<GONE)};
const boss=()=>{const n=L.S.who.length;for(let j=0;j<n;j++)if(here((G.turn+j)%n))return(G.turn+j)%n;return-1};
const store=()=>{for(const s of['sessionStorage','localStorage'])try{window[s].setItem('interviewprep.online',JSON.stringify({code:L.code,id:L.id,S:L.S,t:Date.now()}))}catch{}};
const read=s=>{try{const o=JSON.parse(window[s].getItem('interviewprep.online'));return o&&Date.now()-o.t<216e5&&RED.tidy(o.code)?o:null}catch{return null}};
const drop=()=>{for(const s of['sessionStorage','localStorage'])try{window[s].removeItem('interviewprep.online')}catch{}};
const stash=()=>{const o=read('sessionStorage')||read('localStorage'),S=o&&clean(o.S);return o&&S&&(S.ph==='lobby'||S.G.phase!=='over')?{code:o.code,live:true}:null};
// The same browser goes back to its own seat, but a second tab is another player. After a reload the old page takes a moment to let go
let free=null;const hold=id=>new Promise(ok=>{if(!navigator.locks)return ok(true);const c=new AbortController;setTimeout(()=>c.abort(),1500);navigator.locks.request('interviewprep.'+id,{signal:c.signal},()=>{ok(true);return new Promise(r=>free=r)}).catch(e=>ok(e.name!=='AbortError'))});
async function claim(code){const a=read('sessionStorage'),b=read('localStorage');for(const o of a?.id===b?.id?[a]:[a,b])if(o?.code===code&&await hold(o.id))return o;const id=RED.id(10);await hold(id);return{id,S:null}}

const word=(x,n)=>typeof x==='string'?x.replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,'').trim().slice(0,n):'',int=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b?x:a,tag=x=>/^[A-Z0-9]{10}$/.test(x)?x:'';
// What arrives comes from other people's browsers: it is rebuilt field by field, and nothing else gets in
function clean(s){try{const has=k=>CATS.some(c=>c[0]===k),F=s.set.F;if(!Array.isArray(F)||F.length<3||F.length>CATS.length||new Set(F).size!==F.length||!F.every(has))return null;
 const who=s.who.slice(0,4).map(w=>({id:tag(w.id),name:word(w.name,18)||'Guest',gone:w.gone?1:0})),bank=Object.hasOwn(LOOK,s.set.bank)?s.set.bank:'',dur=s.set.dur==='c'?'c':'r',lvl=int(s.set.lvl,0,4);
 const o={n:int(s.n,0,1e6),by:tag(s.by),host:tag(s.host),ph:s.ph==='game'?'game':'lobby',set:{F:[...F],bank,dur,lvl},who,G:null};if(!o.n||!o.by||!who.length||who.some(w=>!w.id))return null;if(o.ph==='lobby')return o;
 const g=s.G,some=a=>F.filter(k=>Array.isArray(a)&&a.includes(k)),perm=p=>Array.isArray(p)&&p.length===4&&[0,1,2,3].every(i=>p.includes(i))?[...p]:[0,1,2,3],known=i=>{if(!A.byId(i))throw Error('old');return i},top=who.length-1;
 o.G={v:4,F:[...F],bank,dur,lvl,turn:int(g.turn,0,top),phase:['roll','go','q','final','over'].includes(g.phase)?g.phase:'roll',die:int(g.die,0,6),to:int(g.to,0,F.length),rolls:int(g.rolls,0,1e4),run:int(g.run,0,99),used:(Array.isArray(g.used)?g.used:[]).filter(i=>A.byId(i)).slice(-300),
  cur:g.cur?{id:known(g.cur.id),lvl:int(g.cur.lvl,1,4),perm:perm(g.cur.perm),cut:[0,1,2,3].filter(i=>Array.isArray(g.cur.cut)&&g.cur.cut.includes(i)),four:g.cur.four?1:0,aid:g.cur.aid?1:0,final:g.cur.final?1:0}:null,
  last:g.last?{k:int(g.last.k,1,1e4),id:known(g.last.id),perm:perm(g.last.perm),four:g.last.four?1:0,o:int(g.last.o,-2,3),ok:g.last.ok?1:0,txt:word(g.last.txt,24),by:int(g.last.by,0,top),got:['toy','round','offer'].includes(g.last.got)?g.last.got:'',fav:int(g.last.fav,-1,1),next:int(g.last.next,-1,top)}:null,
  p:who.map((w,i)=>{const p=g.p[i];return{name:w.name,w:some(p.w),h:some(p.h),ok:int(p.ok,0,1e4),n:int(p.n,0,1e4),st:int(p.st,0,1e4),pos:int(p.pos,0,F.length),rm:p.rm?1:0,fav:[p.fav?.[0]?1:0,p.fav?.[1]?1:0],up:p.up?1:0}})};
 if(o.G.phase==='q'&&!o.G.cur||o.G.phase==='go'&&!o.G.to)return null;return o}catch(e){if(e.message==='old'&&L)L.note='The others are on a newer version of this site. Reload the page to join them.';return null}}

const share=()=>{L.S.n++;L.S.by=L.id;L.S.G=G;store();L.net?.keep(L.S)}; // my change goes to everyone
const pulse=ask=>L?.net?.say('h',{id:L.id,n:L.S?.n||0,ask:ask?1:0}); // I am here; and with ask, who else is?
async function connect(code){const o=await claim(code);L={code,id:o.id,S:clean(o.S||{}),seen:{},up:0,net:null,note:'',t0:Date.now(),healed:0,asked:''};if(L.S?.ph==='game')G=L.S.G;const l=L;
 l.net=await RED.join(code,{line(n){if(L!==l)return;const was=l.up;l.up=n;if(n&&!l.on){l.on=Date.now();setTimeout(look,2300)}if(n>was){pulse(true);setTimeout(()=>{if(L===l&&l.S&&l.S.by===l.id)l.net.keep(l.S)},l.S?.n===1?0:1500)}look()},msg(k,d){if(L===l)hear(k,d)}});
 if(L!==l){l.net.close();return}
 l.timer=setInterval(()=>{pulse();look()},PULSE);l.quick=setInterval(()=>{if(l.asked&&seat()<0)l.net.say('j',{id:l.id,name:l.asked})},2500);pulse(true)}
const look=()=>{if(A.view()==='partida'&&!moving&&!/INPUT/.test(document.activeElement?.tagName))draw(false,true)}; // someone came, went or lost the line
async function host(){const name=word($('myname')?.value||'',18)||'Host';put('interviewprep.name',name==='Host'?'':name);if(!RED.able())return;const code=RED.id(8);await connect(code);
 L.S={n:0,by:L.id,host:L.id,ph:'lobby',set:{F:floors(),bank:building(),dur:set.dur,lvl:set.dif},who:[{id:L.id,name,gone:0}],G:null};G=null;share();draw(true);top()}
async function enter(code){const c=RED.tidy(code);if(c&&L?.code===c)return draw(false,true);if(L)quit(true);if(!c||CLAUDE()||!RED.able()){set.mode='net';G=null;draw(false,true);if(!c)$('crew').insertAdjacentHTML('afterbegin','<p class="notice">That room code is not complete. Ask your friend to send you the link again.</p>');return}
 G=null;const p=connect(c);await p;draw(true,true)}
function join(){const name=word($('guest').value,18);if(!name){$('guest').focus();return}put('interviewprep.name',name);L.asked=name;L.net?.say('j',{id:L.id,name});draw()}
function start(){if(L.S.host!==L.id||L.S.who.length<2)return;const s=L.S.set;G=fresh(L.S.who.map(w=>w.name),s.F,s.bank,s.dur,s.lvl);G.turn=Math.random()*L.S.who.length|0;L.S.ph='game';share();draw(true);top();play('turn')}
function quit(quiet){const l=L;if(!l)return;const say=l.net&&seat()>=0?l.net.say('x',{id:l.id}):null;if(l.S?.host===l.id&&l.S.ph==='lobby')l.net?.forget();clearInterval(l.timer);clearInterval(l.quick);L=null;inbox=[];G=null;drop();free?.();free=null;Promise.resolve(say).then(()=>setTimeout(()=>l.net?.close(),400));if(!quiet){G=old();draw(true)}}
const old=()=>live(A.P().game[0]);

function hear(k,d){if(!d||typeof d!=='object')return;
 if(k==='s'){const s=clean(d);if(!s)return look();const a=L.S;if(!a||s.n>a.n||s.n===a.n&&s.by>a.by){if(a)L.seen[s.by]=Date.now();inbox.push(s);if(!moving)next()}else if(s.n<a.n)heal();return}
 const id=tag(d.id);if(!id)return;const i=L.S?L.S.who.findIndex(w=>w.id===id):-1;
 if(k==='h'){const was=i>=0&&here(i);L.seen[id]=Date.now();if(d.ask){const l=L;setTimeout(()=>L===l&&pulse(),Math.random()*300)}if(L.S&&d.n<L.S.n)heal();if(i>=0&&L.S.who[i].gone&&L.S.ph==='game'&&boss()===seat()){L.S.who[i].gone=0;share();look()}else if(i>=0&&!was)look()}
 else if(k==='j'&&L.S?.ph==='lobby'&&L.S.host===L.id){L.seen[id]=Date.now();const name=word(d.name,18)||'Guest';if(i>=0){if(L.S.who[i].name===name)return heal();L.S.who[i].name=name}else if(L.S.who.length<4){L.S.who.push({id,name,gone:0});play('join')}else return;share();look()}
 else if(k==='t'&&L.S?.ph==='game'&&boss()===seat()){const w=L.S.who[d.i];if(!w||here(d.i)||i>=0)return;w.id=id;w.gone=0;L.seen[id]=Date.now();share();look()} // someone comes back from another device to a seat that is empty
 else if(k==='x'&&i>=0){L.seen[id]=0;if(L.S.ph==='lobby'){if(id===L.S.host){L.note=`${L.S.who[i].name} closed the room.`;L.shut=true;look()}else if(L.S.host===L.id){L.S.who.splice(i,1);share();look()}}
  else if(G.phase!=='over'){if(boss()===seat()){L.S.who[i].gone=1;if(G.turn===i)hand();share()}look()}}
 else if(k==='b'&&i>=0)bubble(i,SAY[int(d.k,0,SAY.length-1)])}
// Someone has an older state than mine, or none: I send mine again, not all at once and not too often
function heal(){const l=L,n=l.S?.n;if(!n||Date.now()-l.healed<2500)return;l.healed=Date.now();setTimeout(()=>{if(L===l&&l.S.n===n)l.net?.keep(l.S)},200+Math.random()*900)}
// A state from the others: first the die and the lift, if someone rolled, and then the question or its result
function next(){const s=inbox.shift();if(!s||!L)return;if(L.S&&(s.n<L.S.n||s.n===L.S.n&&s.by<=L.S.by))return next();
 const a=L.S?.ph==='game'?G:null,b=s.G,was=seat()>=0&&a&&mine(),began=L.S?.ph==='lobby'&&s.ph==='game';L.S=s;L.note='';store();sure=false;
 if(s.ph==='lobby'){G=null;if(A.R()?.game&&!A.held())A.shut();draw(false,true);return next()}
 const showed=()=>{const r=b.last;
  if(b.phase==='q'&&!mine())see();
  else if(r&&a&&r.k>(a.last?.k||0)&&A.R()?.watch&&A.R().ids[0]===r.id){A.card({pick:r.o,four:[r.four],perm:[r.perm],log:[{ok:!!r.ok,o:r.o,p:0,txt:r.txt,m:tell(r),won:r.got==='offer'?2:r.got==='toy'?1:0}],who:'',nextIs:mine()?'Your turn':'Back to the tower'});play(r.got==='offer'?'win':r.got==='toy'?'toy':r.ok?'ok':'no')}
  draw(false,true);if(A.R()?.pick!=null)A.label(mine()?'Your turn':b.phase==='q'?`Watch ${possess(me().name)} question`:b.phase==='over'?'See who won':'Back to the tower');
  if(mine()&&!was&&b.phase!=='over'){play('turn');ring()}
  next()};
 if(a&&b.rolls>a.rolls&&(b.phase==='go'||b.phase==='q')&&!mine()){const p=b.p[b.turn],q=a.p[b.turn];p.pos=q.pos;p.rm=q.rm;G=b;if(A.R()?.watch&&!A.held())A.shut();ride(showed);return}
 G=b;if(began)play('turn');showed();if(began)top()}
// The question that another player has in front of them, read only
function see(){const c=G?.cur;if(!c||mine())return;const r=A.R(),n=me().name;
 if(r?.watch&&r.ids[0]===c.id)A.card({four:[c.four],cut:c.cut});else if(A.view()==='partida'&&!A.held())A.quiz({game:true,watch:true,ids:[c.id],perm:[c.perm],four:[c.four],cut:c.cut,final:c.final,who:n+' is answering',name:n,help:()=>SAY.map((t,i)=>['b'+i,t,'',1]),back:()=>after(c.id)})}
let title=0;const ring=()=>{if(!document.hidden)return;clearInterval(title);const t=document.title;let on=0;title=setInterval(()=>{on^=1;document.title=on?'Your turn!':t;if(!document.hidden){clearInterval(title);document.title=t}},1000)};
function bubble(i,t){document.querySelectorAll('.bubble').forEach(e=>e.remove());const e=document.createElement('div');e.className='bubble';e.style.setProperty('--p',TEAM[i]);e.innerHTML=`<div class="por">${bust(i,'ok',TEAM[i])}</div><p><b>${esc(L.S.who[i].name)}</b>${esc(t)}</p>`;($('card').open?$('card'):document.body).append(e);setTimeout(()=>e.remove(),3600)}
let spoke=0;function speak(k){if(!L||seat()<0||Date.now()-spoke<900)return;spoke=Date.now();L.net?.say('b',{id:L.id,k});bubble(seat(),SAY[k])}
const chat=()=>`<div class="chips">${SAY.map((t,i)=>`<button data-y="${i}">${t}</button>`).join('')}</div>`,netLine=()=>L.up?'Online game. If you close this page by mistake, open the link again and you go back to your seat.':'Connecting to the others. If this lasts, check your connection.';

/* ---------- the room before the game ---------- */
const link=()=>location.origin+location.pathname+'#room-'+L.code;
const terms=s=>`${SETS.find(x=>x[2]&&x[2].join()===s.F.join())?.[1]||'Chosen departments'}, ${s.F.length} floors, ${s.dur==='r'?'quick':'long'} game, ${LV[s.lvl].toLowerCase()}${s.bank?`, in the ${BANKS[s.bank][0]} building`:''}.`;
function lobby(focus){const s=L.S,i=seat(),own=s?.host===L.id,E=$('room'),slow=Date.now()-L.t0>12000,known=L.on&&Date.now()-L.on>2200,q=c=>`<button class="link" data-a="leave">${c}</button>`;let h='';
 if(s){tower(s.set.F,s.set.bank);light([],[],true);if(s.ph==='lobby')tokens(s.who.map(w=>({pos:0,rm:1})),-1)}else{const F=preset()[2]||SETS[0][2];tower(F,'');light([],[],false);$('toks').innerHTML=''}$('tags').innerHTML='';$('partida').classList.remove('won');
 const crew=()=>`<ul class="crew">${[0,1,2,3].map(j=>{const w=s.who[j];return w?`<li style="--p:${TEAM[j]}"><div class="por">${bust(j,'',TEAM[j])}</div><b>${esc(w.name)}</b><span>${w.id===L.id?'you':!known||here(j)?w.id===s.host?'opened the room':'here':'not connected'}</span></li>`:'<li class="none"><div class="por"></div><b>Free seat</b></li>'}).join('')}</ul>`;
 if(L.shut)h=`<h1>The room is closed</h1><p>${esc(L.note)}</p><div class="go"><button class="main" data-a="leave">Open a room of your own</button></div>`;
 else if(!s)h=`<h1>Looking for the room</h1><p>${L.note?esc(L.note):!L.up?slow?'We cannot reach the servers that carry online games. Check your connection. This page keeps trying.':'One moment.':slow?'Nobody answers in this room yet. Check the code, or ask your friend to open the page.':'One moment.'}</p><p class="codeis">${L.code.slice(0,4)} ${L.code.slice(4)}</p>${q('Back')}`;
 else if(s.ph==='lobby'&&own)h=`<h1>Your room is open</h1><p>Send this link to your friends. They open it at home, type their name and they are in.</p><div class="invite"><input id="url" readonly aria-label="Link to the room" value="${esc(link())}"><div class="go"><button class="main" data-a="copy">Copy the link</button><a class="btn" href="https://wa.me/?text=${encodeURIComponent('Play interviewprep with me: '+link())}" target="_blank" rel="noopener">Send it on WhatsApp</a></div><p class="soft">Or tell them the room code: <b>${L.code.slice(0,4)} ${L.code.slice(4)}</b></p></div>${crew()}<div class="go"><button class="main big" data-a="start" ${s.who.length<2?'disabled':''}>${s.who.length<2?'Waiting for your friends':`Start with ${s.who.length} players`}</button>${q('Close the room')}</div><p class="soft">${esc(terms(s.set))}</p>`;
 else if(s.ph==='lobby'&&i>=0)h=`<h1>You are in</h1><p>The game starts when ${esc(s.who.find(w=>w.id===s.host)?.name||'the host')} presses the button.</p>${crew()}<p class="soft">${esc(terms(s.set))}</p>${q('Leave the room')}`;
 else if(s.ph==='lobby')h=s.who.length>3?`<h1>This room is full</h1><p>Four is the limit. You can open a room of your own.</p>${q('Back')}`:`<h1>${esc(s.who.find(w=>w.id===s.host)?.name||'A friend')} invites you to play</h1><p>${esc(terms(s.set))} The die picks the department, and you answer against the clock.</p>${known&&!here(s.who.findIndex(w=>w.id===s.host))?`<p><b>${esc(s.who.find(w=>w.id===s.host)?.name||'Your friend')} is not connected now.</b> ${L.asked?'You will be in as soon as they open this page again.':'They need to have this page open to let you in.'}</p>`:''}<form id="enter" class="duo"><label for="guest">Your name</label><input id="guest" maxlength="18" autocomplete="nickname" value="${esc(kept('interviewprep.name',''))}"><button class="main">${L.asked?'Joining':'Join the game'}</button></form>${crew()}${q('Not now')}`;
 else{const E2=known?s.who.map((w,j)=>[w,j]).filter(([w,j])=>!here(j)):[];h=`<h1>This game has started</h1><p>${!known?'One moment.':E2.length?'If you were playing and changed device, take your seat again.':'All the seats are taken. Ask for a new room when they finish.'}</p><div class="go">${E2.map(([w,j])=>`<button data-t="${j}">Carry on as ${esc(w.name)}</button>`).join('')}</div>${q('Back')}`}
 const f=document.activeElement?.id;if(E.dataset.h!==h){E.dataset.h=h;E.innerHTML=h+(s?'<p class="net"></p>':'')}const net=E.querySelector('.net');if(net){net.textContent=L.up?'Connected':'Connecting';net.classList.toggle('off',!L.up)}if(focus)(E.querySelector('#guest')||E.querySelector('button,a'))?.focus({preventScroll:true});else if(f&&$(f)&&E.contains($(f)))$(f).focus()}

/* ---------- events ---------- */
const actions={roll,land,last,ask:()=>G?.phase==='q'&&mine()&&ask(),see,sure(){sure=true;draw()},no(){sure=false;draw()},prac:()=>A.go('practica'),start,
 leave(){sure=false;if(L)return quit();G=null;keep();draw(true);top()},skip(){if(boss()!==seat()||here(G.turn))return;L.S.who[G.turn].gone=1;hand();share();draw(true)}, // the die goes round without them until they come back
 again(){if(!L){G=null;keep();draw(true);top();return}L.S.ph='lobby';L.S.host=L.id;L.S.who=L.S.who.filter(w=>!w.gone);G=null;share();draw(true);top()},
 async copy(e){const b=e.target.closest('button');try{await navigator.clipboard.writeText(link());b.textContent='Copied'}catch{$('url').select();b.textContent='Press copy on your keyboard'}setTimeout(()=>{if(b.isConnected)b.textContent='Copy the link'},2500)}};
$('partida').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.closest('#die')&&!moving)roll();return}if(b.disabled||moving&&!b.dataset.y)return;const d=b.dataset;
 if(d.a)actions[d.a](e);else if(d.y)speak(+d.y);else if(d.r)enter(d.r);else if(d.t){L.net?.say('t',{id:L.id,i:+d.t});b.textContent='One moment'}
 else if(d.v!==undefined){const box=b.parentElement.id,v=d.v;if(box==='mode')set.mode=v;if(box==='np')set.n=+v;if(box==='pre')set.pre=v;if(box==='own')set.own=set.own.includes(v)?set.own.filter(x=>x!==v):[...set.own,v];if(box==='bld')set.b=v;if(box==='dur')set.dur=v;if(box==='dif')set.dif=+v;setup();$(box)?.querySelector(`[data-v="${v}"]`)?.focus({preventScroll:true})}});
$('partida').addEventListener('input',e=>{if(/^nm\d$/.test(e.target.id))set.names[+e.target.id.slice(2)]=e.target.value;if(e.target.id==='myname')put('interviewprep.name',e.target.value)});
$('partida').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='enter')join();if(e.target.id==='code'){const c=RED.tidy($('codein').value);if(c)enter(c);else{$('codein').setAttribute('aria-invalid','true');$('codein').focus()}}});
$('partida').addEventListener('focusin',e=>{if(e.target.id==='url')e.target.select()});$('begin').onclick=begin;
const noise=()=>{$('snd').textContent=A.loud()?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',A.loud())};noise();$('snd').onclick=()=>{A.loud(!A.loud());noise();play('ok')};
addEventListener('resize',()=>{if(A.view()==='partida'&&T.y)sunny()});addEventListener('pagehide',()=>{if(L?.S)store()});

// A saved game, also from the version in which the player chose the room
function live(g){try{if(!g||g.v!==3&&g.v!==4)return null;g=JSON.parse(JSON.stringify(g));const F=g.F,has=k=>CATS.some(c=>c[0]===k);
 if(g.v===3){g.F=F.filter(has);if(g.F.length<3)return null;g.p.forEach(p=>{const k=p.pos?F[(p.pos-1)/5|0]:'';p.pos=g.F.indexOf(k)+1;p.rm=1;p.h=[];p.w=p.w.filter(has);p.fav??=[1,1];p.st??=0});Object.assign(g,{v:4,rolls:0,run:0,to:0,last:null,bank:g.bank||''});delete g.dest;if(['move','hub'].includes(g.phase))g.phase='roll'}
 if(!g.F.every(has))return null;if(g.cur&&(!A.byId(g.cur.id)||!Array.isArray(g.cur.perm))){g.cur=null;g.phase='roll'}if(g.phase==='q'&&!g.cur)g.phase='roll';if(g.cur)Object.assign(g.cur,{cut:g.cur.cut||[],four:g.cur.four||0});if(g.last&&!A.byId(g.last.id))g.last=null;
 const p=g.p[g.turn];if(['roll','go'].includes(g.phase)&&p.w.length>=g.F.length)g.phase='final';return g}catch{return null}}
return{open:quiet=>{if(!L&&!G)G=old();draw(false,quiet)},enter,favour:k=>typeof k==='string'&&k[0]==='b'?speak(+k[1]):favour(+k),busy:()=>moving,on:()=>!!G&&!$('play').hidden,hash:()=>L?'room-'+L.code:'game',
 boot(){G=old()},sync(){if(L||moving||$('card').open)return;G=old();if(A.view()==='partida')draw()},wipe(){if(!L)G=null},set:()=>set,put:s=>set={...set,...s}}};
