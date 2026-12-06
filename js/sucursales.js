/* Modal de sucursales (Hacer pedido / Ver menú) + estado "abierto ahora".
   Se usa en todas las páginas. Necesita el <dialog id="sucModal"> en el HTML.
   Cualquier elemento con data-modal="pedir" o data-modal="menu" abre el modal. */
(function(){
  /* Links de Fudo: completar con los reales. Tienda (menú) por sucursal y, por producto, su link en cada sucursal.
     Si un producto no está en una sucursal, dejarlo vacío ('') y esa fila aparece como "No disponible acá". */
  var TIENDA={fa:'#',itu:'#',gor:'#'};
  var PRODUCTOS={'hot-friends':{fa:'#',itu:'#',gor:'#'},'pancho-salmon':{fa:'#',itu:'#',gor:'#'},'16-salmon':{fa:'#',itu:'#',gor:'#'},'ebi-furai':{fa:'#',itu:'#',gor:'#'}};
  var NOMBRE={fa:'Francisco Álvarez',itu:'Ituzaingó',gor:'Gorriti'};
  /* Horarios: [día (0 dom ... 6 sáb), desde, hasta] */
  var HORARIOS=[];for(var dd=0;dd<7;dd++){HORARIOS.push([dd,'18:00','23:00']); if(dd>=3&&dd<=5)HORARIOS.push([dd,'11:30','14:30']);}
  var KEY='sf-sucursal', d=document.getElementById('sucModal'), mode='pedir', prod=null;
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(k){try{localStorage.setItem(KEY,k)}catch(e){} pinta();}
  function real(u){return u&&u!=='#'}
  function url(k){return mode==='pedir'&&prod?(PRODUCTOS[prod]||{})[k]:TIENDA[k]}
  function ahora(){var p=new Intl.DateTimeFormat('es-AR',{timeZone:'America/Argentina/Buenos_Aires',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});
    var dias=['dom','lun','mar','mié','jue','vie','sáb'];return {d:dias.indexOf(o.weekday.replace('.','').toLowerCase()),m:+o.hour*60+ +o.minute}}
  function min(t){var a=t.split(':');return +a[0]*60+ +a[1]}
  function estado(){var n=ahora(),dias=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
    for(var i=0;i<HORARIOS.length;i++){var h=HORARIOS[i];if(h[0]===n.d&&n.m>=min(h[1])&&n.m<min(h[2]))return {on:true,t:'Abierto ahora · cierra '+h[2]}}
    for(var k=0;k<8;k++){var dia=(n.d+k)%7,c=HORARIOS.filter(function(h){return h[0]===dia&&(k>0||min(h[1])>n.m)}).sort(function(a,b){return min(a[1])-min(b[1])});
      if(c.length)return {on:false,t:'Cerrado · abre '+(k===0?'hoy':k===1?'mañana':'el '+dias[dia])+' a las '+c[0][1]}}}
  function pinta(){var e=estado();document.querySelectorAll('[data-open]').forEach(function(x){x.textContent=e.t;x.classList.toggle('on',e.on)});
    var k=get(),c=document.querySelector('.mysuc');if(c){c.hidden=!k;if(k)c.querySelector('[data-mysuc]').textContent=NOMBRE[k]}
    d.querySelectorAll('.br').forEach(function(r){var h=r.querySelector('h3');var t=h.querySelector('small');if(t)t.remove();if(r.dataset.suc===k){var s=document.createElement('small');s.textContent='Tu sucursal';h.appendChild(s)}})}
  function abrir(){var T=mode==='menu'?['Nuestro menú','<span class="lt">¿De qué sucursal</span><br>querés ver el menú?','Ver menú']:['Hacer pedido','<span class="lt">¿En qué sucursal</span><br>pedís?','Pedir acá'];
    d.querySelector('[data-lbl]').textContent=T[0];d.querySelector('#sucTitle').innerHTML=T[1];d.dataset.mode=mode;
    d.querySelectorAll('.br').forEach(function(r){var u=url(r.dataset.suc),na=prod&&u==='';r.classList.toggle('na',na);r.querySelector('[data-cta]').textContent=na?'No disponible acá':T[2];r.querySelector('.btn').href=u||'#'});
    pinta();d.showModal()}
  document.querySelectorAll('[data-modal]').forEach(function(b){b.addEventListener('click',function(){
    mode=b.dataset.modal;prod=b.dataset.producto||null;var k=get();
    if(k&&!b.hasAttribute('data-cambiar')&&real(url(k))){location.href=url(k);return}
    abrir()})});
  d.querySelectorAll('.br .btn').forEach(function(a){a.addEventListener('click',function(ev){set(a.closest('.br').dataset.suc);if(!real(a.getAttribute('href'))){ev.preventDefault();d.close()}})});
  document.querySelectorAll('[data-pedir-local]').forEach(function(a){a.href=TIENDA[a.dataset.pedirLocal];a.addEventListener('click',function(ev){set(a.dataset.pedirLocal);if(!real(a.getAttribute('href')))ev.preventDefault()})});
  d.querySelector('.x').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  pinta();setInterval(pinta,60000);
})();
