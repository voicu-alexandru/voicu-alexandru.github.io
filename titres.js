/* le titre de l'onglet suit la page ouverte */
{const CL={home:'accueil',about:'apropos',path:'parcours',skills:'competences',projects:'projets',watch:'veille',contact:'contact',secret:'secret'};
const T=()=>{const h=location.hash.slice(1)||'home',p=/^p(\d)$/.exec(h),k=p?'projet-'+PJ[p[1]-1]?.id:CL[h]||'accueil';document.title=h==='e5'?(EN()?'My projects and the E5 exam · Alexandru Voicu':'Mes projets face à l’épreuve E5 · Alexandru Voicu'):(C.seo[k]||C.seo.accueil)[0]};
for(const f of['pushState','replaceState']){const o=history[f];history[f]=function(...a){o.apply(this,a);T()}}addEventListener('hashchange',T);addEventListener('popstate',T);document.addEventListener('click',e=>e.target.closest('#lang')&&setTimeout(T));T()}
