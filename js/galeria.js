/* Galería "10 años en fotos" (quienes-somos.html): al hacer clic en una foto se abre en grande.
   Regla del sitio: si una foto hace zoom al pasar el mouse, es cliqueable.
   Se pasa de foto con las flechas (en pantalla o del teclado) y se cierra con la X, Escape o clic afuera. */
(function(){
  var g=document.querySelector('[data-galeria]');if(!g)return;
  var figs=[].slice.call(g.querySelectorAll('figure:not(.clon)')),i=0;
  var FL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  var FR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  var d=document.createElement('dialog');d.className='lb-foto';d.setAttribute('aria-label','Foto en grande');
  d.innerHTML='<button class="lb-ant" aria-label="Foto anterior">'+FL+'</button><figure><img alt=""><figcaption class="h"></figcaption></figure>'+
    '<button class="lb-sig" aria-label="Foto siguiente">'+FR+'</button>'+
    '<button class="lb-x" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>';
  document.body.appendChild(d);
  var img=d.querySelector('img'),cap=d.querySelector('figcaption');
  /* Texto del título: los saltos de línea (<br>) cuentan como espacio */
  function texto(el){var c=el.cloneNode(true);c.querySelectorAll('br').forEach(function(b){b.replaceWith(' ')});return c.textContent.replace(/\s+/g,' ').trim()}
  function ver(k){i=(k+figs.length)%figs.length;var f=figs[i],o=f.querySelector('img'),t=f.querySelector('figcaption');
    var nombre=t?texto(t):'';img.src=o.src;img.alt=nombre;cap.innerHTML='';cap.textContent=nombre;
    var n=document.createElement('span');n.className='lb-n';n.textContent=(i+1)+' / '+figs.length;cap.appendChild(n)}
  figs.forEach(function(f,k){f.tabIndex=0;f.setAttribute('role','button');
    f.addEventListener('click',function(){ver(k);d.showModal()});
    f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();ver(k);d.showModal()}})});
  d.querySelector('.lb-ant').addEventListener('click',function(){ver(i-1)});
  d.querySelector('.lb-sig').addEventListener('click',function(){ver(i+1)});
  d.querySelector('.lb-x').addEventListener('click',function(){d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')ver(i-1);if(e.key==='ArrowRight')ver(i+1)});
  /* Clic en el fondo (fuera de la foto y de los botones) cierra */
  d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='FIGURE')d.close()});
})();
