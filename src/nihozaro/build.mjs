import {readFileSync as read, writeFileSync as write} from 'node:fs';
import {Script} from 'node:vm';
const local=file=>read(new URL(file,import.meta.url),'utf8');
const root='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@';
const rev={main:'0ee42c95226c4f1c9f12a6f1720716095d959dac',after:'1b24611e34369620412d346fc66e885be36dc3de'};
async function get(name,key){
  if(process.argv[2])return read(process.argv[2]+'/'+name,'utf8');
  const response=await fetch(root+rev[key]+'/dist/'+name);if(!response.ok)throw Error(name);
  return response.text()
}
const main=await get('clv-all.js','main'),after=await get('clv-body-after.js','after');
const video=main.slice(main.indexOf('var turskyYoutubeVideosEnabled'),main.indexOf('var lightGallery;'));
const extras=after.slice(after.indexOf('/* Universal product description rendering'));
if(!video.includes('function fixYoutubeVideos()')||!extras.includes('function initUni2IconPagination()'))throw Error('Missing source');
let js=local('layout.js')+'\n;'+local('app-panel.js')+'\n;'+local('storefront.js')+'\n;'+local('offers.js')+'\n;(()=>{if(location.hostname!=="833310.myshoptet.com")return;\n'+video+'\n'+extras+'\n})();';
for(const [a,b] of Object.entries({'Prehrať video':'Odtwórz film','Načítava sa video…':'Wczytywanie filmu…','Video sa nenačítalo. Skúsiť znova':'Nie udało się wczytać filmu. Spróbuj ponownie','Video nie je dostupné. Skúsiť znova':'Film jest niedostępny. Spróbuj ponownie','Posúvanie kariet':'Przewijanie kart','Predchádzajúce karty':'Poprzednie karty','Ďalšie karty':'Następne karty','Zobraziť skupinu kariet':'Pokaż grupę kart'}))js=js.replaceAll(a,b);
if(/expressCheckout|fbq\(|gtag\(|ttq\./i.test(js))throw Error('Unwanted integration');
new Script(js);
write(new URL('../dist/storefront.js',import.meta.url),js);
write(new URL('../dist/storefront.css',import.meta.url),local('storefront.css')+'\n'+local('layout.css')+'\n'+local('offers.css')+'\n'+local('app-panel.css'));

