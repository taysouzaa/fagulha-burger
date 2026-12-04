(function(){
  var d=document,root=d.documentElement,NUM='5519999990000';
  root.classList.add('js');

  /* links do WhatsApp com mensagem pré-escrita */
  d.querySelectorAll('a.wa').forEach(function(a){
    var item=a.getAttribute('data-item'),preco=a.getAttribute('data-preco'),msg;
    if(item){msg='Oi, Fagulha Burger! Quero pedir: '+item+(preco?' (R$ '+preco+')':'')+'. Pode me ajudar com o pedido?';}
    else{msg='Oi, Fagulha Burger! Quero fazer um pedido. Pode me passar o cardápio de hoje?';}
    a.href='https://wa.me/'+NUM+'?text='+encodeURIComponent(msg);
    a.target='_blank';a.rel='noopener';
  });

  /* menu mobile */
  var btn=d.querySelector('.burger'),nav=d.getElementById('menu');
  function fecha(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Abrir menu');}
  btn.addEventListener('click',function(){
    var o=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
  });
  nav.addEventListener('click',function(e){if(e.target.closest('a'))fecha();});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')fecha();});
  matchMedia('(min-width:860px)').addEventListener('change',fecha);

  /* aberto agora + destaque do dia */
  var n=new Date(),dia=n.getDay(),h=n.getHours()+n.getMinutes()/60;
  var ab={0:[17,23],1:[18,23],2:[18,23],3:[18,23],4:[18,23],5:[18,24],6:[18,24]}[dia];
  var el=d.getElementById('aberto'),t=el.querySelector('span');
  if(h>=ab[0]&&h<ab[1]){t.textContent='Aberto agora até '+(ab[1]===24?'meia-noite':ab[1]+'h');}
  else if(h<ab[0]){el.classList.add('fechado');t.textContent='Abrimos hoje às '+ab[0]+'h';}
  else{el.classList.add('fechado');t.textContent='Fechado agora. Voltamos amanhã';}
  d.querySelectorAll('#horas li').forEach(function(li){
    if(li.getAttribute('data-d').split(',').indexOf(String(dia))>-1)li.classList.add('hoje');
  });

  /* chips de categoria */
  var chips=[].slice.call(d.querySelectorAll('#chips a'));
  var cats=chips.map(function(a){return d.querySelector(a.getAttribute('href'));});
  function marca(){
    var y=window.scrollY+170,idx=0;
    cats.forEach(function(c,i){if(c.offsetTop+c.offsetParent.offsetTop<=y)idx=i;});
    chips.forEach(function(c,i){c.classList.toggle('on',i===idx);});
  }
  addEventListener('scroll',marca,{passive:true});marca();

  /* entrada suave no scroll, com garantia de aparecer */
  var rv=[].slice.call(d.querySelectorAll('.rv'));
  function mostraTudo(){rv.forEach(function(e){e.classList.add('in');});}
  if(!('IntersectionObserver' in window)){mostraTudo();return;}
  var io=new IntersectionObserver(function(es){
    es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});
  },{rootMargin:'0px 0px -6% 0px',threshold:.05});
  rv.forEach(function(e){io.observe(e);});
  addEventListener('load',function(){setTimeout(mostraTudo,2500);});
  addEventListener('beforeprint',mostraTudo);
})();
(function(){
  var d=document;
  /* manchete palavra por palavra */
  var h1=d.querySelector('.hero h1'),i=0;
  (function wrap(n){
    [].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var f=d.createDocumentFragment(),txt=c.textContent,pv=c.previousSibling,m=txt.match(/^[,.;:!?]+/);
        if(m&&pv&&pv.nodeType===1){var ls=pv.querySelectorAll('.w>span'),u=ls[ls.length-1];if(u){u.textContent+=m[0];txt=txt.slice(m[0].length);}}
        txt.split(/(\s+)/).forEach(function(p){
          if(!p)return;
          if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(' '));return;}
          var w=d.createElement('span');w.className='w';
          var s=d.createElement('span');s.textContent=p;s.style.setProperty('--i',i++);
          w.appendChild(s);f.appendChild(w);
        });
        n.replaceChild(f,c);
      }else if(c.nodeType===1){wrap(c);}
    });
  })(h1);
  /* escalonar entrada dos itens de cada grupo */
  var grupos=new Map();
  d.querySelectorAll('.rv').forEach(function(e){
    var p=e.parentElement;if(!grupos.has(p))grupos.set(p,[]);grupos.get(p).push(e);
  });
  grupos.forEach(function(l){l.forEach(function(e,k){e.style.setProperty('--d',(k%6)*0.09+'s');});});
  /* barra de progresso, parallax do fogo e titulo de categoria */
  var bar=d.createElement('div');bar.className='prog';d.body.appendChild(bar);
  var fogo=d.querySelector('.fogo'),img=fogo&&fogo.querySelector('img'),tick=false;
  function frame(){
    tick=false;
    var max=d.documentElement.scrollHeight-innerHeight;
    bar.style.setProperty('--p',max>0?Math.min(1,scrollY/max):0);
    if(img){var r=fogo.getBoundingClientRect();
      if(r.bottom>0&&r.top<innerHeight){var k=(r.top+r.height/2-innerHeight/2)*-0.08;img.style.transform='translate3d(0,'+k.toFixed(1)+'px,0) scale(1.18)';}}
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame);}},{passive:true});frame();
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)x.target.classList.add('in-view');});},{threshold:.2});
    d.querySelectorAll('.cat').forEach(function(c){io.observe(c);});
  }
})();
(function(){
  var d=document,h=d.querySelector('header');
  function s(){h.classList.toggle('scrolled',scrollY>8);}
  addEventListener('scroll',s,{passive:true});s();
  var links=[].slice.call(d.querySelectorAll('nav ul a'));
  var alvos=links.map(function(a){return d.querySelector(a.getAttribute('href'));});
  function spy(){
    var y=scrollY+innerHeight*0.35,idx=-1;
    alvos.forEach(function(t,i){if(t&&t.getBoundingClientRect().top+scrollY<=y)idx=i;});
    links.forEach(function(a,i){a.classList.toggle('on',i===idx);});
  }
  addEventListener('scroll',spy,{passive:true});spy();
})();
