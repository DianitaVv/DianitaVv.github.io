(function(){
var t=document.getElementById('toast'),h;
function show(m){t.textContent=m;t.classList.add('show');clearTimeout(h);h=setTimeout(function(){t.classList.remove('show')},1800)}
function copy(v,l){
  var ok=function(){show('Copiado')};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(v).then(ok,fb)}else fb();
  function fb(){var a=document.createElement('textarea');a.value=v;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){show('No se pudo copiar')}a.remove()}
}
document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){copy(b.dataset.copy,b.dataset.label)})});
var car=document.querySelector('.carousel');
if(car){
  var tr=car.querySelector('.track'),tog=car.querySelector('.toggle');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var userPaused=reduce,hover=false,focus=false,hold=0,elapsed=0,last=0,DUR=5000,bar=car.querySelector('.progress span');
  function setToggle(){if(!tog)return;tog.setAttribute('aria-pressed',userPaused);tog.setAttribute('aria-label',userPaused?'Reanudar carrusel':'Pausar carrusel')}
  setToggle();
  function step(){var k=tr.children;return k[1].getBoundingClientRect().left-k[0].getBoundingClientRect().left}
  function go(d){
    elapsed=0;
    var max=tr.scrollWidth-tr.clientWidth,x=tr.scrollLeft+d*step();
    if(d>0&&tr.scrollLeft>=max-4)x=0;else if(d<0&&tr.scrollLeft<=4)x=max;
    tr.scrollTo({left:x,behavior:reduce?'auto':'smooth'});
  }
  car.querySelectorAll('[data-dir]').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.dir)})});
  if(tog)tog.addEventListener('click',function(){userPaused=!userPaused;setToggle()});
  car.addEventListener('mouseenter',function(){hover=true});
  car.addEventListener('mouseleave',function(){hover=false});
  car.addEventListener('focusin',function(e){focus=e.target.matches(':focus-visible')});
  car.addEventListener('focusout',function(){focus=false});
  car.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')hold=Date.now()+8000});
  tr.addEventListener('scroll',function(){elapsed=0});
  function tick(t){
    var dt=Math.min(t-last,100);last=t;
    var stop=userPaused||hover||focus||document.hidden||Date.now()<hold||tr.querySelector('details[open]');
    if(!stop){elapsed+=dt;if(elapsed>=DUR)go(1)}
    bar.style.transform='scaleX('+Math.min(elapsed/DUR,1)+')';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(function(t){last=t;tick(t)});
}
var th=document.querySelector('.theme');
function aplicarTema(m){document.documentElement.setAttribute('data-theme',m);if(th){th.setAttribute('aria-pressed',m==='dark');th.setAttribute('aria-label',m==='dark'?'Activar modo claro':'Activar modo nocturno')}}
aplicarTema(document.documentElement.getAttribute('data-theme')||'light');
if(th)th.addEventListener('click',function(){var m=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';aplicarTema(m);try{localStorage.setItem('tema',m)}catch(e){}});
var pasos=document.querySelectorAll('.paso');
if(pasos.length){
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){pasos.forEach(function(p){p.classList.add('visible')})}
  else{var io=new IntersectionObserver(function(es){var k=0;es.forEach(function(e){if(e.isIntersecting){(function(t,d){setTimeout(function(){t.classList.add('visible')},d)})(e.target,k*350);k++;io.unobserve(e.target)}})},{threshold:.4,rootMargin:'0px 0px -8% 0px'});pasos.forEach(function(p){io.observe(p)})}
}
document.getElementById('y').textContent=new Date().getFullYear();
})();
