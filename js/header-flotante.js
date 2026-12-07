/* Header pegado arriba: la nav es sticky (CSS) y se pega 22px por encima de la pantalla,
   así pegada se ven solo 65px. Este script baja el contenido de la nav (logo, links, botón)
   lo mismo que la nav sube por encima del borde (--nav-corrida, de 0 a 22px): siempre queda
   centrado en la parte visible. Se usa en todas las páginas. */
(function(){
  var hdr=document.querySelector('.hdr'),raiz=document.documentElement;
  if(!hdr)return;
  function revisar(){
    var corrida=Math.min(Math.max(-hdr.getBoundingClientRect().top,0),hdr.offsetHeight);
    raiz.style.setProperty('--nav-corrida',corrida+'px');
  }
  window.addEventListener('scroll',revisar,{passive:true});
  window.addEventListener('resize',revisar);
  revisar();
})();
