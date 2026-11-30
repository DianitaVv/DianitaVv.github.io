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
    var stop=userPaused||hover||focus||document.hidden||Date.now()<hold||tr.querySelector('details[open]')||document.querySelector('dialog[open]');
    if(!stop){elapsed+=dt;if(elapsed>=DUR)go(1)}
    bar.style.transform='scaleX('+Math.min(elapsed/DUR,1)+')';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(function(t){last=t;tick(t)});
}

/* Casos en ventana: el texto de cada <details> se reparte en tres pestañas. Sin JS, el <details> sigue funcionando. */
var cards=[].slice.call(document.querySelectorAll('.track .card'));
if(cards.length&&typeof HTMLDialogElement==='function'){
  var GR=[['Contexto',/^(Problema|Usuarios|Qué incluye|Estado)/],['Cómo lo hice',/^(Mi rol|Mi aporte|Proceso|Decisiones|Integra|Mejoras|Entrega)/],['Resultado',/^(Validación|Resultado)/]];
  var ICO={x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    p:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    n:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
  var dlg=document.createElement('dialog');dlg.className='caso';dlg.setAttribute('aria-labelledby','caso-t');
  dlg.innerHTML='<div class="caso-box"><button class="ctrl caso-x" type="button" aria-label="Cerrar">'+ICO.x+'</button>'+
    '<header class="caso-head"><span class="num"></span><h3 id="caso-t"></h3><span class="tag"></span></header>'+
    '<div class="caso-fig"></div><p class="caso-desc"></p><p class="tools caso-tools"></p>'+
    '<div class="caso-tabs" role="tablist" aria-label="Secciones del caso"></div>'+
    '<div class="caso-panel" role="tabpanel" tabindex="0"></div>'+
    '<nav class="caso-nav" aria-label="Otros casos"><button class="ctrl" type="button" data-s="-1" aria-label="Caso anterior">'+ICO.p+'</button><span class="caso-count" aria-live="polite"></span><button class="ctrl" type="button" data-s="1" aria-label="Caso siguiente">'+ICO.n+'</button></nav></div>';
  document.body.appendChild(dlg);
  var q=function(s){return dlg.querySelector(s)},cur=0,groups=[],tabBtns=[];
  function items(card){
    var out=[],dl=card.querySelector('dl');if(!dl)return out;
    [].slice.call(dl.children).forEach(function(e){if(e.tagName==='DT')out.push({t:e.textContent,h:''});else if(e.tagName==='DD'&&out.length)out[out.length-1].h=e.innerHTML});
    return out;
  }
  function show(i){
    cur=(i+cards.length)%cards.length;var c=cards[cur];
    q('.num').textContent=c.querySelector('.num').textContent;
    q('#caso-t').textContent=c.querySelector('h3').textContent;
    q('.tag').textContent=c.querySelector('.tag').textContent;
    q('.caso-desc').textContent=(c.querySelector(':scope > p:not(.tools)')||{}).textContent||'';
    var tl=c.querySelector('.tools');q('.caso-tools').textContent=tl?tl.textContent:'';
    var fg=q('.caso-fig');fg.innerHTML='';fg.className='caso-fig';
    var im=c.querySelector('.frame img');
    if(im){var k=im.cloneNode();k.removeAttribute('loading');fg.appendChild(k);if(c.querySelector('.frame.phone'))fg.classList.add('phone')}else fg.hidden=true;
    fg.hidden=!im;
    groups=GR.map(function(g){return{n:g[0],l:[]}});
    items(c).forEach(function(it){var g=0;for(var a=0;a<GR.length;a++)if(GR[a][1].test(it.t)){g=a;break}if(!GR.some(function(r){return r[1].test(it.t)}))g=1;groups[g].l.push(it)});
    groups=groups.filter(function(g){return g.l.length});
    var tb=q('.caso-tabs');tb.innerHTML='';tabBtns=[];
    groups.forEach(function(g,n){
      var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='caso-tab'+n;b.textContent=g.n;
      b.addEventListener('click',function(){tab(n)});
      b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var m=(n+d+groups.length)%groups.length;tab(m);tabBtns[m].focus()}});
      tb.appendChild(b);tabBtns.push(b);
    });
    tb.hidden=groups.length<2;
    tab(0);
    q('.caso-count').textContent=(cur+1)+' de '+cards.length;
    q('.caso-box').scrollTop=0;
  }
  function tab(n){
    tabBtns.forEach(function(b,i){b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});
    var p=q('.caso-panel');p.setAttribute('aria-labelledby','caso-tab'+n);
    p.innerHTML=groups[n]?groups[n].l.map(function(it){return'<h4>'+it.t+'</h4><p>'+it.h+'</p>'}).join(''):'';
  }
  function open(i){show(i);document.documentElement.classList.add('lock');if(!dlg.open)dlg.showModal()}
  cards.forEach(function(c,i){var s=c.querySelector('summary');if(s)s.addEventListener('click',function(e){e.preventDefault();open(i)})});
  dlg.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-s]');if(b){show(cur+(+b.dataset.s));return}if(e.target===dlg||e.target.closest('.caso-x'))dlg.close()});
  dlg.addEventListener('close',function(){document.documentElement.classList.remove('lock')});
}
document.getElementById('y').textContent=new Date().getFullYear();
})();
