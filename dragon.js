/* La grande dragonne : dessinée au trait, ramenée à une petite palette de pixels. Huit positions d'ailes. */
const DRAGONNE=(tint,kt,k0=1)=>{const W=430,H=290,Q=Math.round(W*k0),Z=Math.round(H*k0),T=c=>mix(c,tint,kt);
 const C={d:'#2b2440',b:'#4a4166',m:'#6a5e8a',l:'#948ab0',c:'#e9cf9f',cd:'#b98f6b',w:'#c9563f',wl:'#f0924f',wd:'#7f3340',wf:'#5f2c3e',h:'#f6d58a',hd:'#b9854a',e:'#ffe27a',k:'#1c1530'};for(const k in C)C[k]=T(C[k]);
 const pal=Object.values(C).map(rgb);
 // colonne vertébrale, de la queue à la nuque : x, y, demi-épaisseur
 const S0=[[8,196,1],[44,206,3],[88,200,6],[132,184,11],[172,172,18],[214,168,24],[252,164,21],[284,148,14],[310,126,10.5],[336,112,10],[352,108,10]];
 const spline=(S)=>{const o=[];for(let i=0;i<S.length-1;i++){const p=j=>S[Math.max(0,Math.min(S.length-1,j))],a=p(i-1),b=p(i),c=p(i+1),d=p(i+2);for(let t=0;t<1;t+=.04)o.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)))}return o};
 const poly=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const wing=(g,sx,sy,f,far)=>{const q=(x,y)=>[sx+x*(1.12-.12*Math.abs(f)),sy-y*f+(1-Math.abs(f))*-6],wr=q(26,74),tips=[q(4,142),q(-72,128),q(-128,86),q(-138,34)],root=q(-66,-2),A=far?C.wd:C.w,B=far?C.wf:C.wd,D=far?C.w:C.wl;
  // membrane, festonnée entre les doigts
  const fest=(a,b,k)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;return[mx+(wr[0]-mx)*k,my+(wr[1]-my)*k]};
  g.fillStyle=A;g.beginPath();g.moveTo(sx+8,sy);g.lineTo(...wr);g.lineTo(...tips[0]);for(let i=0;i<3;i++)g.quadraticCurveTo(...fest(tips[i],tips[i+1],.34),...tips[i+1]);g.quadraticCurveTo(...fest(tips[3],root,.4),...root);g.closePath();g.fill();
  // chaque voile reçoit son ombre et sa lumière
  for(let i=0;i<4;i++){const a=tips[i],b=i<3?tips[i+1]:root,m=fest(a,b,.2);poly(g,i%2?B:D,[wr,[a[0]+(b[0]-a[0])*.04,a[1]+(b[1]-a[1])*.04],[a[0]*.4+m[0]*.6,a[1]*.4+m[1]*.6]]);if(i<3)poly(g,B,[wr,b,[b[0]*.66+m[0]*.34,b[1]*.66+m[1]*.34]])}
  g.lineCap='round';g.strokeStyle=far?C.d:C.b;const L=(p,w)=>{g.lineWidth=w;g.beginPath();p.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.stroke()};for(const t of tips)L([wr,t],3);L([[sx,sy],[sx+30,sy-34*f],wr],far?9:12);if(!far){g.strokeStyle=C.m;L([[sx-1,sy-3],[sx+28,sy-36*f-2],[wr[0]-1,wr[1]-2]],4)}poly(g,C.h,[[wr[0]-3,wr[1]],[wr[0]+12,wr[1]-12*Math.sign(f||1)],[wr[0]+4,wr[1]+3]])};
 const one=(f,k)=>PX.layer(Q,Z,g=>{g.save();g.scale(k0,k0);
  const v=-f*5,S=S0.map(([x,y,r],i)=>[x,y+(i>3&&i<8?v:0)+(i<4?Math.sin(k*.785+i*.9)*6*(1-i/5):0),r]),P=spline(S),sh=[248,150+v];
  wing(g,sh[0]+16,sh[1]-2,f*.94,true);
  // pattes arrière du fond
  const leg=(x,y,c,c2)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=13;g.beginPath();g.moveTo(x,y);g.lineTo(x-24,y+20);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(x-24,y+20);g.lineTo(x-48,y+17);g.stroke();for(let i=0;i<3;i++)poly(g,c2,[[x-48,y+13+i*3],[x-60,y+16+i*4],[x-47,y+17+i*3]])};
  leg(196,184+v,C.d,C.hd);leg(268,172+v,C.d,C.hd);
  // corps : contour, volume, ventre à plaques, écailles
  const D=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.6,r),0,7);g.fill()};
  P.forEach(([x,y,r],i)=>{if(i%5===0&&i>6){const n=Math.min(9,3+r*.4);poly(g,C.wl,[[x-6,y-r+3],[x-7,y-r-n],[x+5,y-r+3]])}});
  for(const[x,y,r]of P)D(C.d,x,y,r+1.6);for(const[x,y,r]of P)D(C.b,x,y,r);
  P.forEach(([x,y,r],i)=>{if(r>4)D(i%6<4?C.c:C.cd,x+r*.12,y+r*.46,r*.5)});for(const[x,y,r]of P)D(C.b,x-.5,y-r*.2,r*.76);for(const[x,y,r]of P)D(C.m,x-1,y-r*.4,r*.5);for(const[x,y,r]of P)if(r>6)D(C.l,x-1,y-r*.68,r*.2);
  P.forEach(([x,y,r],i)=>{if(i%7===0&&r>9)for(let j=-1;j<2;j++){D(C.d,x+j*4,y+j*r*.28,1.3)}});
  // pointe de la queue
  {const[a,b]=P[0];poly(g,C.w,[[a+14,b+1],[a-2,b-15],[a-7,b],[a-2,b+13]]);poly(g,C.wl,[[a+12,b],[a-2,b-13],[a-3,b]])}
  leg(182,184+v,C.b,C.h);leg(254,176+v,C.b,C.h);
  // tête : cornes, crête, mâchoire, œil
  const hx=356,hy=106;poly(g,C.hd,[[hx-4,hy-6],[hx-40,hy-27],[hx-10,hy+3]]);poly(g,C.wd,[[hx-6,hy+3],[hx-28,hy+13],[hx-18,hy+17],[hx-24,hy+27],[hx+2,hy+13]]);poly(g,C.w,[[hx-4,hy+4],[hx-22,hy+12],[hx,hy+11]]);
  poly(g,C.d,[[hx-12,hy-11],[hx+10,hy-14],[hx+27,hy-8],[hx+50,hy-3],[hx+56,hy+4],[hx+53,hy+9],[hx+24,hy+11],[hx+44,hy+17],[hx+38,hy+21],[hx+12,hy+20],[hx-10,hy+13]]);
  poly(g,C.b,[[hx-10,hy-9],[hx+9,hy-12],[hx+26,hy-6],[hx+49,hy-1],[hx+54,hy+4],[hx+50,hy+7],[hx+22,hy+8],[hx-8,hy+10]]);poly(g,C.m,[[hx-9,hy-8],[hx+9,hy-11],[hx+25,hy-5],[hx+47,hy],[hx+20,hy+1],[hx-7,hy-1]]);poly(g,C.l,[[hx+20,hy-6],[hx+44,hy-1],[hx+24,hy-2]]);poly(g,C.c,[[hx-6,hy+11],[hx+16,hy+13],[hx+40,hy+18],[hx+36,hy+20],[hx+11,hy+19]]);
  for(let i=0;i<5;i++)poly(g,C.h,[[hx+27+i*5,hy+7],[hx+29+i*5,hy+12],[hx+31+i*5,hy+7]]);D(C.k,hx+49,hy+1,1.4);
  poly(g,C.d,[[hx+6,hy-6],[hx+20,hy-3],[hx+19,hy+2],[hx+8,hy+2]]);poly(g,C.e,[[hx+9,hy-3],[hx+18,hy-1],[hx+17,hy+2],[hx+10,hy+1]]);g.fillStyle=C.k;g.fillRect(hx+13,hy-3,2,5);
  poly(g,C.h,[[hx+4,hy-9],[hx-32,hy-37],[hx-9,hy-4]]);poly(g,C.hd,[[hx-2,hy-8],[hx-30,hy-35],[hx-9,hy-4]]);
  wing(g,sh[0]-6,sh[1],f,false);
  // on ramène tout à la palette, bords francs
  g.restore();const im=g.getImageData(0,0,Q,Z),a=im.data;for(let i=0;i<a.length;i+=4){if(a[i+3]<118){a[i+3]=0;continue}let b=1e9,q=0;for(let j=0;j<pal.length;j++){const p=pal[j],e=(a[i]-p[0])**2+(a[i+1]-p[1])**2+(a[i+2]-p[2])**2;if(e<b){b=e;q=j}}a[i]=pal[q][0];a[i+1]=pal[q][1];a[i+2]=pal[q][2];a[i+3]=255}g.putImageData(im,0,0)});
 const F=[1,.8,.35,-.2,-.6,-.5,-.05,.55],o=[];const go=i=>{if(i<8&&!o[i])o[i]=one(F[i],i);if(i<7)setTimeout(go,40,i+1)};setTimeout(go,60,0);return i=>o[i]||(o[i]=one(F[i],i))};
