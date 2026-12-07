/* Links a una sección de la misma página (index.html#menu estando en la home, eventos.html#barcos
   estando en eventos): en vez de recargar, bajan con scroll suave hasta la sección.
   Hace falta porque con URLs limpias (/ y /eventos) el navegador trata "index.html#menu" como otra página.
   Se usa en todas las páginas. */
(function(){
  /* "/", "/index.html" y "/index" son la misma página; "/eventos" y "/eventos.html" también */
  function pagina(p){return p.replace(/index(\.html)?$/,'').replace(/\.html$/,'')}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href*="#"]');
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
    var u=new URL(a.href,location.href);
    if(u.origin!==location.origin||pagina(u.pathname)!==pagina(location.pathname)||u.hash.length<2)return;
    var destino=document.getElementById(decodeURIComponent(u.hash.slice(1)));
    if(!destino)return;
    e.preventDefault();
    destino.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    if(location.hash!==u.hash)history.pushState(null,'',u.hash);
  });
})();
