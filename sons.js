/* Sons : tout est fabriqué par le navigateur, aucun fichier à charger. Coupés tant qu'on ne les demande pas. */
const SONS=(()=>{
const TH={'rosace':'v','au-fil-de-l-eau':'e','la-troupe':'q','la-route':'r','le-parchemin':'p'}[location.pathname.split('/').pop().replace('.html','')];
const hz=n=>440*2**((n-69)/12),al=(a,b)=>a+Math.random()*(b-a),un=l=>l[Math.random()*l.length|0];
/* l'instrument : notes, souffles, écho de la pièce */
const AV=1.5;const ORGUE=(c,sortie,th)=>{
 const maitre=c.createGain(),comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;maitre.connect(comp);comp.connect(sortie);
 const amb=c.createGain(),fx=c.createGain(),env=c.createGain(),FX0={v:1.4,e:1.3,q:2.3,r:2.5,p:1.5}[th];amb.gain.value=AV;fx.gain.value=FX0;env.gain.value=.16;const dx=c.createBiquadFilter();dx.type='lowpass';dx.frequency.value=2400;dx.Q.value=.4;amb.connect(dx);dx.connect(maitre);fx.connect(maitre);const deh=c.createGain(),ec={};deh.gain.value=AV;deh.connect(maitre);for(const k of['amb','fx','deh']){ec[k]=c.createGain();ec[k].connect(env)}const EC=v=>v===fx?ec.fx:v===deh?ec.deh:ec.amb;
 const R=c.sampleRate,D=.9,ir=c.createBuffer(2,R*D,R);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let l=0;for(let i=0;i<d.length;i++){const u=i/d.length;l+=((Math.random()*2-1)-l)*(.75-.5*u);d[i]=l*(1-u)**2.6}}
 const salle=c.createConvolver();salle.buffer=ir;env.connect(salle);salle.connect(maitre);
 const bb=c.createBuffer(1,R*3,R);{const d=bb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const O={c,amb,fx,deh,ec,env,maitre,FX0,
  note(f,t,d,{o='sine',v=.1,a=.005,vers=amb,e=1,f1,lp}={}){const s=c.createOscillator(),g=c.createGain();s.type=o;s.frequency.setValueAtTime(f,t);if(f1)s.frequency.exponentialRampToValueAtTime(f1,t+d*.8);g.gain.value=0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,a+.02));let z=g;s.connect(g);if(lp){z=c.createBiquadFilter();z.type='lowpass';z.frequency.value=lp;g.connect(z)}z.connect(vers);if(e){if(e===1)z.connect(EC(vers));else{const q=c.createGain();q.gain.value=e;z.connect(q);q.connect(EC(vers))}}s.start(t);s.stop(t+Math.max(d,a+.02)+.05)},
  souffle(t,d,{ty='bandpass',f0=800,f1,q=1,v=.1,a=.01,vers=amb,e=0}={}){const s=c.createBufferSource(),g=c.createGain(),b=c.createBiquadFilter();s.buffer=bb;b.type=ty;b.Q.value=q;b.frequency.setValueAtTime(f0,t);if(f1)b.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.value=0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,a+.01));s.connect(b);b.connect(g);g.connect(vers);if(e)g.connect(EC(vers));s.start(t,Math.random()*2);s.stop(t+d+.05)},
  /* un fond continu qui respire */
  fond({ty='lowpass',f=300,q=.5,v=.05,vit=.1,am=.4,df=0}){const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),m=c.createGain();s.buffer=bb;s.loop=true;b.type=ty;b.frequency.value=f;b.Q.value=q;v*=.55;g.gain.value=v;l.frequency.value=vit;m.gain.value=v*am;l.connect(m);m.connect(g.gain);if(df){const w=c.createGain();w.gain.value=df;l.connect(w);w.connect(b.frequency)}s.connect(b);b.connect(g);g.connect(amb);s.start(0,Math.random()*2);l.start();return g},
  cloche(f,t,v,d=6,vers=amb){for(const[r,a,k]of[[.5,.5,1],[1,1,.8],[1.19,.55,.6],[1.5,.35,.5],[2,.5,.4],[2.52,.22,.28],[3.01,.16,.2]])O.note(f*r,t,d*k,{v:v*a,a:.004,vers})},
  verre(n,t,v=.1,d=1.1,vers=fx){const f=hz(n);O.note(f,t,d,{v,a:.002,vers});O.note(f*2.76,t,d*.45,{v:v*.38,a:.001,vers});O.note(f*5.4,t,d*.2,{v:v*.16,a:.001,vers})},
  corde(n,t,v=.09,d=1.4,vers=amb){const f=hz(n);O.note(f,t,d,{o:'triangle',v,a:.004,vers,e:.7});O.note(f*2.003,t,d*.5,{v:v*.3,a:.003,vers,e:.4});O.note(f*3.01,t,d*.25,{v:v*.13,a:.002,vers,e:0})},
  puce(n,t,d=.09,v=.04,vers=fx,lp=3200){O.note(hz(n),t,d,{o:'square',v,a:.003,vers,lp,e:.4})}};
 return O};
/* la musique de fond : cinq pièces sans rapport entre elles, chacune avec son rythme, ses instruments et sa construction.
   Chacune rend la durée d'une mesure et une fonction qui joue la mesure numéro k. */
const coup=(O,t,f,v,d=.13)=>O.note(f,t,d,{v,f1:f*.55,a:.003,e:.15}),balai=(O,t,v,f=5200,d=.05)=>O.souffle(t,d,{ty:'highpass',f0:f,v,a:.003});
/* une mélodie inventée au fur et à mesure : elle marche de note en note dans une gamme, respire, et reprend parfois un petit motif en le changeant */
const PHRASE=(G,i0=3)=>{let i=i0,mo=null;return(R,fin)=>{fin=fin&&fin.filter(n=>G.includes(n));if(!fin?.length)fin=0;const r=un(R),pas=mo&&mo.length>=r.length&&Math.random()<.35?mo:r.map(()=>un([-2,-1,-1,1,1,2,0]));mo=pas;return r.map(([d,l],j)=>{i+=pas[j];if(i<0)i=1;if(i>=G.length)i=G.length-2;if(j===r.length-1&&fin)i=G.indexOf(fin.reduce((a,n)=>Math.abs(G.indexOf(n)-i)<Math.abs(G.indexOf(a)-i)?n:a));return[G[i],d,l]})}};
const MUS={
 /* 13A : des notes feutrées, graves et espacées, comme un piano joué tout bas dans une grande pièce claire. Rien d'aigu, rien qui gonfle */
 v(O){const b=1.15,C=[[38,50,57,62,64,66],[43,50,59,62,64,66],[40,52,59,62,64,67],[45,52,57,61,64,66]],S=[[0,1,2,3],[0,2,3,1],[0,1,2],[3,2,1,0]];let c=0,o=0;
  const feu=(n,t,v)=>{const f=hz(n);O.note(f,t,4.2,{v,a:.018,lp:620,e:.45});O.note(f*2,t,1.3,{v:v*.16,a:.012,lp:620,e:0})};
  return[b*4,(k,t)=>{if(k%2===0){o=c;while(c===o)c=un([0,1,2,3]);if(k%16===0)c=0}const A=C[c],u=al(-.02,.02);if(k%2===0)feu(A[0],t,.03);const s=un(S);s.forEach((i,j)=>{if(j&&Math.random()<.22)return;feu(A[1+(i+(k%2))%5],t+(j+(k%2?0:.5))*b+u+al(0,.03),.0165)})}]},
 /* 1A : une valse légère, pincée. Seize mesures de mélodie, puis l'accompagnement reste seul */
 e(O){const b=.6,G=[[50,62,66],[50,62,66],[43,59,62],[45,61,64],[50,62,66],[47,62,66],[43,59,64],[45,61,67]],P=PHRASE([62,64,66,69,71,74,76,78],4),
   L=[[[74,0],[78,1],[76,2]],[[74,0],[71,2]],[[74,0],[71,1],[74,2]],[[73,0]],[[74,0],[76,1],[78,2]],[[78,0],[76,2]],[[74,0],[76,1],[71,2]],[[73,0],[69,1.5]]];
  return[b*3,(k,t)=>{const c=G[k%8],z=k%32;O.corde(c[0],t,.028,1.5);for(const j of[1,2])for(const n of c.slice(1))O.corde(n,t+j*b+al(0,.012),.009,.5);const l=z<8?L[k%8]:z<12||z>27?[]:P([[[0,1],[1,1],[2,1]],[[0,2],[2,1]],[[0,3]],[[1,1],[2,1]]]);for(const[n,d]of l)O.corde(n,t+d*b+al(0,.015),.019,1.6)}]},
 /* 3A : la troupe en chemin. Harpe qui sautille, petite flûte, tambour du bout des doigts ; un air de conte, de bonne humeur */
 q(O){const b=.6,AC={D:[38,57,62,66],G:[43,59,62,67],B:[47,59,62,66],A:[45,57,61,64],E:[40,59,64,67]},har=(n,t,v)=>{const f=hz(n);O.note(f,t,1,{o:'triangle',v,a:.003,lp:1700,e:.45});O.note(f*2,t,.25,{v:v*.28,a:.002,e:.2})},
   flu=(n,t,d,v)=>{const f=hz(n);O.note(f,t,d+.18,{o:'triangle',v,a:.045,lp:1500,e:.6});O.souffle(t,.06,{f0:f*2,q:3,v:v*.22,a:.012})},
   T1=['DGBADGAD',[[74,0,.75],[76,.75,.75],[78,1.5,1.5],[76,3,.5],[74,3.5,.5]],[[71,0,1.5],[74,1.5,1.5],[69,3,1]],[[74,0,.75],[76,.75,.75],[78,1.5,1],[74,2.5,1.5]],[[76,0,3]],[[74,0,.75],[76,.75,.75],[78,1.5,1.5],[79,3,.5],[78,3.5,.5]],[[76,0,.75],[74,.75,.75],[71,1.5,1.5],[69,3,1]],[[69,0,.75],[71,.75,.75],[73,1.5,.5],[76,2,2]],[[74,0,3]]],
   T2=['GDEAGDAD',[[71,0,1.5],[74,1.5,.5],[71,2,1],[69,3,1]],[[66,0,1.5],[69,1.5,.5],[74,2,2]],[[71,0,.75],[67,.75,.75],[71,1.5,.5],[76,2,1.5],[74,3.5,.5]],[[73,0,1.5],[69,1.5,2.5]],[[71,0,.75],[74,.75,.75],[76,1.5,1.5],[74,3,1]],[[78,0,1],[76,1,.5],[74,1.5,.5],[69,2,2]],[[73,0,.75],[74,.75,.75],[76,1.5,1],[73,2.5,.5],[71,3,1]],[[74,0,3]]],
   F=[[T1,0],[T1,1],[T2,1],[T1,2],[T2,2],[T1,0]],P=PHRASE([62,64,66,69,71,74,76],3);
  return[b*4,(k,t)=>{const[T,jeu]=F[(k>>3)%6],i=k%8,c=AC[T[0][i]];har(c[0],t,.028);har(c[0]+(c[0]<43?12:7),t+b*2.5,.016);(un([[1,2,3,2,1,3,2],[1,3,2,3,1,2,3],[2,1,3,2,3,1,2]])).forEach((n,j)=>har(c[n],t+(j+1)*b/2+al(0,.012),j===2||j===5?.0135:.0095));
   if(jeu){coup(O,t,120,.034,.11);coup(O,t+b*1.5,165,.014,.07);coup(O,t+b*3,165,.018,.07)}
   if(jeu===1)for(const[n,d,l]of T[i+1])flu(n,t+d*b,l*b*.9,.0155);
   if(jeu===2)for(const[n,d]of T[i+1]){if(Math.random()<.15)continue;har(n-12,t+d*b,.021);if(i%4>1)har(n-8,t+d*b+.01,.009)}
   if(!jeu&&k>7&&i%2)for(const[n,d,l]of P([[[0,1.5],[1.5,1]],[[0,.5],[.5,.5],[1,2]],[[1,1],[2,1.5]]],i===7?[62,74]:0))flu(n,t+d*b,l*b,.012)}]},
 /* 9A : la route. Deux voix de console de poche, une basse qui rebondit, un charleston feutré ; on part à l'aventure */
 r(O){const b=.54,AC={G:[43,62,67,71],D:[42,62,66,69],E:[40,59,64,67],C:[48,60,64,67],A:[45,60,64,69],B:[47,59,62,66]},N=-5,pu=(n,t,d,v,lp=1500)=>O.note(hz(n+N),t,d,{o:'square',v,a:.008,lp,e:.35}),ba=(n,t,d,v)=>O.note(hz(n+N),t,d,{o:'triangle',v,a:.006,lp:900,e:.1}),
   A=['GDECGADG',[[71,0,1],[74,1,.5],[79,1.5,1],[78,2.5,.5],[76,3,1]],[[74,0,1.5],[69,1.5,.5],[74,2,1],[76,3,.5],[78,3.5,.5]],[[79,0,1],[78,1,.5],[76,1.5,1],[71,2.5,.5],[74,3,1]],[[72,0,1],[76,1,1],[74,2,2]],[[71,0,1],[74,1,.5],[79,1.5,1],[78,2.5,.5],[76,3,1]],[[76,0,1],[72,1,.5],[69,1.5,1],[72,2.5,.5],[76,3,1]],[[78,0,1],[76,1,.5],[74,1.5,.5],[72,2,1],[69,3,1]],[[71,0,1.5],[69,1.5,.5],[67,2,2]]],
   B=['CDBECDGD',[[76,0,.5],[79,.5,.5],[76,1,1],[72,2,1],[74,3,.5],[76,3.5,.5]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,.5],[78,.5,.5],[74,1,1],[71,2,1],[69,3,.5],[71,3.5,.5]],[[71,0,1],[76,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[67,3,1]],[[69,0,1],[74,1,1],[78,2,2]],[[79,0,1.5],[74,1.5,.5],[71,2,2]],[[69,0,1],[72,1,1],[69,2,1],[66,3,1]]],
   F=[[A,1],[A,2],[B,1],[A,2],[B,0],[B,2]],P=PHRASE([62,64,67,69,71,74,76],3);
  return[b*4,(k,t)=>{const[T,jeu]=F[(k>>3)%6],i=k%8,c=AC[T[0][i]];ba(c[0],t,b*.8,.042);ba(c[0]+12,t+b,b*.35,.02);ba(c[0]+7>50?c[0]-5:c[0]+7,t+b*2,b*.8,.034);ba(c[0]+12,t+b*3,b*.35,.02);
   if(jeu)for(let j=0;j<4;j++){balai(O,t+(j+.5)*b,.0042);if(j%2)O.souffle(t+j*b,.08,{f0:1500,q:.7,v:.011,a:.003})}
   const ar=i%2?[1,2,3,2]:[3,2,1,2];for(let j=0;j<4;j++)pu(c[ar[j]],t+(j+.5)*b,b*.38,jeu===2?.0042:.0058,1000);
   if(jeu)for(const[n,d,l]of T[i+1]){pu(n,t+d*b,l*b*.86,.0115);if(jeu===2&&l>=1){let h=c.slice(1).map(x=>x+(x<n-12?12:0)).filter(x=>x<n-2).pop();h&&pu(h,t+d*b,l*b*.8,.0058,1100)}}
   else if(i%2===0)for(const[n,d,l]of P([[[0,1],[1,.5],[1.5,2]],[[0,.5],[.5,.5],[1,1],[2,1.5]],[[1,1],[2,2]]],[67,71]))pu(n,t+d*b,l*b*.85,.0085,1200)}]},
 /* 13B : un luth seul, lent, au coin du feu. Les accords changent d'ordre, la mélodie s'invente en jouant, une flûte grave passe de temps en temps */
 p(O){const b=.62,C={D:[38,57,62,65],F:[41,57,60,65],C:[36,55,60,64],G:[43,55,59,62],B:[46,58,62,65],A:[45,57,60,64]},S={D:'FCGB',F:'CGD',C:'GDF',G:'DFC',B:'CF',A:'DF'},lu=(n,t,v,d=2.2)=>{const f=hz(n);O.note(f,t,d,{o:'triangle',v,a:.004,lp:1100,e:.45});O.note(f*2,t,.4,{v:v*.2,a:.003,e:.2})},
   P=PHRASE([57,60,62,64,65,67,69,72,74],4),Q=PHRASE([57,60,62,65,67,69],2),R=[[[0,2],[2,1],[3,3]],[[0,3],[3,3]],[[1,1],[2,1],[3,3]],[[0,1],[1,1],[2,2],[4,2]],[[0,4]],[[2,1],[3,1],[4,2]]];let a='D',re=0;
  return[b*6,(k,t)=>{if(k)a=k%8===0?'D':un([...S[a]]);const c=C[a];lu(c[0],t,.03,3.6);for(const[i,d]of un([[[1,1],[2,2],[3,3]],[[2,1],[3,2],[1,4]],[[1,2],[3,3],[2,5]],[[3,2],[2,4]],[[1,1],[3,3],[2,4],[1,5]]]))lu(c[i],t+d*b+al(0,.03),.0125);
   if(k%8===7){re=Math.random()<.6;return}if(k<1)return;if(re&&k%8>1&&k%8<6){if(k%2===0)for(const[n,d,l]of Q([[[0,3],[3,4]],[[1,2],[3,4]],[[0,5]]],c.slice(1))){O.note(hz(n),t+d*b,l*b+.3,{v:.0135,a:.14,lp:900,e:.7})}}
   else if(Math.random()<.78)for(const[n,d,l]of P(R,c.slice(1).filter(n=>[57,60,62,64,65,67].includes(n))))lu(n,t+d*b+al(0,.025),.018,1.2+l*.5)}]}};
const AIR=(O,th,p)=>{const[d,f]=MUS[th](O,p);let k=0;return[.3,()=>d,t=>f(k++,t)]};
const vent=(O,t)=>O.souffle(t,5,{ty:'lowpass',f0:240,f1:420,q:.4,v:.016,a:2.2}),vague=(O,t)=>{O.souffle(t,3.4,{ty:'lowpass',f0:300,f1:700,q:.4,v:.018,a:1.5})};
const AMB={
 v:()=>[],
 e:(O,p)=>[[25,()=>al(50,90),t=>vague(O,t)],[18,()=>al(40,80),t=>p.nuit()||oiseau(O,t)],[12,()=>al(50,95),t=>p.nuit()&&grillon(O,t,.004)]],
 q:(O,p)=>[[30,()=>al(60,110),t=>vent(O,t)],[9,()=>al(35,75),t=>p.nuit()||oiseau(O,t)],[10,()=>al(45,90),t=>p.nuit()&&grillon(O,t,.006)],[35,()=>al(80,140),t=>p.nuit()&&hibou(O,t)]],
 r:(O,p)=>[[9,()=>al(35,75),t=>p.nuit()||p.pos()>1.5||oiseau(O,t)],[14,()=>al(32,60),t=>Math.abs(p.pos()-3)<.5&&vague(O,t)],[10,()=>al(45,90),t=>p.nuit()&&p.pos()<2&&grillon(O,t,.005)]],
 p:()=>[]};
const oiseau=(O,t)=>{const f=al(2300,3600),n=un([2,3,4,5]);for(let i=0;i<n;i++)O.note(f*al(.94,1.1),t+i*al(.11,.16),.09,{v:al(.006,.014),f1:f*al(1.08,1.35),a:.012,e:.8})},
 grillon=(O,t,v)=>{for(let i=0;i<4;i++)O.note(4300,t+i*.055,.035,{o:'triangle',v,a:.008,e:0})},
 hibou=(O,t)=>{for(const[d,l]of[[0,.28],[.5,.16],[.72,.5]])O.note(392,t+d,l,{v:.015,f1:350,a:.06})};
/* les gestes : un seul son par geste, un quart de seconde au plus. Le clic change de note à chaque fois, pour ne pas radoter. */
const PAS=[0,4,2,7,4,9,7,12,9,5,7,2];let np=0;const nt=b=>b+PAS[np++%PAS.length];
const FX={
 v:{clic:(O,t)=>O.verre(nt(76),t,.05,.28),page:(O,t)=>{O.verre(76,t,.045,.22);O.verre(83,t+.07,.04,.32)},retour:(O,t)=>O.verre(71,t,.045,.28)},
 e:{clic:(O,t)=>{const f=hz(nt(64));O.note(f,t,.11,{v:.11,f1:f*1.9,a:.004,vers:O.fx,e:.4})},page:(O,t)=>O.souffle(t,.26,{f0:420,f1:1100,q:.9,v:.10,a:.09,vers:O.fx}),retour:(O,t)=>O.souffle(t,.22,{f0:1000,f1:380,q:.9,v:.08,a:.05,vers:O.fx})},
 q:{clic:(O,t)=>O.puce(nt(67),t,.07,.03,O.fx,1900),page:(O,t)=>{O.puce(67,t,.07,.026,O.fx,1900);O.puce(74,t+.07,.13,.026,O.fx,1900)},retour:(O,t)=>O.puce(62,t,.1,.028,O.fx,1700),saut:(O,t)=>O.note(330,t,.1,{o:'triangle',v:.035,f1:560,a:.006,vers:O.fx,e:0})},
 r:{clic:(O,t)=>O.puce(nt(72),t,.06,.026,O.fx,2100),page:(O,t)=>{O.souffle(t,.12,{ty:'lowpass',f0:800,f1:200,v:.09,a:.008,vers:O.fx});O.puce(77,t+.05,.13,.024,O.fx,2000)},retour:(O,t)=>O.puce(65,t,.1,.026,O.fx,1900),note:(O,t)=>{O.puce(84,t,.07,.014);O.puce(88,t+.07,.1,.014)}},
 p:{clic:(O,t)=>{O.souffle(t,.045,{f0:al(1700,3000),q:1.2,v:.10,a:.002,vers:O.fx});const f=hz(nt(55));O.note(f,t,.16,{o:'triangle',v:.05,a:.003,vers:O.fx,e:.2,lp:900})},page:(O,t)=>{O.souffle(t,.26,{f0:900,f1:2300,q:.7,v:.08,a:.07,vers:O.fx});for(let i=0;i<4;i++)O.souffle(t+al(.03,.2),.015,{f0:al(1800,3600),q:2,v:.04,a:.001,vers:O.fx})},retour:(O,t)=>O.souffle(t,.22,{f0:2100,f1:800,q:.7,v:.07,a:.04,vers:O.fx})}};
/* le remerciement peut durer un peu plus : il suit l'animation de la lettre */
FX.v.merci=(O,t)=>[74,78,81,86].forEach((n,i)=>O.verre(n,t+.9+i*.12,.05,.9));
FX.e.merci=(O,t)=>{let d=.5;for(let i=0;i<9;i++){O.souffle(t+d,.024,{f0:1750+i*25,q:5,v:.09*(1-i/14),a:.001,vers:O.fx});d+=.095-i*.0028}[74,78,81].forEach((n,i)=>O.corde(n,t+1.9+i*.14,.06,1,O.fx))};
FX.q.merci=(O,t)=>[[67,0],[71,.12],[74,.24],[79,.36]].forEach(([n,d])=>O.puce(n,t+.9+d,d>.3?.35:.12,.028,O.fx,2200));
FX.r.merci=(O,t)=>[[72,0],[77,.1],[81,.2],[84,.3]].forEach(([n,d])=>O.puce(n,t+.9+d,d>.25?.35:.11,.026,O.fx,2200));
FX.p.merci=(O,t)=>{O.note(120,t+1.55,.2,{v:.16,f1:52,a:.003,vers:O.fx,e:0});O.souffle(t+1.55,.08,{ty:'lowpass',f0:600,v:.1,a:.002,vers:O.fx});[67,72,76].forEach((n,i)=>O.corde(n,t+1.85+i*.15,.05,1,O.fx))};
const jour=(O,t,n)=>{O.corde(n?74:67,t,.045,.3,O.fx);O.corde(n?67:74,t+.09,.045,.4,O.fx)};
/* lance tout dans un contexte donné (le vrai, ou un enregistrement d'essai) */
const MONTE=(c,th,p)=>{const O=ORGUE(c,c.destination,th),D={...O,note:(f,t,d,o)=>O.note(f,t,d,{vers:O.deh,...o}),souffle:(t,d,o)=>O.souffle(t,d,{vers:O.deh,...o})},L=AMB[th](D,p),a=AIR(O,th,p);L.push(a);return{O,D,avance(t,h){for(const l of L){l.p??=t+l[0];if(l.p<t-.5)l.p=t+.05;while(l.p<t+h){l[2](l.p);l.p+=l[1]()}}}}};
/* ---- le bouton et la page ---- */
let X=null,on=false,bat=0;
const lu=(k,d)=>{const v=parseFloat(store.get(k)??'');return v>=0&&v<=100?v:d},vol={bruits:lu('vol-bruits',50),fond:lu('vol-fond',50)},force=k=>{const v=vol[k]/50,m=k==='fond';return v<=1?v**1.6*(m?.8:1):m?.8+(v-1)*.4:1+(v-1)*.7};/* 0 : muet, 50 : le réglage d'origine, 100 : à peine plus fort */
const regle=(d=.12)=>{if(!X)return;const r=document.body.classList.contains('reading'),t=X.O.c.currentTime;const f=force('fond')*(r?.6:1),b=force('bruits')*(r?.6:1);for(const[g,v]of[[X.O.amb,AV*f],[X.O.ec.amb,f],[X.O.fx,X.O.FX0*b],[X.O.ec.fx,b],[X.O.deh,AV*b],[X.O.ec.deh,b]])g.gain.setTargetAtTime(v,t,d)};
const P={nuit:()=>M.mode==='night',pos:()=>document.body.classList.contains('reading')?0:window.POS?.()??0};
const volume=(v,d=.6)=>X&&X.O.maitre.gain.setTargetAtTime(v,X.O.c.currentTime,d),niveau=()=>document.querySelector('iframe[src*="youtube"]')||document.hidden?0:1;
/* un geste, un son : ce qui suit de trop près est ignoré */
let der=-9,derP=-9;const joue=(k,...a)=>{if(!on||!X||X.O.c.state!=='running'||!vol.bruits)return;const f=k==='jour'?jour:FX[TH][k],t=X.O.c.currentTime;if(!f||k!=='merci'&&t-der<.16||/^(page|retour)$/.test(k)&&t-derP<1.4)return;der=t;if(/^(page|retour)$/.test(k))derP=t;f(X.O,t+.01,...a)};
const marche=async v=>{on=v;visite.set('son',v?'1':null);maj();if(v&&X)regle(.05);if(!v){volume(0,.15);clearInterval(bat);setTimeout(()=>on||X?.O.c.suspend(),900);return}
 if(!X){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;X=MONTE(new C({latencyHint:'playback'}),TH,P);X.O.maitre.gain.value=0;regle(.01)}
 const c=X.O.c;if(c.state!=='running')c.resume().catch(()=>{});clearInterval(bat);bat=setInterval(()=>{if(c.state!=='running')return;const n=niveau();volume(n,n?.8:.2);regle(.5);if(n)X.avance(c.currentTime,.9);},300)};
const maj=()=>{const b=document.getElementById('son'),m=document.getElementById('sonm');if(!b||!m)return;const e=M.lang==='en',T=(k,t)=>m.querySelector(k).textContent=t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.ariaLabel=on?(e?'Turn the sound off':'Couper le son'):e?'Turn the sound on':'Activer le son';m.ariaLabel=e?'Volume':'Volume du son';
 T('[for=vb]',e?'Sounds':'Bruits');T('[for=vf]',e?'Background music':'Musique de fond');
 for(const[i,k]of[['vb','bruits'],['vf','fond']]){const r=m.querySelector('#'+i);r.value=vol[k];r.style.setProperty('--n',vol[k]+'%');r.setAttribute('aria-valuetext',vol[k]+' %')}};
/* le petit menu, sous le haut-parleur */
let mt=0;const menu=v=>{clearTimeout(mt);const m=document.getElementById('sonm'),b=document.getElementById('son');if(m.hidden===!v)return;m.hidden=!v;if(v){const r=b.getBoundingClientRect();m.style.top=r.bottom+'px';m.style.left=Math.max(10,Math.min(document.documentElement.clientWidth-m.offsetWidth-10,r.left+r.width/2-m.offsetWidth/2))+'px'}},plusTard=d=>{clearTimeout(mt);mt=setTimeout(()=>{const m=document.getElementById('sonm');if(!m.matches(':hover,:focus-within'))menu(false)},d)};
if(TH){const ini=M.init;M.init=function(o){const r=ini.call(M,o);document.getElementById('mode').insertAdjacentHTML('afterend','<button id="son" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9.2h4L12.4 5v14L7 14.8H3z"/><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><g class="ond"><path d="M15.6 9.2a4 4 0 0 1 0 5.6"/><path d="M18.3 6.6a7.7 7.7 0 0 1 0 10.8"/></g><path class="non" d="M16 9.6l4.8 4.8M20.8 9.6L16 14.4"/></g></svg></button>');
  document.body.insertAdjacentHTML('beforeend','<div id="sonm" role="group" hidden><label for="vb"></label><input type="range" id="vb" min="0" max="100" step="5"><label for="vf"></label><input type="range" id="vf" min="0" max="100" step="5"></div>');
  const b=document.getElementById('son'),m=document.getElementById('sonm');let doigt=0;b.onclick=()=>{const v=!on;marche(v).then(()=>on&&setTimeout(()=>joue('clic'),120));if(doigt){v?(menu(true),plusTard(5000)):menu(false)}};
  /* à la souris, le menu s'ouvre au survol ; au doigt, il reste cinq secondes après avoir allumé le son ; au clavier, flèche bas */
  b.addEventListener('pointerdown',e=>doigt=e.pointerType!=='mouse');for(const z of[b,m]){z.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&menu(true));z.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;if(!e.buttons&&m.contains(document.activeElement))document.activeElement.blur();plusTard(280)})}m.addEventListener('pointerdown',()=>clearTimeout(mt));
  b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();e.stopPropagation();menu(true);m.querySelector('input').focus()}});
  for(const[i,k]of[['vb','bruits'],['vf','fond']]){const r=m.querySelector('#'+i);r.oninput=()=>{vol[k]=+r.value;store.set('vol-'+k,r.value);maj();regle();if(!on)marche(true)};r.onchange=()=>k==='bruits'&&setTimeout(()=>joue('clic'),150)}
  addEventListener('pointerdown',e=>{if(!m.hidden&&!e.target.closest('#sonm,#son'))menu(false)},true);
  addEventListener('keydown',e=>{if(m.hidden)return;if(e.key==='Escape'){e.stopImmediatePropagation();menu(false);b.focus()}else if(m.contains(e.target)&&/^Arrow|^Home|^End|^Page/.test(e.key))e.stopImmediatePropagation()},true);
  m.addEventListener('focusout',()=>plusTard(280));addEventListener('resize',()=>m.hidden||menu(false));maj();
  /* si le son était allumé dans l'univers précédent, il reprend au premier geste */if(visite.get('son'))marche(true);
  for(const n of['pointerdown','keydown'])addEventListener(n,()=>{if(on&&X?.O.c.state==='suspended')X.O.c.resume().catch(()=>{})},true);
  document.addEventListener('click',e=>{const t=e.target.closest('a,button,summary,label,[role=button]');if(!t||t.disabled||t.id==='son'||t.closest('#sonm'))return;if(t.id==='mode')return joue('jour',M.mode==='night');if(t.closest('[data-x],[data-f]'))return joue('retour');if(t.matches('a[href^="#"],[data-pg],[data-k]')&&!t.matches('[href="#"]'))return joue('page');joue('clic')},true);
  let pg=document.body.dataset.pg,rd=document.body.classList.contains('reading');new MutationObserver(()=>{const r=document.body.classList.contains('reading'),q=document.body.dataset.pg;if(r&&(!rd||q!==pg))joue('page');else if(!r&&rd)joue('retour');rd=r;pg=q}).observe(document.body,{attributes:true,attributeFilter:['class','data-pg']});
  return r};const f=M.fill;M.fill=function(){f.call(M);maj()}}
return{MONTE,FX,joue,TH,marche,P,get on(){return on}}})();
