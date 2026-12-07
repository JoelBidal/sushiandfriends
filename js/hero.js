/* Hero de la home (index.html).
   1. Ajusta la frase "Rompimos el molde..." para que ocupe exacto el ancho de las fotos:
      la R arranca en el borde de la primera y el rojo de "entre friends" termina en el de la última.
   2. Al bajar, efecto de profundidad sutil: el nigiri se aleja (se achica un poco y se apaga apenas)
      y pasa por detrás del logo Sushi & Friends, que queda quieto. El nigiri escala hacia el centro
      del logo (transform-origin en css/global.css) y nunca tapa el banner ni la nav.
   3. Las 5 fotos aparecen recién cuando se empieza a bajar. */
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

  /* Profundidad. Cámara a distancia P; el logo está en z = 0. El nigiri arranca adelante (z = Z_NIGIRI)
     y retrocede FONDO px: cuando su z pasa a ser negativo queda detrás del logo (.atras).
     Escala aparente = (P - Z_NIGIRI) / (P - z), así en reposo es 1. Al final del recorrido queda en ~0,86. */
  var P=1000,Z_NIGIRI=60,FONDO=160,RECORRIDO=240;
  var actual=0,destino=0,cuadro=0;
  function mover(){
    actual+=(destino-actual)*.14;
    if(Math.abs(destino-actual)<.0005)actual=destino;
    var zN=Z_NIGIRI-FONDO*actual;
    nigiri.style.transform='scale('+((P-Z_NIGIRI)/(P-zN))+')';
    nigiri.style.opacity=1-.18*actual;
    nigiri.classList.toggle('atras',zN<0);
    cuadro=actual!==destino?requestAnimationFrame(mover):0;
  }
  function alBajar(){
    if(window.scrollY>UMBRAL)mostrarFotos();
    if(!nigiri||quieto)return;
    destino=Math.min(window.scrollY/RECORRIDO,1);if(!cuadro)cuadro=requestAnimationFrame(mover);
  }
  window.addEventListener('scroll',alBajar,{passive:true});
  alBajar();
})();
