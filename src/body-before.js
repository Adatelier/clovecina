document.addEventListener('DOMContentLoaded',function(){
  if (!document.body.classList.contains('type-product')) return;
  document.querySelectorAll('.basic-description section[id$="-hodnotenia"],.basic-description section:has(>figure>figcaption+blockquote)').forEach(function(section){
    var heading=section.querySelector(':scope > h2,:scope > h3');
    if (heading) heading.textContent='Zažívate pri nej';
  });
});
window.addEventListener('click',e=>{let a=e.target.closest('.menu-item-815>a');if(!a)return;e.preventDefault();e.stopImmediatePropagation();if(!e.target.closest('.submenu-arrow')){location.assign(a.href);return}a.setAttribute('aria-expanded',a.parentNode.classList.toggle('g'))},true);
