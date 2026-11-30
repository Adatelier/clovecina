(()=>{const f=window.fetch;window.fetch=function(...a){const p=f.apply(this,a);let u;try{u=new URL(a[0] instanceof Request?a[0].url:a[0],location.href)}catch(e){return p}if(u.origin!=='https://upsell.tezkavaha.cz'||u.pathname!=='/eshop/products')return p;return p.then(r=>{if(!r.ok)return r;const j=r.json;r.json=async function(){const d=await j.call(this);if(typeof d?.crosssells?.layout==='string')d.crosssells.layout=d.crosssells.layout.replace(/(<img\b[^>]*?\bsrc="https:\/\/cdn-api\.myshoptet\.com\/[^"]+)"/gi,(m,s)=>s.replace(/&amp;x=\d+/g,'&amp;x=240').replace(/&amp;y=\d+/g,'&amp;y=180').replace(/&amp;q=\d+/g,'&amp;q=85')+'"');return d};return r})}})();

/* Optimize only deferred product-card images, before Shoptet assigns src. */
(function () {
  'use strict';
  const selector = '.product img[data-src], .product img[data-micro-image]';
  const attrs = ['data-src', 'data-micro-image'];
  function optimize(img) {
    if (!img.hasAttribute('data-src') && !img.hasAttribute('data-micro-image')) return;
    if (!img.matches(selector) || img.closest('.p-image, .p-thumbnails, .jt-youtube, .advanced-order')) return;
    if (img.closest('picture') || img.getAttribute('srcset') || img.getAttribute('data-srcset')) return;
    const src = (img.getAttribute('src') || '').trim();
    if (src && !/^data:image\//i.test(src)) return;
    if (img.currentSrc && !/^data:image\//i.test(img.currentSrc)) return;
    for (const attr of attrs) {
      const raw = img.getAttribute(attr);
      if (!raw) continue;
      let url;
      try { url = new URL(raw, location.href); } catch (_) { continue; }
      if (url.origin !== 'https://cdn.myshoptet.com' ||
          !/^\/usr\/www\.clovecinahra\.sk\/user\/shop\/detail\//.test(url.pathname) ||
          url.searchParams.get('x') !== '423' || url.searchParams.get('y') !== '318' ||
          url.searchParams.get('q') !== '100') continue;
      // Preserve the original query encoding, order and signature.
      img.setAttribute(attr, raw.replace(/([?&]q=)100(?=&|#|$)/, (_, prefix) => prefix + '80'));
    }
  }
  function scan(node) {
    if (node.nodeType !== 1) return;
    if (node.matches(selector)) optimize(node);
    node.querySelectorAll(selector).forEach(optimize);
  }
  const observer = new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'attributes') {
        if (r.target instanceof HTMLImageElement) optimize(r.target);
      } else {
        for (const node of r.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.tagName === 'IMG') {
            optimize(node);
          } else if (node.childElementCount) {
            scan(node);
          }
        }
      }
    }
  });
  observer.observe(document.documentElement, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: attrs
  });
  scan(document.documentElement);
})();
