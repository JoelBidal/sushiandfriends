/* Línea de tiempo "Nuestra historia" de quienes-somos.html. */
(function(){var t=document.querySelector('.tl');function step(){return t.querySelector('.st').offsetWidth+28}
document.querySelector('.hist [data-next]').onclick=function(){t.scrollBy({left:step(),behavior:'smooth'})};
document.querySelector('.hist [data-prev]').onclick=function(){t.scrollBy({left:-step(),behavior:'smooth'})};})();
