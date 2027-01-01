/* arrivée depuis un autre univers. L'ancienne page reste entière à l'écran pendant que la nouvelle se prépare,
   puis elle se tire par le coin : dessous, c'est déjà le vrai site, sans image d'attente. */
window.PRET=new Promise(r=>window.PRETOK=r);
try{const k=sessionStorage.getItem('av-tire'),h=document.documentElement;if(k&&/^img\/u\/\w+-[dn]\.webp$/.test(k)){sessionStorage.removeItem('av-tire');
 // navigateurs sans ce mécanisme : une image du décor, retirée dès que la page est prête
 const image=()=>{h.style.setProperty('--tire',`url(${k})`);h.classList.add('tire0');Promise.race([window.PRET,new Promise(r=>setTimeout(r,3500))]).then(()=>{h.classList.add('tire1');setTimeout(()=>h.classList.remove('tire0','tire1'),450)})};
 if(!('onpagereveal' in window))image();else{const s=document.createElement('style');s.textContent='@view-transition{navigation:auto}';document.head.append(s);
  addEventListener('pagereveal',e=>{const v=e.viewTransition;if(!v)return image();const p=document.createElement('div');p.id='pli0';p.innerHTML='<i class="ombre"></i><i class="pli"></i>';h.append(p);h.classList.add('vt');
   v.finished.catch(()=>{}).then(()=>{p.remove();h.classList.remove('vt');s.remove()});
   v.ready.then(async()=>{const W=innerWidth,H=innerHeight,c0=W>700?120:96,c1=W+H+40,t={duration:1050,easing:'cubic-bezier(.5,.02,.32,1)',fill:'both'},P=c=>`polygon(${W-c}px 0px,${W-c+H+9}px ${H+9}px,-9999px ${H+9}px,-9999px 0px)`,A=(q,a)=>h.animate(a,{...t,pseudoElement:`::view-transition-${q}`});
    const o=h.animate([{clipPath:P(c0)},{clipPath:P(c0)}],{duration:9000,pseudoElement:'::view-transition-old(root)'}),b=h.animate([{transform:`scale(${c0/400})`},{transform:`scale(${c0/400})`}],{duration:9000,pseudoElement:'::view-transition-new(pli)'});
    await Promise.race([window.PRET,new Promise(r=>setTimeout(r,3000))]);window.TIRELE=performance.now();
    A('new(pli)',[{transform:`scale(${c0/400})`},{transform:`scale(${c1/400})`}]);A('old(root)',[{clipPath:P(c0)},{clipPath:P(c1)}]).onfinish=()=>v.skipTransition()}).catch(()=>{})},{once:true})}}}catch{}
