from extract import *
from lxml import etree as ET
import sys
cdn='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@'+sys.argv[1]+'/dist/nihozaro/media/'
assert re.fullmatch('[a-f0-9]{40}',sys.argv[1])
dist=HERE/'dist'
cards=json.loads((dist/'cards.json').read_text())
def lines(k):return (HERE/f'src/{k}.pl').read_text().strip().splitlines()
best=lines('best')
names={56:'Zestaw 2 gier Nihozaro — Uniwersalna 2 i Dla par',59:'Zestaw 2 gier Nihozaro — Rodzice i dzieci oraz Nastolatek',62:'Zestaw 3 gier Nihozaro — Uniwersalna 2, Dla par oraz Rodzice i dzieci',65:'Zestaw 4 gier Nihozaro — Bestsellery'}
feed=ET.Element('SHOP')
for pid in names:
 ref='best' if pid in [59,65] else pid
 a,b=sections(ref)
 txt,attr=collect(ref)
 pl=[best[int(v[1:])] if v.startswith('@') else v for v in lines(ref)]
 assert len(pl)==len(txt)
 if pid==59:
  for i,s in {0:'Dwie gry',1:'na wspólne chwile z dziećmi i nastolatkami.',2:'Rodzice i dzieci, Nastolatek',3:'Oszczędzasz 39,69 zł',5:'Dzieci pytamy, czy umyły zęby. Nastolatka, jak poszła klasówka. Często słyszymy tylko „Dobrze” albo „Nie wiem”.',7:'Dwie rodzinne gry Nihozaro pomagają dzieciom i rodzicom lepiej się poznać.',38:'Dwie gry na różne etapy dorastania',39:'Z dziećmi w wieku od 4 do 10 lat zagrajcie w Rodzice i dzieci, a ze starszymi w Nihozaro Nastolatek. Każda gra otwiera inne rozmowy.',44:'Tak. Każde pudełko to osobna gra. Jedną możecie wybrać dla rodziny z młodszymi dziećmi, drugą dla rodziny z nastolatkiem.',46:'Pamiętasz, kiedy dziecko powiedziało ci coś, czego zupełnie się nie spodziewasz? Jedno pytanie może dać początek takiej chwili również dzisiaj.',68:'Jedno pudełko na wieczór z młodszymi dziećmi',69:'. Drugie na rozmowę z nastolatkiem.'}.items():pl[i]=s
 if pid==65:pl[3]='Oszczędzasz 53,92 zł'
 if pid==56:pl[6]='Oszczędzasz 26,71 zł'
 trans=dict(zip(txt,pl))
 alt={56:['Przyjaciele przy stole','Przyjaciele grają na kocu','','','Para w objęciach','','','Daniela i Saša'],62:['Zestaw trzech gier Nihozaro','Przyjaciele przy stole','Para w objęciach','Rodzice i dzieci podczas gry','','',''],'best':[names[pid],'Przyjaciele grają w Nihozaro','Para w objęciach','Rodzice grają z dziećmi','Rozmowa z nastolatkiem','','','','','Rodzina śmieje się podczas gry w Nihozaro','Daniela i Alexandra']}[ref]
 cover='gallery-%s-01'%pid
 mapping={56:{3:'desc-44-02',4:'desc-44-03',6:'desc-47-03',7:'desc-47-06'},62:{1:cover,5:'desc-44-02',6:'desc-47-03',7:'desc-50-03'},'best':{1:cover,2:'desc-best-02',3:'desc-best-03',4:'desc-best-04',5:'desc-best-05',6:'desc-44-02',7:'desc-47-03',8:'desc-50-03',9:'desc-53-05',10:'desc-best-10',11:'desc-best-11'}}[ref]
 for e in [a,b]:
  for tok in texts(e):
   dest=trans[norm(tok)]
   if dest=='Opinie klientów':dest='Opinie o słowackich wydaniach gier'
   result=re.match('^\\s*',tok)[0]+dest+re.search('\\s*$',tok)[0]
   if tok.is_tail:tok.getparent().tail=result
   else:tok.getparent().text=result
  for x in e.iter():
   for k in ('caption','data-mce-fragment'):x.attrib.pop(k,None)
   if x.get('aria-label'):x.set('aria-label',x.get('aria-label').replace('z 5 hviezdičiek','na 5 gwiazdek'))
   if pid==59 and x.get('id'):x.set('id',x.get('id').replace('clv-bestsellery','clv-rodzina'))
  for i,img in enumerate(e.xpath('.//img'),1):
   name=mapping.get(i)
   if name:img.set('src',cdn+name+'.webp')
   img.set('alt',cards.get(name,alt[i-1]))
   if img.getparent().tag=='a':
    anchor=img.getparent();anchor.set('href',img.get('src'));anchor.set('aria-label','Powiększ kartę – '+img.get('alt'));anchor.set('class','clv-card-zoom')
   assert img.get('src','').split('?')[0].endswith('.webp'),img.get('src')
 if pid==59:
  old=list(b)
  for n in [1,2,3,4]:old[n].drop_tree()
  for node in old[7].xpath('.//article')[:2]+old[12].xpath('.//figure')[:-2]+old[12].xpath('./p'):node.drop_tree()
 for f in b.xpath('.//figure'):
  if 'Uniwersalna 1' in f.text_content():f.drop_tree()
 short=''.join(html.tostring(n,encoding='unicode') for n in a).strip()
 long=html.tostring(b,encoding='unicode',with_tail=False).strip()
 assert not re.search(r'(?:<script|on(?:click|load|error)=|chatgpt.site|href="https://www.clovecina)',short+long)
 assert not re.search(r'človečin|clovecin|pridať|tínedžer|Uniwersalna 1',html.fromstring(long).text_content(),re.I)
 for field,content in [('short',short),('long',long)]:dist.joinpath(f'{pid}-{field}.txt').write_text(content)
 product=ET.SubElement(feed,'SHOPITEM');ET.SubElement(product,'CODE').text=str(pid)
 g=ET.SubElement(product,'IMAGES')
 imgs=[cover]+['desc-best-%02d'%j for j in {56:[2,3],59:[4,5],62:[2,3,4],65:[2,3,4,5]}[pid]]+[s for s in mapping.values() if s in cards and (pid!=59 or s.startswith(('desc-50','desc-53')))]+['desc-best-10','desc-best-11']
 for i,img in enumerate(imgs):
  assert (dist/'media'/(img+'.webp')).is_file()
  ET.SubElement(g,'IMAGE',description=cards.get(img,names[pid]+(' – zdjęcie '+str(i+1) if i else ''))).text=cdn+img+'.webp'
 print(pid,len(short),len(long),len(b.xpath('.//section')),len(b.xpath('.//img')),len(g))
ET.RelaxNG(ET.parse(str(BASE/'products-supplier-v10.rng'))).assertValid(feed)
dist.joinpath('zestawy.xml').write_bytes(ET.tostring(feed,encoding="utf-8",xml_declaration=True,pretty_print=True))
