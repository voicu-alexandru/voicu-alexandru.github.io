/* Trame commune des maquettes « conte » : cartes, récit, menu, défilement, jour/nuit et boucle d'affichage économe.
   CONTE({tale:{fr:[6],en:[6]}, layout(w,h), draw(etat), quality, maxW, hold, onStep}) */
function CONTE(o){
 const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d',{alpha:!!o.alpha});
 $('cards').innerHTML=KEYS.map((k,i)=>`<section class="card" id="s-${k}">${i?`<p class="tale" data-tale="${i}"></p><h2 ${i===3?'data-en="My projects">Mes projets':`data-t="${k}.1">`}</h2>${i===3?'<ul class="quests" id="ql"></ul><p id="qp"></p>':`<p data-t="${k}.2"></p>`}`:`<p class="tale" data-tale="0"></p><h1 data-t="home.1"></h1><p data-t="home.2"></p><p class="deal" data-u="deal"></p><div class="row"><a href="#projects" data-k="projects" data-u="go"></a><a href="#contact" data-k="contact" data-u="mail"></a></div>`}</section>`).join('');
 const QS=M.quests($('ql'),$('qp')),mxs=()=>document.documentElement.scrollHeight-innerHeight,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const S={g,cv,W:0,H:0,k:1,mob:false,pos:0,raw:0,t:0,dt:0,n:0,move:0,walk:0,mx:0,my:0,night:false,step:-1};let q=1;try{q=clamp(+sessionStorage.maqq||1,.45,1)}catch{}let avg=16,cn=0,last=0,first=true,force=0;
 const ease=(a,p)=>{const i=Math.min(4,Math.floor(p));let f=(p-i-a)/(1-2*a);f=clamp(f,0,1);return i+f*f*(3-2*f)};
 S.redraw=()=>force=3;S.ease=ease;
 const pxs=()=>{const b=cv.parentElement,w=b.clientWidth,h=b.clientHeight,m=document.body.classList.contains('reading'),s=Math.max(m?1:2,Math.round(h/o.px(w,h,m)));return[w,h,s,Math.ceil(w/s),Math.ceil(h/s)]};
 const size=()=>{if(o.px){const[w,h,s,W,H]=pxs();if(!w||!h)return;S.k=1/s;S.s=s;S.W=cv.width=W;S.H=cv.height=H;S.mini=document.body.classList.contains('reading');S.mob=w<h*.95;S.cw=w;S.ch=h;cv.style.cssText=`right:auto;bottom:auto;width:${W*s}px;height:${H*s}px;image-rendering:pixelated`;g.imageSmoothingEnabled=false;o.layout?.(S);force=3;return}const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;S.k=Math.min(devicePixelRatio||1,o.dpr||1.5,(o.maxW||1500)/w)*q;S.W=cv.width=Math.max(2,Math.round(w*S.k));S.H=cv.height=Math.max(2,Math.round(h*S.k));S.mob=w<h*.95;S.cw=w;S.ch=h;o.layout?.(S);force=3};
 const words=()=>{QS();document.querySelectorAll('[data-tale]').forEach(e=>e.textContent=o.tale[M.lang][+e.dataset.tale]);o.words?.(S)};
 M.init({full:1,start:'day',onLang:words,onMode:m=>{S.night=m==='night';if(first||REDUCED)S.n=S.night?1:0;o.mode?.(S);force=3},go:k=>scrollTo({top:KEYS.indexOf(k)/5*mxs(),behavior:REDUCED?'auto':'smooth'})});
 first=false;size();let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{if(o.px){const[,,s,W,H]=pxs();if(W!==S.W||H!==S.H||s!==S.s)size();return}if(Math.round(cv.clientWidth*S.k)!==S.W||Math.round(cv.clientHeight*S.k)!==S.H)size()},90)}).observe(o.px?cv.parentElement:cv);
 if(o.keys!==false)addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d)M.go(KEYS[clamp(S.step+d,0,5)])});
 addEventListener('pointermove',e=>{S.mx=e.clientX/innerWidth-.5;S.my=e.clientY/innerHeight-.5},{passive:true});
 
 function loop(ms){requestAnimationFrame(loop);const d=ms-last,busy=S.move>.004||force>0||S.n!==(S.night?1:0);if(document.hidden||!S.W||d<(busy?14:o.idle||32))return;last=ms;S.dt=Math.min(d,60)/1000;S.t=REDUCED?CALME.t():ms/1000;
  S.raw=(mxs()>0?scrollY/mxs():0)*5;const goal=REDUCED?CALME.fix(S.raw):S.raw*.7+ease(o.hold??.08,S.raw)*.3,p=S.pos;S.pos=S.hold??goal;S.vel=(S.pos-p)/S.dt;S.move+=(Math.min(1,Math.abs(S.vel)*2.2)-S.move)*Math.min(1,S.dt*9);S.walk+=Math.abs(S.pos-p);
  const N=S.night?1:0;if(S.n!==N)S.n=REDUCED?N:clamp(S.n+(N?1:-1)*S.dt/(o.fade||.9),0,1);
  if(!(o.still||CALME.repos())||force||S.pos!==p||S.n!==S.nd||S.W!==S.wd){S.nd=S.n;S.wd=S.W;S.peint=(S.peint||0)+1;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';o.draw(S);if(force)force--}
  if(!o.px&&busy&&d<300){avg=avg*.86+d*.14;/* trop lent plusieurs images de suite : une seule marche, à la bonne hauteur, et on s'en souvient pour les autres maquettes */cn=d>26?cn+1:Math.max(0,cn-1);if(cn>9&&avg>27&&q>.46){q=Math.max(.45,q*clamp(Math.sqrt(18/avg),.5,.85));cn=0;avg=18;try{sessionStorage.maqq=q}catch{}size()}}
  const near=Math.round(S.raw);if(near!==S.step){S.step=near;M.active(KEYS[near]);o.onStep?.(near,S)}
  M.cards(S.raw);const vis=Math.abs(S.raw-near)<(o.show??.32)?near:-1;if(vis!==S.vis){S.vis=vis;KEYS.forEach((k,i)=>$('s-'+k).classList.toggle('on',i===vis))}}
 requestAnimationFrame(loop);return S}
/* petits outils partagés */
const U={cl:(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mx:(a,b,t)=>a+(b-a)*t,ss:(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},
 rng:s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
 hex:h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lerp:(a,b,t)=>{const x=U.hex(a),y=U.hex(b);return`rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join()})`},
 layer(w,h,f){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));f(c.getContext('2d'),c.width,c.height);return c},
 poly(g,p,c){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(c){g.fillStyle=c;g.fill()}},
 glow(g,x,y,r,c,a=1){const d=g.createRadialGradient(x,y,0,x,y,r),k=U.hex(c).join();d.addColorStop(0,`rgba(${k},${a})`);d.addColorStop(.3,`rgba(${k},${a*.38})`);d.addColorStop(1,`rgba(${k},0)`);g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)}};
