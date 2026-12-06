/* Ajuste óptico de títulos (.h): cada letra trae un espacio en blanco a su izquierda,
   más grande cuanto más grande es la letra. Este script corre cada título alineado a la izquierda
   para que el trazo de su primera letra caiga justo en el margen, alineado con el texto y las fotos.
   Se usa en todas las páginas. */
(function(){
  var ctx=document.createElement('canvas').getContext('2d');
  function primerTexto(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.textContent.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});return w.nextNode()}
  function ajustar(){
    document.querySelectorAll('.h').forEach(function(h){
      h.style.marginLeft='';
      if(getComputedStyle(h).textAlign==='center')return;
      var n=primerTexto(h);if(!n)return;
      var cs=getComputedStyle(n.parentElement),letra=n.textContent.trim()[0];
      if(cs.textTransform==='uppercase')letra=letra.toUpperCase();
      ctx.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
      var blanco=-ctx.measureText(letra).actualBoundingBoxLeft;
      if(blanco>0)h.style.marginLeft=(-blanco)+'px';
    });
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ajustar);else window.addEventListener('load',ajustar);
})();
