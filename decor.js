/* Fond des pages : un petit dessin en pixels, calme, refait à chaque taille d'écran et au passage jour / nuit. */
function DECOR(draw,s=4){const pg=document.getElementById('pg'),c=document.createElement('canvas'),g=c.getContext('2d');let k='';
 const go=()=>{const w=Math.ceil(innerWidth/s),h=Math.ceil(innerHeight/s),n=document.documentElement.dataset.mode==='night',q=[w,h,n,document.body.dataset.pg].join();if(q===k||!w)return;k=q;c.width=w;c.height=h;draw(g,w,h,n);pg.style.backgroundImage=`url(${c.toDataURL()})`;pg.style.backgroundSize=`${w*s}px ${h*s}px`;pg.style.imageRendering='pixelated'};
 new MutationObserver(go).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode']});new MutationObserver(go).observe(document.body,{attributes:true,attributeFilter:['data-pg']});addEventListener('resize',go);go()}
const DK={bands(g,w,h,c,n=14){const p=c.map(U0),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=y/h*n+(B[(y&3)*4+(x&3)]/16-.5)*.9,v=Math.max(0,Math.min(1,Math.round(u)/n))*(p.length-1),i=Math.min(p.length-2,v|0),f=v-i;g.fillStyle=`rgb(${p[i].map((a,k)=>Math.round(a+(p[i+1][k]-a)*f))})`;g.fillRect(x,y,1,1)}},
 cloud(g,x,y,w,c,seed=1){const r=DK.rnd(seed);g.fillStyle=c;let l=0;for(let j=0;j<5;j++){const a=w*(1-j*.19)+r()*6,o=(w-a)/2+r()*5-2;g.fillRect(Math.round(x+o),Math.round(y-j*3),Math.round(a),3)}},
 hills(g,w,h,y,a,c,s,seed=1){for(let x=0;x<w;x++){const v=Math.round(y+Math.sin(x*s+seed)*a+Math.sin(x*s*2.3+seed*2)*a*.4);g.fillStyle=c;g.fillRect(x,v,1,h-v)}},
 rnd:s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function U0(h){return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}
