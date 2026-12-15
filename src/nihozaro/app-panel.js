(() => {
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

