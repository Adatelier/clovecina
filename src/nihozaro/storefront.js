(() => {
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
