/* quienes-somos.html, "Cómo llegamos hasta acá" (.hs): la foto queda fija a la izquierda
   y los hitos pasan a la derecha. El hito que cruza la línea del 40% de la pantalla se resalta (.on)
   y muestra su foto (las fotos van en el mismo orden que los hitos). */
(function(){
  document.querySelectorAll('.hs').forEach(function(hs){
    var fotos=[].slice.call(hs.querySelectorAll('.hs-fotos>*')),pasos=[].slice.call(hs.querySelectorAll('.hs-paso'));
    function activar(k){
      pasos.forEach(function(p,i){p.classList.toggle('on',i===k)});
      fotos.forEach(function(f,i){f.classList.toggle('on',i===k)});
    }
    activar(0);
    if(!window.IntersectionObserver)return;
    /* Franja angosta al 40% de la pantalla: el hito que la cruza es el activo. Más arriba que el centro,
       así el último hito se activa con tiempo, mientras la foto todavía está fija */
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting)activar(pasos.indexOf(e.target))});
    },{rootMargin:'-40% 0px -59% 0px'});
    pasos.forEach(function(p){io.observe(p)});
  });
})();
