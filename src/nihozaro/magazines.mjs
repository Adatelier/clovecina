import {readFileSync,writeFileSync} from 'node:fs';
const dir=new URL('../dist/',import.meta.url);
const source=readFileSync(new URL('layout.js',import.meta.url),'utf8');
const cdn=source.match(/const cdn='(https:\/\/cdn\.jsdelivr\.net\/gh\/Adatelier\/clovecina@[a-f0-9]{40}\/dist\/nihozaro\/media\/)'/)[1];
const logos=['Forbes','Markíza','Startitup','EMMA','Interez','Akčné ženy','Rádio Expres'];
const row=logos.map((name,i)=>{
  const file='home-'+String(i+6).padStart(2,'0')+'.webp';
  const data=readFileSync(new URL('media/'+file,dir));
  if(data.toString('ascii',8,12)!=='WEBP')throw Error(file);
  return '<div class="swiper-slide"><div class="magazine-item"><img src="'+cdn+file+'" alt="'+name+'" loading="lazy"></div></div>';
}).join('');
const banner='<div class="magazine-group"><div class="magazine-title">Znacie nas z</div><div class="js-slider-group magazine-list"><div class="swiper-container clv-publications"><div class="swiper-wrapper">'+row+'</div></div></div></div>';
writeFileSync(new URL('magazines.txt',dir),banner);
console.log(banner.length,logos.length);
