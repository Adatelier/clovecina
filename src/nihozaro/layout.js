(() => {
  'use strict';
  if(location.hostname!=='833310.myshoptet.com')return;
  const cdn='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@d5a6958da1a38aca3c819d9ed600b4b8c660105d/dist/nihozaro/media/';
  const img=n=>cdn+'home-'+String(n).padStart(2,'0')+'.webp';
  const $=(query,root=document)=>root.querySelector(query);
  function html(markup){const t=document.createElement('template');t.innerHTML=markup.trim();return t.content.firstElementChild}
  const about='/nasza-historia/', shop='/gry-karciane/', blog='/blog/', pair='/nihozaro-dla-par/',uni='/nihozaro-uniwersalna-2/', kids='/nihozaro-rodzice-i-dzieci/',best='/zestaw-4-gier-nihozaro---bestsellery/';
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
    const more=[link(pair+'#clv-parova-hodnotenia','Opinie','clv-ratings'),link(blog,'Blog','clv-blog')];
    const right=html('<nav class="visible navigation-right clv-navigation-right" aria-label="Opinie i blog"><div class="navigation-in menu"><ul class="menu-level-1" role="menubar"></ul></div></nav>');
    const help=html('<a id="nvxt-header-contact" class="nvxt-contact-box" href="tel:+421907617851">'+contact+'</a>');
    const left=html('<div class="navigation-block"></div>');
    const screen=matchMedia('(min-width: 768px)');
    if(cart&&!cart.closest('.click-cart')){const group=html('<div class="click-cart"></div>');cart.before(group);group.append(cart)}
    function arrange(){
      if(screen.matches){
        top.prepend(left);left.append(btm);
        if(login)buttons.prepend(login);
        if(search){buttons.prepend(search);const input=$('input[type="search"],input[type="text"]',search);if(input)input.placeholder='Szukaj'}
        more.forEach(el=>el.classList.add('splitted'));
        $('ul',right).append(...more);buttons.prepend(help,right)
      }else{
        top.parentElement.after(btm);left.remove();
        if(login)buttons.prepend(login);
        more.forEach(el=>el.classList.remove('splitted'));
        if(search)top.insertBefore(search,buttons);
        menu.append(...more);right.remove();help.remove()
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
    const inner=$('.carousel-inner',slide);inner.style.removeProperty('min-height');
    const names=['Rozmowy przy choince','Daniela i Alexandra z grami Nihozaro','Nihozaro z przyjaciółmi','Nihozaro dla par','Nihozaro Rodzice i dzieci'];
    const targets=['/swieta-i-prezenty/',about,uni,pair,kids];
    inner.replaceChildren(...names.map((label,i)=>html('<div class="item'+(i?'':' active')+'"><a class="clv-slide" href="'+targets[i]+'"><img alt="'+label+'" src="'+img(i+1)+'" width="1000" height="913" '+(i?'loading="lazy"':'loading="eager" fetchpriority="high"')+'>'+(i?'':'<span class="clv-xmas">Rozmawiajmy w ŚWIĘTA<br>Prezenty dla każdego</span>')+'</a></div>')));
    $('.carousel-indicators',slide)?.remove();
    const mags=$('.next-to-carousel-banners');
    if(mags){
      const logos=['Forbes','Markíza','Startitup','EMMA','Interez','Akčné ženy','Rádio Expres'];
      const row=logos.map((name,i)=>'<div class="swiper-slide"><div class="magazine-item"><img src="'+img(i+6)+'" alt="'+name+'" loading="lazy"></div></div>').join('');
      mags.replaceChildren(html('<div class="banner-wrapper"><span><div class="magazine-group"><div class="magazine-title">Znacie nas z</div><div class="js-slider-group magazine-list"><div class="swiper-container clv-publications"><div class="swiper-wrapper">'+row+row+row+'</div></div></div></div></span></div>'))
    }
    const group=$('.homepage-products-heading-2');
    if(group)group.innerHTML='<span>Nasze gry wnoszą więcej</span> <span class="txt-blue clv-changing"><span>uwagi</span><span>zaufania</span><span>bliskości</span><span>otwartości</span></span>';
    const heading=$('.welcome-wrapper>h1,.welcome-wrapper>.h1,.welcome-wrapper>h2');
    if(heading&&heading.innerText.trim()==='Gry karciane do rozmów')heading.classList.add('sr-only');
  }
  function benefits(){
    for(const banner of document.querySelectorAll('.benefitBanner')){
      const data=[['14 lat','budujemy bliskość',about],['Rozmowy,','które was zachwycą',shop],['Ponad','1 700 pytań',shop],['100 000+','miłośników Nihozaro',pair+'#clv-parova-hodnotenia']];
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
  function detail(){
    const form=$('#product-detail-form'),short=$('.p-data-wrapper .p-short-description');
    if(!form||!short)return;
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
    const foot=$('#footer');if(!foot||$('.clv-links',foot))return;
    foot.prepend(html('<nav class="clv-links" aria-label="Informacje"><a href="'+shop+'">Produkty</a><a href="'+about+'">Nasza historia</a><a href="'+blog+'">Blog</a><a href="/kontakt/">Kontakt</a></nav>'))
  }
  function categories(){
    const block=$('.category__secondDescription .why-clovecina-section'),footer=$('#footer');
    if(block&&footer&&$('.clv-gift-benefits',block))footer.before(block);
  }
  function run(){header();home();benefits();detail();categories();bottom()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()
})();
