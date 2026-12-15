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
