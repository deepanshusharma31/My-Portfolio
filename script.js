lucide.createIcons();

/* ---------------- loader ---------------- */
window.addEventListener('load',()=>{
  const bar=document.getElementById('loaderbar');
  requestAnimationFrame(()=>bar.style.transition='width .9s cubic-bezier(.2,.8,.2,1)');
  setTimeout(()=>bar.style.width='100%',80);
  setTimeout(()=>{document.getElementById('loader').classList.add('done');},1050);
});

/* ---------------- cursor ---------------- */
const dot=document.getElementById('cursorDot'), ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
window.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
function ringLoop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(ringLoop);}
ringLoop();
document.querySelectorAll('a,button,.skill-card,.proj-card,.cert-card,input,textarea').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

/* ---------------- scroll progress + header ---------------- */
const header=document.getElementById('siteHeader');
window.addEventListener('scroll',()=>{
  const h=document.documentElement;
  const pct=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;
  document.getElementById('progress').style.width=pct+'%';
  header.classList.toggle('scrolled',h.scrollTop>30);
  document.getElementById('toTop').classList.toggle('show',h.scrollTop>500);
},{passive:true});

/* ---------------- burger ---------------- */
const burger=document.getElementById('burger'), navLinks=document.getElementById('navLinks');
burger?.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

/* ---------------- active nav on scroll ---------------- */
const sections=document.querySelectorAll('main section[id]');
const navA=document.querySelectorAll('.nav-link');
const navObs=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      navA.forEach(a=>a.classList.toggle('active',a.dataset.section===en.target.id));
    }
  });
},{rootMargin:'-45% 0px -45% 0px'});
sections.forEach(s=>navObs.observe(s));

/* ---------------- theme toggle ---------------- */
document.getElementById('themeToggle').addEventListener('click',()=>document.body.classList.toggle('light'));

/* ---------------- back to top ---------------- */
document.getElementById('toTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ---------------- resume ---------------- */
/* resumeBtn now works as a plain download link (see index.html: href="dee.pdf" download) */

/* ---------------- reveal on scroll ---------------- */
const revealEls=document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
const revObs=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); revObs.unobserve(en.target);} });
},{threshold:.15});
revealEls.forEach(el=>revObs.observe(el));

/* ---------------- counters ---------------- */
const counters=document.querySelectorAll('.counter');
const counterObs=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const el=en.target, target=+el.dataset.target; let cur=0;
      const step=Math.max(1,target/60);
      const tick=()=>{ cur+=step; if(cur<target){el.textContent=Math.floor(cur);requestAnimationFrame(tick);} else {el.textContent=target;} };
      tick();
      counterObs.unobserve(el);
    }
  });
},{threshold:.5});
counters.forEach(c=>counterObs.observe(c));

/* ---------------- typing effect ---------------- */
const phrases=["Data Analyst","Power BI Developer","SQL Enthusiast","Python for Data","Excel Power User"];
const typeTarget=document.getElementById('typeTarget');
let pI=0,cI=0,deleting=false;
function typeLoop(){
  const word=phrases[pI];
  if(!deleting){
    cI++; typeTarget.textContent=word.slice(0,cI);
    if(cI===word.length){ deleting=true; setTimeout(typeLoop,1300); return; }
  } else {
    cI--; typeTarget.textContent=word.slice(0,cI);
    if(cI===0){ deleting=false; pI=(pI+1)%phrases.length; }
  }
  setTimeout(typeLoop, deleting?40:80);
}
typeLoop();

/* ---------------- magnetic buttons ---------------- */
document.querySelectorAll('.magnetic').forEach(el=>{
  el.addEventListener('mousemove',(e)=>{
    const r=el.getBoundingClientRect();
    const relX=e.clientX-r.left-r.width/2, relY=e.clientY-r.top-r.height/2;
    el.style.transform=`translate(${relX*0.18}px, ${relY*0.28}px)`;
  });
  el.addEventListener('mouseleave',()=>{ el.style.transform='translate(0,0)'; });
});

/* ---------------- tilt card ---------------- */
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',(e)=>{
    const r=card.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width-0.5, py=(e.clientY-r.top)/r.height-0.5;
    card.style.transform=`perspective(700px) rotateY(${px*10}deg) rotateX(${-py*10}deg)`;
  });
  card.addEventListener('mouseleave',()=>{ card.style.transform='perspective(700px) rotateY(0) rotateX(0)'; });
});

/* ---------------- skill card glow follow ---------------- */
document.addEventListener('mousemove',(e)=>{
  document.querySelectorAll('.skill-card').forEach(c=>{
    const r=c.getBoundingClientRect();
    if(e.clientX>r.left-40&&e.clientX<r.right+40&&e.clientY>r.top-40&&e.clientY<r.bottom+40){
      c.style.setProperty('--mx',(e.clientX-r.left)+'px');
      c.style.setProperty('--my',(e.clientY-r.top)+'px');
    }
  });
});

/* ---------------- particles canvas ---------------- */
(function(){
  const canvas=document.getElementById('particles');
  const ctx=canvas.getContext('2d');
  let w,h,particles=[];
  function resize(){ w=canvas.width=canvas.offsetParent?canvas.parentElement.offsetWidth:window.innerWidth; h=canvas.height=document.querySelector('.hero').offsetHeight; }
  function init(){
    resize();
    particles=Array.from({length:70},()=> ({
      x:Math.random()*w, y:Math.random()*h, r:Math.random()*1.6+.4,
      vx:(Math.random()-.5)*.25, vy:(Math.random()-.5)*.25, a:Math.random()*.5+.15
    }));
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(120,170,255,${p.a})`; ctx.fill();
    });
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<110){ ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(120,170,255,${.10*(1-d/110)})`; ctx.stroke(); }
      }
    }
    requestAnimationFrame(draw);
  }
  init(); draw();
  window.addEventListener('resize',resize);
})();

/* ---------------- hero mini charts ---------------- */
function sparkline(id,data,color){
  new Chart(document.getElementById(id),{
    type:'line',
    data:{labels:data.map((_,i)=>i),datasets:[{data,borderColor:color,borderWidth:2,pointRadius:0,tension:.4,fill:true,
      backgroundColor:(ctx)=>{const g=ctx.chart.ctx.createLinearGradient(0,0,0,70);g.addColorStop(0,color+'55');g.addColorStop(1,color+'00');return g;}}]},
    options:{responsive:true,maintainAspectRatio:false,animation:{duration:1400},
      plugins:{legend:{display:false},tooltip:{enabled:false}},
      scales:{x:{display:false},y:{display:false}}}
  });
}
sparkline('heroChart1',[30,45,38,52,48,66,58,74,69,88],'#22d3ee');
sparkline('heroChart2',[60,52,58,44,48,36,40,30,34,24],'#a855f7');
new Chart(document.getElementById('heroChart3'),{
  type:'bar',
  data:{labels:['M','T','W','T','F','S','S'],datasets:[{data:[40,65,52,80,60,90,72],backgroundColor:'#4d7bff',borderRadius:4}]},
  options:{responsive:true,maintainAspectRatio:false,animation:{duration:1400},
    plugins:{legend:{display:false},tooltip:{enabled:false}},
    scales:{x:{display:false},y:{display:false}}}
});

/* ---------------- skills data ---------------- */
const skills=[
  {name:'SQL',desc:'Complex joins & window fns',icon:'database',level:92},
  {name:'Python',desc:'Pandas · NumPy scripting',icon:'code-2',level:88},
  {name:'Excel',desc:'Pivot tables & macros',icon:'sheet',level:95},
  {name:'Power BI',desc:'DAX & live dashboards',icon:'bar-chart-3',level:93},
  {name:'Tableau',desc:'Interactive storytelling',icon:'pie-chart',level:80},
  {name:'Pandas',desc:'Data wrangling at scale',icon:'table',level:87},
  {name:'NumPy',desc:'Numerical computation',icon:'sigma',level:82},
  {name:'Matplotlib',desc:'Custom static plots',icon:'line-chart',level:78},
  {name:'Data Cleaning',desc:'ETL & validation',icon:'sparkles',level:90},
  {name:'Data Visualization',desc:'Charts that persuade',icon:'chart-scatter',level:91},
  {name:'Statistics',desc:'Hypothesis & inference',icon:'calculator',level:76},
  {name:'HTML / CSS / Java',desc:'Front-end building blocks',icon:'code',level:76},
];
const skillsGrid=document.getElementById('skillsGrid');
skills.forEach((s,i)=>{
  const el=document.createElement('div');
  el.className='glass skill-card reveal';
  el.style.transitionDelay=(i*0.05)+'s';
  el.innerHTML=`<div class="ico"><i data-lucide="${s.icon}" style="width:20px;height:20px"></i></div>
    <b>${s.name}</b><span>${s.desc}</span>
    <div class="skill-bar"><i data-level="${s.level}"></i></div>`;
  skillsGrid.appendChild(el);
  revObs.observe(el);
});
lucide.createIcons();
const barObs=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const bar=en.target.querySelector('.skill-bar i');
      if(bar) bar.style.width=bar.dataset.level+'%';
      barObs.unobserve(en.target);
    }
  });
},{threshold:.4});
document.querySelectorAll('.skill-card').forEach(c=>barObs.observe(c));

/* ---------------- projects data ---------------- */
const projects=[
  {title:'Customer Sales by Pizza',tags:['Excel','SQL'],desc:'End-to-end sales analysis for a pizza business — cleaned raw order data in SQL, then built an Excel dashboard tracking revenue, best-sellers and order trends.',chart:'bar',color1:'#22d3ee',color2:'#4d7bff'},
  {title:'Marketing Role Dashboard',tags:['Excel'],desc:'Interactive Excel dashboard comparing spend vs. return across marketing channels, helping reallocate budget toward the highest-ROI campaigns.',chart:'line',color1:'#a855f7',color2:'#4d7bff'},
  {title:'Business Analytics',tags:['Excel','Python','SQL'],desc:'Analyzed business and operational data with Python and SQL, then built an executive-ready Excel dashboard surfacing key trends and risk factors.',chart:'doughnut',color1:'#4d7bff',color2:'#22d3ee'},
];
const projGrid=document.getElementById('projGrid');
projects.forEach((p,i)=>{
  const el=document.createElement('div');
  el.className='glass proj-card reveal';
  el.style.transitionDelay=(i%3*0.1)+'s';
  el.innerHTML=`<div class="proj-media"><canvas id="proj-${i}"></canvas></div>
    <div class="proj-body">
      <div class="proj-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
      <h3>${p.title}</h3><p>${p.desc}</p>
    </div>`;
  projGrid.appendChild(el);
  revObs.observe(el);
});
lucide.createIcons();
projects.forEach((p,i)=>{
  const ctxEl=document.getElementById('proj-'+i);
  if(p.chart==='bar'){
    new Chart(ctxEl,{type:'bar',data:{labels:['J','F','M','A','M','J','J'],datasets:[{data:[30,55,40,70,52,80,64],backgroundColor:p.color1,borderRadius:5}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{display:false},y:{display:false}}}});
  } else if(p.chart==='line'){
    new Chart(ctxEl,{type:'line',data:{labels:[1,2,3,4,5,6,7,8],datasets:[{data:[20,35,28,48,40,60,52,70],borderColor:p.color1,backgroundColor:p.color1+'33',fill:true,tension:.4,pointRadius:0,borderWidth:2}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{display:false},y:{display:false}}}});
  } else {
    new Chart(ctxEl,{type:'doughnut',data:{labels:['A','B','C','D'],datasets:[{data:[35,25,22,18],backgroundColor:[p.color1,p.color2,p.color1+'99',p.color2+'99'],borderWidth:0}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},cutout:'62%'}});
  }
});

/* ---------------- timeline data ---------------- */
const timeline=[
  {date:'Current',title:'Fresher — Open to Opportunities',org:'Actively job hunting',desc:'Building projects and dashboards across SQL, Python and Power BI while looking for my first full-time analyst role.'},
  {date:'Internship',title:'Data Analytics Intern',org:'GrassTech',desc:'Completed a hands-on Data Analytics internship and course with GrassTech, working through real datasets, dashboarding and reporting workflows from the ground up.'},
];
const tl=document.getElementById('timeline');
timeline.forEach((t,i)=>{
  const side=i%2===0?'left':'right';
  const el=document.createElement('div');
  el.className=`tl-item ${side} ${side==='left'?'reveal-l':'reveal-r'}`;
  el.innerHTML=`<div class="tl-dot"></div><div class="glass tl-card"><span class="tl-date">${t.date}</span><h3>${t.title}</h3><span class="org">${t.org}</span><p>${t.desc}</p></div>`;
  tl.appendChild(el);
  revObs.observe(el);
});

/* ---------------- certificates data ---------------- */
const certs=[
  {name:'Advanced Computer Diploma Course (ACDC)',org:'ACDC',icon:'award'},
  {name:'Diploma in Full-Stack Development',org:'Full-Stack Program',icon:'code-2'},
  {name:'Data Visualisation: Empowering Business with Effective Insight',org:'TATA',icon:'bar-chart-3'},
  {name:'GenAI Powered Data Analytics Job Simulation',org:'Forage',icon:'sparkles'},
  {name:'Data Analytics',org:'Simplilearn',icon:'line-chart'},
  {name:'Data Analytics Course',org:'GrassTech',icon:'database'},
  {name:'Python',org:'GUVI',icon:'sigma'},
];
const certGrid=document.getElementById('certGrid');
certs.forEach((c,i)=>{
  const el=document.createElement('div');
  el.className='glass cert-card reveal';
  el.style.transitionDelay=(i%3*0.08)+'s';
  el.innerHTML=`<div class="cert-thumb"><div class="cert-ico"><i data-lucide="${c.icon}" style="width:26px;height:26px"></i></div></div>
    <div class="cert-info"><b>${c.name}</b><span>${c.org}</span></div>`;
  certGrid.appendChild(el);
  revObs.observe(el);
});
lucide.createIcons();

/* ---------------- services data ---------------- */
const services=[
  {name:'Dashboard Development',desc:'Interactive Power BI / Tableau dashboards built around the decisions your team actually makes.',icon:'layout-dashboard'},
  {name:'Business Analytics',desc:'Turning operational and sales data into clear, actionable business insight.',icon:'trending-up'},
  {name:'Data Visualization',desc:'Charts and visuals designed to be understood in seconds, not minutes.',icon:'pie-chart'},
  {name:'SQL Reporting',desc:'Efficient queries and reporting views for reliable, repeatable reporting.',icon:'database'},
  {name:'Excel Automation',desc:'Macros, templates and formulas that remove hours of manual reporting work.',icon:'sheet'},
  {name:'Power BI Dashboards',desc:'End-to-end DAX modeling and live dashboard builds, from data source to publish.',icon:'bar-chart-3'},
];
const servGrid=document.getElementById('servGrid');
services.forEach((s,i)=>{
  const el=document.createElement('div');
  el.className='glass serv-card reveal';
  el.style.transitionDelay=(i%3*0.08)+'s';
  el.innerHTML=`<div class="ico"><i data-lucide="${s.icon}" style="width:22px;height:22px"></i></div><h3>${s.name}</h3><p>${s.desc}</p>`;
  servGrid.appendChild(el);
  revObs.observe(el);
});
lucide.createIcons();

/* ---------------- testimonials ---------------- */
const testimonials=[
  {text:'Deepanshu turned a spreadsheet none of us could make sense of into a dashboard our whole team checks every morning.',name:'Course Mentor',role:'GrassTech'},
  {text:'Sharp with SQL, careful with data cleaning, and genuinely good at explaining the "so what" behind the numbers.',name:'Program Reviewer',role:'Simplilearn'},
  {text:'The kind of analyst who asks what decision a dashboard needs to support before building a single chart.',name:'Project Collaborator',role:'Peer Review'},
];
const testiTrack=document.getElementById('testiTrack');
const testiDots=document.getElementById('testiDots');
testimonials.forEach((t,i)=>{
  const slide=document.createElement('div');
  slide.className='testi-slide';
  slide.innerHTML=`<p>"${t.text}"</p><div class="testi-person"><div class="testi-avatar">${t.name.split(' ').map(n=>n[0]).join('')}</div><div><b>${t.name}</b><span>${t.role}</span></div></div>`;
  testiTrack.appendChild(slide);
  const dot=document.createElement('button');
  if(i===0) dot.classList.add('active');
  dot.addEventListener('click',()=>goTesti(i));
  testiDots.appendChild(dot);
});
let testiIndex=0;
function goTesti(i){
  testiIndex=i;
  testiTrack.style.transform=`translateX(-${i*100}%)`;
  [...testiDots.children].forEach((d,j)=>d.classList.toggle('active',j===i));
}
setInterval(()=>{ goTesti((testiIndex+1)%testimonials.length); },4500);

/* ---------------- blog data ---------------- */
const posts=[
  {date:'Jun 2026',title:'Five SQL window functions I use every week',desc:'A practical rundown of the window functions that quietly do the heavy lifting in most of my reports.'},
  {date:'May 2026',title:'Designing dashboards people actually open',desc:'Lessons learned from watching real users click through a dashboard for the first time.'},
  {date:'Apr 2026',title:'Cleaning data with Pandas: a repeatable checklist',desc:'The exact checklist I run before any dataset is allowed near a dashboard.'},
];
const blogGrid=document.getElementById('blogGrid');
posts.forEach((p,i)=>{
  const el=document.createElement('div');
  el.className='glass blog-card reveal';
  el.style.transitionDelay=(i*0.08)+'s';
  el.innerHTML=`<span class="blog-date">${p.date}</span><h3>${p.title}</h3><p>${p.desc}</p><a href="#" class="blog-read">Read more <i data-lucide="arrow-right" style="width:14px;height:14px"></i></a>`;
  blogGrid.appendChild(el);
  revObs.observe(el);
});
lucide.createIcons();
