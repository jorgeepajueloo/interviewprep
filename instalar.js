/* The site as an app: it keeps a copy for when there is no internet (sw.js) and offers to put it on the home screen. Inside Claude it does nothing. */
(()=>{
if(window.claude)return;
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
const ua=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,KEY='interviewprep.install';
const app=()=>navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
if(app()){navigator.storage?.persist?.().catch(()=>{});return}
let ask=null,no=false;try{no=!!localStorage.getItem(KEY)}catch{}
const hide=()=>{no=true;try{localStorage.setItem(KEY,1)}catch{}draw()};
// A strip at the top of the home page, on phones and tablets, until it is closed
const bar=document.createElement('div');bar.id='inst';bar.hidden=true;
bar.innerHTML='<img src="icons/icon-192.png" alt="" width="48" height="48"><p><b>Put it on your phone</b>It opens like an app, also without internet.</p><button class="main" data-i="go">Install</button><button class="x" data-i="no" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
document.getElementById('top').after(bar);
const low=document.createElement('button');low.dataset.i='go';low.textContent='Install the app';low.hidden=true;document.querySelector('#foot nav')?.append(low);
const box=document.createElement('dialog');box.id='how';box.setAttribute('aria-labelledby','howh');
box.innerHTML='<h2 id="howh" tabindex="-1">Install it on your iPhone or iPad</h2><ol><li>Open this page in <b>Safari</b>.</li><li>Tap <b>Share</b>, the square with an arrow. On newer versions it is inside the menu button of the address bar.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>If you see <b>Open as Web App</b>, leave it on. Then tap <b>Add</b>.</li></ol><p class="soft">The app keeps its own progress, so it starts from zero and does not share it with Safari.</p><button class="main" data-i="ok">Got it</button>';
document.body.append(box);
function draw(){const can=IOS||!!ask;low.hidden=!can;bar.hidden=!can||no||!matchMedia('(pointer:coarse)').matches}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;draw()});
addEventListener('appinstalled',()=>{ask=null;hide()});
document.addEventListener('click',async e=>{const i=e.target.closest?.('[data-i]')?.dataset.i;if(!i)return;
 if(i==='no')hide();else if(i==='ok')box.close();
 else if(ask){const a=ask;ask=null;try{await a.prompt()}catch{}draw()}else if(IOS)box.showModal()});
draw()})();
