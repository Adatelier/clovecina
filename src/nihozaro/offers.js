// NIHOZARO only. Product pairings are scoped to this test shop's four games.
(() => {
  'use strict';
  if (location.hostname !== '833310.myshoptet.com') return;
  const parents = '/nihozaro-rodzice-i-dzieci/';
  const recommendations = new Map([
    ['/nihozaro-uniwersalna-2/', ['Oszczędź i spraw radość wszystkim, na których Ci zależy', [62, 65]]],
    [parents, ['Rodzice wybierają też', [53, 65]]],
    ['/nihozaro-nastolatek/', ['Poznaj lepiej swoje dziecko', [62]]]
  ]);
  let catalogue;
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = 'clv-offer-' + cls;
    if (label) node.textContent = label;
    return node;
  };
  function parseProduct(card){
    const text = sel => card.querySelector(sel)?.textContent.trim().replace(/\s+/g,' ') || '';
    const name = text('a.name'), link = card.querySelector('a.name')?.getAttribute('href');
    const price = text('.price-final'), old = text('.price-standard');
    const picture = card.querySelector('.image img');
    const photo = (picture?.getAttribute('data-src') || picture?.getAttribute('src') || '').trim();
    if (!name || !link || !price.endsWith('PLN') || !photo.startsWith('https://cdn.myshoptet.com/usr/833310.myshoptet.com/user/shop/')) return;
    const url = new URL(link,location.origin);
    if (url.origin !== location.origin) return;
    const priceId = Number(card.querySelector('form input[name="priceId"]')?.value);
    const enabled = !!card.querySelector('form .add-to-cart-button:not(:disabled):not([aria-disabled="true"])');
    return {name, photo, href:url.pathname, price, old:old.endsWith('PLN') ? old : '',
      discount:text('.price-save').replace(/[()]/g,''), stock:text('.availability'),
      priceId:enabled && Number.isSafeInteger(priceId) && priceId > 0 ? priceId : 0};
  }
  async function livePrices(){
    // Inert template: no scripts, embedded shop widgets or images execute while parsing.
    const response = await fetch('/gry-karciane/',{mode:'same-origin',redirect:'error',priority:'low'});
    if (!response.ok) throw Error('catalogue');
    const template = document.createElement('template');
    template.innerHTML = await response.text();
    const available = new Map();
    for(const card of template.content.querySelectorAll('#products .product .p[data-micro-product-id]')){
      const id = Number(card.dataset.microProductId);
      if (![53,62,65].includes(id)) continue;
      const product = parseProduct(card);
      if(product) available.set(id,product);
    }
    return available;
  }
  function line(product) {
    const item = el('li','item'), link = el('a','link'), img = el('img','image');
    link.href = product.href;
    img.alt = ''; img.width = 90; img.height = 68; img.decoding = 'async'; img.loading = 'lazy'; img.src = product.photo;
    const info = el('span','info'), prices = el('span','prices');
    info.append(el('span','name',product.name));
    if(product.stock) info.append(el('span','availability',product.stock));
    if(product.old && product.old !== product.price) {
      if(product.discount) prices.append(el('span','saving',product.discount));
      prices.append(el('s','previous',product.old));
    }
    prices.append(el('strong','current',product.price));
    info.append(prices); link.append(img,info); item.append(link);
    if(product.priceId && typeof window.shoptet?.cartShared?.addToCart === 'function'){
      const add = el('button','add','+');
      add.type = 'button'; add.title = 'Dodaj do koszyka';
      add.setAttribute('aria-label',add.title+' — '+product.name);
      add.addEventListener('click',()=>window.shoptet.cartShared.addToCart({priceId:product.priceId,amount:1}));
      item.append(add);
    }
    return item;
  }
  function update(){
    const detail = document.querySelector('.p-detail-inner #product-detail-form');
    const table = document.querySelector('.cart-inner > .cart-table');
    if(!detail && !table) return;
    const inCart = new Set(table ? [...table.querySelectorAll('a.main-link')].map(a=>a.pathname) : []);
    const anchor = table || detail;
    const previous = anchor.nextElementSibling?.classList.contains('clv-offer-panel') ? anchor.nextElementSibling : null;
    const offer = table ? (inCart.has(parents) ? ['Inni rodzice kupili też', [53,65]] : null) : recommendations.get(location.pathname);
    if (!offer || document.querySelector('.up-product-wrapper, .up-type-cart, .up-cart-wrapper')) {previous?.remove(); return}
    const key = [location.pathname,...inCart].join('|');
    if(previous?.dataset.items === key) return;
    previous?.remove();
    const [title, ids] = offer;
    const panel = el('section','panel'), heading = el('h2','heading',title), list = el('ul','list');
    panel.dataset.items = key; panel.setAttribute('aria-labelledby','clv-offer-title'); heading.id = 'clv-offer-title';
    panel.hidden = true;
    anchor.after(panel);
    catalogue ||= livePrices();
    catalogue.then(available=>{
      if(!panel.isConnected) return;
      const found = ids.map(id=>available.get(id)).filter(p=>p && !inCart.has(p.href));
      if(!found.length){panel.remove();return}
      list.append(...found.map(line));
      panel.append(heading,list); panel.hidden = false;
    }).catch(()=>{catalogue=undefined;panel.remove()});
  }
  function init(){
    if(document.querySelector('.cart-wrapper')){
      document.addEventListener('ShoptetDOMCartContentLoaded',update);
      document.addEventListener('ShoptetCartUpdated',update);
    }
    update();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
