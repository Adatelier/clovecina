(function(){function init(){if(!document.body.classList.contains('type-product'))return;const resize=[];document.querySelectorAll('.p-short-description,.basic-description').forEach(s=>{[s,...s.querySelectorAll('p,li,a,span,strong,em,small,summary,td,th,label,div')].forEach(n=>{if(n!==s&&![...n.childNodes].some(c=>c.nodeType===3&&c.textContent.trim()))return;if(parseFloat(getComputedStyle(n).fontSize)<18.65)resize.push(n)})});resize.forEach(n=>n.style.setProperty('font-size','14pt','important'));const d=document.querySelector('.description-inner .basic-description'),sel='#product-detail-form .add-to-cart-button';if(!d||!document.querySelector(sel)||d.querySelector('.clv-reading-cart'))return;function make(){const r=document.createElement('p'),b=document.createElement('button');r.className='clv-reading-cart';r.style.cssText='margin:24px 0;text-align:center';b.type='button';b.className='btn btn-conversion';b.style.fontSize='14pt';b.textContent='Pridať do košíka';b.addEventListener('click',()=>{const c=document.querySelector(sel);if(!c)return;if(c.disabled||c.getAttribute('aria-disabled')==='true'){c.scrollIntoView({block:'center'});return}c.click()});r.appendChild(b);return r}const e=[...d.querySelectorAll('button')].filter(b=>b.textContent.trim().toLowerCase()==='pridať do košíka'&&b.getClientRects().length),l=d.lastElementChild,f=l&&e.some(b=>l.contains(b)&&l.textContent.trim()===b.textContent.trim());if(e.length<=(f?1:0)){const p=[...d.children],a=p.length>1?p:[...(p[0]||d).children],m=a[Math.floor(a.length/2)];if(m&&m!==l)m.before(make());else if(l)d.insertBefore(make(),l)}if(!f)d.appendChild(make())}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();
document.addEventListener('DOMContentLoaded',function(){
  if (!document.body.classList.contains('type-product')) return;
  document.querySelectorAll('.basic-description section[id$="-hodnotenia"],.basic-description section:has(>figure>figcaption+blockquote),#ratingsList:has(.vote-wrap)').forEach(function(section){
    var title=section.querySelector('h2,h3');
    if (!title) {title=document.createElement('h2');section.prepend(title);}
    title.textContent='Zažívate pri nej';
  });
});
document.addEventListener('DOMContentLoaded', function () {
  var content = document.querySelector('body.type-product.id-694 #clv-uni1-popis');
  if (!content) return;
  var finalButton = content.closest('.basic-description').querySelector('.clv-reading-cart button');
  if (!finalButton) return;
  var sections = content.querySelectorAll(':scope > section');
  [0, 2, 4, 6, 7, 8].forEach(function (index) {
    var section = sections[index];
    if (!section) return;
    var row = finalButton.parentElement.cloneNode(true);
    row.classList.add('clv-uni1-section-cart');
    row.querySelector('button').addEventListener('click', function () { finalButton.click(); });
    section.after(row);
  });
  if (content.lastElementChild && content.lastElementChild.matches('.custom-add-to-cart')) {
    content.lastElementChild.hidden = true;
  }
}, {once:true});
(function () {
  function setupChristmasMenu() {
    const list = document.querySelector('#navigation .navigation-in > .menu-level-1');
    const gifts = list?.querySelector(':scope > .menu-item-815');
    const products = list?.querySelector(':scope > .menu-item-773');
    if (!gifts || !products) return;
    if (products.nextElementSibling === gifts) list.insertBefore(gifts, products);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupChristmasMenu, {once:true});
  else setupChristmasMenu();
})();
(function () {
  function setup() {
    const body = document.body;
    let wasOpen = false;
    function sync() {
      const open = body.classList.contains('navigation-window-visible');
      if (open && !wasOpen) requestAnimationFrame(function () {
        const arrow = document.querySelector('#navigation .navigation-in > .menu-level-1 > .menu-item-815 > a[aria-expanded="false"] > .submenu-arrow');
        if (body.classList.contains('navigation-window-visible') && arrow?.getBoundingClientRect().width) arrow.click();
      });
      wasOpen = open;
    }
    new MutationObserver(sync).observe(body, {attributes:true, attributeFilter:['class']});
    sync();
  }
  if (document.body) setup();
  else document.addEventListener('DOMContentLoaded', setup, {once:true});
})();
if(location.pathname==='/darceky-pre-nu/')document.addEventListener('DOMContentLoaded',()=>{
 const list=document.querySelector('#products');if(!list)return;
 const order=['78','278','275','46','174','269','216','84','117','281','296','303','165'];
 const cards=Array.from(list.children);
 const id=card=>card.querySelector('[data-micro-product-id]')?.getAttribute('data-micro-product-id');
 if(cards.length===order.length&&order.every(code=>cards.some(card=>id(card)===code)))list.append(...order.map(code=>cards.find(card=>id(card)===code)));
},{once:true});
document.querySelector(".p-main-image.cloud-zoom")?.classList.remove("cloud-zoom");


/* Opt-in product rendering experiment. Preserve actual section heights. */
(function () {
  if (new URLSearchParams(location.search).get('clv-render') !== '1') return;
  if (!CSS.supports('content-visibility', 'auto')) return;
  function init() {
    if (!document.body.classList.contains('type-product')) return;
    const root = document.querySelector('.basic-description #clv-uni1-popis');
    if (!root) return;
    const excluded = 'iframe,video,[data-youtube-src],.swiper-container,.swiper-wrapper,.carousel,form,details,[contenteditable],.sticky';
    const sections = Array.from(root.querySelectorAll(':scope > section')).filter(el =>
      !el.matches(excluded) && !el.querySelector(excluded));
    const selected = sections.filter(el => {
      const r = el.getBoundingClientRect();
      return r.top > innerHeight * 2 && r.height > 100 &&
        Array.from(el.querySelectorAll('img')).every(img => img.complete && img.naturalWidth > 0) &&
        getComputedStyle(el).position === 'static';
    }).map(el => {
      const c = getComputedStyle(el);
      const h = el.getBoundingClientRect().height -
        ['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((sum,k)=>sum+(parseFloat(c[k])||0),0);
      return {el,h:Math.max(0,h),old:el.style.getPropertyValue('contain-intrinsic-size'),priority:el.style.getPropertyPriority('contain-intrinsic-size')};
    });
    for (const {el,h} of selected) {
      el.style.setProperty('contain-intrinsic-size','auto none auto '+h+'px');
      el.style.setProperty('content-visibility','auto');
      el.dataset.clvRenderOptimized='1';
    }
    function reset() {
      for (const {el,old,priority} of selected) {
        el.style.removeProperty('content-visibility');
        if(old) el.style.setProperty('contain-intrinsic-size',old,priority);
        else el.style.removeProperty('contain-intrinsic-size');
        delete el.dataset.clvRenderOptimized;
      }
    }
    window.addEventListener('resize',reset,{once:true});
    window.addEventListener('beforeprint',reset,{once:true});
  }
  function schedule() {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
    else init();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',schedule,{once:true});
  else schedule();
})();
