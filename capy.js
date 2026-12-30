// Pixel capybaras, drawn in code. © 2026 James Stewart
const C={wall:'#2a1720',plank:'#331d26',wood:'#6b3a1e',woodl:'#8a5029',woodd:'#46240f',floor:'#4a2a1c',floorl:'#5b3524',seam:'#3d2116',dark:'#150c12',cream:'#fff0d6',gold:'#ffbe68',orange:'#e8803a',red:'#d1493f',redd:'#8f2f2a',teal:'#4fd0b8',teald:'#1f6f6b',green:'#8bd450',grey:'#6d6f7d',greyl:'#a3a6b5',greyd:'#3a3b49',scr:'#0e2226',fur:'#a8683a',furl:'#c98a52',furd:'#7a4524',nose:'#3b1e14',black:'#1a0f0c',white:'#ffffff',water:'#4aa3b8',waterl:'#8fd6dd',steam:'#c9b7b4',cap:'#4b5a78',yel:'#ffd84a',night:'#101a33'};
const R=(d,x,y,w,h,c)=>{d.fillStyle=C[c]||c;d.fillRect(Math.round(x),Math.round(y),w,h)};
const blob=(d,x,y,w,h,c,k=2)=>{for(let i=0;i<h;i++){const e=Math.max(0,k-Math.min(i,h-1-i));R(d,x+e,y+i,w-2*e,1,c)}};
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};

function head(d,x,y,gear,shut){
  blob(d,x,y+3,9,9,'fur');blob(d,x+3,y+2,13,10,'fur');R(d,x+5,y+2,8,1,'furl');R(d,x+5,y+11,9,1,'furd');
  R(d,x+14,y+4,2,6,'furd');R(d,x+15,y+5,1,2,'nose');R(d,x+11,y+9,4,1,'nose');
  R(d,x+2,y+1,3,3,'furd');R(d,x+3,y+2,1,1,'nose');
  if(shut)R(d,x+8,y+6,3,1,'nose');else{R(d,x+8,y+5,2,2,'black');R(d,x+8,y+5,1,1,'white')}
  if(gear=='cap'){R(d,x+1,y,12,3,'cap');R(d,x+3,y-2,9,2,'cap');R(d,x+3,y-2,7,1,'#6d7fa3');R(d,x+12,y+2,5,1,'#2f3a52')}
  if(gear=='hat'){R(d,x+2,y,12,2,'yel');R(d,x+4,y-3,8,3,'yel');R(d,x+7,y-4,2,4,'orange');R(d,x+13,y+1,3,1,'yel')}
  if(gear=='phones'){R(d,x+3,y,7,1,'red');R(d,x+2,y+1,1,2,'red');R(d,x+1,y+3,4,4,'red');R(d,x+2,y+4,2,2,'dark')}
  if(gear=='glasses'){R(d,x+6,y+4,5,4,'dark');R(d,x+7,y+5,3,2,'waterl');R(d,x+3,y+5,3,1,'dark')}
  if(gear=='goggles'){R(d,x+6,y+4,6,4,'orange');R(d,x+7,y+5,4,2,'dark');R(d,x+1,y+5,5,1,'orange')}
  if(gear=='yuzu'){blob(d,x+5,y-3,6,5,'orange',1);R(d,x+7,y-4,2,1,'green');R(d,x+6,y-2,1,1,'gold')}
  if(gear=='viking'){R(d,x+2,y-1,11,3,'greyl');R(d,x+4,y-3,7,2,'greyl');R(d,x+2,y+1,11,1,'gold');R(d,x,y-4,2,4,'cream');R(d,x+13,y-4,2,4,'cream')}
  if(gear=='beret'){R(d,x+2,y,11,2,'red');R(d,x+3,y-2,9,2,'red');R(d,x+6,y-3,1,1,'red')}
}
const memo={};
function walk(f,gear,load,shut){
  const s=(f>>1)&3,key='w'+[s,gear,load,shut];if(memo[key])return memo[key];
  const[c,d]=sheet(46,34),b=s&1,y=12+b;
  [[7,0],[12,2],[20,1],[25,3]].forEach(([lx,p],k)=>{const q=(s+p)&3,dx=[-1,0,1,0][q],up=q==1?1:0;R(d,lx+dx,25,3,6-up,k%2?'furd':'fur');R(d,lx+dx,30-up,4,1,'nose')});
  blob(d,4,y,25,15,'fur',3);R(d,8,y,16,1,'furl');R(d,6,y+13,21,1,'furd');R(d,7,y+14,19,1,'furd');head(d,24,y-7,gear,shut);
  if(load=='boxes'){R(d,8,y-7,13,7,'woodl');R(d,8,y-7,13,1,'gold');R(d,14,y-7,2,7,'gold');R(d,10,y-12,9,5,'greyd');R(d,11,y-11,3,3,'teal');R(d,15,y-11,3,1,'greyl');R(d,15,y-9,3,1,'greyl')}
  return memo[key]=c}
function baby(f){
  const s=(f>>1)&3,key='b'+s;if(memo[key])return memo[key];
  const[c,d]=sheet(24,18),b=s&1;[[4,0],[11,2]].forEach(([lx,p])=>R(d,lx+[-1,0,1,0][(s+p)&3],13,2,3,'furd'));
  blob(d,2,6+b,14,8,'furl');blob(d,12,2+b,8,7,'furl',1);R(d,13,1+b,2,2,'fur');R(d,16,4+b,1,2,'black');R(d,19,5+b,1,1,'nose');return memo[key]=c}
function sit(gear,arm=0,shut){
  const key='s'+[gear,arm,shut];if(memo[key])return memo[key];
  const[c,d]=sheet(34,36);blob(d,3,14,15,20,'fur',3);R(d,5,15,1,16,'furd');R(d,4,31,14,2,'furd');R(d,12,31,8,3,'furd');head(d,5,5,gear,shut);
  R(d,13,20+arm,9,3,'furl');R(d,21,20+arm,2,3,'furd');return memo[key]=c}
const put=(d,s,x,y,flip)=>{x=Math.round(x);y=Math.round(y);if(!flip)return d.drawImage(s,x,y);d.save();d.translate(x+s.width,y);d.scale(-1,1);d.drawImage(s,0,0);d.restore()};

// things a sitting capybara can hold
const PROP={
  pad(d){blob(d,21,18,11,7,'greyd');R(d,23,20,1,3,'cream');R(d,22,21,3,1,'cream');R(d,28,20,2,2,'red');R(d,26,22,1,1,'gold')},
  site(d){R(d,20,12,16,13,'dark');R(d,21,13,14,2,'orange');R(d,21,16,14,8,'cream');R(d,22,17,6,1,'red');R(d,22,19,8,1,'grey');R(d,22,21,5,2,'teal');R(d,31,17,3,5,'gold');R(d,27,25,2,4,'greyd');R(d,24,29,8,1,'greyd')},
  gear(d){R(d,24,13,4,12,'greyl');R(d,20,17,12,4,'greyl');blob(d,21,14,10,10,'greyl');R(d,24,17,4,4,'dark')},
  lens(d){blob(d,22,10,11,11,'greyd',3);blob(d,24,12,7,7,'waterl');R(d,25,13,2,2,'white');R(d,21,20,3,3,'woodl');R(d,19,22,3,3,'woodl')},
  pc(d){R(d,24,10,12,22,'greyd');R(d,25,11,10,2,'grey');R(d,26,15,8,8,'dark');R(d,28,17,4,4,'teal');R(d,26,26,3,1,'green');R(d,26,28,8,1,'grey');R(d,19,15,2,9,'greyl');R(d,18,13,1,3,'greyl');R(d,21,13,1,3,'greyl')},
  chart(d){R(d,21,8,15,19,'cream');R(d,21,8,15,1,'woodl');R(d,23,20,2,5,'teald');R(d,26,17,2,8,'orange');R(d,29,14,2,11,'red');R(d,32,11,2,14,'teald');R(d,28,27,2,6,'wood')},
  block(d){R(d,22,14,11,11,'#7a5230');R(d,22,14,11,4,'green');R(d,24,18,2,1,'green');R(d,29,18,2,2,'green');R(d,24,21,2,2,'woodd');R(d,29,22,2,1,'woodd')},
  cam(d){R(d,21,14,12,9,'greyd');R(d,33,16,4,5,'grey');R(d,22,11,4,3,'greyd');R(d,28,11,4,3,'greyd');R(d,23,17,2,2,'red');R(d,26,23,1,9,'grey');R(d,23,31,7,1,'grey')}
};
function portrait(cv){const[g,p]=cv.dataset.capy.split(' '),d=cv.getContext('2d');cv.width=38;cv.height=36;const go=(arm,shut)=>{d.clearRect(0,0,38,36);PROP[p]&&PROP[p](d);d.drawImage(sit(g=='none'?undefined:g,arm,shut),0,2)};go(0,false);return go}

const COLS=['teal','gold','cream','red','green'];let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const LED=Array.from({length:7},()=>Array.from({length:30},rnd));
const CODE=Array.from({length:32},()=>Array.from({length:1+(rnd()*3|0)},()=>[COLS[rnd()*5|0],2+(rnd()*6|0)]));
const STARS=Array.from({length:9},()=>[rnd()*30|0,rnd()*20|0]);
const H=132,G=24;                       // world height; how far the stations sit below the wall top
const SCREEN={x:104,y:9,w:112,h:63};    // where the video hangs, 16:9
const wire=x=>Math.floor(3+3*Math.sin(x/320*Math.PI*6)**2);

function room(L,W){                     // the parts that never move
  const[c,d]=sheet(W,H);d.translate(-L,0);const E=L+W;R(d,L,0,W,H,'wall');
  for(let y=0,k=0;y<84+G;y+=12,k++){R(d,L,y,W,1,'plank');for(let x=Math.floor(L/80)*80+(k%2)*40;x<E;x+=80)R(d,x,y,1,12,'plank')}
  const fy=84+G;R(d,L,fy,W,H-fy,'floor');R(d,L,fy,W,1,'floorl');for(const y of[7,16])R(d,L,fy+y,W,1,'seam');
  for(let x=Math.floor(L/46)*46+14;x<E;x+=46){R(d,x,fy+1,1,6,'seam');R(d,x+20,fy+8,1,8,'seam');R(d,x+6,fy+17,1,7,'seam')}
  for(let x=L;x<E;x+=2)R(d,x,wire(x),2,1,'dark');
  R(d,SCREEN.x-4,SCREEN.y-4,SCREEN.w+8,SCREEN.h+8,'dark');R(d,SCREEN.x-2,SCREEN.y-2,SCREEN.w+4,SCREEN.h+4,'greyd');R(d,SCREEN.x,SCREEN.y,SCREEN.w,SCREEN.h,'scr');
  d.save();d.translate(0,8);
  R(d,10,13,36,26,'woodd');R(d,12,15,32,22,'night');
  R(d,258,13,34,24,'greyl');R(d,260,15,30,20,'cream');R(d,263,18,7,5,'teald');R(d,280,18,7,5,'orange');R(d,271,27,8,5,'red');R(d,270,20,10,1,'dark');R(d,274,21,1,6,'dark');
  d.restore();
  // side rooms, seen on wide screens
  const shelf=(x,y,w)=>{R(d,x,y,w,2,'woodl');R(d,x+2,y+2,2,3,'woodd');R(d,x+w-4,y+2,2,3,'woodd')};
  shelf(-58,40,44);[['red',7],['teald',9],['gold',8],['cream',6],['orange',9],['teald',7]].forEach(([k,h],i)=>R(d,-55+i*4,40-h,3,h,k));blob(d,-27,33,8,7,'greyl',1);R(d,-25,29,4,4,'green');R(d,-28,31,3,2,'green');
  shelf(-58,62,44);for(let i=0;i<4;i++){blob(d,-55+i*10,56,6,6,'orange',1);R(d,-53+i*10,55,2,1,'green')}
  const barrel=(x,y)=>{blob(d,x,y,16,19,'woodl');R(d,x+1,y+4,14,1,'greyl');R(d,x+1,y+14,14,1,'greyl');R(d,x+5,y+1,1,17,'wood');R(d,x+10,y+1,1,17,'wood')};
  barrel(-56,90);barrel(-38,90);barrel(-47,71);
  R(d,334,56,28,52,'woodd');R(d,336,58,24,50,'wood');R(d,339,61,18,18,'night');R(d,347,61,2,18,'wood');R(d,355,84,2,3,'gold');
  R(d,370,92,20,16,'woodl');R(d,370,92,20,2,'gold');R(d,379,92,2,16,'gold');R(d,373,79,15,13,'woodl');R(d,373,79,15,2,'gold');R(d,380,79,2,13,'gold');
  barrel(-92,90);barrel(396,90);shelf(-104,50,34);for(let i=0;i<3;i++){R(d,-100+i*10,41,6,9,'waterl');R(d,-100+i*10,44,6,6,'gold');R(d,-99+i*10,39,4,2,'woodd')}
  d.translate(0,G);
  R(d,30,66,32,3,'woodl');R(d,32,69,3,18,'wood');R(d,57,69,3,18,'wood');R(d,39,47,21,15,'dark');R(d,48,62,3,4,'greyd');R(d,44,65,11,1,'greyd');R(d,33,65,8,1,'greyl');
  R(d,9,83,16,2,'red');R(d,16,85,3,4,'greyd');R(d,11,88,13,1,'greyd');R(d,55,62,3,4,'cream');R(d,58,63,1,2,'cream');
  R(d,160,63,19,25,'red');R(d,160,63,19,2,'gold');R(d,162,67,12,10,'dark');R(d,156,78,8,2,'redd');R(d,157,75,1,3,'greyl');R(d,156,74,3,2,'yel');R(d,164,81,11,5,'redd');
  R(d,206,74,36,3,'greyl');R(d,208,77,3,11,'grey');R(d,237,77,3,11,'grey');R(d,211,82,26,1,'grey');
  for(const x of[274,297]){R(d,x,42,21,46,'dark');for(let k=0;k<7;k++)R(d,x+2,44+k*6,17,5,'greyd')}
  return c}

// who lives here. x,y,w,h is the clickable spot, in world pixels
const CREW=[
  {id:'coder',x:6,y:78,w:54,h:36},{id:'soaker',x:82,y:79,w:36,h:32},{id:'tester',x:132,y:80,w:48,h:32},
  {id:'builder',x:206,y:76,w:52,h:36},{id:'fixer',x:258,y:78,w:44,h:34},{id:'courier',w:46,h:34},{id:'boss',w:46,h:34}];

class Workshop{
  constructor(box){
    this.box=box;this.cv=box.querySelector('canvas');this.d=this.cv.getContext('2d');this.hop={};this.on=false;this.f=56;this.last=0;this.rain=[];
    this.crew=CREW.map(o=>({...o,el:box.querySelector(`[data-crew="${o.id}"]`)}));
    this.vid=box.querySelector('video');this.size();
  }
  size(){
    const w=this.box.parentElement.clientWidth,dpr=devicePixelRatio||1,want=Math.min(620,Math.max(300,innerHeight*(w<700?.46:.56)))/H;
    const s=Math.max(1,Math.round(Math.max(want,w/560)*dpr))/dpr,W=Math.max(320,Math.ceil(w/s)),wide=w/s>=320;
    this.s=s;this.W=W;this.L=wide?-Math.floor((W-320)/2):0;this.cv.width=W;this.cv.height=H;
    this.box.style.width=wide?'100%':W*s+'px';this.cv.style.width=W*s+'px';this.cv.style.height=H*s+'px';this.box.style.height=H*s+'px';
    this.bg=room(this.L,W);this.place(this.vid,SCREEN.x,SCREEN.y,SCREEN.w,SCREEN.h);for(const c of this.crew)if(c.x!=null)this.place(c.el,c.x,c.y,c.w,c.h);
    this.draw();
  }
  place(el,x,y,w,h){const s=this.s,t=el.style;t.left=(x-this.L)*s+'px';t.top=y*s+'px';t.width=w*s+'px';t.height=h*s+'px'}
  jump(id){this.hop[id]=this.f;if(!this.on){this.draw()}}
  up(id){const t=this.f-(this.hop[id]??-99);return t>=0&&t<7?[0,3,5,6,5,3,0][t]:0}
  party(){for(let i=0;i<46;i++)this.rain.push([this.L+Math.random()*this.W,-Math.random()*90,1.6+Math.random()*1.6])}
  tick(now){if(!this.on)return;if(now-this.last>=100){this.last=now;this.f++;this.draw()}requestAnimationFrame(t=>this.tick(t))}
  run(on){if(on==this.on)return;this.on=on;if(on)requestAnimationFrame(t=>this.tick(t))}
  draw(){
    const{d,f,L,W}=this,E=L+W;d.setTransform(1,0,0,1,0,0);d.drawImage(this.bg,0,0);d.translate(-L,0);
    const bl=o=>(f+o)%40<2;
    d.save();d.translate(0,8);STARS.forEach(([x,y])=>{if(((f>>2)+x)%7)R(d,13+x%30,16+y,1,1,'cream')});blob(d,34,18,6,6,'cream',1);R(d,36,20,1,1,'gold');R(d,27,15,2,22,'woodd');R(d,12,25,32,2,'woodd');d.restore();
    for(let x=Math.ceil((L-12)/27)*27+12,k=Math.abs(x);x<E;x+=27,k++)R(d,x,wire(x)+1,2,2,((f>>3)+k)%4?['gold','orange','gold','cream'][k%4]:'woodd');
    d.translate(0,G);
    const off=f>>1;for(let r=0;r<6;r++){let x=41;for(const[c,w]of CODE[(off+r)%32]){if(x+w<58)R(d,x+(r%3?1:0),49+r*2,w,1,c);x+=w+1}}
    put(d,sit('phones',(f>>1)%2,bl(3)),6,51-this.up('coder'));
    d.drawImage(sit('yuzu',0,f%64<44),0,0,34,24,84,57-this.up('soaker'),34,24);R(d,82,73,34,15,'wood');R(d,82,73,34,2,'woodl');for(let x=87;x<116;x+=6)R(d,x,75,1,13,'woodd');R(d,82,79,34,1,'greyl');R(d,82,85,34,1,'greyl');
    R(d,84,72,30,1,'water');R(d,84+(f>>2)%24,72,5,1,'waterl');R(d,106,71,10,2,'greyl');R(d,115,64,2,8,'grey');R(d,114,65,1,6,'teal');R(d,100,70-(f>>1)%2,5,2,'furl');
    for(let k=0;k<3;k++){const q=(f/32+k/3)%1;if(q<.8)R(d,88+k*8+Math.round(1.5*Math.sin(q*9+k)),66-q*9,2,2,q<.5?'steam':'#6b555c')}
    const j=((f/3)|0)%4;R(d,157+(j==1)-(j==3),74,3,2,'yel');const hop=[0,1,2,2,1,0,0,0][(f>>1)%8];R(d,163,75,10,1,'green');R(d,165,73-hop,2,2,'gold');const ox=172-(f>>1)%16;if(ox>=163)R(d,ox,74,1,1,'red');if(((f/6)|0)%3)R(d,163,68,1+(f>>4)%8,1,'cream');
    put(d,sit('glasses',-1+j%2,bl(20)),133,54-this.up('tester'));
    const a=(f>>3)%4,eye=((f/10)|0)%3?'teal':'dark';R(d,214,64,10,10,'greyl');R(d,214,64,10,1,'cream');R(d,216,56,8,7,'grey');R(d,217,58,2,2,eye);R(d,221,58,2,2,eye);R(d,219,53,1,3,'greyl');R(d,218,52,3,1,(f>>2)%2?'red':'greyd');
    R(d,210,65-(a==1||a==2)*3,4,2,'grey');R(d,216,67,3,3,'orange');R(d,220,67,2,1,'dark');R(d,220,69,2,1,'dark');
    put(d,sit('goggles',((f/3)|0)%2-1,bl(11)),225,53-this.up('builder'),true);
    if(f%32<20){R(d,225,71,2,2,'white');for(let i=0;i<7;i++)R(d,220+(Math.random()*10|0),65+(Math.random()*12|0),1,1,['yel','gold','white','orange'][i%4])}
    [274,297].forEach((x,s)=>{for(let r=0;r<7;r++){for(let k=0;k<5;k++){const v=LED[r][s*5+k+(f>>2)%3*5];R(d,x+4+k*2,46+r*6,1,1,v>.35?['green','teal','gold'][(v*9|0)%3]:'dark')}R(d,x+15,46+r*6,3,1,!s&&r==3&&(f>>2)%2?'red':'teald')}});
    const wr=[0,1,2,1][((f/3)|0)%4],wy=71-wr;put(d,sit('hat',-wr,bl(30)),256,53-this.up('fixer'));R(d,277,wy-3,2,7,'greyl');R(d,276,wy-5,1,3,'greyl');R(d,279,wy-5,1,3,'greyl');
    // courier and pup go left, the boss goes right and stops to check the plan
    const cx=E+20-((f*3)%(W+130)),cy=69-this.up('courier');put(d,walk(f,undefined,'boxes',bl(5)),cx,cy,true);put(d,baby(f),cx+42,87,true);
    const mid=Math.round(L+W*.44),leg=(mid-L+46)/3,rest=26,tot=leg+rest+(E-mid+10)/3,t=(f+(leg|0)-50+tot*9)%tot,stop=t>=leg&&t<leg+rest,bx=t<leg?L-46+t*3:stop?mid:mid+(t-leg-rest)*3;
    put(d,walk(stop?0:f,'cap',undefined,bl(15)),bx,75-this.up('boss'));const hx=bx+39,hy=93;R(d,hx,hy-6,7,9,'woodl');R(d,hx+1,hy-5,5,7,'cream');R(d,hx+2,hy-4,3,1,'grey');R(d,hx+2,hy-2,3,1,'grey');R(d,hx+2,hy-7,3,1,'greyl');
    if(stop){R(d,hx-2,65,9,8,'cream');R(d,hx-1,64,7,10,'cream');R(d,hx-2,74,2,2,'cream');R(d,hx-1,68,1,2,'teald');for(let u=0;u<4;u++)R(d,hx+u,69-(u>0?u:0),1,2,'teald')}
    d.translate(0,-G);
    if(this.rain.length){this.rain=this.rain.filter(o=>(o[1]+=o[2]*3)<H);for(const[x,y]of this.rain){blob(d,x,y,6,5,'orange',1);R(d,x+2,y-1,2,1,'green')}}
    for(const c of this.crew){if(c.id=='courier')this.place(c.el,cx,69+G-4,46,34);if(c.id=='boss')this.place(c.el,bx,75+G-2,46,34)}
  }
}
export{Workshop,portrait,walk,baby,sheet};
