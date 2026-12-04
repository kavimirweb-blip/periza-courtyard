/* Periza v2 home: "the courtyard and the painted door". Called by store.js home(). */
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=false;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- films: loaded when near, played only in view ---------- */
const seen=new Set();
const play=v=>{if(!paused&&!still&&v.dataset.on==='1')v.play().catch(()=>{})};
const near=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&v.dataset.src&&!v.src&&!still){v.src=v.dataset.src;near.unobserve(v);play(v)}}),{rootMargin:'500px 200px'});
const view=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;v.dataset.on=e.isIntersecting?'1':'0';e.isIntersecting?play(v):v.pause()}),{threshold:.2});
function films(root=document){$$('video[data-src]',root).forEach(v=>{if(seen.has(v))return;seen.add(v);v.muted=true;near.observe(v);view.observe(v);v.addEventListener('canplay',()=>play(v))});seen.forEach(v=>{if(!v.isConnected){seen.delete(v);near.unobserve(v);view.unobserve(v)}})}
function setPaused(p){paused=p;seen.forEach(v=>p?v.pause():play(v))}
const film=(name,cls='',label='')=>`<video class="${cls}" data-src="media/${name}.mp4" poster="media/${name}.jpg" muted loop playsinline preload="none"${label?` aria-label="${label}"`:' aria-hidden="true"'}></video>`;
window.PZFilms={films,setPaused,film,get paused(){return paused}};

const mono=()=>`<img class="mark" src="img/crest_d.png" alt="" loading="lazy">`;
const quote=(q,src,cls='')=>`<section class="quote ${cls}"><div class="rv"><blockquote>${q}</blockquote>${src?`<cite>${src}</cite>`:''}${mono()}</div></section>`;

/* ---------- reel viewer ---------- */
function openReel(list,i){const box=$('#reelbox');
 const draw=()=>{const p=list[i];box.innerHTML=`<button class="rx" aria-label="Close">×</button><button class="rp" aria-label="Previous film">‹</button><div class="rstage"><video src="media/${p.v}.mp4" poster="media/${p.v}.jpg" autoplay loop muted playsinline controls></video><div class="rinfo"><img src="img/${p.a}.jpg" alt=""><div><b>${p.name}</b><span>${HT.money(p.price)} <i>sample</i></span></div><a href="#/product/${p.slug}">View piece</a></div></div><button class="rn" aria-label="Next film">›</button>`};
 const close=()=>{box.classList.remove('on');box.innerHTML='';document.body.style.overflow='';setPaused(false);document.removeEventListener('keydown',key)};
 const step=d=>{i=(i+d+list.length)%list.length;draw()};
 const key=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
 box.onclick=e=>{if(e.target===box||e.target.closest('.rx')||e.target.closest('a'))close();else if(e.target.closest('.rn'))step(1);else if(e.target.closest('.rp'))step(-1)};
 draw();box.classList.add('on');document.body.style.overflow='hidden';setPaused(true);document.addEventListener('keydown',key)}

/* ---------- home ---------- */
window.PZHome=({app,livP,money,apptForm,bindAppt})=>{
 document.title='Periza Couture | Suits, Lehengas and Modern Drapes, Chhatarpur';
 const L=livP(),by=s=>L.find(p=>p.slug===s),withFilm=L.filter(p=>p.v);
 const price=s=>{const p=by(s);return p?money(p.price):''};
 const suits=['ivory-chikan','tamra','mehr','gulaab'].map(by).filter(Boolean);
 const strip=['neelam','rajat','tamra','peela','dhaari','anaar','jheel','safed','jamuni','mehr','zamurd','chandni','noir-saree','sabz'].map(by).filter(Boolean);

 app.innerHTML=`
<section class="hero" aria-label="Periza Couture">
 <div class="tri">
  <figure class="t1">${film('hero_a','','Floral aqua lehenga stepping through a carved courtyard door')}</figure>
  <figure class="t2">${film('hero_b','','Pomegranate red gown with an ivory cape turning under a Moorish arch')}</figure>
  <figure class="t3">${film('hero_c','','Sapphire drape against a painted pink wall')}</figure>
 </div>
 <div class="htext">
  <p class="eyebrow">100 Feet Road · Chhatarpur</p>
  <h1><span>The courtyard</span><em>&amp; the painted door</em></h1>
  <div class="hbtn"><a class="btn lt" href="#mahal" data-scroll="mahal">Enter the Mahal</a><a class="btn lt" href="#moderne" data-scroll="moderne">Step into Moderne</a></div>
 </div>
</section>

${quote('Where heritage meets ethereal beauty.','from @perizacouture')}

<section class="doors" aria-label="Two sides of the house">
 <a class="door mahal" id="mahal" href="#/shop/suits">
  <div class="arch rv"><div class="clip">${film('ivory')}</div><svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1 L0 0.34 Q0.0000 0.2680 0.0391 0.2288 Q0.0563 0.1456 0.1412 0.1482 Q0.1879 0.0522 0.2906 0.0816 Q0.3610 0.0000 0.5000 0.0000 Q0.6390 0.0000 0.7094 0.0816 Q0.8121 0.0522 0.8588 0.1482 Q0.9437 0.1456 0.9609 0.2288 Q1.0000 0.2680 1.0000 0.3400 L1 1 Z"/></svg></div>
  <div class="dtext"><p class="eyebrow">Side one</p><h2>The Mahal</h2><p>Suits, shararas and lehengas, embroidered for the arches of a wedding season.</p><span class="tl">Suits &amp; shararas</span></div>
 </a>
 <a class="door moderne" id="moderne" href="#/shop/drapes">
  <div class="arch round rv"><div class="clip">${film('jamuni')}</div></div>
  <div class="dtext"><p class="eyebrow">Side two</p><h2>The Moderne</h2><p>Pre-set drapes, metallic pleats, gowns and capes, against walls painted in full colour.</p><span class="tl">Modern drapes</span></div>
 </a>
</section>

<section class="chapter">
 <div class="pair">
  <figure class="rv"><img src="img/sabz_b.jpg" alt="Sage green lehenga seated before a carved wooden door" loading="lazy"></figure>
  <figure class="rv">${film('sabz')}</figure>
 </div>
 <div class="chead rv"><p class="eyebrow">Chapter one</p><h2>The Carved Doors</h2><p>Sage, indigo and pomegranate lehengas, worn against old stone and older wood.</p><a class="btn dark" href="#/shop/lehengas">Explore the lehengas</a></div>
</section>

<section class="suitroom" id="suitroom">
 <div class="sr-head rv"><p class="eyebrow">The suit room</p><h2>Suits, <em>the way we love them</em></h2></div>
 <div class="sr-grid">
  <ol class="sr-list">${suits.map((p,i)=>`<li><button data-suit="${i}" aria-pressed="${i===0}"><span class="n">${['I','II','III','IV'][i]}</span><span class="nm">${p.name}</span><span class="cl">${p.colour}</span></button></li>`).join('')}</ol>
  <div class="sr-stage"><div class="arch rv"><div class="clip" id="srFilm"></div><svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1 L0 0.34 Q0.0000 0.2680 0.0391 0.2288 Q0.0563 0.1456 0.1412 0.1482 Q0.1879 0.0522 0.2906 0.0816 Q0.3610 0.0000 0.5000 0.0000 Q0.6390 0.0000 0.7094 0.0816 Q0.8121 0.0522 0.8588 0.1482 Q0.9437 0.1456 0.9609 0.2288 Q1.0000 0.2680 1.0000 0.3400 L1 1 Z"/></svg></div></div>
  <div class="sr-info" id="srInfo" aria-live="polite"></div>
 </div>
</section>

<section class="grow" id="grow">
 <div class="gstick">
  <span class="gw l" aria-hidden="true">The<br>courtyard</span>
  <div class="gframe" id="gframe">${film('courtyard','','Four lehengas together in a sandstone courtyard')}</div>
  <span class="gw r" aria-hidden="true">season</span>
  <div class="gcap" id="gcap"><p>Aqua, sage, indigo, pomegranate. One courtyard, four lehengas.</p><a class="btn lt" href="#/shop/lehengas">Shop the courtyard</a></div>
 </div>
</section>

<section class="object">
 <figure class="rv"><img src="img/anaar.jpg" alt="Anaar gown, pomegranate red with an embroidered cape" loading="lazy"></figure>
 <div class="otext rv"><h3>The Anaar Gown</h3><p class="mat">Pomegranate red · embroidered ivory cape</p><p class="story">Made for the turn. The skirt opens like the fruit it is named after, and the cape stays exactly where you left it.</p><p class="price">${price('anaar')} <i class="tbd">sample price</i></p><div class="obtn"><a class="btn dark" href="#/product/anaar">View the piece</a><a class="tl" target="_blank" rel="noopener" href="https://wa.me/919311245297?text=${encodeURIComponent('Hi Periza Couture, I would like to know about the Anaar gown on your website.')}">Ask on WhatsApp</a></div></div>
 <figure class="rv small">${film('anaar')}</figure>
</section>

<section class="doorsfull">
 <figure class="rv"><img src="img/e21.jpg" alt="Black and white striped drape against a blue wall" loading="lazy"></figure>
 <figure class="rv mid">${film('dhaari')}</figure>
 <figure class="rv"><img src="img/e23.jpg" alt="Plum metallic drape in a painted arch" loading="lazy"></figure>
 <div class="over rv"><p class="eyebrow">Chapter two</p><h2>The Painted Doors</h2><a class="btn lt" href="#/shop/drapes">Explore modern drapes</a></div>
</section>

<section class="pieces" aria-label="The pieces">
 <div class="shead rv"><h2>The pieces</h2><div class="sarrows"><button data-st="-1" aria-label="Scroll left">‹</button><button data-st="1" aria-label="Scroll right">›</button></div></div>
 <div class="srail" id="srail">${strip.map((p,i)=>`<a href="#/product/${p.slug}" class="si ${['tall','','mid'][i%3]}"><div class="ph"><img src="img/${p.a}.jpg" alt="${p.name}, ${p.colour}" loading="lazy" draggable="false">${p.b?`<img class="b" src="img/${p.b}.jpg" alt="" loading="lazy" draggable="false">`:''}</div><b>${p.name}</b><span>${money(p.price)}</span></a>`).join('')}</div>
</section>

<section class="moor">
 <figure class="rv tallf">${film('kaali')}</figure>
 <div class="mtext rv"><p class="eyebrow">Chapter three</p><h2>Moorish Nights</h2><blockquote>“Where rich Moorish architecture meets contemporary red-carpet glamour.”</blockquote><cite>from @perizacouture</cite><div class="obtn"><a class="btn lt" href="#/shop/gowns">Gowns &amp; capes</a></div></div>
 <figure class="rv low"><img src="img/kaali.jpg" alt="Black gown with an antique gold cape under a keyhole arch" loading="lazy"></figure>
</section>

<section class="hand">
 <div class="shead rv center"><div><p class="eyebrow">Up close</p><h2>The work of <em>the hand</em></h2></div></div>
 <div class="hgrid">${[['craft_ivory','Silver neckline','ivory-chikan'],['craft_noir','Portrait bodice','noir-saree'],['craft_surkh','Mirror lattice','surkh'],['craft_tamra','Copper panel','tamra'],['craft_neelam','Vine beadwork','neelam'],['craft_sabz','Tonal chevrons','sabz']].map(([k,t,s])=>`<a class="rv" href="#/product/${s}"><div class="ph"><img src="img/${k}.jpg" alt="${t} detail" loading="lazy"></div><span>${t}</span></a>`).join('')}</div>
</section>

<section class="reels" aria-label="Watch and shop">
 <div class="shead rv"><div><p class="eyebrow">In motion</p><h2>Watch &amp; <em>shop</em></h2></div><div class="sarrows"><button data-rl="-1" aria-label="Scroll left">‹</button><button data-rl="1" aria-label="Scroll right">›</button></div></div>
 <div class="rrail" id="rrail">${withFilm.map((p,i)=>`<button class="reel" data-reel="${i}" aria-label="Play the ${p.name} film">${film(p.v)}<span class="rl"><b>${p.name}</b><small>${money(p.price)}</small></span></button>`).join('')}</div>
</section>

<section class="occ">
 <div class="shead rv center"><div><p class="eyebrow">Dress for the day</p><h2>By <em>occasion</em></h2></div></div>
 <div class="ogrid">${[['Wedding','neelam'],['Sangeet','surkh'],['Karwa Chauth','tamra_b'],['Festive','ivory'],['Cocktail','rajat']].map(([o,k])=>`<a class="rv" href="#/shop?occ=${encodeURIComponent(o)}"><div class="ph"><img src="img/${k}.jpg" alt="" loading="lazy"></div><span>${o}</span></a>`).join('')}</div>
</section>

<section class="measure">
 <div class="shead rv center"><div><p class="eyebrow">Made to your measurements</p><h2>From first visit to <em>final fitting</em></h2></div></div>
 <ol class="msteps" id="steps">${[['Visit or call','See the pieces on 100 Feet Road, or on a video call.'],['Choose and adjust','Pick the piece, the colour, the neckline and the sleeve.'],['Measure','We take your measurements at the studio or guide you at home.'],['Fitting and delivery','A final fitting, then insured delivery or pickup.']].map(([t,d],i)=>`<li class="rv"><i>${['I','II','III','IV'][i]}</i><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
 <p class="note center">Steps and timelines are a sample <span class="tbd">studio to confirm</span></p>
</section>

<section class="visit" id="visit">
 <figure class="rv"><img src="img/cy_friends.jpg" alt="Four women in Periza lehengas under sandstone arches" loading="lazy"></figure>
 <div class="vform"><p class="eyebrow">Private appointment</p><h2>Come and <em>see it turn</em></h2><p class="sub">100 Feet Road, Chhatarpur, New Delhi <span class="tbd">shop number to confirm</span><br><a href="tel:+919311245297">+91 93112 45297</a> · <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Periza+Couture+100+Feet+Road+Chhatarpur+New+Delhi">Directions</a></p>${apptForm()}</div>
</section>

${quote('A rich expression of Indian craftsmanship.','from @perizacouture','last')}
`;
 bindAppt();

 /* suit room */
 const setSuit=i=>{const p=suits[i];$$('[data-suit]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.suit===i));
  $('#srFilm').innerHTML=film(p.v);$('#suitroom').dataset.tone=p.slug;
  $('#srInfo').innerHTML=`<h3>${p.name}</h3><p>${p.blurb}</p><p class="price">${money(p.price)} <i class="tbd">sample price</i></p><a class="btn lt" href="#/product/${p.slug}">View the suit</a><a class="tl" href="#/shop/suits">All suits &amp; shararas</a><img src="img/${p.b||p.a}.jpg" alt="" loading="lazy">`;films($('#suitroom'))};
 $$('[data-suit]').forEach(b=>b.onclick=()=>setSuit(+b.dataset.suit));setSuit(0);

 /* strip + reels arrows, drag */
 const rail=(el,attr)=>{$$(`[data-${attr}]`).filter(b=>b.parentElement.classList.contains('sarrows')).forEach(b=>b.onclick=()=>el.scrollBy({left:+b.dataset[attr]*el.clientWidth*.7,behavior:'smooth'}));
  let down=false,x=0,s=0,moved=0;el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;x=e.clientX;s=el.scrollLeft;moved=0});
  addEventListener('pointerup',()=>{if(down){down=false;el.classList.remove('drag')}});
  el.addEventListener('pointermove',e=>{if(!down)return;moved=Math.abs(e.clientX-x);if(moved>5)el.classList.add('drag');el.scrollLeft=s-(e.clientX-x)});
  el.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation();moved=0}},true)};
 rail($('#srail'),'st');rail($('#rrail'),'rl');
 $$('[data-reel]').forEach(b=>b.onclick=()=>openReel(withFilm,+b.dataset.reel));
 $$('[data-scroll]').forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.dataset.scroll);scrollTo({top:t.getBoundingClientRect().top+scrollY-(innerWidth<900?60:20),behavior:still?'auto':'smooth'})});

 /* reveals */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
 $$('.rv').forEach(e=>io.observe(e));
 const safety=setTimeout(()=>$$('.rv').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')}),2500);

 /* grow: arch window opens as you scroll */
 const g=$('#grow'),f=$('#gframe'),cap=$('#gcap'),L1=$('.gw.l'),R1=$('.gw.r');let raf=0;
 const draw=()=>{raf=0;if(still)return;const r=g.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),k=Math.min(1,p/.7),e=1-Math.pow(1-k,3);
  const small=innerWidth<=760,w0=small?58:24,w1=small?100:40,h0=small?52:58,h1=small?100:94;
  f.style.width=(w0+(w1-w0)*e)+'vw';f.style.height=(h0+(h1-h0)*e)+'svh';f.style.borderRadius=(50*(1-e))+'vw '+(50*(1-e))+'vw 0 0';
  const wv=w0+(w1-w0)*e;
  if(small){L1.style.right=R1.style.left='';L1.style.transform=`translateX(${-e*30}vw)`;R1.style.transform=`translateX(${e*30}vw)`;L1.style.opacity=R1.style.opacity=1-e}
  else{L1.style.transform=R1.style.transform='';L1.style.opacity=R1.style.opacity=1;L1.style.right=R1.style.left=`calc(${50+wv/2}% + 22px)`}
  cap.classList.toggle('on',p>.72)};
 const on=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 addEventListener('scroll',on,{passive:true});addEventListener('resize',on);draw();
 window.__scrubOff=()=>{removeEventListener('scroll',on);removeEventListener('resize',on);clearTimeout(safety)};
 films(app);
};
})();
