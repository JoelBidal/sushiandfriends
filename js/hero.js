/* Hero de la home (index.html).
   1. Ajusta la frase "Rompimos el molde..." para que ocupe exacto el ancho de las fotos:
      la R arranca en el borde de la primera y el rojo de "entre friends" termina en el de la última.
   2. Al bajar, el nigiri se agranda y se va para arriba pasando por delante de todo (también del header)
      y deja ver el logo.
   3. Las 5 fotos aparecen recién cuando se empieza a bajar y se descubre el logo. */
(function(){
  var band=document.querySelector('.hero-band'),strip=document.querySelector('.strip'),nigiri=document.querySelector('.art.nigiri');
  var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Espacio en blanco que la letra R trae a su izquierda (se descuenta para que la letra toque el borde) */
  function margenR(cs){var c=document.createElement('canvas').getContext('2d');c.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;return -c.measureText('R').actualBoundingBoxLeft}
  function ajustarFrase(){
    if(!band||!strip)return;
    var txt=band.firstElementChild,ancho=strip.getBoundingClientRect().width;
    band.style.fontSize='';txt.style.marginLeft='';
    for(var i=0;i<3;i++){var cs=getComputedStyle(band),fs=parseFloat(cs.fontSize),w=txt.getBoundingClientRect().width;
      band.style.fontSize=(fs*(ancho+margenR(cs))/w)+'px'}
    txt.style.marginLeft=(-margenR(getComputedStyle(band)))+'px';
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ajustarFrase);else window.addEventListener('load',ajustarFrase);

  /* Fotos: esperan escondidas hasta que se empieza a bajar */
  var UMBRAL=60;
  function mostrarFotos(){if(strip&&strip.classList.contains('espera')){strip.classList.remove('espera');strip.classList.add('ver')}}
  if(strip&&!quieto&&window.scrollY<UMBRAL)strip.classList.add('espera');

  var actual=0,destino=0,cuadro=0;
  function mover(){
    actual+=(destino-actual)*.09;
    if(Math.abs(destino-actual)<.0005)actual=destino;
    nigiri.style.transform='translate3d(0,'+(-actual*720)+'px,0) scale('+(1+actual*.9)+') rotate('+(-actual*8)+'deg)';
    nigiri.classList.toggle('vuela',actual>.003);
    cuadro=actual!==destino?requestAnimationFrame(mover):0;
  }
  function alBajar(){
    if(window.scrollY>UMBRAL)mostrarFotos();
    if(!nigiri||quieto)return;
    destino=Math.min(window.scrollY/820,1.3);if(!cuadro)cuadro=requestAnimationFrame(mover);
  }
  window.addEventListener('scroll',alBajar,{passive:true});
  alBajar();
})();
