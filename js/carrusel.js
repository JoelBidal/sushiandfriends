/* Carruseles de fotos (.car) de eventos.html. */
document.querySelectorAll('.car').forEach(function(c){var t=c.querySelector('.trk'),d=[].slice.call(c.querySelectorAll('.dots i'));
function step(){return t.querySelector('figure').offsetWidth+12}
c.querySelector('[data-next]').onclick=function(){t.scrollBy({left:step(),behavior:'smooth'})};
c.querySelector('[data-prev]').onclick=function(){t.scrollBy({left:-step(),behavior:'smooth'})};
t.addEventListener('scroll',function(){var i=Math.round(t.scrollLeft/step());d.forEach(function(x,k){x.classList.toggle('on',k===i)})},{passive:true});});
