const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
$$('[data-u]').forEach(e=>e.dataset.e=e.innerHTML);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TOUCH=!matchMedia('(hover:hover) and (pointer:fine)').matches,root=document.documentElement;
let AC='#e9c46a',L='en',mouse={x:.5,y:.5,px:-99,py:-99};
const rd=()=>AC=getComputedStyle(root).getPropertyValue('--ac').trim()||AC;rd();
const PALS=[['Gold','#0d1017','#141923','#181e2a','#e9c46a','#f4a261','#0d1017','#f2efe8','#9aa0ad','rgba(242,239,232,.11)','32%','dark'],
['Ocean','#0a1220','#101b2e','#13203a','#6cc1ff','#9be7d8','#0a1220','#eaf3ff','#8fa3bd','rgba(234,243,255,.11)','38%','dark'],
['Sunset','#150c14','#1e1220','#241628','#ff8a65','#ffc785','#150c14','#fff1ea','#b39aa6','rgba(255,241,234,.11)','38%','dark'],
['Cream','#f4efe6','#ebe4d6','#fbf8f2','#c2410c','#0f766e','#ffffff','#1c1917','#6b625a','rgba(28,25,23,.14)','0%','light'],
['Graphite','#0b0b0c','#141415','#19191b','#f5f5f4','#a8a29e','#0b0b0c','#f5f5f4','#8b8b90','rgba(245,245,244,.12)','0%','dark']];
let cur=0;
function applyPal(i){cur=i;const p=PALS[i];['--bg','--bg2','--card','--ac','--ac2','--fg','--tx','--tx2','--ln','--g'].forEach((n,j)=>root.style.setProperty(n,p[j+1]));root.style.colorScheme=p[11];rd()}
applyPal(matchMedia('(prefers-color-scheme:light)').matches?3:0);
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('v');setTimeout(()=>e.classList.remove('v'),1800)}
/* preloader */
const pn=$('#pn'),pb=$('#pb');
function ready(){$('#pre').classList.add('go');document.body.classList.add('ready');if(!RM)setTimeout(()=>scr(nm,'Ibrohimjon Abbosov'),600)}
const t0=performance.now();(function ld(n){const p=Math.min(1,(n-t0)/1300);pn.textContent=Math.round(p*100);pb.style.width=p*100+'%';p<1?requestAnimationFrame(ld):setTimeout(ready,150)})(t0);
/* scramble */
const nm=$('#nm');function scr(el,txt){const c='!<>-_/[]{}=+*^?#01';let f=0;const id=setInterval(()=>{el.textContent=[...txt].map((x,i)=>i<f/2||x===' '?x:c[Math.random()*c.length|0]).join('');if(++f>txt.length*2){clearInterval(id);el.textContent=txt}},30)}
nm.addEventListener('mouseenter',()=>RM||scr(nm,'Ibrohimjon Abbosov'));
/* split text */
$$('[data-split]').forEach(el=>{const tx=el.textContent;el.textContent='';el.style.setProperty('--d',(el.dataset.d||0)+'ms');[...tx].forEach((c,i)=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i);s.textContent=c;el.appendChild(s)})});
/* roles */
const RO={en:['Frontend Developer','Creative Developer','UI Builder','Lifelong Learner'],uz:['Frontend dasturchi','Ijodiy dasturchi','UI quruvchi','Doimiy o‘rganuvchi']},re=$('#role');let ri=0,rc=0,del=false;
function ty(){const w=RO[L][ri];re.textContent=w.slice(0,rc);if(!del&&rc++===w.length){del=true;return setTimeout(ty,1400)}if(del&&--rc<0){del=false;rc=0;ri=(ri+1)%4}setTimeout(ty,del?35:70)}
RM?re.textContent=RO.en[0]:ty();
/* tech */
const T=[['HTML5','Semantic, accessible page structure.','Semantik va qulay sahifa tuzilmasi.','M4 3l2 17 6 2 6-2 2-17zM8 8h8M8 12h7l-.5 4-2.5 1-2.5-1'],['CSS3','Responsive layouts and smooth motion.','Moslashuvchan dizayn va silliq harakat.','M4 3l2 17 6 2 6-2 2-17zM8 8h8M8.5 12h7l-.5 4-3 1-3-1'],['JavaScript','Interactive, dynamic interfaces.','Interaktiv, jonli interfeyslar.','M3 3h18v18H3zM12 11v5a2 2 0 0 1-4 0M16 18c1 1 4 1 4-1s-4-1-4-3 3-2 4-1'],['Node.js','JavaScript beyond the browser.','JavaScript brauzerdan tashqarida.','M12 2l9 5v10l-9 5-9-5V7zM9 9v6l3 1.5 3-1.5V9'],['Git','Version control for every project.','Har bir loyiha uchun versiyalar nazorati.','M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9c0 6-12 3-12 6'],['GitHub','Hosting code and collaborating.','Kodni saqlash va hamkorlik qilish.','M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22'],['AI Tools','Faster building with AI-assisted development.','AI yordamida tezroq yaratish.','M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z']];
function tech(){$('#tg').innerHTML=T.map((t,i)=>`<div class="tech rv in" style="--d:${i*70}ms"><div class="n mono"><span>0${i+1}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${t[3]}"/></svg></div><h3>${t[0]}</h3><p>${t[L==='uz'?2:1]}</p></div>`).join('');if(!TOUCH&&!RM)$$('.tech').forEach(c=>{c.addEventListener('pointermove',e=>{const q=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-q.left)/q.width-.5)*14}deg) rotateX(${-((e.clientY-q.top)/q.height-.5)*14}deg) translateY(-4px)`});c.addEventListener('pointerleave',()=>c.style.transform='')})}
/* word fill */
const fl=$('#fill');let fw=[];function splitFill(){fl.innerHTML=fl.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');fw=$$('#fill span')}
/* terminal */
const CMD={help:[['Available commands:','  about     who I am','  skills    my tech stack','  projects  things I built','  contact   how to reach me','  social    my profiles','  clear     clear the screen'],['Mavjud buyruqlar:','  about     men kimman','  skills    texnologiyalarim','  projects  yaratgan ishlarim','  contact   bog‘lanish','  social    ijtimoiy tarmoqlar','  clear     ekranni tozalash']],
about:[['Ibrohimjon Abbosov, 17, frontend developer from Uzbekistan.','1 year of experience. I turn ideas into interactive products.'],['Ibrohimjon Abbosov, 17 yosh, O‘zbekistonlik frontend dasturchi.','1 yillik tajriba. G‘oyalarni interaktiv mahsulotlarga aylantiraman.']],
skills:[['HTML5 · CSS3 · JavaScript · Node.js · Git · GitHub · AI tools'],['HTML5 · CSS3 · JavaScript · Node.js · Git · GitHub · AI asboblari']],
projects:[['01 FreelanceHub — freelancer management platform','   live:   https://freelancehub-psi.vercel.app/','   github: https://github.com/ibrohimjonabbosov362-netizen/freelancehub'],['01 FreelanceHub — frilanserlar uchun boshqaruv platformasi','   sayt:   https://freelancehub-psi.vercel.app/','   github: https://github.com/ibrohimjonabbosov362-netizen/freelancehub']],
contact:[['email:    rockiy362@gmail.com','phone:    +998 93 210 61 41','location: Uzbekistan'],['email:    rockiy362@gmail.com','telefon:  +998 93 210 61 41','manzil:   O‘zbekiston']],
social:[['telegram:  https://t.me/ibrohimjonabbisov362','instagram: https://www.instagram.com/_ibrox_n1','github:    https://github.com/ibrohimjonabbosov362-netizen']]};
CMD.social[1]=CMD.social[0];
const tb=$('#tb'),pr=$('#pr'),ti=$('#ti'),hist=[];let hi=0,q=Promise.resolve();
const lk=t=>t.replace(/(https?:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
async function say(lines){for(const t of lines){const d=document.createElement('div');tb.insertBefore(d,pr);if(!RM)for(let i=0;i<t.length;i+=4){d.textContent=t.slice(0,i);tb.scrollTop=1e5;await sleep(10)}d.innerHTML=lk(t);tb.scrollTop=1e5}}
function run(raw){const c=raw.trim().toLowerCase();const d=document.createElement('div');d.className='c';d.innerHTML='<b>$</b> ';d.append(raw);tb.insertBefore(d,pr);if(!c)return;hist.push(raw);hi=hist.length;
q=q.then(async()=>{if(c==='clear')return $$('#tb>div:not(.pr)').forEach(e=>e.remove());await say(Object.hasOwn(CMD,c)?CMD[c][L==='uz'&&CMD[c][1]?1:0]:[L==='uz'?`buyruq topilmadi: ${c}. "help" deb yozing.`:`command not found: ${c}. Type "help".`])})}
ti.addEventListener('keydown',e=>{if(e.key==='Enter'){run(ti.value);ti.value=''}else if(e.key==='ArrowUp'&&hist.length){e.preventDefault();hi=Math.max(0,hi-1);ti.value=hist[hi]}else if(e.key==='ArrowDown'){e.preventDefault();hi=Math.min(hist.length,hi+1);ti.value=hist[hi]||''}});
tb.addEventListener('click',()=>getSelection().isCollapsed&&ti.focus({preventScroll:true}));
$('#tc').innerHTML=['help','about','skills','projects','contact','social','clear'].map(c=>`<button>${c}</button>`).join('');
$$('#tc button').forEach(b=>b.onclick=()=>run(b.textContent));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();q=q.then(()=>say([L==='uz'?'Ibrohimjon terminaliga xush kelibsiz.':'Welcome to Ibrohimjon’s terminal.',L==='uz'?'Buyruqlar uchun "help" deb yozing.':'Type "help" to see commands.']))}},{threshold:.4}).observe($('#terminal'));
/* language + theme */
function setLang(l){L=l;root.lang=l;$$('[data-u]').forEach(e=>e.innerHTML=l==='uz'?e.dataset.u:e.dataset.e);splitFill();tech();ri=0;rc=0;del=false;$('#lg').textContent=l==='uz'?'EN':'UZ'}
$('#lg').onclick=()=>setLang(L==='uz'?'en':'uz');
$('#pl').onclick=()=>{applyPal((cur+1)%PALS.length);toast(PALS[cur][0])};
splitFill();tech();if((navigator.language||'').toLowerCase().startsWith('uz'))setLang('uz');
/* copy email */
$('#cp').onclick=async()=>{const m='rockiy362@gmail.com';try{await navigator.clipboard.writeText(m)}catch(e){const a=document.createElement('textarea');a.value=m;document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}toast(L==='uz'?'Nusxalandi ✓':'Copied ✓')};
/* scroll */
const hd=$('#hd'),pg=$('#pg'),tl=$('#tl'),up=$('#up'),pi=$('#pi');
const phw=$('.phw'),gi=$('.gi');
function par(){phw.style.transform=`perspective(1000px) rotateY(${(mouse.x-.5)*10}deg) rotateX(${(.5-mouse.y)*8}deg)`;const fr=gi.getBoundingClientRect();gi.style.transform=`translateX(${Math.max(-300,Math.min(300,(fr.top-innerHeight)*.5))}px)`;pi.style.transform=`scale(1.12) translate(${(mouse.x-.5)*-16}px,${(mouse.y-.5)*-12-scrollY*.03}px)`}
function sc(){const h=root,y=scrollY;hd.classList.toggle('s',y>20);up.classList.toggle('v',y>700);pg.style.width=y/(h.scrollHeight-innerHeight)*100+'%';
const r=fl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));fw.forEach((w,i)=>w.classList.toggle('on',i/fw.length<p));
const b=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.min(100,Math.max(0,(innerHeight*.7-b.top)/b.height*100))+'%');if(!RM)par()}
addEventListener('scroll',sc,{passive:true});sc();
up.onclick=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});
const mb=$('#mb'),nl=$('#nl');mb.onclick=()=>mb.setAttribute('aria-expanded',nl.classList.toggle('open'));
$$('#nl a').forEach(a=>a.addEventListener('click',()=>{nl.classList.remove('open');mb.setAttribute('aria-expanded',false)}));
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
const cio=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;cio.unobserve(x.target);const n=+x.target.dataset.n;let k=0;const s=()=>{x.target.textContent=Math.round(n*Math.min(1,++k/40));k<40&&requestAnimationFrame(s)};RM?x.target.textContent=n:s()}));$$('[data-n]').forEach(e=>cio.observe(e));
const NL=$$('#nl a'),so=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&NL.forEach(l=>l.classList.toggle('on',l.hash==='#'+x.target.id))),{rootMargin:'-45% 0px -50% 0px'});$$('main section').forEach(s=>so.observe(s));
/* pointer effects */
const hero=$('#home');
addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth;mouse.y=e.clientY/innerHeight;mouse.px=e.clientX;mouse.py=e.clientY;if(!TOUCH&&!RM){hero.style.setProperty('--hx',e.clientX+'px');hero.style.setProperty('--hy',e.clientY+scrollY+'px');par()}});
if(!TOUCH&&!RM){document.body.classList.add('cur');const d=$('#cd'),r=$('#cr');let rx=0,ry=0;
(function f(){rx+=(mouse.px-rx)*.16;ry+=(mouse.py-ry)*.16;d.style.transform=`translate(${mouse.px}px,${mouse.py}px)`;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-c]');r.dataset.t=t?t.dataset.c:'';r.classList.toggle('h',!!(t||e.target.closest('a,button,.tech,.proj,input')))});
$$('[data-mag]').forEach(b=>{b.addEventListener('pointermove',e=>{const q=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-q.left-q.width/2)*.25}px,${(e.clientY-q.top-q.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
const pj=$('#pj');pj.addEventListener('pointermove',e=>{const q=pj.getBoundingClientRect();pj.style.transform=`perspective(1200px) rotateY(${((e.clientX-q.left)/q.width-.5)*4}deg) rotateX(${-((e.clientY-q.top)/q.height-.5)*4}deg)`});pj.addEventListener('pointerleave',()=>pj.style.transform='')}
document.addEventListener('pointermove',e=>{const c=e.target.closest('.tech');if(c){const q=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-q.left+'px');c.style.setProperty('--my',e.clientY-q.top+'px')}});
/* extra motion */
const mq=$('.mq div');let mx=0,lY=scrollY,vel=0;
function mqf(){const dy=scrollY-lY;lY=scrollY;vel+=(dy-vel)*.1;mx-=1+vel*.6;const w=mq.scrollWidth/2;if(mx<-w)mx+=w;if(mx>0)mx-=w;mq.style.transform=`translateX(${mx}px) skewX(${Math.max(-12,Math.min(12,-vel))}deg)`;requestAnimationFrame(mqf)}
if(!RM)mqf();
const hl=document.createElement('li');hl.className='hl';hl.setAttribute('aria-hidden','true');nl.prepend(hl);
NL.forEach(a=>a.addEventListener('pointerenter',()=>{hl.style.left=a.offsetLeft+'px';hl.style.width=a.offsetWidth+'px';hl.style.opacity=1}));
nl.addEventListener('pointerleave',()=>hl.style.opacity=0);
const h1=$('h1'),chs=$$('h1 .ch');let pend=false;
function prox(){pend=false;for(const c of chs){const r=c.getBoundingClientRect(),k=Math.max(0,1-Math.hypot(mouse.px-r.left-r.width/2,mouse.py-r.top-r.height/2)/140);c.style.transform=k?`translateY(${-k*12}px) scale(${1+k*.12})`:'';c.style.color=k>.5?'var(--ac)':''}}
if(!RM&&!TOUCH){setTimeout(()=>h1.classList.add('dn'),5200);addEventListener('pointermove',()=>{if(h1.classList.contains('dn')&&!pend&&scrollY<innerHeight){pend=true;requestAnimationFrame(prox)}})}
const wp=$('#wp');let wb=false;
document.addEventListener('click',async e=>{const a=e.target.closest('a[href^="#"]');if(!a||RM||wb||a.getAttribute('href')==='#')return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();wb=true;wp.textContent=t.id.toUpperCase();wp.className='wipe i';await sleep(620);t.scrollIntoView({behavior:'instant'});try{history.replaceState(null,'','#'+t.id)}catch(_){}await sleep(120);wp.className='wipe o';await sleep(620);wp.className='wipe';wb=false});
/* easter egg */
const KS='ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a'.split(',');let ki=0,eg=false;
addEventListener('keydown',e=>{ki=e.key===KS[ki]?ki+1:(e.key===KS[0]?1:0);if(ki===KS.length){ki=0;eg=!eg;eg?root.style.setProperty('--ac','#ff8fa3'):applyPal(cur);rd();burst(innerWidth/2,innerHeight/2,120);toast(eg?'🎮 Konami unlocked':'🎮 Back to normal')}});
/* canvases */
function cv(id){const c=$(id),x=c.getContext('2d');const rs=()=>{const d=Math.min(2,devicePixelRatio||1),q=c.getBoundingClientRect();c.width=q.width*d;c.height=q.height*d;x.setTransform(d,0,0,d,0,0);c.w=q.width;c.h=q.height};rs();addEventListener('resize',rs);return[c,x]}
const TR=[],BU=[];function burst(x,y,n=26){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=1+Math.random()*4;BU.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:1})}}
addEventListener('pointerdown',e=>{RM||burst(e.clientX,e.clientY)});
const[bc,bx]=cv('#bg'),N=TOUCH?28:70,P=Array.from({length:N},()=>({x:Math.random()*bc.w,y:Math.random()*bc.h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}));
function bg(){bx.clearRect(0,0,bc.w,bc.h);bx.fillStyle=bx.strokeStyle=AC;for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>bc.w)p.vx*=-1;if(p.y<0||p.y>bc.h)p.vy*=-1;bx.globalAlpha=.5;bx.fillRect(p.x,p.y,1.6,1.6);
const md=Math.hypot(p.x-mouse.px,p.y-mouse.py);if(md<160){bx.globalAlpha=(1-md/160)*.6;bx.beginPath();bx.moveTo(p.x,p.y);bx.lineTo(mouse.px,mouse.py);bx.stroke()}
for(const o of P){const d=Math.hypot(p.x-o.x,p.y-o.y);if(d<110){bx.globalAlpha=(1-d/110)*.18;bx.beginPath();bx.moveTo(p.x,p.y);bx.lineTo(o.x,o.y);bx.stroke()}}}
if(!TOUCH&&!RM){TR.push([mouse.px,mouse.py]);if(TR.length>22)TR.shift();bx.lineWidth=2;for(let i=1;i<TR.length;i++){bx.globalAlpha=i/TR.length*.5;bx.beginPath();bx.moveTo(TR[i-1][0],TR[i-1][1]);bx.lineTo(TR[i][0],TR[i][1]);bx.stroke()}bx.lineWidth=1}
for(let i=BU.length-1;i>=0;i--){const b=BU[i];b.x+=b.vx;b.y+=b.vy;b.vy+=.05;b.l-=.02;if(b.l<=0){BU.splice(i,1);continue}bx.globalAlpha=b.l;bx.fillRect(b.x,b.y,3,3)}
RM||requestAnimationFrame(bg)}
bg();
const[gc,gx]=cv('#gl'),G=[],M=TOUCH?420:760;for(let i=0;i<M;i++){const y=1-2*(i+.5)/M,r=Math.sqrt(1-y*y),a=i*2.39996;G.push([r*Math.cos(a),y,r*Math.sin(a)])}
const lat=41.31*Math.PI/180,lon=69.24*Math.PI/180,PIN=[Math.cos(lat)*Math.cos(lon),Math.sin(lat),Math.cos(lat)*Math.sin(lon)];
let ry=0,rx=.35,tk=0;
function rot(p,a,b){let x=p[0]*Math.cos(a)+p[2]*Math.sin(a),z=-p[0]*Math.sin(a)+p[2]*Math.cos(a),y=p[1]*Math.cos(b)-z*Math.sin(b);z=p[1]*Math.sin(b)+z*Math.cos(b);return[x,y,z]}
function globe(){tk++;const w=gc.w,h=gc.h,R=w*.38,cx=w/2,cy=h/2;gx.clearRect(0,0,w,h);
ry+=RM?0:.004+(mouse.x-.5)*.01;rx+=((mouse.y-.5)*.7-rx+.3)*.04;gx.fillStyle=gx.strokeStyle=AC;
gx.globalAlpha=.25;gx.lineWidth=1;gx.beginPath();gx.arc(cx,cy,R,0,7);gx.stroke();
for(const p of G){const[x,y,z]=rot(p,ry,rx);gx.globalAlpha=z>0?.25+.75*z:.07;const s=z>0?1.5+z:1;gx.fillRect(cx+x*R-s/2,cy-y*R-s/2,s,s)}
const c2=getComputedStyle(root).getPropertyValue('--ac2').trim();gx.strokeStyle=gx.fillStyle=c2;gx.globalAlpha=.35;gx.beginPath();
for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,[x,y]=rot([Math.cos(a)*1.3,0,Math.sin(a)*1.3],tk*.006,.5);i?gx.lineTo(cx+x*R,cy-y*R):gx.moveTo(cx+x*R,cy-y*R)}gx.stroke();
{const a=tk*.02,[x,y]=rot([Math.cos(a)*1.3,0,Math.sin(a)*1.3],tk*.006,.5);gx.globalAlpha=1;gx.beginPath();gx.arc(cx+x*R,cy-y*R,3.5,0,7);gx.fill()}
const[px,py,pz]=rot(PIN,ry,rx);if(pz>0){gx.fillStyle=gx.strokeStyle=AC;gx.globalAlpha=1;gx.beginPath();gx.arc(cx+px*R,cy-py*R,5,0,7);gx.fill();const k=(tk%80)/80;gx.globalAlpha=(1-k)*pz;gx.beginPath();gx.arc(cx+px*R,cy-py*R,5+k*26,0,7);gx.stroke();gx.globalAlpha=pz;gx.font='500 11px JetBrains Mono,monospace';gx.fillText('UZBEKISTAN',cx+px*R+14,cy-py*R+4)}
RM||requestAnimationFrame(globe)}
globe();
