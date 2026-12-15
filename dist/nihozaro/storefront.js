(() => {
  'use strict';
  if(location.hostname!=='833310.myshoptet.com')return;
  const cdn='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@d5a6958da1a38aca3c819d9ed600b4b8c660105d/dist/nihozaro/media/';
  const img=n=>cdn+'home-'+String(n).padStart(2,'0')+'.webp';
  const $=(query,root=document)=>root.querySelector(query);
  function html(markup){const t=document.createElement('template');t.innerHTML=markup.trim();return t.content.firstElementChild}
  const about='/nasza-historia/', shop='/gry-karciane/', blog='/blog/';
  const gamesTitle='<span>Nasze gry wnoszą więcej</span> <span class="txt-blue clv-changing"><span>uwagi</span><span>zaufania</span><span>bliskości</span><span>otwartości</span></span>';
  const contact='<img class="nvxt-contact-photo" src="https://cdn.myshoptet.com/usr/www.clovecinahra.sk/user/documents/upload/adatelier/kontakt.webp" alt="" width="46" height="46" decoding="async"><span class="nvxt-contact-text"><span class="nvxt-contact-label">Chętnie doradzimy</span><span class="nvxt-contact-phone">+421 907 617 851</span></span>';
  function header(){
    const top=$('#header .header-top-wrapper'),btm=$('#header .header-bottom'),buttons=$('#header .navigation-buttons'),menu=$('#navigation .menu-level-1'),search=$('#header .search'),login=$('.top-nav-button-login'),cart=$('#header .cart-count');
    if(!top||!btm||!menu||!buttons||top.querySelector('.navigation-block'))return;
    const link=(href,title,cls='')=>html('<li role="none" class="'+cls+'"><a role="menuitem" href="'+href+'"><b>'+title+'</b></a></li>');
    const products=$('a[href="/gry-karciane/"] b',menu);
    if(products)products.textContent='Produkty';
    $('.nav-manufacturers',menu)?.remove();
    const terms=$('.menu-item-39',menu);if(terms)terms.remove();
    const gift=$('.menu-item-716',menu)||link('/swieta-i-prezenty/','Święta i prezenty');
    gift.classList.add('clv-present');
    menu.prepend(gift);
    const more=[link('/opinie-o-sklepie/','Opinie','clv-ratings'),link(blog,'Blog','clv-blog')];
    const right=html('<nav class="visible navigation-right clv-navigation-right" aria-label="Opinie i blog"><div class="navigation-in menu"><ul class="menu-level-1" role="menubar"></ul></div></nav>');
    const help=html('<a id="nvxt-header-contact" class="nvxt-contact-box" href="tel:+421907617851">'+contact+'</a>');
    const left=html('<div class="navigation-block"></div>');
    const drawer=menu.parentElement;
    const tools=html('<div class="navigation-in-group clv-menu-tools"></div>');
    const register=$('.top-nav-button-register[href="/rejestracja/"]');
    const origin=register?.parentElement;
    if(register){
      register.setAttribute('aria-label','Rejestracja');
      const label=html('<span class="sr-only"></span>');
      label.textContent=register.textContent;
      register.replaceChildren(label);
    }
    if(login)login.setAttribute('aria-label','Zaloguj się');
    const screen=matchMedia('(min-width: 768px)');
    if(cart&&!cart.closest('.click-cart')){const group=html('<div class="click-cart"></div>');cart.before(group);group.append(cart)}
    function arrange(){
      if(screen.matches){
        tools.remove();
        if(register)origin.append(register);
        help.id='nvxt-header-contact';
        top.prepend(left);left.append(btm);
        if(login)buttons.prepend(login);
        if(search){buttons.prepend(search);const input=$('input[type="search"],input[type="text"]',search);if(input)input.placeholder='Szukaj'}
        more.forEach(el=>el.classList.add('splitted'));
        $('ul',right).append(...more);buttons.prepend(help,right)
      }else{
        top.parentElement.after(btm);left.remove();
        drawer.prepend(tools);
        if(login)tools.append(login);
        if(register)buttons.prepend(register);
        more.forEach(el=>el.classList.remove('splitted'));
        if(search)tools.append(search);
        menu.append(...more);right.remove();
        help.id='nvxt-mobile-contact';
        menu.after(help);
      }
    }
    arrange();screen.addEventListener('change',arrange);
  }
  function home(){
    const slide=$('.banners-row #carousel'),column=slide?.closest('.col-sm-8');
    if(!column||$('.carousel-content',column))return;
    const block=html('<div class="carousel-block"></div>');
    column.before(block);block.append(column);
    const left=html('<div class="tabs-content carousel-content carousel"><div class="carousel-left-panel"><picture class="carousel-hero-picture"><source media="(min-width: 768px)" srcset="'+img(0)+'"><img class="carousel-image" fetchpriority="high" src="'+img(0)+'" width="1000" height="912" alt="Nihozaro Uniwersalna 2"></picture><span class="extended-banner-texts"><span class="extended-banner-title">Gry karciane do rozmów</span><span class="extended-banner-text"><strong>Dajmy sobie więcej<br></strong>uwagi, szczerości i bliskości</span><a href="'+shop+'"><span class="extended-banner-link">Poznaj nasze gry</span></a></span></div><div class="carousel-right-panel"></div></div>');
    column.prepend(left);
    $('.carousel-left-panel',left).prepend(html('<span class="carousel-image carousel-image-label clv-hero-label"><b>Nr 1</b>Najlepiej sprzedająca się<br>gra do rozmów na Słowacji</span>'));
    // Keep the native Shoptet links, image loading, order and carousel controls.
    for (const link of slide.querySelectorAll('.carousel-inner .item > a')) {
      link.classList.add('clv-slide');
      if(link.pathname==='/swieta-i-prezenty/'&&!$('.clv-xmas',link)){
        link.append(html('<span class="clv-xmas">Rozmawiajmy w ŚWIĘTA<br>Prezenty dla każdego</span>'));
      }
    }
    const logos=$('.next-to-carousel-banners .clv-publications .swiper-wrapper');
    if(logos && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      const originals=Array.from(logos.children);
      for (let i=0;i<2;i++) for(const logo of originals){
        const copy=logo.cloneNode(true);
        copy.setAttribute('aria-hidden','true');
        logos.append(copy);
      }
    }
    const group=$('.homepage-products-heading-2');
    if(group)group.innerHTML=gamesTitle;
    const heading=$('.welcome-wrapper>h1,.welcome-wrapper>.h1,.welcome-wrapper>h2,.welcome-wrapper .welcome>.h1');
    if(heading&&heading.innerText.trim()==='Gry karciane do rozmów')heading.classList.add('sr-only');
    const products=$('.in-index .products-wrapper');
    if(products&&!$('.btn-link-fill',products))products.append(html('<div class="text-center txt-c margin-top-2"><a class="btn-link-fill" href="'+shop+'">Poznaj wszystkie produkty</a></div>'));
  }
  // Keep the discount and its rounding identical to Shoptet, including after filtering.
  function productLabels(){
    for (const product of document.querySelectorAll('.product .p')) {
      const image=$('a.image',product);
      if(!image)continue;
      const amount=$('.prices .price-save',product)?.textContent.replace(/[()]/g,'').trim();
      const old=$('.prices .price-standard',product);
      let flag=$('.clv-pl-discount',image);
      if (!old||!amount||!/^[-–−]?\s*\d+(?:[,.]\d+)?\s*%$/.test(amount)){
        if(flag){flag.remove();product.closest('.product').classList.remove('has-discount')}
        continue;
      }
      if(!flag){
        if($('.flag-discount',image))continue;
        const group=$('.flags-extra',image)||html('<div class="flags flags-extra"></div>');
        flag=html('<span class="flag flag-discount clv-pl-discount"><strong></strong></span>');
        group.append(flag);
        if(!group.parentElement)image.append(group);
        product.closest('.product').classList.add('has-discount');
      }
      const value=$('strong',flag);
      if(value.textContent!==amount){
        value.textContent=amount;
        flag.setAttribute('aria-label','Rabat '+amount);
      }
    }
  }
  function initStrips(){
    if(!$('#clv-pytania,#clv-opinie-graczy,.clv-gift-benefits,.clv-partner-page .swiper-container'))return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const mobile=matchMedia('(max-width:767px)');
    const panels=new Map();
    const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
      entries.forEach(entry=>panels.get(entry.target)?.visible(entry.isIntersecting));
    },{threshold:0.15}) : null;
    function connect(strip,kind,label,prev,next){
      if(!strip || panels.has(strip))return;
      const cards=[...($('.swiper-wrapper',strip)||strip).children];
      if(cards.length<2)return;
      const questions=kind==='questions',partners=kind==='logos',photos=kind==='photos';
      const controls=html('<div class="clv-slider-actions" role="group" aria-label="'+label+'"></div>');
      strip.after(controls);
      let timer,visible=false,paused=false,hover=false;
      const step=()=>cards[1].offsetLeft-cards[0].offsetLeft;
      function move(index){
        const x=step()*index, end=strip.scrollWidth-strip.clientWidth;
        strip.scrollTo({left:x<0?end:strip.scrollLeft>=end-1&&x>end+1?0:Math.min(x,end),behavior:reduced.matches?'instant':'smooth'});
      }
      function shift(dir){
        if(photos){
          const end=strip.scrollWidth-strip.clientWidth;
          const pos=cards.map(el=>Math.min(end,el.offsetLeft-cards[0].offsetLeft));
          const left=dir>0 ? pos.find(x=>x>strip.scrollLeft+2)??0 : pos.reverse().find(x=>x<strip.scrollLeft-2)??end;
          strip.scrollTo({left,behavior:reduced.matches?'instant':'smooth'});
        }else{
          const w=step();if(w>0)move(Math.round(strip.scrollLeft/w)+dir)
        }
      }
      const pause=html('<button type="button" class="clv-slider-pause" aria-label="Wstrzymaj przewijanie">Ⅱ</button>');
      function schedule(){
        clearTimeout(timer);
        if(visible&&!hover&&!paused&&!document.hidden&&!reduced.matches&&(!questions||mobile.matches)&&strip.scrollWidth>strip.clientWidth+1){
          timer=setTimeout(()=>{shift(1);schedule()},partners?5000:4000)
        }
      }
      function stop(value){
        paused=value;pause.setAttribute('aria-label',paused?'Wznów przewijanie':'Wstrzymaj przewijanie');
        pause.textContent=paused?'▶':'Ⅱ';schedule()
      }
      if(questions){
        cards.forEach((card,i)=>{
          const button=html('<button type="button" class="clv-question-dot" aria-label="Pytanie '+(i+1)+'" aria-current="'+(i===0)+'"></button>');
          button.addEventListener('click',()=>{stop(true);move(i)});controls.append(button);
        });
        const dots=[...controls.children];
        let current=0;
        strip.addEventListener('scroll',()=>{
          const i=Math.round(strip.scrollLeft/Math.max(1,strip.clientWidth));
          if(current!==i&&dots[i]){dots[current].setAttribute('aria-current','false');dots[i].setAttribute('aria-current','true');current=i}
        },{passive:true});
      }else{
        for(const [delta,title,icon] of [[-1,prev,'‹'],[1,next,'›']]){
          const btn=html('<button type="button" aria-label="'+title+'">'+icon+'</button>');
          btn.addEventListener('click',()=>{stop(true);shift(delta)});controls.append(btn)
        }
      }
      if(observer)controls.append(pause);
      pause.addEventListener('click',()=>stop(!paused));
      for(const event of ['pointerdown','keydown','focusin'])strip.addEventListener(event,()=>stop(true),{passive:true});
      strip.addEventListener('mouseenter',()=>{hover=true;schedule()});
      strip.addEventListener('mouseleave',()=>{hover=false;schedule()});
      panels.set(strip,{visible(active){visible=active;schedule()},schedule});
      observer?.observe(strip);
    }
    const sync=()=>panels.forEach(panel=>panel.schedule());
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener('change',sync);mobile.addEventListener('change',sync);
    connect($('#clv-pytania .card-style'),'questions','Wybierz pytanie');
    connect($('#clv-opinie-graczy .clv-opinions'),'reviews','Przewijaj opinie','Poprzednia opinia','Następna opinia');
    connect($('.clv-partner-page .js-slider-image-gallery'),'photos','Zdjęcia z restauracji','Poprzednie zdjęcie','Następne zdjęcie');
    connect($('.clv-partner-page :is(.js-slider-brands,.js-slider-magazine-gastro)'),'logos','Partnerzy','Poprzedni partner','Następny partner');
    function categoryStrip(){
      for(const [node,ctrl] of panels)if(!node.isConnected){
        ctrl.visible(false);observer?.unobserve(node);panels.delete(node)
      }
      connect($('.clv-gift-benefits'),'facts','Dlaczego Nihozaro?','Poprzedni powód','Następny powód');
    }
    if($('.clv-gift-benefits')){
      categoryStrip();
      for(const ev of ['ShoptetDOMContentLoaded','ShoptetDOMPageContentLoaded'])document.addEventListener(ev,categoryStrip)
    }
  }
  function benefits(){
    for(const banner of document.querySelectorAll('.benefitBanner')){
      const data=[['14 lat','budujemy bliskość',about],['Rozmowy,','które was zachwycą',shop],['Ponad','1 700 pytań','/#clv-pytania'],['100 000+','miłośników Nihozaro','/opinie-o-sklepie/']];
      for(const row of [...banner.querySelectorAll('.benefitBanner__item')]){
        const title=$('.benefitBanner__title',row),i=data.findIndex(([txt])=>title?.textContent.trim().startsWith(txt));
        if(i<0)continue;
        const icon=$('img',row),link=$('a',row),label=$('.benefitBanner__data',row)||title.parentElement;
        row.style.order=String(i+1);
        if(link)link.href=data[i][2];
        if(icon){icon.removeAttribute('data-src');icon.removeAttribute('srcset');icon.src=img(i+25);icon.alt='';icon.width=98;icon.height=84}
        if(label!==link&&label!==row&&!label.querySelector('img')){label.replaceChildren(title);title.innerHTML=data[i][0]+'<br>'+data[i][1]}
      }
      if(banner.classList.contains('position--benefitHomepage')&&!$('.benefits-heading',banner))banner.prepend(html('<div class="homepage-group-title homepage-group-title--centered h4 quote-char benefits-heading">Nihozaro<br><strong>uratowało nasz związek</strong></div>'))
    }
  }
  function gallery(){
    const main=$('.p-image'),strip=$('.p-thumbnails');
    if(!main||!strip||strip.querySelectorAll('a.p-thumbnail').length<2||$('.carousel-control--product',main))return;
    document.body.classList.add('has-detail-product-arrows');
    for(const [delta,side,label] of [[-1,'left','Poprzednie zdjęcie'],[1,'right','Następne zdjęcie']]){
      const arrow=html('<button type="button" class="carousel-control carousel-control--product '+side+'" aria-label="'+label+'"></button>');
      arrow.addEventListener('click',ev=>{
        ev.stopPropagation();
        const photos=[...strip.querySelectorAll('a.p-thumbnail:not(.show360image)')];
        if(photos.length<2)return;
        const active=Math.max(0,photos.findIndex(el=>el.classList.contains('highlighted')));
        const next=photos[(active+delta+photos.length)%photos.length];
        next.click();
        const r=next.getBoundingClientRect(),v=strip.getBoundingClientRect();
        if(r.right>v.right+1||r.left<v.left-1){
          const dir=r.right>v.right+1?'.thumbnail-next':'.thumbnail-prev';
          const control=$(dir,strip.closest('.p-thumbnails-wrapper')||strip);
          if(control)control.click();
        }
      });
      main.append(arrow)
    }
  }
  function detail(){
    const form=$('#product-detail-form'),short=$('.p-data-wrapper .p-short-description');
    if(!form||!short)return;
    gallery();
    for(const [target,old,label] of [['description','Opis','Opis produktu'],['extendedDescription','Parametry produktu','Parametry']]){
      for(const a of document.querySelectorAll('.shp-tab-link[href="#'+target+'"],.shp-accordion-link[href="#'+target+'"]')){
        if(!a.childElementCount && a.textContent.trim()===old)a.textContent=label
      }
    }
    if(!short.closest('.p-short-description-block')){
      const wrapper=html('<div class="p-short-description-block"></div>');
      short.before(wrapper);wrapper.append(short);short.id='clv-short-body';
      const p=html('<p data-testid="productCardDescr"><a role="button" aria-controls="clv-short-body" aria-expanded="false" href="#clv-short-body" class="chevron-after chevron-down-after">Więcej informacji</a></p>');
      wrapper.append(p);
      const toggle=$('a',p);
      toggle.addEventListener('click',e=>{e.preventDefault();const open=short.classList.toggle('full-text');wrapper.classList.toggle('show-text',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Mniej informacji':'Więcej informacji'});
      toggle.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();toggle.click()}})
    }
    const cart=$('.p-to-cart-block',form),params=$('.detail-parameters',form),price=$('.p-to-cart-block .p-final-price-wrapper',form);
    if(price&&params&&cart){
      const box=html('<div class="p-to-cart-block-ext"></div>');params.before(box);box.append(price,params);
      const button=$('.add-to-cart-button',cart);if(button)button.textContent='Dodaj do koszyka';
      if(!$('.clv-product-contact',form))cart.after(html('<a class="clv-product-contact" href="tel:+421907617851"><img src="https://cdn.myshoptet.com/usr/www.clovecinahra.sk/user/documents/upload/adatelier/kontakt.webp" width="46" height="46" alt=""><strong>Chętnie doradzimy</strong><span>+421 907 617 851</span></a>'));
    }
  }
  function bottom(){
    const foot=$('#footer');if(!foot||$('.footer-rows',foot))return;
    const rows=html(`<div class="container footer-rows"><div class="row custom-footer elements-6">
      <nav class="custom-footer__articles col-sm-6 col-lg-4" aria-label="Ważne linki">
        <h3 class="pageElement__heading"><span>Ważne linki</span></h3>
        <ul><li><a href="/nasza-historia/">Nasza historia</a></li><li><a href="/regulamin/">Regulamin sklepu</a></li><li><a href="/polityka-prywatnosci/">Polityka prywatności</a></li><li><a href="/regulamin/#reklamacja">Formularz reklamacyjny</a></li></ul>
      </nav>
      <div class="custom-footer__contact col-sm-6 col-lg-4">
        <h3 class="pageElement__heading"><span>Kontakt</span></h3>
        <div class="contact-box no-image"><ul><li><span class="mail"><a href="mailto:info@clovecinahra.sk">info@clovecinahra.sk</a></span></li>
        <li><span class="tel"><a href="tel:+421907617851">+421 907 617 851</a></span></li><li><a href="/kontakt/">Napisz do nas</a></li></ul></div>
      </div>
      <div class="custom-footer__banner42 col-sm-6 col-lg-4"><div class="banner"><div class="banner-wrapper"><span>
        <h4 class="footer-title"><strong>Przenieście swoje relacje na wyższy poziom</strong><br>Obserwujcie nas i słuchajcie</h4>
        <div class="social-group"><div class="contact-box no-image"><ul>
          <li class="social-icon-list"><a href="https://www.facebook.com/clovecinahra" target="_blank" rel="noopener noreferrer" class="social-icon facebook" aria-label="Facebook"><span>Facebook</span></a></li>
          <li class="social-icon-list"><a href="https://www.instagram.com/clovecina_hra/" target="_blank" rel="noopener noreferrer" class="social-icon instagram" aria-label="Instagram"><span>Instagram</span></a></li>
          <li class="social-icon-list"><a href="https://open.spotify.com/show/1UEwKRP8SVu0R7CBHP2vsi" target="_blank" rel="noopener noreferrer" class="social-icon spotify"><span>Atlas relacji</span></a></li>
          <li class="social-icon-list"><a href="https://open.spotify.com/show/6bX2Wl64uFQGhyruODBj1E" target="_blank" rel="noopener noreferrer" class="social-icon spotify"><span>W poszukiwaniu człowieczeństwa</span></a></li>
        </ul></div></div></span></div></div></div></div></div>`);
    const settings=$('.js-cookies-settings',foot);
    if(settings){const li=document.createElement('li');li.append(settings);$('.custom-footer__articles ul',rows).append(li)}
    foot.prepend(rows)
  }
  function mobileFilters(){
    const side=$('.type-category .sidebar-inner');
    if(!side)return;
    for (const [name,text] of [['filters','Filtruj produkty'],['categories','Kategorie']]){
      const box=$('.box-'+name,side);
      if(!box||box.previousElementSibling?.classList.contains('clv-side-toggle'))continue;
      const button=html('<button type="button" class="clv-side-toggle" aria-expanded="false">'+text+'</button>');
      if(!box.id)box.id='clv-side-'+name;
      button.setAttribute('aria-controls',name==='filters'?'filters':box.id);
      button.addEventListener('click',()=>button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true')));
      box.before(button)
    }
  }
  function refreshCategory(){
    const body=$('.type-category #content-wrapper>.content-wrapper-in');
    if(!body)return;
    const list=$('.category-top .subcategories',body);
    if(list&&document.body.classList.contains('id-707')){
      // The same two subcategories are already in the Shoptet category navigation.
      const menu=[...body.querySelectorAll('aside .categories a')].map(a=>a.pathname);
      const links=[...list.querySelectorAll('a')];
      if(links.length===2&&links.every(a=>menu.includes(a.pathname)))list.remove();
    }
    const gifts=$('#clv-gift-photos',body);
    if(list&&gifts&&document.body.classList.contains('id-716')){
      const pictures=[...gifts.querySelectorAll('a')];
      const links=[...list.querySelectorAll('a')];
      if(pictures.length===3&&links.length===3&&links.every(a=>pictures.some(p=>p.pathname===a.pathname&&$('img',p)))){
        for(const a of links){
          const picture=pictures.find(p=>p.pathname===a.pathname);
          const slot=$('.image',a)||html('<span class="image"></span>');
          slot.replaceChildren($('img',picture));a.prepend(slot)
        }
        list.classList.add('with-image','clv-gift-categories');
        const perex=gifts.closest('.category-perex');
        gifts.remove();
        if(perex&&!perex.textContent.trim()&&!perex.querySelector('img,iframe,a,video'))perex.remove();
      }
    }
    const heading=$('.category-top h1.category-title',body);
    if(heading){
      const current=$('#content-wrapper>h1.category-title');
      if(current)current.remove();
      const name=document.createElement('span');
      name.className='sr-only';name.textContent=heading.textContent.trim();
      heading.replaceChildren(name,html('<span aria-hidden="true">Nasze gry wnoszą więcej <span class="txt-blue clv-changing"><span>uwagi</span><span>zaufania</span><span>bliskości</span><span>otwartości</span></span></span>'));
      body.before(heading)
    }
    const block=$('.category__secondDescription .why-clovecina-section',body),footer=$('#footer');
    if(block&&footer&&$('.clv-gift-benefits',block)){
      const previous=$('.clv-category-benefits');
      if(previous)previous.remove();
      block.classList.add('clv-category-benefits');
      footer.before(block);
    }
    mobileFilters()
  }
  function categories(){
    if(!document.body.classList.contains('type-category'))return;
    refreshCategory();
    for(const ev of ['ShoptetDOMContentLoaded','ShoptetDOMPageContentLoaded'])document.addEventListener(ev,refreshCategory)
  }
  // Only the existing partner video links. Product embeds keep the original lazy player.
  function videoGallery(){
    const root=$('.clv-partner-page');
    if(!root||!window.HTMLDialogElement)return;
    const links=[...root.querySelectorAll('.js-gallery a.js-gallery-item[href]')].filter(a=>/^https:\/\/youtu\.be\/[\w-]{11}$/.test(a.href));
    if(!links.length)return;
    let dialog,active;
    function show(i){
      active=(i+links.length)%links.length;
      const link=links[active],caption=link.textContent.trim();
      const frame=document.createElement('iframe');
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen=true;
      frame.referrerPolicy='strict-origin-when-cross-origin';
      frame.title='Film – '+caption;
      frame.src='https://www.youtube-nocookie.com/embed/'+link.pathname.slice(1)+'?autoplay=1&hl=pl&rel=0';
      $('.clv-player',dialog).replaceChildren(frame);
      $('#clv-film-name',dialog).textContent=caption;
      $('.clv-film-count',dialog).textContent=(active+1)+' / '+links.length;
      $('a',dialog).href=link.href;
    }
    function create(){
      dialog=html(`<dialog class="clv-films" aria-labelledby="clv-film-name">
        <div class="clv-film-top"><strong id="clv-film-name" aria-live="polite"></strong>
          <button type="button" class="clv-close" aria-label="Zamknij film" autofocus>×</button></div>
        <div class="clv-player"></div>
        <div class="clv-film-controls">
          <button type="button" class="clv-prev" aria-label="Poprzedni film">‹</button>
          <span class="clv-film-count"></span>
          <button type="button" class="clv-next" aria-label="Następny film">›</button>
          <a target="_blank" rel="noopener noreferrer">Otwórz w YouTube</a>
        </div></dialog>`);
      document.body.append(dialog);
      $('.clv-close',dialog).addEventListener('click',()=>dialog.close());
      $('.clv-prev',dialog).addEventListener('click',()=>show(active-1));
      $('.clv-next',dialog).addEventListener('click',()=>show(active+1));
      dialog.addEventListener('keydown',e=>{
        if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1))}
      });
      dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
      dialog.addEventListener('close',()=>$('.clv-player',dialog).replaceChildren());
    }
    links.forEach((link,i)=>{
      link.setAttribute('aria-haspopup','dialog');
      link.addEventListener('click',e=>{
        if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
        if(!dialog)create();
        dialog.showModal();
        e.preventDefault();show(i)
      })
    });
  }
  function blogCards(){
    for (const card of document.querySelectorAll('.type-posts-listing #newsWrapper .news-item')){
      const link=$('h2 a',card);
      if(!link||link.origin!==location.origin||!link.pathname.startsWith(blog)||$('.text',card))continue;
      const text=html('<div class="text"></div>');
      const more=html('<a class="read-article">Przeczytaj artykuł</a>');
      more.href=link.href;
      more.setAttribute('aria-label','Przeczytaj artykuł „'+link.textContent.trim()+'”');
      const intro=$('.description > p:only-child',card)||$('.description',card);
      // Shoptet removes the line break between adjacent sentences in a preview.
      if(intro&&!intro.children.length)intro.textContent=intro.textContent.replace(/([.!?])(?=[A-ZĄĆĘŁŃÓŚŹŻ])/g,'$1 ');
      text.append(...card.querySelectorAll(':scope > h2,:scope > time,:scope > .description'),more);
      card.append(text);
    }
  }
  // Keep the native card, price, availability and cart form from the same PL shop.
  async function nativeGames(context){
    const response=await fetch(context==='article'?'/':shop,{mode:'same-origin',redirect:'error',priority:'low'});
    if(!response.ok)return;
    const page=document.createElement('template');
    page.innerHTML=await response.text();
    const list=html('<div class="products products-block products-page"></div>');
    const ids=context==='cart'?[44,47,50,53]:[44,47,50,53,56,59,62,65];
    if(context==='cart')list.classList.add('mjs-articles','clv-cart-games');
    if(context==='article')list.classList.add('homepage-products-2','product-slider');
    const selector=context==='article'?'.products-wrapper .homepage-products-2 > .product':'#products > .product';
    const seen=new Set();
    for(const card of page.content.querySelectorAll(selector)){
      const id=Number($('.p[data-micro-product-id]',card)?.dataset.microProductId);
      if(!ids.includes(id)||seen.has(id)||$('script,iframe,object,embed',card))continue;
      if(!$('.price-final',card)?.textContent.includes('PLN'))continue;
      const form=$('form',card);
      if(form&&form.getAttribute('action')!=='/action/Cart/addCartItem/')continue;
      if(context==='search'){
        const link=$('a.name',card)?.getAttribute('href');
        if(!link||!/^\/[a-z\d-]+\/$/.test(link)||$('a.image',card)?.getAttribute('href')!==link)continue;
        if(!$('a.image img',card))continue;
      }
      for(const pic of card.querySelectorAll('img[data-src]')){
        pic.loading='lazy';pic.src=pic.dataset.src;pic.removeAttribute('data-src');
      }
      seen.add(id);list.append(card);
    }
    if(list.children.length)return list;
  }
  // Only supplement an explicitly empty Shoptet result. Native hits always win.
  // Reuse the live PL catalogue once per document. No customer data is cached.
  let searchCatalogue;
  const searchWords=text=>text.toLocaleLowerCase('pl').replace(/ł/g,'l')
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g)||[];
  function matchGames(query,list){
    const words=searchWords(query).filter(w=>!['dla','i','oraz','do','z','na'].includes(w));
    if(!words.length)return [];
    const labels={
      44:'uniwersalna 2 uni2 przyjaciol',47:'par pary partnerow',50:'rodzice rodzicow dzieci dziecmi rodzina',
      53:'nastolatek nastolatka nastolatkow nastolatki mlodziez'
    };
    const bundles={56:[44,47],59:[50,53],62:[44,47,50],65:[44,47,50,53]};
    return [...list.children].filter(card=>{
      const id=Number($('.p[data-micro-product-id]',card).dataset.microProductId);
      const count=words.find((w,i)=>/^[2-4]$/.test(w)&&(/^(zestaw|zestawy)$/.test(words[i-1])||words[i+1]==='gier'));
      if(count&&bundles[id]?.length!==Number(count))return false;
      const content=(bundles[id]||[id]).map(i=>labels[i]).join(' ');
      const name=$('a.name',card).textContent;
      const tokens=searchWords([id,name,content,'gra gry karciane karty pytania rozmowy',bundles[id]?'zestaw zestawy':''].join(' '));
      return words.every(w=>tokens.some(token=>/^\d+$/.test(w)?token===w:token.startsWith(w)));
    });
  }
  async function searchWhenEmpty(hint){
    const result=hint?$('#header .searchWhisperer.active'):$('.type-search main #products-found');
    if(!result||$('.product,.searchWhisperer__product',result))return;
    const empty=$(hint?'.searchWhisperer__content--empty':'[data-testid="searchMsg"]',result);
    if(!empty)return;
    const field=$('#header .js-search-input');
    const query=(hint?field?.value:new URLSearchParams(location.search).get('string'))?.trim();
    if(!query||query.length>120||query.length<(hint?3:2))return;
    try{
      searchCatalogue ||= nativeGames('search');
      const list=await searchCatalogue;
      if(!list||!empty.isConnected||!result.contains(empty))return;
      if(hint&&(field.value.trim()!==query||!result.classList.contains('active')))return;
      const matches=matchGames(query,list);
      if(!matches.length)return;
      if(!hint){
        const grid=list.cloneNode(false);
        grid.append(...matches.map(card=>card.cloneNode(true)));
        empty.textContent='Znalezione produkty ('+matches.length+')';
        empty.after(grid);
        productLabels();
        return;
      }
      const panel=html('<div class="searchWhisperer__products clv-hints"><ul class="searchWhisperer__products__list" aria-label="Produkty"></ul></div>');
      for(const card of matches){
        const row=html('<li class="searchWhisperer__products__listItem"><a class="searchWhisperer__product"><span class="searchWhisperer__product__name"></span><strong class="searchWhisperer__product__price"></strong></a></li>');
        const link=$('a.name',card),image=$('a.image img',card).cloneNode(false);
        image.className='searchWhisperer__product__image';image.alt='';image.removeAttribute('fetchpriority');
        $('a',row).href=link.getAttribute('href');
        $('a',row).prepend(image);
        $('span',row).textContent=link.textContent.trim();
        $('strong',row).textContent=$('.price-final',card).textContent.trim();
        $('ul',panel).append(row);
      }
      empty.replaceWith(panel);
    }catch{searchCatalogue=undefined} // Leave Shoptet and its search form usable on failure.
  }
  const pendingCarts=new WeakSet();
  async function emptyCartGames(){
    const fallback=$('.cart-empty .row.empty-cart-boxes');
    if(!fallback||pendingCarts.has(fallback))return;
    pendingCarts.add(fallback);
    try{
      const list=await nativeGames('cart');
      if(!list||!fallback.isConnected||!fallback.closest('.cart-empty'))return;
      fallback.replaceWith(html('<h2>Wybierz coś dla siebie</h2>'),list);
      productLabels();
    }catch{ /* Keep the native category links and search on failure. */ }
    finally{pendingCarts.delete(fallback)}
  }
  function article(){
    const detail=$('.type-post .news-item-detail'), title=detail&&$('header h1',detail);
    if(!title||!location.pathname.startsWith(blog)||$('.btn-link--blog',detail))return;
    title.before(html('<div class="text-center txt-c margin-bottom-2"><a href="'+blog+'" class="btn-link btn-link--blog">Wróć do wszystkich artykułów</a></div>'));
    const image=$('span[itemprop="image"] meta[itemprop="url"]',detail)?.content;
    if(image){
      const url=new URL(image,location.origin);
      if(url.origin===location.origin&&url.pathname.startsWith('/user/articles/images/')){
        const holder=html('<div class="blog-headline"><img alt="" class="img-responsive img--responsive news-image-main" width="1000" height="667" fetchpriority="high"></div>');
        const photo=$('img',holder);
        if(url.pathname.endsWith('/nhpl-blog-5.jpg'))photo.height=781;
        photo.src='https://cdn.myshoptet.com/usr/'+location.hostname+url.pathname+url.search;
        title.after(holder);
      }
    }
    const section=html('<section class="blog-top-products clv-blog-games" aria-label="Gry Nihozaro"><div class="container"><h2 class="homepage-group-title homepage-products-heading-2 h4">'+gamesTitle+'</h2><div class="products-wrapper"></div></div></section>');
    const footer=$('#footer');
    if(!footer)return;
    // Load only public cards from this shop, once, near the end of the article.
    async function games(){
      try{
        const list=await nativeGames('article');
        if(!list||!footer.isConnected)return;
        $('.products-wrapper',section).append(list);
        ($('.clv-app-panel')||footer).before(section);productLabels();
      }catch{ /* Article and navigation remain usable if the shop is unavailable. */ }
    }
    if(!('IntersectionObserver' in window)){games();return}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();games()}
    },{rootMargin:'900px 0px'});
    observer.observe(footer);
  }
  function run(){
    header();home();benefits();detail();categories();bottom();productLabels();initStrips();videoGallery();blogCards();article();emptyCartGames();
    searchWhenEmpty(false);
    document.addEventListener('ShoptetDOMSearchResultsLoaded',()=>searchWhenEmpty(true));
    if($('.type-posts-listing'))document.addEventListener('ShoptetDOMPageContentLoaded',blogCards);
    if(location.pathname==='/koszyk/'){
      document.addEventListener('ShoptetDOMCartContentLoaded',emptyCartGames);
      document.addEventListener('ShoptetCartUpdated',emptyCartGames);
    }
    for(const ev of ['ShoptetDOMContentLoaded','ShoptetDOMPageContentLoaded'])document.addEventListener(ev,productLabels)
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()
})();

;(() => {
  'use strict';
  if(location.hostname!=='833310.myshoptet.com')return;
  // Photographs are the original public artwork. Polish UI labels stay scalable
  // and editable. Only the four previews opened by the visitor are requested.
  const path='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@724949e93164706fa86a369bbaaddf88875a4505/dist/nihozaro/media/nhpl-app-';
  const ink='#242124', sand='#eae9e5', white='#fff', gold='#daa900';
  const stories=[
    ['Artykuły','Nieograniczony dostęp do naszych','artykułów w aplikacji!'],
    ['Filmy','Nieograniczony dostęp do naszych','filmów w aplikacji!'],
    ['Podcasty','Nieograniczony dostęp do naszych','podcastów w aplikacji!'],
    ['Pytania','Wybierz swoją grę Nihozaro','i graj bez ograniczeń!']
  ];
  // Fixed, local strings only. Coordinates are relative to the original phone frames.
  function labels(index){
    const hero=index===0;
    let svg='<svg aria-hidden="true" viewBox="0 0 '+(hero?'1124 1171':'562 1000')+'" xmlns="http://www.w3.org/2000/svg">';
    function area(x,y,w,h,fill,r=0){
      svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
    }
    function text(x,y,label,size,fill=ink,weight=500,anchor='middle',width=0){
      const constrain=width?' lengthAdjust="spacingAndGlyphs" textLength="'+width+'"':'';
      svg+='<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" style="font-size:'+size+'px;font-weight:'+weight+';fill:'+fill+'"'+constrain+'>'+label+'</text>';
    }
    if(hero){
      const lemon='#ffe022',paper='#fff2a7',ivory='#faf2b3';
      svg+='<g transform="rotate(-7)">';
      area(133,201,229,50,lemon);text(245,233,'Uniwersalna',29);
      area(53,263,112,30,lemon);text(110,285,'Tasuj',19);
      area(368,263,81,31,lemon);text(409,285,'Rozwój',17);
      area(48,534,401,165,paper);text(248,587,'Co w twoim życiu od dawna',28,ink,500,'middle',376);
      text(248,624,'wymaga zmiany, na którą',28,ink,500,'middle',354);
      text(248,661,'wciąż zbierasz się na odwagę?',28,ink,500,'middle',393);
      svg+='</g><g transform="rotate(7)">';
      for(const [dy,bg] of [[0,lemon],[357,ivory],[722,'#f9a26b']]){
        area(683,197+dy,146,36,bg);text(744,222+dy,'NIHOZARO',18,ink,600,'middle',115);
        area(888,199+dy,188,30,white,12);text(978,220+dy,'Wypróbuj za darmo',17,ink,500,'middle',167);
        if(dy===722)break;
        area(680,279+dy,280,61,bg);
        text(686,321+dy,dy?'Uniwersalna 2':'Uniwersalna',36,ink,500,'start');
        area(737,347+dy,222,39,bg);
        area(726,387+dy,233,48,bg);
        if(dy)area(725,347+dy,16,45,bg);
        text(dy?731:741,375+dy,dy?'220 pytań':'200 pytań i zadań',18,ink,500,'start');
        text(731,406+dy,dy?'3 poziomy: Na luzie, Odwaga,':'2 poziomy: Komfort i Rozwój',17,ink,500,'start',220);
        if(dy)text(731,426+dy,'Godzina prawdy',17,ink,500,'start');
        area(792,487+dy,248,35,white,7);text(914,512+dy,'Kup pełną wersję gry',19,ink,500,'middle',204);
      }
      svg+='</g>';
    }else{
      const data=stories[index-1];
      area(116,2,330,50,white);text(281,38,'NIHOZARO',27,'#b99300',500,'middle',169);
      area(44,879,475,105,white);text(281,923,data[1],24);text(281,956,data[2],24,ink,700);
      if(index<3){
        area(175,213,225,42,sand);text(286,243,'Blog Nihozaro',19,ink,700);
        area(181,281,50,20,index===1?'#212121':white,4);text(206,295,'Artykuły',10.6,index===1?white:ink);
        area(273,280,37,20,index===2?'#212121':white,3);text(292,295,'Filmy',11,index===2?white:ink);
        area(353,280,58,20,white);text(382,295,'Podcasty',11);
      }
      if(index===1){
        area(149,330,275,54,white);text(155,345,'Przebrania MIŁOŚCI',13,ink,700,'start');
        text(155,364,'Jak zakazałam sobie słuchać serca i musieliśmy',10.8,'#565656',400,'start');
        text(155,379,'się rozstać… Bo było zbyt wrażliwe…',10.8,'#565656',400,'start');
        area(135,572,302,63,white);text(144,588,'Marketing z duszą',14,ink,700,'start');
        text(144,608,'Teorie marketingu mówią, że warunkiem sukcesu',11.4,'#565656',400,'start');
        text(144,625,'firmy jest najpierw jasne określenie…',11.4,'#565656',400,'start');
      }else if(index===2){
        area(150,397,268,22,white);text(155,412,'Opinia uczestnika HRAndenia',12.6,ink,700,'start');
        area(136,608,296,44,white);text(148,625,'Co się stanie, kiedy zadamy pytania,',13,ink,700,'start');
        text(148,645,'na które zwykle nie odpowiadamy?',13,ink,700,'start');
      }else if(index===3){
        area(181,181,212,37,sand);text(187,207,'Wróć na blog',17,ink,600,'start');
        area(155,516,266,45,white);text(161,533,'Konflikt. Walka o przetrwanie czy',12.5,ink,700,'start');
        text(161,552,'świątynia intymności?',12.5,ink,700,'start');
        area(155,662,270,66,white);
        text(161,681,'Najbardziej przerażający i najczęściej omijany',11,ink,400,'start');
        text(161,697,'obszar naszych relacji. Minione doświadczenia',11,ink,400,'start');
        text(161,714,'sprawiły, że konflikt… Czytaj dalej',11,ink,400,'start');
      }else{
        area(194,216,163,20,gold);text(275,232,'UNIWERSALNA',16,white,700);
        for(const x of [295,375]){area(x,273,40,15,gold);text(x+18,284,'Rozwój',10,white)}
        area(335,322,52,24,'#fdf1da');text(359,339,'zadanie',12,'#ba9000');
        area(205,449,141,25,'#fdf1da');text(275,468,'Czego ci brakuje?',17,'#bf9000',600);
        area(40,293,74,25,'#909da4');text(74,311,'I DZIECI',14,white,700);
        area(40,342,74,27,'#909da4');text(75,359,'Rodzina',11,white);
        area(40,478,74,85,'#f2e5c4');area(436,296,86,24,'#c78e76');text(490,313,'DLA PAR',13,white,700);
        area(447,342,75,31,'#c78e76');text(482,362,'Intymność',11,white);
        area(436,393,86,27,'#f6e9e2');text(471,412,'Związek',12,'#ad755e',600);
        area(436,476,86,95,'#f6e9e2');
      }
    }
    return svg+'</svg>';
  }
  function picture(i){
    const alt=i===0?'Co w twoim życiu od dawna wymaga zmiany, na którą wciąż zbierasz się na odwagę?':i===4?'Czego ci brakuje?':stories[i-1].slice(1).join(' ');
    return '<div class="clv-phone-art"><img '+(i?'':'loading="lazy" ')+'decoding="async" width="'+(i?562:960)+'" height="1000" alt="'+alt+'" src="'+path+(i||'hero')+'.webp">'+labels(i)+'</div>';
  }
  function init(){
    const footer=document.getElementById('footer');
    if(!footer||document.querySelector('.ordering-process,.js-app-section,#app-gallery'))return;
    const panel=document.createElement('section');
    panel.className='app-section js-app-section clv-app-panel';
    panel.setAttribute('aria-labelledby','clv-app-title');
    panel.innerHTML=`<div class="container"><div class="row"><div class="col-xs-12">
      <div class="app-section-content"><div class="row">
      <div class="col-xs-12 col-lg-6">`+picture(0)+`</div>
      <div class="col-xs-12 col-lg-6">
        <h2 class="application__title" id="clv-app-title">Wypróbuj naszą <br class="clv-app-break">aplikację<br><span>i miej Nihozaro zawsze przy sobie</span></h2>
        <div class="application__list"><div class="application__item">Języki aplikacji<br>SK, CZ i EN</div><div class="application__item">130 pytań<br>za darmo</div></div>
        <div class="application__btn-group">
          <div class="application__item"><a href="https://apps.apple.com/pl/app/%C4%8Dlove%C4%8Dina/id6444698774" rel="noopener noreferrer" target="_blank" class="application-btn application-btn--app"><span class="application-btn__icon" aria-hidden="true"></span><span>App Store</span></a></div>
          <div class="application__item"><a href="https://play.google.com/store/apps/details?id=sk.bluelemons.clovecina&amp;hl=pl&amp;gl=PL" rel="noopener noreferrer" target="_blank" class="application-btn application-btn--google"><span class="application-btn__icon" aria-hidden="true"></span><span>Google Play</span></a></div>
        </div>
        <button type="button" class="application__text" id="app-gallery" aria-haspopup="dialog">Zobacz podgląd po polsku</button>
      </div></div></div></div></div></div>`;
    footer.before(panel);
    const drawer=document.querySelector('#navigation .navigation-in');
    if(drawer&&!drawer.querySelector('.top-navigation-tools__block')){
      const stores=document.createElement('div');
      stores.className='top-navigation-tools__block clv-mobile-app';
      stores.innerHTML='<span class="top-navigation-tools__text">Pobierz aplikację z ponad 100 pytaniami za darmo<br><small>Języki aplikacji: SK, CZ i EN</small></span><div></div>';
      for(const store of ['google','app']){
        const link=panel.querySelector('.application-btn--'+store).cloneNode(false);
        link.className='top-navigation-tools__icon top-navigation-tools__icon--'+store;
        const name=document.createElement('span');
        name.textContent=store==='google'?'Google Play':'App Store';
        link.setAttribute('aria-label',name.textContent);
        link.append(name);
        stores.lastElementChild.append(link);
      }
      drawer.append(stores);
    }
    const button=panel.querySelector('#app-gallery');
    if(!window.HTMLDialogElement){button.remove();return}
    let gallery,active;
    function open(index){
      active=(index+stories.length)%stories.length;
      gallery.querySelector('.clv-app-screen').innerHTML=picture(active+1);
      gallery.querySelector('#clv-app-label').textContent=stories[active][0]+' · '+(active+1)+' / '+stories.length;
    }
    function create(){
      gallery=document.createElement('dialog');
      gallery.className='clv-films clv-app-gallery';
      gallery.setAttribute('aria-labelledby','clv-app-label');
      gallery.innerHTML=`<div class="clv-film-top"><strong id="clv-app-label" aria-live="polite"></strong><button type="button" class="clv-close" aria-label="Zamknij podgląd" autofocus>×</button></div>
        <div class="clv-app-screen"></div><div class="clv-film-controls">
        <button type="button" class="clv-prev" aria-label="Poprzedni ekran">‹</button><span>Podgląd po polsku<br>Aplikacja w językach SK, CZ i EN</span>
        <button type="button" class="clv-next" aria-label="Następny ekran">›</button></div>`;
      document.body.append(gallery);
      gallery.querySelector('.clv-close').onclick=()=>gallery.close();
      gallery.querySelector('.clv-prev').onclick=()=>open(active-1);
      gallery.querySelector('.clv-next').onclick=()=>open(active+1);
      gallery.addEventListener('keydown',e=>{
        if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();open(active+(e.key==='ArrowRight'?1:-1))}
      });
      gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close()});
    }
    button.addEventListener('click',()=>{
      if(!gallery)create();
      open(0);
      gallery.showModal();
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


;(() => {
  'use strict';
  if(location.hostname !== '833310.myshoptet.com') return;
  const media='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@d5a6958da1a38aca3c819d9ed600b4b8c660105d/dist/nihozaro/media/';
  const covers={'nihozaro-uniwersalna-2':44,'nihozaro-dla-par':47,'nihozaro-rodzice-i-dzieci':50,'nihozaro-nastolatek':53};
  const getId=url=>covers[new URL(url,location.href).pathname.split('/').filter(Boolean).pop()];
  function setImage(img,url,alt,w,h){
    if (!img) return;
    img.removeAttribute('srcset');img.removeAttribute('data-src');img.removeAttribute('data-micro-image');
    Object.assign(img,{src:url,alt,width:w,height:h});
  }
  const cover=id=>media+'gallery-'+id+'-01.webp';
  function ready(){
    const logo=document.querySelector('#header .site-name a');
    if(logo){
      logo.setAttribute('aria-label','Nihozaro');
      const badge=logo.querySelector('img');
      if(badge){
        badge.width=1000;badge.height=129;badge.alt='Nihozaro';
        if(badge.getAttribute('src')?.includes('/user/logos/shoptet-logo.'))setImage(badge,media+'nihozaro.webp','Nihozaro',1000,129);
      }
    }
    const pid=getId(location.href), hero=document.querySelector('.p-image .p-main-image');
    if(pid&&hero&&hero.querySelector('img[src*="missing_images"]')){
      const title=document.querySelector('h1')?.textContent.trim()||'Nihozaro';
      hero.href=cover(pid);hero.dataset.alt=title;setImage(hero.querySelector('img'),hero.href,title,1000,750);
    }
    function list(){
      document.querySelectorAll('.product a.image[href] img[src*="missing_images"],.product a.image[href] img[data-src*="missing_images"]').forEach(img=>{
        const link=img.closest('a'),id=getId(link.href);
        if(id)setImage(img,cover(id),link.closest('.product').querySelector('.name')?.textContent.trim()||'Nihozaro',1000,750);
      });
    }
    list();document.addEventListener('ShoptetDOMPageContentLoaded',list);
    const desc=document.querySelector('.basic-description');if(!desc)return;
    desc.classList.add('custom-description');
    const native=()=>document.querySelector('#product-detail-form .p-to-cart-block .add-to-cart-button');
    const buttons=desc.querySelectorAll('.custom-add-to-cart button');
    for(const button of buttons){
      if(!native()){button.disabled=true;button.title='Produkt niedostępny w sprzedaży w sklepie testowym'}
      button.addEventListener('click',()=>{let target=native();if(!target)return;if(target.disabled||target.getAttribute('aria-disabled')==='true')target.scrollIntoView({block:'center'});else target.click()})
    }
    let modal;
    desc.addEventListener('click',ev=>{
      const a=ev.target.closest('a.clv-card-zoom');if(!a||ev.ctrlKey||ev.metaKey||!window.HTMLDialogElement)return;
      ev.preventDefault();
      if(!modal){
        modal=document.createElement('dialog');modal.className='clv-zoom';modal.setAttribute('aria-label','Podgląd karty');
        const close=document.createElement('button');close.type='button';close.setAttribute('aria-label','Zamknij podgląd');close.textContent='×';
        modal.append(close,document.createElement('img'));document.body.append(modal);
        modal.addEventListener('click',ev=>{if(ev.target===modal||ev.target===close)modal.close()});
      }
      const pic=modal.querySelector('img');pic.alt=a.querySelector('img').alt;pic.src=a.href;modal.showModal()
    })
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

;// NIHOZARO only. Product pairings are scoped to this test shop's four games.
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

;(()=>{if(location.hostname!=="833310.myshoptet.com")return;
var turskyYoutubeVideosEnabled = true;

/** Managed YouTube embeds: only iframe[data-youtube-src]. No dependencies. */
function fixYoutubeVideos() {
  if (window.turskyYoutubeVideos) {
    window.turskyYoutubeVideos.refresh();
    return window.turskyYoutubeVideos;
  }
  const config = {
    visibleRatio: 0.3,
    preloadDistance: 200, // Prepare only when the visitor approaches the video.
    unloadDelay: 1200,
  };
  const records = new Map();
  const listeners = [];
  let active = null;
  let frame = 0;
  let destroyed = false;
  let apiPromise = null;
  let cancelApiWait = null;
  let serial = 0;

  // Polling avoids overwriting another addon's onYouTubeIframeAPIReady callback.
  function loadAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (apiPromise) return apiPromise;
    apiPromise = new Promise((resolve, reject) => {
      let finished = false;
      let poll;
      let timeout;
      function finish(error) {
        if (finished) return;
        finished = true;
        clearInterval(poll);
        clearTimeout(timeout);
        cancelApiWait = null;
        if (error) reject(error);
        else resolve();
      }
      cancelApiWait = () => finish(new Error("YouTube manager stopped"));
      poll = setInterval(() => {
        if (window.YT && window.YT.Player) finish();
      }, 100);
      timeout = setTimeout(
        () => finish(new Error("YouTube API timeout")),
        20000
      );
      if (
        !document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"], script[src="https://www.youtube.com/player_api"]'
        )
      ) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.addEventListener(
          "error",
          () => {
            script.remove();
            finish(new Error("YouTube API unavailable"));
          },
          { once: true }
        );
        document.head.appendChild(script);
      }
    }).catch((error) => {
      apiPromise = null;
      throw error;
    });
    return apiPromise;
  }

  function listen(target, name, callback, options) {
    target.addEventListener(name, callback, options);
    listeners.push(() => target.removeEventListener(name, callback, options));
  }
  function schedule() {
    if (!frame && !destroyed) frame = requestAnimationFrame(update);
  }
  function geometry(record) {
    const rect = record.box.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    if (
      !rect.width ||
      !rect.height ||
      !record.box.getClientRects().length ||
      getComputedStyle(record.box).visibility === "hidden"
    )
      return { ratio: 0, near: false };
    // The observer's ratio also accounts for clipping by overflow ancestors.
    const area =
      Math.max(0, Math.min(rect.right, width) - Math.max(rect.left, 0)) *
      Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, 0));
    return {
      ratio:
        record.intersection === null
          ? area / (rect.width * rect.height)
          : record.intersection,
      near:
        rect.bottom > -config.preloadDistance &&
        rect.top < height + config.preloadDistance &&
        rect.right > 0 &&
        rect.left < width,
    };
  }
  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const record = records.get(entry.target);
              if (record) record.intersection = entry.intersectionRatio;
            });
            schedule();
          },
          { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
        )
      : null;

  function saveTime(record) {
    if (!record.ready || !record.player) return;
    try {
      const value = record.player.getCurrentTime();
      if (Number.isFinite(value)) record.time = value;
    } catch (_) {
      /* Player may have been removed by another script. */
    }
  }
  function setButton(record, message) {
    record.button.setAttribute("aria-label", message);
    record.button.title = message;
    record.caption.textContent = message;
  }
  function loadPoster(record) {
    if (record.posterStarted || destroyed) return;
    record.posterStarted = true;
    const id = record.url.pathname.split("/").pop();
    const sources = ["maxresdefault", "sddefault", "hqdefault"].map(
      (name) => "https://i.ytimg.com/vi/" + id + "/" + name + ".jpg"
    );
    const custom = record.original.getAttribute("data-youtube-poster");
    if (custom) {
      try {
        const url = new URL(custom, location.href);
        if (
          url.protocol === "https:" ||
          (url.protocol === "http:" && location.protocol === "http:")
        )
          sources.unshift(url.href);
      } catch (_) {
        /* Use the automatic thumbnail instead. */
      }
    }
    let index = 0;
    function next() {
      if (destroyed || !record.box.isConnected || index >= sources.length) {
        record.box.classList.add("is-poster-fallback");
        return;
      }
      record.poster.src = sources[index++];
    }
    record.poster.onload = () => {
      if (destroyed || !record.box.isConnected) return;
      // YouTube may return a tiny placeholder for unavailable resolutions.
      if (record.poster.naturalWidth <= 120) {
        next();
        return;
      }
      record.box.classList.add("has-poster");
      record.box.classList.remove("is-poster-fallback");
    };
    record.poster.onerror = next;
    next();
  }
  function unload(record) {
    clearTimeout(record.unloadTimer);
    record.unloadTimer = null;
    clearTimeout(record.readyTimer);
    clearTimeout(record.playTimer);
    saveTime(record);
    record.generation++;
    record.ready = false;
    if (record.player) {
      try {
        record.player.destroy();
      } catch (_) {
        /* Already detached. */
      }
    }
    record.player = null;
    record.box
      .querySelectorAll("iframe, .jt-youtube__mount")
      .forEach((el) => el.remove());
    record.box.classList.remove("is-loading", "is-ready", "is-error");
    record.box.setAttribute("aria-busy", "false");
    setButton(record, "Odtwórz film");
    record.button.hidden = false;
    if (active === record) active = null;
  }
  function pause(record) {
    if (record.ready) {
      saveTime(record);
      try {
        record.player.pauseVideo();
      } catch (_) {
        /* Detached player. */
      }
    }
    if (!record.unloadTimer)
      record.unloadTimer = setTimeout(() => {
        record.unloadTimer = null;
        unload(record);
      }, config.unloadDelay);
  }
  function play(record) {
    clearTimeout(record.unloadTimer);
    record.unloadTimer = null;
    if (!record.ready || record.failed || record.userPaused || record.blocked)
      return;
    try {
      if (record.player.getPlayerState() === 1) return;
      record.player.mute();
      record.player.playVideo();
    } catch (_) {
      /* Wait for the next ready event. */
    }
  }
  function fail(record, message) {
    unload(record);
    record.failed = true;
    record.box.classList.add("is-error");
    setButton(record, message);
    record.button.hidden = false;
  }
  function mount(record) {
    active = record;
    const generation = ++record.generation;
    loadPoster(record);
    record.box.classList.remove("is-error", "is-ready");
    record.box.classList.add("is-loading");
    record.box.setAttribute("aria-busy", "true");
    setButton(record, "Wczytywanie filmu…");
    loadAPI()
      .then(() => {
        if (
          destroyed ||
          active !== record ||
          generation !== record.generation ||
          document.hidden
        )
          return;
        const iframe = record.original.cloneNode(false);
        iframe.removeAttribute("data-youtube-src");
        iframe.removeAttribute("id");
        iframe.id = "jt-youtube-player-" + ++serial;
        iframe.title = record.original.title || "YouTube video";
        iframe.setAttribute(
          "allow",
          "autoplay; encrypted-media; picture-in-picture; fullscreen"
        );
        iframe.setAttribute(
          "referrerpolicy",
          "strict-origin-when-cross-origin"
        );
        const url = new URL(record.url.href);
        const params = {
          autoplay: "0",
          mute: "1",
          playsinline: "1",
          enablejsapi: "1",
          origin: location.origin,
          loop: "0",
        };
        Object.entries(params).forEach(([key, value]) =>
          url.searchParams.set(key, value)
        );
        url.searchParams.delete("playlist");
        url.searchParams.set("start", String(Math.floor(record.time)));
        iframe.src = url.href;
        record.box.appendChild(iframe);
        record.readyTimer = setTimeout(() => {
          if (generation === record.generation)
            fail(record, "Nie udało się wczytać filmu. Spróbuj ponownie");
        }, 20000);
        record.player = new YT.Player(iframe, {
          events: {
            onReady(event) {
              if (generation !== record.generation || destroyed) return;
              clearTimeout(record.readyTimer);
              record.ready = true;
              event.target.mute();
              if (!record.wanted) {
                // Prepare the player without starting offscreen playback.
                if (event.target.cueVideoById)
                  event.target.cueVideoById({
                    videoId: record.url.pathname.split("/").pop(),
                    startSeconds: record.time,
                  });
                record.box.classList.remove("is-loading");
                record.box.setAttribute("aria-busy", "false");
                setButton(record, "Odtwórz film");
              }
              // API ready does not mean that the video is already playing.
              // Keep the poster over the player until PLAYING is reported.
              record.playTimer = setTimeout(() => {
                if (
                  destroyed ||
                  generation !== record.generation ||
                  !record.wanted ||
                  record.box.classList.contains("is-ready")
                )
                  return;
                record.blocked = true;
                record.box.classList.remove("is-loading");
                record.box.setAttribute("aria-busy", "false");
                setButton(record, "Odtwórz film");
                record.button.hidden = false;
              }, 15000);
              schedule();
            },
            onStateChange(event) {
              if (generation !== record.generation || destroyed) return;
              if (event.data === 1) {
                if (active !== record || !record.wanted || document.hidden)
                  event.target.pauseVideo();
                else {
                  clearTimeout(record.playTimer);
                  record.box.classList.remove("is-loading", "is-error");
                  record.box.classList.add("is-ready");
                  record.box.setAttribute("aria-busy", "false");
                  record.blocked = false;
                  record.userPaused = false;
                  record.button.hidden = true;
                }
              }
              if (event.data === 2 && record.wanted && !document.hidden)
                record.userPaused = true;
              if (event.data === 0 && record.wanted && !document.hidden) {
                record.time = 0;
                event.target.seekTo(0, true);
                event.target.playVideo();
              }
            },
            onAutoplayBlocked() {
              if (generation !== record.generation) return;
              record.blocked = true;
              clearTimeout(record.playTimer);
              record.box.classList.remove("is-loading", "is-ready");
              record.box.setAttribute("aria-busy", "false");
              setButton(record, "Odtwórz film");
              record.button.hidden = false;
            },
            onError() {
              if (generation === record.generation)
                fail(record, "Film jest niedostępny. Spróbuj ponownie");
            },
          },
        });
      })
      .catch(() => {
        if (!destroyed && generation === record.generation)
          fail(record, "Nie udało się wczytać filmu. Spróbuj ponownie");
      });
  }
  function update() {
    frame = 0;
    if (destroyed) return;
    let best = null;
    let bestRatio = 0;
    let nearest = null;
    let nearestDistance = Infinity;
    records.forEach((record) => {
      const view = geometry(record);
      record.ratio = view.ratio;
      if (view.near && !document.hidden) loadPoster(record);
      if (view.near && !record.failed && !document.hidden) {
        const rect = record.box.getBoundingClientRect();
        const distance = Math.max(
          0,
          rect.top - window.innerHeight,
          -rect.bottom
        );
        if (
          distance < nearestDistance ||
          (distance === nearestDistance && record === active)
        ) {
          nearest = record;
          nearestDistance = distance;
        }
      }
      if (
        !document.hidden &&
        !record.failed &&
        view.ratio >= config.visibleRatio &&
        view.ratio > bestRatio
      ) {
        best = record;
        bestRatio = view.ratio;
      }
    });
    // Keep the current video on equal visibility to avoid unnecessary switching.
    if (
      active &&
      !active.failed &&
      !document.hidden &&
      active.ratio >= config.visibleRatio &&
      active.ratio >= bestRatio - 0.05
    )
      best = active;
    records.forEach((record) => {
      const wasWanted = record.wanted;
      record.wanted = record === best;
      if (wasWanted && !record.wanted) record.userPaused = false;
    });
    const target = best || (window.scrollY > 0 ? nearest : null);
    if (active && active !== target) {
      if (target || document.hidden) unload(active);
      else pause(active);
    }
    if (target) {
      if (active !== target) mount(target);
      else if (best) play(best);
      else {
        // Keep one nearby player prepared, but never play it below the visibility threshold.
        clearTimeout(target.unloadTimer);
        target.unloadTimer = null;
        if (target.ready && target.player.getPlayerState() === 1) {
          saveTime(target);
          target.player.pauseVideo();
        }
      }
    }
  }

  function refresh() {
    records.forEach((record) => {
      if (!record.box.isConnected) {
        unload(record);
        observer?.unobserve(record.box);
        records.delete(record.box);
      }
    });
    document.querySelectorAll("iframe[data-youtube-src]").forEach((iframe) => {
      let url;
      try {
        url = new URL(iframe.getAttribute("data-youtube-src"), location.href);
      } catch (_) {
        return;
      }
      if (
        url.protocol !== "https:" ||
        !/^(www\.)?(youtube\.com|youtube-nocookie\.com)$/.test(url.hostname) ||
        !/^\/embed\/[\w-]{11}$/.test(url.pathname)
      )
        return;
      if (iframe.hasAttribute("src"))
        console.warn(
          "YouTube: remove src from the HTML to prevent initial requests.",
          iframe
        );
      const rect = iframe.getBoundingClientRect();
      const box = document.createElement("div");
      box.className = "jt-youtube";
      // Absolute embeds already have a sized parent; retain that existing layout.
      const absolute = getComputedStyle(iframe).position === "absolute";
      if (absolute) box.classList.add("jt-youtube--fill");
      else {
        const width = Number(iframe.getAttribute("width")) || rect.width || 16;
        const height =
          Number(iframe.getAttribute("height")) || rect.height || 9;
        box.style.aspectRatio = width + " / " + height;
        box.style.maxWidth = width > 16 ? width + "px" : "100%";
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "jt-youtube__button";
      button.setAttribute("aria-label", "Odtwórz film");
      const cover = document.createElement("div");
      cover.className = "jt-youtube__cover";
      cover.setAttribute("aria-hidden", "true");
      const poster = document.createElement("img");
      poster.className = "jt-youtube__poster";
      poster.alt = "";
      poster.decoding = "async";
      poster.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      cover.appendChild(poster);
      const caption = document.createElement("span");
      caption.className = "jt-youtube__caption";
      caption.setAttribute("aria-hidden", "true");
      caption.textContent = "Odtwórz film";
      iframe.replaceWith(box);
      box.append(cover, button, caption);
      const record = {
        original: iframe,
        box,
        button,
        caption,
        poster,
        posterStarted: false,
        url,
        player: null,
        ready: false,
        wanted: false,
        time: Math.max(0, Number(url.searchParams.get("start")) || 0),
        generation: 0,
        intersection: null,
        failed: false,
        blocked: false,
        userPaused: false,
        unloadTimer: null,
      };
      records.set(box, record);
      observer?.observe(box);
      button.addEventListener("click", () => {
        if (document.hidden || geometry(record).ratio < config.visibleRatio)
          return;
        record.failed = false;
        record.blocked = false;
        record.userPaused = false;
        if (active === record && record.ready) {
          record.wanted = true;
          record.box.classList.add("is-loading");
          record.box.setAttribute("aria-busy", "true");
          setButton(record, "Wczytywanie filmu…");
          play(record);
        } else schedule();
      });
    });
    schedule();
  }
  // Coalesce Shoptet/AJAX DOM changes. Only child changes are observed.
  const mutations = new MutationObserver((changes) => {
    if (
      changes.some((change) =>
        [...change.addedNodes, ...change.removedNodes].some(
          (node) =>
            node.nodeType === 1 &&
            (node.matches?.("iframe[data-youtube-src], .jt-youtube") ||
              node.querySelector?.("iframe[data-youtube-src], .jt-youtube"))
        )
      )
    )
      refresh();
  });
  mutations.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  listen(window, "scroll", schedule, { passive: true, capture: true });
  listen(window, "resize", schedule, { passive: true });
  listen(document, "visibilitychange", schedule);
  listen(window, "pagehide", () => {
    if (active) unload(active);
  });
  listen(window, "pageshow", schedule);
  ["ShoptetDOMContentLoaded", "ShoptetDOMPageContentLoaded"].forEach((name) =>
    listen(document, name, refresh)
  );
  listen(document, "DOMContentLoaded", refresh, { once: true });
  const controller = {
    refresh,
    config,
    status: () =>
      [...records.values()].map((r) => ({
        video: r.url.pathname.split("/").pop(),
        visible: r.ratio,
        loaded: !!r.player,
        time: r.time,
        blocked: r.blocked,
      })),
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      cancelApiWait?.();
      mutations.disconnect();
      observer?.disconnect();
      listeners.forEach((remove) => remove());
      records.forEach((record) => {
        unload(record);
        record.poster.onload = record.poster.onerror = null;
        record.box.replaceWith(record.original);
      });
      records.clear();
      delete window.turskyYoutubeVideos;
    },
  };
  window.turskyYoutubeVideos = controller;
  refresh();
  return controller;
}

function setYoutubeVideosEnabled(enabled) {
  turskyYoutubeVideosEnabled = enabled === true;
  if (turskyYoutubeVideosEnabled) {
    document
      .querySelectorAll("iframe[data-jt-youtube-original-src]")
      .forEach((iframe) => {
        iframe.setAttribute(
          "data-youtube-src",
          iframe.getAttribute("data-jt-youtube-original-src")
        );
        iframe.removeAttribute("src");
        iframe.removeAttribute("data-jt-youtube-original-src");
      });
    fixYoutubeVideos();
  } else {
    // Disconnect observers and restore original embeds before restoring src.
    if (window.turskyYoutubeVideos) window.turskyYoutubeVideos.destroy();
    document.querySelectorAll("iframe[data-youtube-src]").forEach((iframe) => {
      const src = iframe.getAttribute("data-youtube-src");
      if (!src) return;
      // Keep a reversible copy without leaving data-youtube-src on the iframe.
      iframe.setAttribute("data-jt-youtube-original-src", src);
      iframe.removeAttribute("data-youtube-src");
      iframe.setAttribute("src", src);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    function () {
      setYoutubeVideosEnabled(turskyYoutubeVideosEnabled);
    },
    { once: true }
  );
} else {
  setYoutubeVideosEnabled(turskyYoutubeVideosEnabled);
}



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
    pagination.setAttribute('aria-label', 'Przewijanie kart');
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

    const previous = arrow('Poprzednie karty', '‹', -1);
    const dots = cards.map((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clv-uni2-icon-dot';
      button.setAttribute('aria-label', `Pokaż grupę kart ${index + 1}`);
      button.addEventListener('click', () => goTo(index));
      pagination.append(button);
      return button;
    });
    const next = arrow('Następne karty', '›', 1);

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

})();