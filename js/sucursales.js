/* Modal de sucursales (Hacer pedido / Ver menú).
   Se usa en todas las páginas. Necesita el <dialog id="sucModal"> en el HTML.
   Cualquier elemento con data-modal="pedir" o data-modal="menu" abre el modal.
   La sucursal elegida se guarda y aparece en la nav ("Pedís en ... Cambiar"). */
(function(){
  /* Links de Fudo: completar con los reales. Tienda (menú) por sucursal y, por producto, su link en cada sucursal.
     Si un producto no está en una sucursal, dejarlo vacío ('') y esa fila aparece como "No disponible acá". */
  var TIENDA={fa:'#',itu:'#',gor:'#'};
  var PRODUCTOS={'tabla-16-syf':{fa:'#',itu:'#',gor:'#'},'pancho-sushi':{fa:'#',itu:'#',gor:'#'},'baos':{fa:'#',itu:'#',gor:'#'},'terimaki':{fa:'#',itu:'#',gor:'#'}};
  var NOMBRE={fa:'Francisco Álvarez',itu:'Ituzaingó',gor:'Gorriti'};
  var TEXTOS={
    pedir:{titulo:'<span class="lt">¿Cuál te queda</span><br>más cerca?',cta:'Pedir acá'},
    menu:{titulo:'<span class="lt">¿Qué menú</span><br>querés ver?',cta:'Ver menú'}
  };
  var KEY='sf-sucursal', d=document.getElementById('sucModal'), mode='pedir', prod=null;
  if(!d)return;
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(k){try{localStorage.setItem(KEY,k)}catch(e){} pinta();}
  function real(u){return u&&u!=='#'}
  function url(k){return mode==='pedir'&&prod?(PRODUCTOS[prod]||{})[k]:TIENDA[k]}
  function pinta(){
    var k=get(),c=document.querySelector('.mysuc');
    if(c){c.hidden=!k;if(k)c.querySelector('[data-mysuc]').textContent=NOMBRE[k]}
    d.querySelectorAll('.br').forEach(function(r){var h=r.querySelector('h3'),t=h.querySelector('small');if(t)t.remove();
      if(r.dataset.suc===k){var s=document.createElement('small');s.textContent='Tu sucursal';h.appendChild(s)}})}
  function abrir(){var T=TEXTOS[mode];
    d.querySelector('#sucTitle').innerHTML=T.titulo;d.dataset.mode=mode;
    d.querySelectorAll('.br').forEach(function(r){var u=url(r.dataset.suc),na=prod&&u==='';r.classList.toggle('na',na);r.querySelector('[data-cta]').textContent=na?'No disponible acá':T.cta;r.querySelector('.btn').href=u||'#'});
    pinta();d.showModal()}
  document.querySelectorAll('[data-modal]').forEach(function(b){b.addEventListener('click',function(){
    mode=b.dataset.modal;prod=b.dataset.producto||null;var k=get();
    if(k&&!b.hasAttribute('data-cambiar')&&real(url(k))){location.href=url(k);return}
    abrir()})});
  d.querySelectorAll('.br .btn').forEach(function(a){a.addEventListener('click',function(ev){set(a.closest('.br').dataset.suc);if(!real(a.getAttribute('href'))){ev.preventDefault();d.close()}})});
  document.querySelectorAll('[data-pedir-local]').forEach(function(a){a.href=TIENDA[a.dataset.pedirLocal];a.addEventListener('click',function(ev){set(a.dataset.pedirLocal);if(!real(a.getAttribute('href')))ev.preventDefault()})});
  d.querySelector('.x').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  pinta();
})();
