/* quienes-somos.html, "10 años en fotos" (.fmarq): las fotos giran de borde a borde.
   Duplica las fotos al final (.clon) para que el giro sea infinito y sin salto: la cinta se mueve
   exactamente la mitad de su ancho (animación marq de css/global.css) y vuelve a empezar.
   Las copias abren en grande la foto original (js/galeria.js). */
(function(){
  var g=document.querySelector('.fmarq');if(!g)return;
  [].slice.call(g.querySelectorAll('figure')).forEach(function(f){
    var k=f.cloneNode(true);k.classList.add('clon');k.setAttribute('aria-hidden','true');k.querySelector('img').alt='';k.removeAttribute('tabindex');k.removeAttribute('role');
    k.addEventListener('click',function(){f.click()});
    g.appendChild(k);
  });
})();
