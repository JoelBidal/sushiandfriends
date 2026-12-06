/* Carrusel: cualquier [data-car] con un .trk adentro (fotos o tarjetas) y un .dots vacío.
   Avanza solo cada unos segundos y se pausa con el mouse encima. Las rayitas (.dots) llevan a cada parada.
   - Por defecto es infinito: al llegar al final sigue con el primero, sin salto.
   - Con data-fin termina en el último elemento, que queda pegado al borde derecho; después vuelve al principio.
   Sirve para tarjetas de distinto ancho. */
(function(){
  var ESPERA=4500,EASE='transform .8s cubic-bezier(.22,.61,.36,1)';
  document.querySelectorAll('[data-car]').forEach(function(c){
    var t=c.querySelector('.trk'),items=[].slice.call(t.children),n=items.length,box=c.querySelector('.dots'),dots=[],i=0,quieto=false;
    var fin=c.hasAttribute('data-fin'),paradas=[];
    if(n<2)return;
    /* Infinito: copia de los elementos al final para que el recorrido sea continuo */
    if(!fin)items.forEach(function(x){var k=x.cloneNode(true);k.setAttribute('aria-hidden','true');t.appendChild(k)});

    /* Distancia desde el primer elemento hasta el k */
    function hasta(k){return t.children[k].offsetLeft-t.children[0].offsetLeft}
    /* Con data-fin: cada elemento es una parada, pero ninguna pasa del punto en que el último toca el borde */
    function calcular(){
      if(!fin){paradas=items.map(function(_,k){return k});return}
      var u=items[n-1],max=u.offsetLeft+u.offsetWidth-items[0].offsetLeft-c.clientWidth;paradas=[];
      for(var k=0;k<n;k++){var x=hasta(k);if(x>=max){paradas.push(Math.max(max,0));break}paradas.push(x)}
    }
    function x(){return fin?paradas[Math.min(i,paradas.length-1)]:hasta(i)}
    function mover(animar){t.style.transition=animar?EASE:'none';t.style.transform='translateX('+(-x())+'px)';
      dots.forEach(function(d,k){d.classList.toggle('on',k===(fin?i:i%n))})}
    function ir(k){
      if(fin){i=k>=paradas.length?0:Math.max(k,0);mover(true);return}
      /* Si una transición no llegó a terminar (carrusel oculto), se vuelve a la copia equivalente antes de seguir */
      if(i>=n){i-=n;if(k>=n)k-=n;mover(false);t.getBoundingClientRect()}
      if(k<0){i=n;mover(false);t.getBoundingClientRect();k=n-1}i=k;mover(true)}
    t.addEventListener('transitionend',function(e){if(!fin&&e.target===t&&i>=n){i-=n;mover(false)}});

    function rayitas(){
      if(!box)return;var cant=fin?paradas.length:n;if(dots.length===cant)return;
      box.innerHTML='';dots=[];
      for(var k=0;k<cant;k++)(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ir a '+(k+1));
        b.addEventListener('click',function(){ir(k)});box.appendChild(b);dots.push(b)})(k);
    }
    /* Se recalcula si cambia el tamaño (también cuando un carrusel oculto pasa a verse) */
    function armar(){if(!c.clientWidth)return;calcular();rayitas();if(fin&&i>=paradas.length)i=0;mover(false)}
    c.addEventListener('mouseenter',function(){quieto=true});
    c.addEventListener('mouseleave',function(){quieto=false});
    setInterval(function(){if(!quieto&&!document.hidden&&c.clientWidth)ir(i+1)},ESPERA);
    if(window.ResizeObserver)new ResizeObserver(armar).observe(c);else window.addEventListener('resize',armar);
    armar();
  });
})();
