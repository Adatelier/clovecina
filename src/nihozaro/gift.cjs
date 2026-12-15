const sharp=require('sharp');
(async()=>{for(let n=1;n<=10;n++){let key='gift-'+String(n).padStart(2,'0');let info=await sharp('/private/tmp/niho-ref/'+key,{density:n<7?216:72}).resize({width:n<7?240:800,height:800,fit:'inside',withoutEnlargement:true}).webp({quality:86,effort:6}).toFile('dist/media/'+key+'.webp');console.log(key,info.width,info.height)}})()
