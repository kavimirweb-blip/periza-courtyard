/* Periza v2 chrome: header behaviour, photo mega menu, phone menu, themed opening, film pause. Runs after store.js. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#nav'),mega=$('#mega'),dim=$('#megadim');
const MENU={
 mahal:{t:'The Mahal',links:[['Suits & shararas','#/shop/suits'],['Lehengas','#/shop/lehengas'],['Wedding','#/shop?occ=Wedding'],['Karwa Chauth','#/shop?occ=Karwa%20Chauth']],cards:[['ivory','Suits','#/shop/suits'],['mehr','Shararas','#/product/mehr'],['neelam','Lehengas','#/shop/lehengas'],['tamra_b','Karwa Chauth','#/shop?occ=Karwa%20Chauth']]},
 moderne:{t:'The Moderne',links:[['Modern drapes','#/shop/drapes'],['Gowns & capes','#/shop/gowns'],['Cocktail','#/shop?occ=Cocktail'],['Sangeet','#/shop?occ=Sangeet']],cards:[['rajat','Silver drapes','#/product/rajat'],['dhaari','Graphic drapes','#/product/dhaari'],['anaar','Gowns & capes','#/shop/gowns'],['jamuni','Cocktail','#/shop?occ=Cocktail']]},
 occ:{t:'Occasions',links:[['Wedding','#/shop?occ=Wedding'],['Sangeet','#/shop?occ=Sangeet'],['Karwa Chauth','#/shop?occ=Karwa%20Chauth'],['Festive','#/shop?occ=Festive'],['Cocktail','#/shop?occ=Cocktail']],cards:[['neelam','Wedding','#/shop?occ=Wedding'],['surkh','Sangeet','#/shop?occ=Sangeet'],['ivory','Festive','#/shop?occ=Festive'],['zamurd','Cocktail','#/shop?occ=Cocktail']]},
 house:{t:'The House',links:[['Our story','#/page/about'],['Book a visit','#/appointment'],['Track order','#/track'],['Contact','#/page/contact']],cards:[['cy_arch','Our story','#/page/about'],['safed','Book a visit','#/appointment'],['craft_noir','The handwork','#/shop/drapes']]}
};
let tm=0;
const closeMega=()=>{mega.classList.remove('on');dim.classList.remove('on');nav.classList.remove('open');$$('.menu [data-mega]').forEach(b=>b.setAttribute('aria-expanded','false'))};
const openMega=k=>{const m=MENU[k];mega.innerHTML=`<div class="wrap"><div class="ml"><h6>${m.t}</h6>${m.links.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</div><div class="mc">${m.cards.map(([i,t,h])=>`<a href="${h}"><div><img src="img/t/${i}.jpg" alt=""></div><span>${t}</span></a>`).join('')}</div></div>`;
 mega.classList.add('on');dim.classList.add('on');nav.classList.add('open');$$('.menu [data-mega]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.mega===k))};
$$('.menu [data-mega]').forEach(b=>{b.setAttribute('aria-expanded','false');b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(tm);openMega(b.dataset.mega)}});b.addEventListener('click',()=>b.getAttribute('aria-expanded')==='true'?closeMega():openMega(b.dataset.mega))});
$$('.menu > a').forEach(a=>a.addEventListener('pointerenter',closeMega));
nav.addEventListener('pointerleave',()=>{tm=setTimeout(closeMega,160)});nav.addEventListener('pointerenter',()=>clearTimeout(tm));
dim.addEventListener('pointerenter',closeMega);mega.addEventListener('click',e=>{if(e.target.closest('a'))closeMega()});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeMega();closeDrill()}});

/* phone menu: drill in */
const drill=$('#drill'),body=$('#dbody'),back=$('#dback'),title=$('#dtitle');
const root=()=>{title.textContent='PERIZA';back.hidden=true;body.innerHTML=Object.entries(MENU).map(([k,m])=>`<button data-sub="${k}">${m.t}<i>›</i></button>`).join('')+'<a href="#/shop">All pieces</a><a href="#/appointment">Book a visit</a><a href="#/account">My account</a>'};
const sub=k=>{const m=MENU[k];title.textContent=m.t;back.hidden=false;body.innerHTML=m.links.map(([t,h])=>`<a class="s" href="${h}">${t}</a>`).join('')+`<div class="dcards">${m.cards.slice(0,4).map(([i,t,h])=>`<a href="${h}"><img src="img/t/${i}.jpg" alt=""><span>${t}</span></a>`).join('')}</div>`};
function closeDrill(){if(!drill.classList.contains('on'))return;drill.classList.remove('on');drill.setAttribute('aria-hidden','true');document.body.style.overflow=''}
$('#burger').onclick=()=>{root();drill.classList.add('on');drill.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'};
$('#dclose').onclick=closeDrill;back.onclick=root;
body.addEventListener('click',e=>{const s=e.target.closest('[data-sub]');if(s)sub(s.dataset.sub);else if(e.target.closest('a'))closeDrill()});

/* header hides going down, returns going up */
let last=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)<6)return;const down=y>last;nav.classList.toggle('away',down&&y>220&&!mega.classList.contains('on'));document.body.classList.toggle('navaway',down&&y>220);last=y},{passive:true});
addEventListener('hashchange',()=>{closeMega();closeDrill();nav.classList.remove('away');document.body.classList.remove('navaway');const r=$('#reelbox');if(r.classList.contains('on')){r.classList.remove('on');r.innerHTML='';PZFilms.setPaused(false)}setTimeout(()=>PZFilms.films(document),60)});
PZFilms.films(document);
const hasFilms=()=>document.body.classList.toggle('nofilms',!document.querySelector('#app video[data-src]'));
hasFilms();addEventListener('hashchange',()=>setTimeout(hasFilms,80));

/* pause all films */
const fb=$('#filmbtn');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)fb.hidden=true;
fb.onclick=()=>{const p=!PZFilms.paused;PZFilms.setPaused(p);fb.setAttribute('aria-pressed',p);fb.textContent=p?'Play films':'Pause films'};

/* newsletter */
$('#news').addEventListener('submit',e=>{e.preventDefault();const em=e.target.querySelector('input').value.trim();const n=HT.read(HT.K.news,[]);n.unshift({email:em,t:Date.now()});HT.write(HT.K.news,n);e.target.reset();toast('Thank you. You are on the list.')});

/* themed opening: the arch opens, once per visit */
const q=new URLSearchParams(location.search);
if((location.hash===''||location.hash==='#/')&&!sessionStorage.getItem('pz3_in')&&!q.has('skip')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const o=document.createElement('button');o.className='opening';o.setAttribute('aria-label','Skip opening');
 o.innerHTML='<i class="leaf l"></i><i class="leaf r"></i><span class="seal"><img src="img/logo_w.png" alt="Periza Couture"></span>';
 document.body.appendChild(o);sessionStorage.setItem('pz3_in','1');
 const go=()=>{o.classList.add('go');setTimeout(()=>o.remove(),1300)};o.onclick=go;setTimeout(go,1100)}
})();
