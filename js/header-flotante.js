/* Header flotante: cuando la nav sale de la pantalla, queda fija arriba
   (con el botón "Hacer pedido" siempre visible). Se usa en todas las páginas. */
(function(){
  var hold=document.querySelector('.nav-hold'),raiz=document.documentElement;
  if(!hold)return;
  function revisar(){raiz.classList.toggle('nav-fija',hold.getBoundingClientRect().bottom<0)}
  window.addEventListener('scroll',revisar,{passive:true});
  revisar();
})();
