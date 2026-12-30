import{Workshop,portrait,walk,sheet}from'./capy.js?7';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
root.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,saver=navigator.connection?.saveData;
let still=calm;try{still=JSON.parse(localStorage.getItem('still'))??calm}catch{}

// videos: load and play only while they're on screen
const films=$$('video[data-src]'),seen=new Set;
const film=v=>{if(seen.has(v)&&!still&&!saver&&!document.hidden){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()};
const fo=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?seen.add(e.target):seen.delete(e.target);film(e.target)}),{threshold:.25});films.forEach(v=>fo.observe(v));

// the workshop
const shop=$('.shop');let w,visible=true;
if(shop){
  w=new Workshop(shop);const stage=$('.stage'),bub=$('.bubble'),met=new Set;let from=0,timer;
  const centre=()=>{const over=stage.scrollWidth-stage.clientWidth;stage.scrollLeft=over/2;$('.met span').textContent=over>20?'Swipe and tap the crew.':'Say hi to the crew.'};centre();
  let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth==wide)return;wide=innerWidth;w.size();centre();bub.hidden=true});
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;w.run(visible&&!still&&!document.hidden)}).observe(shop);
  const say=el=>{
    const id=el.dataset.crew;w.jump(id);$('p',bub).textContent=el.dataset.say;const a=$('a',bub);a.href=el.dataset.href;a.textContent=el.dataset.go;bub.hidden=false;
    bub.style.animation='none';bub.offsetWidth;bub.style.animation='';
    const b=shop.getBoundingClientRect(),s=stage.getBoundingClientRect(),r=el.getBoundingClientRect(),half=bub.offsetWidth/2+8,x=r.left+r.width/2,cx=Math.min(Math.max(x,s.left+half),s.right-half);
    bub.style.left=cx-b.left+'px';bub.style.top=Math.max(r.top-b.top,bub.offsetHeight+16)+'px';bub.style.setProperty('--tip',x-cx+'px');
    clearTimeout(timer);timer=setTimeout(()=>{if(!bub.contains(document.activeElement)&&!bub.matches(':hover'))bub.hidden=true},7000);
    met.add(id);$('.count').textContent=met.size<7?`Met ${met.size} of 7`:'You met everyone! Have some oranges.';if(met.size==7&&!from){from=1;if(!still)w.party()}
  };
  $$('.crew').forEach(el=>el.addEventListener('click',()=>say(el)));$('a',bub).addEventListener('click',()=>{bub.hidden=true});
  addEventListener('keydown',e=>{if(e.key=='Escape')bub.hidden=true});
}

// sitting capybaras blink and wave now and then
const pals=$$('canvas[data-capy]').map(portrait);let beat=0;
setInterval(()=>{if(still||document.hidden)return;beat++;pals.forEach((go,i)=>go((beat+i)%4<2?0:-1,(beat+i*5)%13==0))},260);

// the parade
const par=$('.parade');
if(par){
  const strip=g=>{const[c,d]=sheet(184,34);for(let k=0;k<4;k++)d.drawImage(walk(k*2,g),k*46,0);return c.toDataURL()};
  const looks=['cap',undefined,'hat','glasses','viking','phones','yuzu','beret','goggles'].map(strip);
  const row=document.createElement('div');row.className='row';
  const make=()=>['Roblox','Unity','Websites','Python','Luau','C#','JavaScript','Game design','Testing','Mods','Tech support','Automation'].map((t,i)=>{const o=document.createElement('i'),b=document.createElement('b'),s=document.createElement('span');b.textContent=t;s.style.backgroundImage=`url(${looks[i%looks.length]})`;o.append(b,s);return o});
  row.append(...make(),...make());par.append(row);
}

// slide-in, menu marker, dialog, copy
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.shelf li,.feature,.bench li,.site,.demos li,.board li,.steps li').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('in');io.observe(el)}});
const links=$$('nav a[href^="#"]'),spy=new IntersectionObserver(es=>es.forEach(e=>{const a=links.find(a=>a.hash=='#'+e.target.id);if(a)a.classList.toggle('now',e.isIntersecting)}),{rootMargin:'-45% 0px -50% 0px'});links.forEach(a=>{const s=$(a.hash);if(s)spy.observe(s)});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.open).showModal()));
$$('[data-mail]').forEach(b=>b.addEventListener('click',e=>{const d=$('#mail');if(!d)return;e.preventDefault();b.closest('dialog')?.close();const s=encodeURIComponent(b.dataset.mail||'');$('[data-gmail]').href='https://mail.google.com/mail/?view=cm&fs=1&to=jamesdavinstewart@gmail.com'+(s&&'&su='+s);$('[data-app]').href='mailto:jamesdavinstewart@gmail.com'+(s&&'?subject='+s);d.showModal()}));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target==d)d.close()}));
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const t=b.textContent;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{b.textContent=b.dataset.copy}setTimeout(()=>{b.textContent=t},2500)}));
addEventListener('contextmenu',e=>{if(e.target.closest('img,video,canvas,figure,.frame,.shop'))e.preventDefault()});

// one switch for everything that moves
const sw=$('.motion');
const apply=()=>{root.classList.toggle('still',still);sw.textContent=still?'Play animations':'Pause animations';sw.setAttribute('aria-pressed',still);films.forEach(film);w?.run(visible&&!still&&!document.hidden)};
sw.addEventListener('click',()=>{still=!still;try{localStorage.setItem('still',still)}catch{}apply()});document.addEventListener('visibilitychange',apply);apply();
