const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const links = [...document.querySelectorAll('nav a:not(.code)')];
const sections = links.map(a => $(a.hash));
function trackSection(){
 document.querySelector("nav").style.setProperty("--offset",Math.min(scrollY+Math.max(0,innerHeight-sections[0].offsetHeight),innerHeight)+"px");
 const y = innerHeight * .36;
 let active=0;
 sections.forEach((s,i)=>{ if(s.getBoundingClientRect().top<=y) active=i; });
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4) active=sections.length-1;
 links.forEach((a,i)=>{if(i===active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current')});
}
addEventListener('scroll',trackSection,{passive:true});
addEventListener('resize',trackSection);
trackSection();

const focusFrame = new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting) continue;
  target.classList.remove('waiting');
  target.classList.add('entered');
  setTimeout(()=>target.classList.remove('entered'),1000);
  focusFrame.unobserve(target);
 }
},{rootMargin:'0px 0px -3% 0px'});
document.querySelectorAll('.reveal').forEach(el=>{
 if(el.getBoundingClientRect().top>innerHeight) el.classList.add('waiting');
 focusFrame.observe(el);
});
const stage=$('.stage');
stage.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse') return;
 stage.style.setProperty('--pan', ((e.clientX/innerWidth-.5)*16)+'px');
});
stage.addEventListener('pointerleave',()=>stage.style.removeProperty('--pan'));

const projects={
 livo:{
  title:'Livo ERP', type:'Multi-tenant financial software', url:'https://livoerp.com/',
  tools:['Python','Django','DRF','Angular','MySQL','Docker'],
  details:[
   'I built modules for the chart of accounts, invoices, payments, journal entries and VAT, along with balance sheet and cash flow reports.',
   'I automated invoicing and reversing entries through REST APIs. Each client could access only its own financial records, with permissions tied to user roles.',
   'I optimized Django queries for financial transactions and supported production releases with Docker and Git.'
  ]},
 radar:{
  title:'UIRadar', type:'Visual quality assurance on AWS', url:'https://uiradar.com/',
  tools:['.NET 8','React','AWS S3','MySQL','Razorpay'],
  details:[
   'I built REST APIs for generating UI heatmaps and checking accessibility against WCAG AA and AAA criteria.',
   'I developed a workflow that analyzes screenshots for visual defects and contrast issues, then marks the findings in PDF reports.',
   'I integrated Razorpay to handle subscriptions and automated report generation for the review team.'
  ]},
 dental:{
  title:'Dentarc Smile Care', type:'Clinic appointment booking', url:'https://dentarcsmilecare.com/',
  tools:['Java','JavaScript','React','SQL'],
  details:[
   'I designed responsive booking screens that show patients which appointment times are available.',
   'I connected the React interface to a Java backend and SQL database to keep time slots up to date and prevent conflicting reservations.',
   'I integrated webhooks for appointment updates and tested the booking flow across devices.'
  ]}
};
const dialog=$('dialog');
function populate(parent,items,tag){
 parent.replaceChildren(...items.map(item=>{
  const el=document.createElement(tag);
  el.textContent=item;
  return el;
 }));
}
document.querySelectorAll('.more').forEach(b=>b.onclick=()=>{
 const p=projects[b.dataset.id];
 $('#projectTitle').textContent=p.title;
 $('#projectType').textContent=p.type;
 populate($('dialog ul'),p.details,'li');
 populate($('dialog .tags'),p.tools,'span');
 $('dialog a').href=p.url;
 dialog.showModal();
 dialog.scrollTop=0;
});
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
let resetNotice;
$('#copyEmail').onclick=async()=>{
 const el=$('.email a');
 const feedback=$('#notice');
 try{await navigator.clipboard.writeText(el.textContent);feedback.textContent='Email copied';}
 catch{
  const range=document.createRange();range.selectNodeContents(el);
  const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
  feedback.textContent=document.execCommand('copy')?'Email copied':'Email selected. Use Copy to save it.';
 }
 clearTimeout(resetNotice);
 resetNotice=setTimeout(()=>feedback.textContent='',3000);
};

// A rotating sphere of cursors echoes the design canvas in the reference.
const canvas=$('#globe'), ctx=canvas.getContext('2d');
const colors=['#ff4d38','#ffb546','#9d8bff','#67e1da','#f37097','#d4f482'];
const points=Array.from({length:153},(_,i)=>{
 const y=(i+.5)/76.5-1, r=Math.sqrt(1-y*y);
 return {y,r,a:i*2.39996323,color:colors[i%colors.length]};
});
let tilt=.21,turn=0,visible=false,raf=0;
function render(t){
 ctx.clearRect(0,0,720,720);
 const dots=points.map(p=>{
  const a=p.a+t*.00023+turn,x=Math.sin(a)*p.r,z=Math.cos(a)*p.r;
  return {x,y:p.y*Math.cos(tilt)-z*Math.sin(tilt),z:z*Math.cos(tilt)+p.y*Math.sin(tilt),color:p.color,a};
 }).sort((a,b)=>a.z-b.z);
 for(const p of dots){
  ctx.save();ctx.translate(360+p.x*300,360+p.y*300);
  const size=.76+.33*p.z;
  ctx.scale(size,size);ctx.rotate(-.55+.26*Math.sin(p.a));
  ctx.globalAlpha=.58+.42*p.z;
  ctx.fillStyle=p.color;
  ctx.beginPath();ctx.moveTo(-12,-21);ctx.lineTo(15,7);ctx.lineTo(0,6);ctx.lineTo(-12,19);ctx.closePath();ctx.fill();
  ctx.restore();
 }
 if(visible&&!reduced.matches) raf=requestAnimationFrame(render);
}
function restart(){
 cancelAnimationFrame(raf);
 if(visible) render(reduced.matches?0:performance.now());
}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;restart()}).observe(canvas);
reduced.addEventListener('change',restart);
canvas.addEventListener('pointermove',e=>{
 if(reduced.matches)return;
 turn=e.offsetX/canvas.clientWidth-.5;tilt=e.offsetY/canvas.clientHeight-.3;
});
