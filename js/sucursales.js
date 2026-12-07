/* Modal de sucursales (Hacer pedido / Ver menú).
   Se usa en todas las páginas. Necesita el <dialog id="sucModal"> en el HTML.
   Cualquier elemento con data-modal="pedir" o data-modal="menu" abre el modal.
   Cada sucursal tiene su link a Fudo fijo en el HTML (se abre en otra pestaña);
   el script solo cambia el título y el texto de los botones según desde dónde se abrió. */
(function(){
  var TEXTOS={
    pedir:{titulo:'<span class="lt">¿Cuál te queda</span><br>más cerca?',cta:'Pedir acá'},
    menu:{titulo:'<span class="lt">¿Qué menú</span><br>querés ver?',cta:'Ver menú'}
  };
  var d=document.getElementById('sucModal');
  if(!d)return;
  function abrir(modo){var T=TEXTOS[modo]||TEXTOS.pedir;
    d.querySelector('#sucTitle').innerHTML=T.titulo;d.dataset.mode=modo;
    d.querySelectorAll('[data-cta]').forEach(function(s){s.textContent=T.cta});
    d.showModal()}
  document.querySelectorAll('[data-modal]').forEach(function(b){b.addEventListener('click',function(){abrir(b.dataset.modal)})});
  /* Al elegir una sucursal se abre su tienda en otra pestaña y el modal se cierra */
  d.querySelectorAll('.br .btn').forEach(function(a){a.addEventListener('click',function(){d.close()})});
  d.querySelector('.x').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
})();
