/* La saison du visiteur, d'après la date. « ?saison=hiver » (printemps, ete, automne) dans l'adresse permet de les voir toutes. */
const SAISON=(()=>{const q=new URLSearchParams(location.search).get('saison'),k=['hiver','printemps','ete','automne'].includes(q)?q:['hiver','hiver','printemps','printemps','printemps','ete','ete','ete','automne','automne','automne','hiver'][new Date().getMonth()];
 document.documentElement.dataset.saison=k;const nuit=c=>mixe(c,'#0d2433',.63),mixe=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));a=h(a);b=h(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 /* ce qui tombe du ciel, en petits pixels. cam : le décor avance, les flocons aussi */
 const pixels=(g,W,H,t,cam,n,bas=H)=>{const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)},N=W<300?.6:1,X=(i,v,d)=>((i*97.3+Math.sin(t*d+i*1.7)*9+t*v-cam*(.5+i%3*.25))%(W+20)+W+20)%(W+20)-10,A=g.globalAlpha;
  if(k==='hiver')for(let i=0;i<52*N;i++){const z=i%5===0?2:1;g.globalAlpha=A*(.62+.38*(i%2));R('#ffffff',X(i,-3,.5),(i*53.7+t*(9+i%4*4))%bas,z,z)}
  else if(k==='printemps')for(let i=0;i<15*N;i++){const o=(t*2+i)%2<1;R(['#ffb3c0','#ffd9dc','#f08aa0'][i%3],X(i,-9,.8),(i*61.3+t*(7+i%4*2))%bas,o?3:2,o?1:2)}
  else if(k==='automne')for(let i=0;i<15*N;i++){const o=(t*1.6+i)%2<1;R(['#d8642f','#f0a23c','#a83e2c','#e8c04c'][i%4],X(i,-14,1.1),(i*61.3+t*(10+i%4*3))%bas,o?4:2,o?2:3)}
  else for(let i=0;i<14*N;i++){const x=X(i,2,.4),y=bas*(.42+((i*.37)%1)*.5)+Math.sin(t*.9+i*2)*7,l=.5+.5*Math.sin(t*2.2+i*1.9);g.globalAlpha=A*l;if(n>.5){g.globalAlpha=A*l*.28;R('#ffe98a',x-2,y-2,5,5);g.globalAlpha=A*l;R('#fff6b8',x,y,1,1)}else R('#fff3b0',x,y,i%3?1:2,i%3?1:2)}
  g.globalAlpha=A};
 /* change quelques couleurs de la palette : neige, fleurs, feuilles rousses */
 const teinte=(pal,T)=>{const s=T[k];if(s)for(const c in s)pal[c]=Array.isArray(s[c])?s[c]:[s[c],nuit(s[c])]};
 return{k,pixels,teinte}})();
