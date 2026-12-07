/* Hero de la home (index.html).
   1. Ajusta la frase "Rompimos el molde..." para que ocupe exacto el ancho de las fotos:
      la R arranca en el borde de la primera y el rojo de "entre friends" termina en el de la última.
   2. Al bajar, efecto de profundidad sutil: el nigiri se aleja (se achica un poco y se apaga apenas)
      y pasa por detrás del logo Sushi & Friends con un fundido gradual, sin salto. El logo queda quieto.
      El nigiri escala hacia el centro del logo (transform-origin en css/global.css) y nunca tapa el banner ni la nav.
   3. Las 5 fotos aparecen recién cuando se empieza a bajar. */
(function(){
  var band=document.querySelector('.hero-band'),strip=document.querySelector('.strip'),nigiri=document.querySelector('.art.nigiri:not(.tras)');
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
     y retrocede FONDO px. Escala aparente = (P - Z_NIGIRI) / (P - z): en reposo 1, al final ~0,86.
     Paso por detrás del logo: hay dos copias del nigiri (adelante y .tras, detrás del logo).
     La de adelante se desvanece entre CRUCE[0] y CRUCE[1] del recorrido, así las letras van
     apareciendo por encima del nigiri de a poco. La de atrás espera a que termine la entrada
     (que solo anima la de adelante) para no verse desfasada. */
  var P=1000,Z_NIGIRI=60,FONDO=160,RECORRIDO=240,CRUCE=[.18,.62];
  var tras=document.querySelector('.art.nigiri.tras'),entro=false;
  var actual=0,destino=0,cuadro=0;
  function suave(a,b,x){x=Math.min(Math.max((x-a)/(b-a),0),1);return x*x*(3-2*x)}
  function mover(){
    actual+=(destino-actual)*.14;
    if(Math.abs(destino-actual)<.0005)actual=destino;
    var escala='scale('+((P-Z_NIGIRI)/(P-(Z_NIGIRI-FONDO*actual)))+')';
    nigiri.style.transform=escala;
    nigiri.style.opacity=entro?1-suave(CRUCE[0],CRUCE[1],actual):1;
    if(tras){tras.style.transform=escala;tras.style.opacity=entro?(1-.15*actual)*suave(0,CRUCE[0],actual):0}
    cuadro=actual!==destino?requestAnimationFrame(mover):0;
  }
  /* Fin de la entrada del nigiri (o enseguida, si no hay animación) */
  function listo(){if(entro)return;entro=true;if(!cuadro)cuadro=requestAnimationFrame(mover)}
  if(nigiri){nigiri.addEventListener('animationend',listo);if(getComputedStyle(nigiri).animationName==='none')listo()}
  function alBajar(){
    if(window.scrollY>UMBRAL)mostrarFotos();
    if(!nigiri||quieto)return;
    destino=Math.min(window.scrollY/RECORRIDO,1);if(!cuadro)cuadro=requestAnimationFrame(mover);
  }
  window.addEventListener('scroll',alBajar,{passive:true});
  alBajar();
})();
