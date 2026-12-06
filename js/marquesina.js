/* Marquesinas (.marq): al pasar el mouse por encima, aceleran de a poco
   para ver más rápido más marcas o lugares; al salir, vuelven a su velocidad. */
(function(){
  var RAPIDO=4,DURACION=500;
  document.querySelectorAll('.marq').forEach(function(m){
    var anims=[],actual=1,cuadro=0;
    function tomar(){anims=[];m.querySelectorAll('.mq-in').forEach(function(el){anims=anims.concat(el.getAnimations())})}
    function ir(meta){
      if(!anims.length)tomar();
      var desde=actual,t0=performance.now();cancelAnimationFrame(cuadro);
      (function paso(t){var k=Math.min((t-t0)/DURACION,1),e=1-Math.pow(1-k,3);actual=desde+(meta-desde)*e;
        anims.forEach(function(a){a.playbackRate=actual});if(k<1)cuadro=requestAnimationFrame(paso)})(t0);
    }
    m.addEventListener('mouseenter',function(){ir(RAPIDO)});
    m.addEventListener('mouseleave',function(){ir(1)});
  });
})();
