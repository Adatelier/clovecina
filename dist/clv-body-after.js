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



/* Universal product description rendering: conservative, reversible containment. */
(function () {
  if (new URLSearchParams(location.search).get('clv-render') === '0') return;
  if (!window.CSS || !CSS.supports('content-visibility','auto') ||
      !CSS.supports('contain-intrinsic-size','auto none auto 100px')) return;
  const excluded = [
    'iframe','video','audio','embed','object','canvas','script','style',
    '[data-youtube-src]','.jt-youtube','[class*="youtube" i]',
    '[id*="video" i]','[id*="videa" i]','[class*="video" i]',
    '.swiper','.swiper-container','.swiper-wrapper','[class*="carousel" i]',
    '[class*="slider" i]','[class*="slick" i]','form','button','input',
    'select','textarea','details','[contenteditable]','[role="button"]',
    '[role="dialog"]','[aria-live]','[tabindex]','.custom-add-to-cart',
    '.clv-reading-cart','.rate-wrapper','.sticky','[class*="sticky" i]'
  ].join(',');
  const changed = new Map();
  let stopped = false;
  function reset() {
    stopped = true;
    for (const [el, props] of changed) {
      for (const [name,value,priority] of props) {
        if (value) el.style.setProperty(name,value,priority);
        else el.style.removeProperty(name);
      }
      delete el.dataset.clvRenderOptimized;
    }
    changed.clear();
  }
  function init() {
    if (stopped || !document.body.classList.contains('type-product')) return;
    if (matchMedia('print').matches || location.hash) return;
    const desc = document.querySelector('.basic-description');
    if (!desc || !desc.getClientRects().length) return;
    const candidates = [];
    for (const el of desc.children) {
      if (el.matches('div[id^="clv-"]') &&
          Array.from(el.children).some(c=>c.matches('section,.book-split'))) {
        candidates.push(...Array.from(el.children).filter(c=>c.matches('section,.book-split')));
      } else if (el.matches('section,p,ul,ol,figure')) candidates.push(el);
    }
    const selected = [];
    for (const el of candidates) {
      if (el.matches(excluded) || el.querySelector(excluded)) continue;
      if (el.contains(document.activeElement)) continue;
      if (el.style.contentVisibility || el.style.containIntrinsicSize) continue;
      if (!Array.from(el.querySelectorAll('img')).every(img=>img.complete && img.naturalWidth>0)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight*2 || rect.height < 180 || rect.width < 1) continue;
      const css = getComputedStyle(el);
      if (css.position !== 'static' || !['block','flow-root','flex','grid'].includes(css.display) ||
          css.contentVisibility !== 'visible' || css.contain !== 'none' ||
          css.transform !== 'none' || css.writingMode !== 'horizontal-tb') continue;
      // Preserve margins and avoid changing margin collapse or clipping in plain paragraphs.
      // Only contain blocks that already establish a formatting context or have nonzero
      // top/bottom padding/borders; other blocks remain untouched.
      const px = key=>parseFloat(css[key])||0;
      if (css.display==='block' && css.overflowX==='visible' && css.overflowY==='visible' &&
          (!(px('paddingTop')+px('borderTopWidth')) || !(px('paddingBottom')+px('borderBottomWidth')))) continue;
      const h=rect.height-['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((sum,k)=>sum+px(k),0);
      if (h<=0) continue;
      selected.push({el,h});
    }
    // Batch layout reads before writes; never mutate the product gallery or DOM order.
    for (const {el,h} of selected) {
      const props=['contain-intrinsic-size','content-visibility'].map(name=>[name,el.style.getPropertyValue(name),el.style.getPropertyPriority(name)]);
      changed.set(el,props);
      el.style.setProperty('contain-intrinsic-size','auto none auto '+h+'px');
      el.style.setProperty('content-visibility','auto');
      el.dataset.clvRenderOptimized='1';
    }
    if (!changed.size) return;
    // Restore if containment changes total document layout significantly.
    const after=desc.getBoundingClientRect().height;
    if (Math.abs(after-beforeHeight)>2) reset();
  }
  let beforeHeight=0;
  function run(){
    if(stopped)return;
    const desc=document.querySelector('.basic-description');
    if(!desc)return;
    beforeHeight=desc.getBoundingClientRect().height;
    init();
  }
  function schedule(){
    if(!document.body.classList.contains('type-product'))return;
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    else run();
  }
  // Width changes invalidate measured sizes; mobile address-bar height changes do not.
  let width=innerWidth;
  window.addEventListener('resize',()=>{if(innerWidth!==width)reset()},{passive:true});
  window.addEventListener('beforeprint',reset,{once:true});
  window.addEventListener('hashchange',reset,{once:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});
  else schedule();
})();

(function () {
  function initUni2IconPagination() {
    document.querySelectorAll('#clv-uni2-popis > section > .edition-tiles:has(> .edition-tile:first-child img:is([src*="prinasa-pravdu.webp"], [src*="mceclip1-2.webp"]))')
      .forEach(addPagination);
  }

  function addPagination(track) {
    const cards = Array.from(track.children);
    const pagination = document.createElement('div');
    pagination.className = 'clv-uni2-icon-pagination';
    pagination.setAttribute('role', 'group');
    pagination.setAttribute('aria-label', 'Posúvanie kariet');
    track.after(pagination);

    let positions = [];
    let active = -1;
    let frame = 0;
    function goTo(index) {
      if (positions[index] === undefined) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: positions[index], behavior: reducedMotion ? 'instant' : 'smooth' });
    }

    function arrow(label, symbol, direction) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clv-uni2-icon-arrow';
      button.setAttribute('aria-label', label);
      button.textContent = symbol;
      button.addEventListener('click', () => goTo(active + direction));
      pagination.append(button);
      return button;
    }

    const previous = arrow('Predchádzajúce karty', '‹', -1);
    const dots = cards.map((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clv-uni2-icon-dot';
      button.setAttribute('aria-label', `Zobraziť skupinu kariet ${index + 1}`);
      button.addEventListener('click', () => goTo(index));
      pagination.append(button);
      return button;
    });
    const next = arrow('Ďalšie karty', '›', 1);

    function syncActive() {
      frame = 0;
      const nearest = positions.reduce((best, position, index) =>
        Math.abs(position - track.scrollLeft) < Math.abs(positions[best] - track.scrollLeft) ? index : best, 0);
      previous.disabled = nearest === 0;
      next.disabled = nearest >= positions.length - 1;
      if (nearest === active) return;
      dots[active]?.removeAttribute('aria-current');
      dots[nearest].setAttribute('aria-current', 'true');
      active = nearest;
    }

    function measure() {
      const max = track.scrollWidth - track.clientWidth;
      const start = cards[0].offsetLeft;
      const stops = cards.map(card => Math.min(max, card.offsetLeft - start));
      positions = stops.filter((stop, index) => !index || stop - stops[index - 1] > 1);
      const visible = positions.length > 1;
      previous.hidden = !visible;
      next.hidden = !visible;
      dots.forEach((dot, index) => { dot.hidden = !visible || index >= positions.length; });
      syncActive();
    }

    track.addEventListener('scroll', () => {
      if (!frame) frame = requestAnimationFrame(syncActive);
    }, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    measure();
    window.addEventListener('load', measure, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUni2IconPagination, { once: true });
  } else {
    initUni2IconPagination();
  }
})();
