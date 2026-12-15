from extract import *
import sys
cdn='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@'+sys.argv[1]+'/dist/nihozaro/media/'
assert re.fullmatch('[a-f0-9]{40}',sys.argv[1])
cards=json.loads((HERE/'dist/cards.json').read_text())
def tr(n,key):
 t=list(dict.fromkeys(norm(k) for k in texts(n)))
 pl=(HERE/'src'/f'{key}.pl').read_text().strip().splitlines()
 assert len(t)==len(pl),(key,len(t),len(pl))
 d=dict(zip(t,pl))
 for z in texts(n):
  v=re.match('^\\s*',z)[0]+d[norm(z)]+re.search('\\s*$',z)[0]
  if z.is_tail:z.getparent().tail=v
  else:z.getparent().text=v
 return pl
def output(n,key):
 for f in n.xpath('.//iframe'):
  if f.get('src'):f.set('data-youtube-src',f.attrib.pop('src'))
  f.set('title','Nihozaro – film na YouTube')
 for a in n.xpath('.//a'):
  url=a.get('href','')
  if url=='/nas-pribeh/':a.set('href','/nasza-historia/')
  elif url=='/clovecina-spoznajme-sa-blizsie/':a.set('href','/nihozaro-uniwersalna-2/')
  elif url=='/vsetky/':a.set('href','/gry-karciane/')
  elif url:a.set('href','/kontakt/')
  else:
   if a.get('data-src','').startswith('https://youtu.be/'):a.set('href',a.get('data-src'))
   a.attrib.pop('data-sub-html',None)
 for item in n.xpath('.//style'):
  item.text=(item.text or '').replace('<!--','').replace('-->','')
 s=''.join(html.tostring(k,encoding='unicode') for k in n).strip()
 assert not re.search(r'(?:<script|on(?:click|load|error)=|chatgpt.site|href="https://www.clovecina)',s)
 assert not re.search('človečin|clovecin|pridať|tínedžer',' '.join(texts(n)),re.I)
 (HERE/'dist'/f'{key}.txt').write_text(s)
 print(key,len(s),len(n.xpath('.//img')))
n=page('home').xpath('//div[@class="welcome"]')[0]
tr(n,'home')
for i,x in enumerate(n.xpath('.//img'),1):
 fn='home-%02d'%(i+45)
 if i in (1,2):fn='gallery-44-01'
 if i in [3,4,5]:fn='home-card-%02d'%(i-2)
 assert (HERE/'dist/media'/(fn+'.webp')).is_file()
 x.set('src',cdn+fn+'.webp')
 if i<10:x.set('alt',cards.get(fn,'Nihozaro Uniwersalna 2' if i<3 else 'Nihozaro'))
for x in n.xpath('.//div[@class="swiper-slide" and not(.//img)]|.//div[contains(@class,"js-swiper-pagination")]'):x.drop_tree()
output(n,'home')
n=page('about').xpath('//main//article/div')[0]
tr(n,'about')
for i,x in enumerate(n.xpath('.//img'),1):
 fn='about-%02d'%(i if i!=6 else 2)
 assert (HERE/'dist/media'/(fn+'.webp')).is_file()
 x.set('src',cdn+fn+'.webp')
 x.set('alt',{1:'Daniela i Alexandra',3:'Pierwsze zamówienia Nihozaro',5:'Rodzina gier Nihozaro',7:'Nihozaro w świecie'}.get(i,''))
output(n,'about')
