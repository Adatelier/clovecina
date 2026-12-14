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
    for (const panel of document.querySelectorAll('.in-kosik .summary > .col-md-8')) {
      panel.classList.add('clv-cart-panel');
      const coupon = panel.querySelector('.coupon-input');
      const input = coupon?.querySelector('#discountCouponCode');
      if (!input || coupon.querySelector('.clv-coupon-info')) continue;
      const info = document.createElement('div');
      info.className = 'clv-coupon-info';
      info.innerHTML = '<label for="discountCouponCode">Máte zľavový kupón?</label><p id="clv-coupon-help">Ak máte zľavový kód, vložte ho sem pred dokončením objednávky. Zľava sa uplatní okamžite v košíku.</p>';
      coupon.prepend(info);
      const ids = new Set((input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
      ids.add('clv-coupon-help');
      input.setAttribute('aria-describedby', [...ids].join(' '));
      const submit = coupon.querySelector('[data-testid="buttonSubmitDiscountCoupon"]');
      if (submit) submit.textContent = 'Uplatniť';
    }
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

      .in-kosik .summary .clv-cart-panel{--pad:clamp(16px,2vw,26px);text-align:left}
      .in-kosik .summary .clv-cart-panel>.coupon-input,.in-kosik .summary .clv-cart-panel>.delivery-time,.in-kosik .summary .clv-cart-panel>.box:has(.extra.delivery){
        box-sizing:border-box;float:none;width:100%;margin:0;padding:var(--pad);
        background:#fffefa;border:1px solid #e6dece;border-radius:14px;color:#1a1937}
      .in-kosik .summary .clv-cart-panel>.coupon-input:has(#discountCouponCode){display:block;background:#faf3e2;margin-bottom:12px}
      .in-kosik .summary .clv-cart-panel .clv-coupon-info~.toggle-coupon-input-button{display:none!important}
      .in-kosik .summary .clv-cart-panel .clv-coupon-info label{display:block;color:#1a1937;font:normal 22px/1.2 GTSuperText-Bold,Georgia,serif;margin:0;cursor:text}
      .in-kosik .summary .clv-cart-panel .clv-coupon-info p{max-width:60ch;margin:7px 0 15px;color:#514b45;font:normal 15px/1.5 GTSuperText-Regular,Georgia,serif}
      .in-kosik .summary .clv-cart-panel .coupon-input .discount-coupon{display:block!important;float:none;width:100%;padding:0;margin:0}
      .in-kosik .summary .clv-cart-panel .discount-coupon form.input-group{display:flex;gap:8px;width:100%;max-width:520px;flex-wrap:wrap}
      .in-kosik .summary .clv-cart-panel .discount-coupon #discountCouponCode{flex:1 1 190px;width:auto;min-width:0;height:46px;border:1px solid #ded2ba;border-radius:12px!important;font-size:16px;padding:0 14px}
      .in-kosik .summary .clv-cart-panel .discount-coupon form button.btn{flex:0 0 auto;justify-content:center;align-items:center;width:auto;height:46px;margin:0;padding:0 22px;border:0;border-radius:12px!important;background:#fbdf52;color:#1a1937;font:normal 16px/1 GTSuperText-Bold,Georgia,serif;text-transform:none;text-indent:0}
      .in-kosik .summary .clv-cart-panel .discount-coupon form button.btn::before,.in-kosik .summary .clv-cart-panel .discount-coupon form button.btn::after{display:none!important}
      .in-kosik .summary .clv-cart-panel .discount-coupon form button.btn:hover{background:#f4d038}
      .in-kosik .summary .clv-cart-panel .discount-coupon :is(input,button):focus-visible{outline:2px solid #1a1937;outline-offset:2px}
      .in-kosik .summary .clv-cart-panel>.delivery-time,.in-kosik .summary .clv-cart-panel>.box:has(.extra.delivery){display:block;padding:15px var(--pad)}
      .in-kosik .summary .clv-cart-panel>.delivery-time:has(+.box .extra.delivery){border-radius:14px 14px 0 0;border-bottom:0;padding-bottom:0}
      .in-kosik .summary .clv-cart-panel>.delivery-time+.box:has(.extra.delivery){border-radius:0 0 14px 14px;border-top:0;padding-top:12px}
      .in-kosik .summary .clv-cart-panel>.delivery-time+.box .extra.delivery{border-top:1px solid #e6dece;padding-top:12px}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift),.in-kosik .summary .clv-cart-panel .delivery-time .clv-cart-date{display:flex;align-items:center;gap:10px;padding:0;margin:0;color:#41702a;font:normal 16px/1.45 GTSuperText-Medium,Georgia,serif}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift){align-items:flex-start;color:#000;font-family:GTSuperText-Regular,Georgia,serif;text-align:left;width:100%;box-sizing:border-box}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift)>span{display:block;flex:1 1 0;min-width:0;color:inherit}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift) strong{font-family:GTSuperText-Medium,Georgia,serif;font-weight:normal;color:inherit!important}
      .in-kosik .summary .clv-cart-panel .extra.delivery+.extra.gift{margin-top:16px}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift) .price-range{display:block;position:relative;box-sizing:border-box;float:none;width:100%;max-width:none;height:10px;margin:9px 0 0;padding:0;border:0;border-radius:10px;background:#ebe6dc;overflow:hidden}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift) .price-range>div{height:100%;background:#fbdf52;border-radius:inherit}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift) .price-range::before,.in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift) .price-range::after{content:none!important;display:none!important}
      .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift)::before,.in-kosik .summary .clv-cart-panel .delivery-time .clv-cart-date::before{content:"";flex:0 0 21px;width:21px;height:21px;margin:0;position:static;background:center/contain no-repeat url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000000%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M2%205h12v12H8m-4%200H2V5m12%204h4l4%205v3h-2m-4%200h-2M8%2017a2%202%200%201%201-4%200%202%202%200%201%201%204%200m12%200a2%202%200%201%201-4%200%202%202%200%201%201%204%200%22%2F%3E%3C%2Fsvg%3E")}
      .in-kosik .summary .clv-cart-panel .extra.gift::before{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%208h18v4H3zM5%2012v9h14v-9M12%208v13M12%208C5%208%204%203%208%203c2%200%203%202%204%205Zm0%200c7%200%208-5%204-5-2%200-3%202-4%205Z%22%2F%3E%3C%2Fsvg%3E")}
      .in-kosik .summary .clv-cart-panel .delivery-time .clv-cart-date::before{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2341702a%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%205h16v16H4zM8%203v4m8-4v4M4%2010h16M8%2015l3%203%205-5%22%2F%3E%3C%2Fsvg%3E")}
      @media(max-width:540px){
        .in-kosik .summary .clv-cart-panel .discount-coupon form button.btn,.in-kosik .summary .clv-cart-panel .discount-coupon #discountCouponCode{flex-basis:100%;width:100%}
        .in-kosik .summary .clv-cart-panel .extra:is(.delivery,.gift),.in-kosik .summary .clv-cart-panel .delivery-time .clv-cart-date{font-size:15px}
      }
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
