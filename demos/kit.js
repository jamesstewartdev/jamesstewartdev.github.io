// Copyright (c) 2026 James Stewart. All rights reserved.
// Shared by every demo. Nothing typed into a demo is sent or stored.
const Kit=(()=>{
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,q=new URLSearchParams(location.search);
const biz=(q.get("b")||"").replace(/\s+/g," ").trim().slice(0,36);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const DAY=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const clock=h=>{const m=Math.round(h%1*60);return (Math.floor(h)%12||12)+(m?":"+String(m).padStart(2,"0"):"")+(h<12?" AM":" PM")};
// Sunday first. Each day is [open,close] on a 24-hour clock, or null when closed.
function hours(H,zone="America/Chicago"){
  const n=new Date(new Date().toLocaleString("en-US",{timeZone:zone})),d=n.getDay(),h=n.getHours()+n.getMinutes()/60,o=H[d];
  const rows=[1,2,3,4,5,6,0].map(i=>({day:DAY[i],text:H[i]?clock(H[i][0])+" to "+clock(H[i][1]):"Closed",today:i===d}));
  if(o&&h>=o[0]&&h<o[1])return{open:true,msg:"Open now until "+clock(o[1]),rows};
  for(let k=0;k<8;k++){const x=H[(d+k)%7];if(x&&(k||h<x[0]))return{open:false,msg:"Closed now. Opens "+(k===0?"today":k===1?"tomorrow":DAY[(d+k)%7])+" at "+clock(x[0]),rows}}
  return{open:false,msg:"Call for hours",rows}}
const table=(t,r)=>r.forEach(x=>{const tr=el("tr",x.today?"today":"");tr.append(el("td","",x.day),el("td","",x.text));t.append(tr)});
function name(fallback){
  const n=biz||fallback;document.querySelectorAll("[data-name]").forEach(e=>e.textContent=n);if(biz)document.title=biz+", preview";
  const bar=el("div","kbar"),a=el("a","","More sites by James Stewart");bar.append(el("span","",biz?`Preview for ${biz}. The details, prices and phone number are made up.`:"Demo website. The business, prices and phone number are made up."));
  a.href="../../index.html#websites";a.target="_top";bar.append(a);document.body.prepend(bar);return n}
function reveal(){if(calm||!("IntersectionObserver"in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("kshow");e.target.classList.remove("kwait");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8%"});
  document.querySelectorAll("[data-r]").forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add("kwait");io.observe(e)}})}
// qa rows: [chip label or "", pattern, answer text or function, optional link]
function chat({hi,qa}){
  const root=el("div","kchat"),open=el("button","kopen"),box=el("section","kbox");let started=false;
  open.type="button";open.setAttribute("aria-label","Open quick answers");open.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v12H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5" stroke-linecap="round"/></svg>';open.append(el("span","","Ask us"));
  box.hidden=true;box.setAttribute("role","dialog");box.setAttribute("aria-label","Quick answers");
  const top=el("div","ktop"),tt=el("div"),x=el("button","","\u00d7"),log=el("div","klog"),chips=el("div","kchips"),f=el("form","kask"),i=el("input"),s=el("button","","Send");
  tt.append(el("b","","Quick answers"),el("small","","Automatic, day or night"));x.type="button";x.setAttribute("aria-label","Close");top.append(tt,x);log.setAttribute("aria-live","polite");
  i.id="kq";i.setAttribute("aria-label","Your question");i.placeholder="Type a question";i.autocomplete="off";f.append(i,s);box.append(top,log,chips,f);root.append(box,open);document.body.append(root);
  const down=()=>log.scrollTop=log.scrollHeight;
  const say=(t,me,link)=>{const p=el("p",me?"me":"",t);if(link){p.append("\n");const a=el("a","",link[0]);a.href=link[1];a.onclick=()=>{if(innerWidth<760)shut()};p.append(a)}log.append(p);down()};
  const reply=t=>{say(t,true);const hit=qa.find(r=>r[1].test(t)),d=el("p","kdots");d.append(el("i"),el("i"),el("i"));log.append(d);down();
    setTimeout(()=>{d.remove();if(hit)say(typeof hit[2]==="function"?hit[2](t):hit[2],false,hit[3]);else say("I don't know that one, and I won't guess. On a real site, I'd take your name and number here and send them straight to the owner.")},calm?0:650)};
  qa.filter(r=>r[0]).slice(0,4).forEach(r=>{const b=el("button","",r[0]);b.type="button";b.onclick=()=>reply(r[0]);chips.append(b)});
  const shut=()=>{box.hidden=true;open.hidden=false;open.focus()};
  open.onclick=()=>{box.hidden=false;open.hidden=true;if(!started){started=true;say(hi)}i.focus({preventScroll:true})};x.onclick=shut;box.onkeydown=e=>{if(e.key==="Escape")shut()};
  f.onsubmit=e=>{e.preventDefault();const t=i.value.trim();if(t){i.value="";reply(t)}}}
const sent="This is a demo, so nothing was sent. On a real site, the owner gets it by email right away.";
return{calm,biz,el,hours,table,name,reveal,chat,sent,clock}})();
