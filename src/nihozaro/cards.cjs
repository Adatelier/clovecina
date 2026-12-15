// Nihozaro — Polish text component renderer. Each card is typeset from text, not scanned.
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path'),sharp=require('sharp');
const dir=path.join(__dirname,'../dist/media/'),font=process.env.GT_SUPER_OTF||path.join(process.env.HOME,'Downloads/GTSuperText-Medium.otf');
if(!GlobalFonts.registerFromPath(font,'GTCard'))throw Error('Missing GT Super Text');
const pair=fs.readFileSync(path.join(__dirname,'47.pl'),'utf8').trim().split('\nATTR\n')[1].split('\n').slice(3,9);
const colors={
u:['#fff7d6','#fcefae'],b:['#e2f1f5','#c6e8f0'],l:['#e5e3ef','#d1cde7'],
p:['#ffead5','#ffd5af'],i:['#e6dfe0','#dbd0d1'],f:['#f0f2c0','#e8ec9e'],r:['#ffd4b1','#f9c8a0'],s:['#d5e0f2','#cbd8ed'],
a:['#e6e1fa','#d9d0f7'],c:['#def8f7','#b8f1ef'],y:['#fff7b9','#fff07b'],o:['#f8dbc1','#f7c198'],g:['#f9ffd0','#eaff80']};
const groups={
 'home-card':[[1,'u','Gdyby można było jeszcze raz przeżyć jeden moment, który by to był?',7],[2,'b','Co jest dla ciebie wyjątkowego w naszej relacji?',-6],[3,'l','Którą ze swoich cech uważasz za oczywistą, choć zasługuje na podziw?',10]],
 'desc-44':[[2,'u','Co lubisz w swoim życiu?',7],[3,'b','Do jakich wydarzeń często wracasz myślami?',-6],[4,'l','Czy moje zachowanie kiedykolwiek wzbudziło w tobie wątpliwości co do mojej lojalności wobec ciebie?',12]],
 'desc-47':pair.map((q,i)=>[i+3,i<3?'p':'i',q]),
 'desc-50':[[3,'f','Dlaczego mamy są ważne dla rodziny?'],[4,'f','Co chcesz robić, gdy masz tatę tylko dla siebie?'],[5,'f','Kiedy ostatnio cię zdenerwowaliśmy? Co cię wtedy rozzłościło?'],[6,'r','Jakie dary przyniosły ci twoje dzieci? Spróbuj je nazwać dla każdego dziecka z osobna.'],[7,'r','Jakie mocne strony ma każde z twoich dzieci? W czym, twoim zdaniem, potrzebują więcej wsparcia i akceptacji?'],[8,'r','Jak chcesz, żeby wyglądała twoja relacja z dziećmi, kiedy dorosną?'],[9,'s','Gdyby wasza rodzina miała nazwę, jak by brzmiała? Niech każde z was powie, dlaczego akurat taka nazwa przyszła mu do głowy.'],[10,'s','Rodzina siada w kręgu. Tata siada naprzeciwko mamy (może ją wziąć za ręce) i opowiada jej przy dzieciach, co w niej ceni, co według niego robi dla rodziny i za co jej dziękuje.'],[11,'f','Rodzice i dzieci',0,true],[12,'r','Rodzice',0,true],[13,'s','Rodzina',0,true]],
 'desc-53':[[3,'a','W czym chcesz od nas więcej zaufania i swobody?',7],[4,'c','Co jest twoim zdaniem największą siłą naszej przyjaźni?',-6],[5,'y','Kiedy najbardziej brakowało ci zrozumienia i czego wtedy było ci potrzeba?',12],[6,'o','Co w zachowaniu chłopaka lub dziewczyny byłoby dla ciebie sygnałem ostrzegawczym?',7],[7,'g','Co uważasz za niesprawiedliwe na świecie i jak dorośli powinni to zmienić?',-6]],
 'gallery-44':[[2,'u','Jaka cecha wyróżnia twoją rodzinę i jak ci to pomogło w życiu?'],[3,'u','Co lubisz w swoim życiu?'],[4,'u','Z którego swojego „nie” ostatnio czujesz dumę?'],[5,'u','Jakie największe zmiany widzisz we mnie, odkąd mnie znasz?'],[6,'u','Na luzie',0,true],[7,'b','Odwaga',0,true],[8,'b','Która decyzja w twoim życiu była jak dotąd najtrudniejsza? Co ci przyniosła?'],[9,'b','Kto jest ci najbliższy na tym etapie życia? Co wnoszą do twojego życia?'],[10,'b','Jak mnie postrzegasz jako człowieka? Opisz mnie jednym słowem, zdaniem, obrazem.'],[11,'b','Czy są w twoim życiu wydarzenia, do których często wracasz myślami? Jakie? Dlaczego wciąż są w tobie żywe?'],[12,'l','Godzina prawdy',0,true],[13,'l','Gdyby to była nasza ostatnia rozmowa, co mam koniecznie wiedzieć?'],[14,'l','O co bogatsze jest dzięki mnie twoje życie?'],[15,'l','Gdyby wymazano ci pamięć i można było zachować tylko jedno wspomnienie, które by to było?'],[16,'l','Czy jest coś, co chcemy sobie wybaczyć albo za co chcemy się przeprosić?']],
 'gallery-47':[[2,'p','Do której sytuacji w naszym związku chcesz wrócić i zachować się inaczej? Jak?'],[3,'p','Przypomnij sobie chwilę lub okres, kiedy dotarło do ciebie, że chcesz ze mną być. Jakie były twoje główne powody? Co cię do mnie przyciągnęło?'],[4,'p','W jakich sprawach możesz na mnie w pełni polegać, a w jakich widzisz u mnie jeszcze pole do poprawy?'],[5,'p','Jak rozumiesz zdrowy, pełen życia związek? Jak wygląda w twoich oczach?'],[6,'p','Związek',0,true],[7,'i','Intymność',0,true],[8,'i','Co na pewno cię rozpala, a co z kolei zupełnie „wyłącza”?'],[9,'i','Co dziś powiesz o seksualności sobie z czasów nastoletnich? Co warto już wtedy wiedzieć z tego, czego nauczyło cię życie?'],[10,'i','Jak według ciebie wygląda kochanie się, które daje ci siłę?']],
 'gallery-50':[[2,'f','Gdyby cały dzień mógł wyglądać tak, jak chcesz, co byśmy robili? Co byłoby dozwolone?'],[3,'f','Narysujmy naszą rodzinę. Możemy zrobić to razem albo każdy osobno, a potem pokażemy sobie rysunki.'],[4,'f','Czy przeszkadza ci coś, co robią twoi rodzice? Jak ma to wyglądać inaczej?'],[5,'f','Co bywa dla ciebie trudne w przyjaźni?'],[6,'f','Gdyby trzeba było opisać siebie trzema słowami, które by to były?'],[7,'r','Spróbuj opisać relację z każdym ze swoich dzieci. Co ci daje, w czym jest wyjątkowa, a co może być w niej trudniejsze?'],[8,'r','Jakie mocne strony ma każde z twoich dzieci? W czym, twoim zdaniem, potrzebują więcej wsparcia i akceptacji?'],[9,'r','Opisz każde ze swoich dzieci trzema słowami, które najlepiej je oddają.'],[10,'s','Rodzice poświęcą dzieciom godzinę, podczas której zgodzą się na wszystko, co dzieci zechcą z nimi robić. Mogą bawić się w dowolny sposób albo spędzić czas dokładnie tak, jak wymarzą sobie dzieci.'],[11,'s','Wprowadźcie radę rodzinną. Wybierzcie dzień tygodnia, w którym będzie się regularnie odbywać. Na radzie każdy może powiedzieć, co mu się w rodzinie podoba, a co nie i co chciałby zmienić. Przyjmijcie szczerość z radością i doceńcie ją. Nigdy nie wypominajcie nikomu propozycji, którą odważył się podzielić z innymi.'],[12,'f','Rodzice i dzieci',0,true],[13,'r','Rodzice',0,true],[14,'s','Rodzina',0,true]]
};
function draw(name,[id,k,txt,rot=0,back=false]){
 const teen=name==='desc-53',flat=name==='desc-47',fam=name==='desc-50',pair=name.startsWith('gallery-47'),uni=name.includes('44'),heart=['i','p'].includes(k);
 const w=1000,h=flat?608:rot?(Math.abs(rot)>9?760:723):750;
 const a=createCanvas(w,h),c=a.getContext('2d');const [base,pigment]=colors[k];
 let scale=flat?1:rot?.85:pair?.535:.92;
 if(!rot&&!flat){c.fillStyle='#fff';c.fillRect(0,0,w,h)}
 c.translate(w/2,h/2);c.rotate(rot*Math.PI/180);c.scale(scale,scale);c.translate(-500,-304);
 if(rot||fam){c.shadowColor='#492c1723';c.shadowBlur=rot?19:10;c.shadowOffsetY=rot?12:5}
 c.fillStyle=back?({f:'#e1e478',r:'#fbaa76',s:'#b6c8e6',i:'#ae9b93',p:'#fa985f',b:'#bfe4ef',u:'#fcf0b5',l:'#c6c1df'}[k]):base;
 c.beginPath();c.roundRect(0,0,1000,608,flat?0:36);c.fill();c.shadowColor='transparent';
 c.fillStyle=back?'#363a3c':pigment;
 c.beginPath();c.ellipse(500,114,61,58,0,0,2*Math.PI);c.fill();
 const figure=heart?'M391 200H609Q609 222 537 251C624 214 662 328 502 378C657 433 607 538 512 489L608 550H392L488 489C387 541 351 430 498 378C338 328 376 213 463 251Q391 222 391 200Z':uni?'M391 200H609L500 264C645 198 645 400 500 334C355 400 355 198 500 264L609 400L500 475L391 400L500 334L500 475Q610 475 610 550H390Q390 475 500 475Z':'M391 200H609Q609 254 510 254V263Q608 263 608 316Q608 369 510 369V378Q608 378 608 431Q608 484 510 484V493Q608 493 608 550H392Q392 493 490 493V484Q392 484 392 431Q392 378 490 378V369Q392 369 392 316Q392 263 490 263V254Q391 254 391 200Z';
 c.fill(new (require('@napi-rs/canvas').Path2D)(figure));c.fillStyle='#242824';c.textAlign='center';c.textBaseline='middle';
 function set(text,x,y,maxW,maxH,size){
 for(;size>18;size--){c.font=size+'px GTCard';let lines=[],line='';
 for(let word of text.split(' ')){if(line&&c.measureText(line+' '+word).width>maxW){lines.push(line);line=''}line+=(line?' ':'')+word}lines.push(line);if(lines.length*size*1.12>maxH||lines.some(l=>c.measureText(l).width>maxW))continue;
 lines.forEach((v,j)=>c.fillText(v,x,y+(j-(lines.length-1)/2)*size*1.12));break}}
 if(back){set(k==='s'?'Wyzwanie':'Pytanie',195,308,300,150,56);c.fillStyle='#fff5d4';c.lineWidth=4;c.strokeStyle='#363a3c';c.beginPath();c.roundRect(665,245,268,125,58);c.fill();c.stroke();c.fillStyle='#303334';set(txt,799,307,213,101,42)}
 else set(txt,500,304,910,405,flat?71:69);
 return [name+'-'+String(id).padStart(2,'0'),txt,a.toBuffer('image/png')]
}
(async()=>{let alt={};for(const [group,rows] of Object.entries(groups))for(const row of rows){let [key,txt,img]=draw(group,row);alt[key]=txt;await sharp(img).webp({quality:90,effort:5}).toFile(dir+key+'.webp')}fs.writeFileSync(path.join(__dirname,'../dist/cards.json'),JSON.stringify(alt,null,2))})()

