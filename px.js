/* Petit moteur pixel art : une toile basse résolution, une palette qui glisse du jour à la nuit. */
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const PX={W:0,H:0,s:1,n:0,P:{},
 layer(w,h,fn){const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);const g=c.getContext('2d');fn(g,c.width,c.height);return c},
 r(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},
 /* dégradé vertical en larges aplats nets, sans aucun point */
 grad(g,x,y,w,h,cols){const n=cols.length-1,N=Math.max(6,Math.min(26,Math.round(h/9)));let y0=0;
  for(let i=0;i<N;i++){const y1=Math.round(h*(i+1)/N),f=i/(N-1)*n,k=Math.min(n-1,Math.floor(f));g.fillStyle=mix(cols[k],cols[k+1],f-k);g.fillRect(x,y+y0,w,y1-y0);y0=y1}},
 disc(g,c,cx,cy,r){g.fillStyle=c;for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y+r*.6));g.fillRect(cx-w,cy+y,w*2+1,1)}},
 /* halo : trois anneaux pleins et transparents */
 glow(g,c,cx,cy,r,k=1){const A=g.globalAlpha;for(const[f,a]of[[1,.09],[.7,.13],[.42,.2]]){g.globalAlpha=A*Math.min(1,a*k);PX.disc(g,c,Math.round(cx),Math.round(cy),Math.max(1,Math.round(r*f)))}g.globalAlpha=A},
 sprite(g,rows,map,x,y,flip){rows.forEach((l,j)=>{for(let i=0;i<l.length;i++){const c=map[l[i]];if(c){g.fillStyle=c;g.fillRect(x+(flip?l.length-1-i:i),y+j,1,1)}}})},
 start(cv,{pal,rows,build,draw}){const g=cv.getContext('2d');let last=0;
  const paint=()=>{for(const k in pal)PX.P[k]=mix(pal[k][0],pal[k][1],PX.n);build(PX.W,PX.H)};
  const size=()=>{CALME.touche();const w=cv.parentElement.clientWidth,h=cv.parentElement.clientHeight;PX.mini=document.body.classList.contains('reading');PX.s=Math.max(PX.mini?1:2,Math.round(h/(typeof rows==='function'?rows(w,h):rows)));PX.W=Math.ceil(w/PX.s);PX.H=Math.ceil(h/PX.s);cv.width=PX.W;cv.height=PX.H;cv.style.cssText=`width:${PX.W*PX.s}px;height:${PX.H*PX.s}px;image-rendering:pixelated;display:block`;g.imageSmoothingEnabled=false;paint()};
  PX.mode=m=>{PX.goal=m==='night'?1:0;if(REDUCED||PX.first===undefined){PX.first=0;PX.n=PX.goal;if(PX.W)paint()}};
  PX.mode(M.mode);size();new ResizeObserver(size).observe(cv.parentElement);let ps=0;
  const loop=ms=>{requestAnimationFrame(loop);if(document.hidden||ms-last<14)return;const dt=Math.min(.1,(ms-last)/1000);last=ms;
   if(CALME.on){const r=CALME.raw();M.cards(r);window.POS=()=>r;CALME.fix(r);if(CALME.repos()&&PX.n===PX.goal)return}
   if(PX.n!==PX.goal&&ms-ps>70){ps=ms;PX.n+=Math.sign(PX.goal-PX.n)*.125;paint()}
   draw(g,REDUCED?CALME.t():ms/1000,REDUCED?dt*3:dt)};requestAnimationFrame(loop)}
};
