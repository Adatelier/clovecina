/* Človečina – shipping on Slovak product pages and checkout */
(() => {
  'use strict';
  const clock = new Intl.DateTimeFormat('sk-SK', {
    timeZone:'Europe/Bratislava', year:'numeric', month:'numeric', day:'numeric',
    hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  });
  const calendar = new Intl.DateTimeFormat('sk-SK', {
    timeZone:'UTC', weekday:'long', day:'numeric', month:'numeric'
  });

  function arrival(now, earliest) {
    const p = Object.fromEntries(clock.formatToParts(now).map(x => [x.type, Number(x.value)]));
    const date = new Date(Date.UTC(p.year, p.month-1, p.day));
    const weekday = () => date.getUTCDay() % 6 !== 0;
    let left = weekday() && p.hour < 13 ? 1 : 2;
    let days = 0;
    while (left) {
      date.setUTCDate(date.getUTCDate()+1);
      days++;
      if (weekday()) left--;
    }
    if (earliest && earliest > date) {
      days += (earliest - date) / 86400000;
      date.setTime(earliest);
      while (!weekday()) {
        date.setUTCDate(date.getUTCDate()+1);
        days++;
      }
    }
    const prefix = days === 1 ? 'Zajtra · ' : days === 2 ? 'Pozajtra · ' : '';
    return prefix + calendar.format(date);
  }

  function renderCart() {
    const selector = '.in-kosik .summary .delivery-time[data-testid="deliveryTime"]';
    for (const row of document.querySelectorAll(selector)) {
      const source = row.querySelector('strong');
      const original = source?.textContent.trim() || '';
      const match = original.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
      let caption = row.querySelector('.clv-cart-caption');
      let label = row.querySelector('.clv-cart-date');
      if (!match) {
        label?.remove();
        row.classList.remove('clv-cart-dated');
        continue;
      }
      const earliest = new Date(Date.UTC(+match[3], +match[2]-1, +match[1]));
      const value = 'Doručenie: ' + arrival(new Date(), earliest);
      if (!caption) {
        const text = [...row.childNodes].find(n => n.nodeType === 3 && /Doručenie možné do/i.test(n.textContent));
        if (!text) continue;
        caption = document.createElement('span');
        caption.className = 'clv-cart-caption';
        text.replaceWith(caption);
        caption.append(text);
      }
      if (!label) {
        label = document.createElement('span');
        label.className = 'clv-cart-date';
        row.append(label);
      }
      if (label.textContent !== value) label.textContent = value;
      row.classList.add('clv-cart-dated');
    }
  }

  function checkout(cart = false) {
    const style = document.createElement('style');
    style.id = 'clv-shipping-style';
    style.textContent = cart ? `
      .in-kosik .summary .clv-cart-dated > .clv-cart-caption,
      .in-kosik .summary .clv-cart-dated > strong{display:none!important}
      .in-kosik .summary .clv-cart-date{display:inline-block;color:#41702a;font:normal 16px/1.45 GTSuperText-Medium,Georgia,serif}
    ` : '#order-shipping-methods .payment-info .clv-checkout-date{display:block;margin:3px 0 0;color:#41702a;font:normal 14px/1.35 GTSuperText-Regular,Georgia,serif;white-space:normal;pointer-events:none}';
    document.head.append(style);
    function renderDates() {
      if (cart) return renderCart();
      const group = document.getElementById('order-shipping-methods');
      if (!group) return;
      const date = arrival(new Date());
      for (const info of group.querySelectorAll('label .payment-info')) {
        const id = info.closest('label').htmlFor;
        let note = info.querySelector('.clv-checkout-date');
        // Only the verified Slovak shipping methods share this schedule.
        const pickup = id === 'shippingId-4';
        if (!pickup && id !== 'shippingId-27' && id !== 'shippingId-6') {
          note?.remove();
          continue;
        }
        const value = pickup ? 'Kedykoľvek po dohode' : 'Doručenie: ' + date;
        if (!note) {
          note = document.createElement('span');
          note.className = 'clv-checkout-date';
          const branch = info.querySelector('.sublabel');
          if (branch) branch.before(note);
          else info.append(note);
        }
        if (note.textContent !== value) note.textContent = value;
      }
    }
    let pending = false;
    function schedule() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; renderDates(); });
    }
    new MutationObserver(schedule).observe(document.body, {
      childList:true, subtree:true, characterData:cart, attributes:true, attributeFilter:['for']
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });
    window.addEventListener('pageshow', schedule);
    setInterval(schedule, 10000);
    renderDates();
  }

  // The theme's .overall-wrapper clips horizontal overflow and traps CSS sticky.
  // Offset just the gallery, keeping its normal space and the site overflow intact.
  function followGallery(root) {
    const gallery = root.querySelector(':scope > .p-image-wrapper');
    const data = root.querySelector(':scope > .p-data-wrapper');
    if (!gallery || !data || !window.matchMedia) return;
    const wide = window.matchMedia('screen and (min-width: 768px)');
    const header = document.getElementById('header');
    let pending = false;
    function update() {
      pending = false;
      if (!wide.matches) {
        gallery.style.removeProperty('--clv-gallery-offset');
        return;
      }
      const frame = root.getBoundingClientRect();
      const image = gallery.getBoundingClientRect();
      const details = data.getBoundingClientRect();
      const columns = image.right <= details.left + 1 || details.right <= image.left + 1;
      const limit = Math.min(frame.bottom, details.bottom) - frame.top - image.height;
      let offset = 0;
      if (columns && image.width && image.height && limit > 0) {
        // Reserve stable space for the returning header. Tall galleries scroll
        // normally until their thumbnails have entered the viewport.
        const top = Math.min((header?.offsetHeight || 0) + 18, window.innerHeight - image.height - 16);
        offset = Math.max(0, Math.min(top - frame.top, limit));
      }
      const value = offset + 'px';
      if (gallery.style.getPropertyValue('--clv-gallery-offset') !== value)
        gallery.style.setProperty('--clv-gallery-offset', value);
    }
    function schedule() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    window.addEventListener('load', schedule);
    if (window.ResizeObserver) {
      const resize = new ResizeObserver(schedule);
      [root, gallery, data, header].forEach(node => { if (node) resize.observe(node); });
    }
    update();
  }

  function init() {
    if (document.body.matches('.ordering-process.in-krok-1, .ordering-process.in-kosik') && /^sk/i.test(document.documentElement.lang)
        && !document.getElementById('clv-shipping-style')) return checkout(document.body.classList.contains('in-kosik'));
    if (!document.body.matches('.type-product') || !/^sk/i.test(document.documentElement.lang)
        || document.getElementById('clv-shipping-style')) return;
    const root = document.querySelector('.p-detail-inner');
    if (!root) return;
    const style = document.createElement('style');
    style.id = 'clv-shipping-style';
    style.textContent = `
      @media screen and (min-width:768px){
        .type-product .p-detail-inner > .p-image-wrapper{
          position:relative;align-self:flex-start;top:var(--clv-gallery-offset,0px)
        }
      }
      .type-product .p-detail-inner .p-to-cart-block .add-to-cart__buttons-wrapper > button.btn.express-checkout-button{border-radius:12px!important}
      .p-detail-inner table.clv-shipping-active .shipping-options-row,
      .p-detail-inner table.clv-shipping-active .delivery-time-row{display:none!important}
      /* Keep the native telephone link and the shipping panel as siblings. */
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping),
      .p-detail-inner .clv-shipping{
        box-sizing:border-box;width:100%;min-width:0;margin:18px 0 0;
        border:1px solid #e6dece;border-radius:14px;background:#fffefa;
        color:#282219;line-height:1.35;text-align:left
      }
      .p-detail-inner a.clv-product-contact:has(+ .clv-shipping){
        display:flex;align-items:center;gap:14px;padding:14px 20px;
        border-radius:14px 14px 0 0;background:#faf3e2;text-decoration:none;
        font:normal 19px/1.3 GTSuperText-Medium,Georgia,serif
      }
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping) img{
        width:46px;height:46px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #fff
      }
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping) span{
        display:flex;flex:1;align-items:center;justify-content:space-between;
        flex-wrap:wrap;gap:5px 12px;min-width:0
      }
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping) b{
        display:inline-flex;align-items:center;gap:7px;white-space:nowrap;
        border:1px solid #ded2ba;background:#fffefa;border-radius:24px;
        padding:8px 14px;font:normal 16px/1.25 GTSuperText-Medium,Georgia,serif;
        text-decoration:none;color:#282219
      }
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping):hover b{background:#ffedab;border-color:#e5cc74}
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping):focus-visible{outline:2px solid #855033;outline-offset:2px}
      .p-detail-inner .clv-shipping{padding:16px 20px 4px;font-size:15px}
      .p-detail-inner .clv-product-contact:has(+ .clv-shipping) + .clv-shipping{
        margin-top:0;border-top:0;border-radius:0 0 14px 14px
      }
      .clv-shipping-title{font:normal 19px/1.3 GTSuperText-Medium,Georgia,serif;margin-bottom:10px}
      .clv-shipping-item{display:grid;grid-template-columns:46px minmax(0,1fr) auto;align-items:center;gap:14px;padding:12px 0;border-top:1px solid #ebe5da}
      .clv-shipping-item img{width:40px;height:32px;object-fit:contain}
      .clv-shipping-icon{display:grid;place-items:center;color:#79533f}
      .clv-shipping-name,.clv-shipping-price{font-family:GTSuperText-Medium,Georgia,serif;overflow-wrap:anywhere}
      .clv-shipping-note{font-size:13px;color:#625b56}
      .clv-shipping-date{color:#41702a;font-size:14px;margin-top:3px}
      .clv-shipping-date a{color:inherit;text-decoration:underline;white-space:nowrap}
      .clv-shipping-price{white-space:nowrap;font-size:15px}
      @media(max-width:540px){
        .p-detail-inner a.clv-product-contact:has(+ .clv-shipping){padding:12px 14px;gap:12px;font-size:18px}
        .p-detail-inner .clv-product-contact:has(+ .clv-shipping) span{flex-direction:column;align-items:flex-start;gap:3px}
        .p-detail-inner .clv-product-contact:has(+ .clv-shipping) b{font-size:15px;padding:0;border:0;background:none;text-decoration:underline;text-underline-offset:3px}
        .p-detail-inner .clv-shipping{padding:14px 14px 2px}
        .clv-shipping-title{font-size:18px}
        .clv-shipping-item{grid-template-columns:34px minmax(0,1fr) auto;gap:3px 9px;align-items:start}
        .clv-shipping-icon{grid-row:1/4;align-self:center}
        .clv-shipping-item img{width:34px}
        .clv-shipping-info{display:contents}
        .clv-shipping-name{grid-column:2;grid-row:1}
        .clv-shipping-note,.clv-shipping-date{grid-column:2/-1;margin:0}
        .clv-shipping-price{grid-row:1;grid-column:3;font-size:14px}
      }
    `;
    document.head.append(style);
    followGallery(root);
    function el(tag, name, value) {
      const node = document.createElement(tag);
      node.className = 'clv-shipping-'+name;
      if (value) node.textContent = value;
      return node;
    }
    const box = el('section','box');
    box.className = 'clv-shipping';
    box.setAttribute('aria-label','Možnosti doručenia');
    function updateTime() {
      const value = arrival(new Date());
      box.querySelectorAll('[data-arrival]').forEach(n => {
        if (n.textContent !== value) n.textContent = value;
      });
    }
    function render(html) {
      const doc = new DOMParser().parseFromString(html,'text/html');
      const rows = [...doc.querySelectorAll('.shipping-options-popup .shipping-row')];
      if (!rows.length) throw Error('Empty shipping options');
      const items = rows.map(row => {
        const name = row.querySelector('.shipping-billing-name')?.textContent.trim();
        const price = row.querySelector('.payment-shipping-price')?.textContent.trim();
        if (!name || !price) throw Error('Missing shipping data');
        const pickup = /osobn[ýy]\s+(odber|vyzdvihnutie)/i.test(name);
        const item = el('div','item');
        const icon = el('div','icon');
        icon.setAttribute('aria-hidden','true');
        const src = row.querySelector('.payment-logo img')?.getAttribute('src');
        if (src && new URL(src,location.href).protocol === 'https:') {
          const image = new Image();
          image.alt = '';
          image.src = new URL(src,location.href).href;
          icon.append(image);
        } else if (pickup) {
          icon.innerHTML = '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
        }
        const info = el('div','info');
        const threshold = name.match(/\s*\((od\s+[^()]+zadarmo)\)$/i);
        info.append(el('div','name',threshold ? name.slice(0,threshold.index) : name));
        if (threshold) info.append(el('div','note',threshold[1].toLowerCase().replace(/(\d)€/,'$1 €')));
        const date = el('div','date');
        if (pickup) {
          date.textContent = 'Kedykoľvek po dohode';
          const tip = row.querySelector('.question-tooltip');
          const phone = (tip?.getAttribute('data-original-title') || tip?.title || '').match(/\+421(?:\s*\d){9}/);
          if (phone) {
            const link = el('a','phone',phone[0]);
            link.href = 'tel:'+phone[0].replace(/\s/g,'');
            date.append(' · ',link);
          }
        } else date.dataset.arrival = '';
        info.append(date);
        item.append(icon,info,el('div','price',price));
        return item;
      });
      box.replaceChildren(el('div','title','Možnosti doručenia'),...items);
      updateTime();
    }

    // clv-all.js keeps the contact link immediately after the purchase block.
    function position() {
      const purchase = root.querySelector('.p-to-cart-block');
      if (!purchase) return false;
      const next = purchase.nextElementSibling;
      const anchor = next?.matches('.clv-product-contact') ? next : purchase;
      if (anchor.nextElementSibling !== box) anchor.after(box);
      return true;
    }
    let active, url, controller, timer;
    function reset() {
      controller?.abort();
      active?.classList.remove('clv-shipping-active');
      box.remove();
    }
    async function refresh(force = false) {
      const link = root.querySelector('table.detail-parameters a.shipping-options[href]');
      const table = link?.closest('table');
      const href = link?.href;
      const stock = table?.querySelector('.availability-label')?.textContent.trim();
      const unavailable = stock && /vypredan|nedostupn|predobjednáv|na objednáv|nie je skladom|neskladom/i.test(stock);
      if (unavailable) {
        if (active) reset();
        active = url = undefined;
        return;
      }
      if (!force && table === active && href === url) {
        if (table?.classList.contains('clv-shipping-active') && !position()) reset();
        return;
      }
      reset();
      active = table;
      url = href;
      if (!table || link.origin !== location.origin || !link.getAttribute('href') || href.includes('#')) return;
      const request = controller = new AbortController();
      const timeout = setTimeout(() => request.abort(),8000);
      try {
        const response = await fetch(href,{
          credentials:'same-origin', cache:'no-store', signal:request.signal,
          headers:{'X-Requested-With':'XMLHttpRequest'}
        });
        if (!response.ok) return;
        const html = await response.text();
        if (request.signal.aborted || !root.contains(link) || link.href !== href) return;
        render(html);
        if (!position()) return;
        table.classList.add('clv-shipping-active');
      } catch {
        if (controller === request) reset();
      } finally { clearTimeout(timeout); }
    }
    function reload() {
      clearTimeout(timer);
      timer = setTimeout(() => refresh(true),250);
    }
    new MutationObserver(() => refresh()).observe(root,{
      subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['href']
    });
    ['ShoptetCartUpdated','ShoptetCartAddCartItem','ShoptetCartDeleteCartItem','ShoptetVariantAvailable','ShoptetVariantUnavailable'].forEach(event => document.addEventListener(event,reload));
    window.addEventListener('pageshow',e => { if (e.persisted) reload(); });
    document.addEventListener('visibilitychange',() => { if (!document.hidden) updateTime(); });
    setInterval(updateTime,10000);
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
