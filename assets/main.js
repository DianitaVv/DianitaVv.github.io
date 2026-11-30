(function(){
var t=document.getElementById('toast'),h;
function show(m){t.textContent=m;t.classList.add('show');clearTimeout(h);h=setTimeout(function(){t.classList.remove('show')},1800)}
function copy(v,l){
  var ok=function(){show('Copiado')};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(v).then(ok,fb)}else fb();
  function fb(){var a=document.createElement('textarea');a.value=v;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){show('No se pudo copiar')}a.remove()}
}
document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){copy(b.dataset.copy,b.dataset.label)})});
var th=document.querySelector('.theme');
if(th){
  var root=document.documentElement;
  function sync(){var d=root.dataset.theme==='dark';th.setAttribute('aria-pressed',d);th.setAttribute('aria-label',d?'Desactivar modo nocturno':'Activar modo nocturno')}
  sync();
  th.addEventListener('click',function(){
    var d=root.dataset.theme!=='dark';
    if(d)root.dataset.theme='dark';else delete root.dataset.theme;
    try{localStorage.setItem('tema',d?'dark':'light')}catch(e){}
    sync();
  });
}
var car=document.querySelector('.carousel');
if(car){
  var tr=car.querySelector('.track'),tog=car.querySelector('.toggle');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var userPaused=reduce,hover=false,focus=false,hold=0,elapsed=0,last=0,DUR=5000,bar=car.querySelector('.progress span');
  function setToggle(){tog.setAttribute('aria-pressed',userPaused);tog.setAttribute('aria-label',userPaused?'Reanudar carrusel':'Pausar carrusel')}
  setToggle();
  function step(){var k=tr.children;return k[1].getBoundingClientRect().left-k[0].getBoundingClientRect().left}
  function go(d){
    elapsed=0;
    var max=tr.scrollWidth-tr.clientWidth,x=tr.scrollLeft+d*step();
    if(d>0&&tr.scrollLeft>=max-4)x=0;else if(d<0&&tr.scrollLeft<=4)x=max;
    tr.scrollTo({left:x,behavior:reduce?'auto':'smooth'});
  }
  car.querySelectorAll('[data-dir]').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.dir)})});
  tog.addEventListener('click',function(){userPaused=!userPaused;setToggle()});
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
document.getElementById('y').textContent=new Date().getFullYear();
})();
