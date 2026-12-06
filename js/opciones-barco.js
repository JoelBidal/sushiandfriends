/* Opciones de barco (eventos.html): al elegir una cantidad de piezas, el botón lo dice
   ("Solicitar barco de 200 piezas"). Tocando de nuevo la elegida, se deselecciona ("Solicitar barco"). */
(function(){
  var ops=[].slice.call(document.querySelectorAll('.ops .op')),btn=document.querySelector('[data-pedir-barco]');
  if(!btn)return;
  function texto(op){if(!op)return 'Solicitar barco';var p=op.dataset.piezas;return p==='+250'?'Solicitar barco de más de 250 piezas':'Solicitar barco de '+p+' piezas'}
  ops.forEach(function(op){op.setAttribute('aria-pressed','false');op.addEventListener('click',function(){
    var ya=op.classList.contains('sel');
    ops.forEach(function(o){o.classList.remove('sel');o.setAttribute('aria-pressed','false')});
    if(!ya){op.classList.add('sel');op.setAttribute('aria-pressed','true')}
    btn.textContent=texto(ya?null:op);
  })});
})();
