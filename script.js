const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
document.documentElement.classList.add('js');

const menu=$('#menu'), nav=$('#nav');
const setMenu=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// Keep the placeholder until profile.png exists
const me=$('#me'), drop=()=>me.remove();
if(me.complete&&!me.naturalWidth)drop();else me.onerror=drop;

const current=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
$$('section[id]').forEach(s=>current.observe(s));

// Hero: scattered points settle into a trend
const plot=$('#plot');
for(let i=0;i<60;i++){
  const c=document.createElementNS('http://www.w3.org/2000/svg','circle'), x=10+i*16.6, y=100-i*1.35+Math.sin(i/4)*9;
  c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',4);
  c.style.transform=`translate(${Math.random()*120-60}px,${Math.random()*110-y}px)`;
  plot.append(c);
}
setTimeout(()=>plot.querySelectorAll('circle').forEach(c=>c.style.transform='none'),400);

const zoom=$('#zoom'), big=zoom.querySelector('img');
$$('.shot').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;zoom.showModal()});
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};

$$('.tabs').forEach(box=>{
  const t=[...box.querySelectorAll('[role=tab]')];
  const pick=n=>t.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=i!==n});
  t.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=(i+d+t.length)%t.length;pick(n);t[n].focus()}}});
  pick(0);
});
