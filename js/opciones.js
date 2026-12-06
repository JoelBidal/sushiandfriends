/* Selector de versiones de diseño (TEMPORAL, para revisar opciones antes de decidir).
   Un elemento con data-variantes="A:ticket,B:etiqueta,C:recibo" recibe arriba una botonera
   "Versión A B C" que le cambia la clase (var-ticket, var-etiqueta...). Si el elemento tiene
   hijos [data-version="A"], muestra solo el de la versión elegida.
   La elección se recuerda en el navegador. Cuando se elija una versión, borrar este script,
   la botonera (.vsel) y dejar fija la clase elegida. */
(function(){
  document.querySelectorAll('[data-variantes]').forEach(function(el,n){
    var vs=el.dataset.variantes.split(',').map(function(x){var p=x.split(':');return {letra:p[0],clase:p[1]}});
    var key='sf-version-'+(el.id||el.dataset.nombre||n),bar=document.createElement('div'),btns=[];
    bar.className='vsel'+(el.tagName==='SECTION'||el.classList.contains('wrap')?' fuera':'');bar.innerHTML='<span>Versión</span>';
    function elegir(i){vs.forEach(function(v,k){if(v.clase)el.classList.toggle('var-'+v.clase,k===i);btns[k].classList.toggle('on',k===i)});
      el.querySelectorAll(':scope>[data-version]').forEach(function(h){h.hidden=h.dataset.version!==vs[i].letra});
      try{localStorage.setItem(key,i)}catch(e){}}
    vs.forEach(function(v,k){var b=document.createElement('button');b.type='button';b.textContent=v.letra;b.addEventListener('click',function(){elegir(k)});bar.appendChild(b);btns.push(b)});
    el.parentNode.insertBefore(bar,el);
    var guardada=0;try{guardada=+localStorage.getItem(key)||0}catch(e){}
    elegir(guardada<vs.length?guardada:0);
  });
})();
