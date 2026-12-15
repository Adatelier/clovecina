from pathlib import Path
from lxml import etree as ET
import sys,json,re
base=Path(__file__).resolve().parents[1]
dist=base/'dist'
media=dist/'media'
cdn='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@'+sys.argv[1]+'/dist/nihozaro/media/'
assert re.fullmatch('[a-f0-9]{40}',sys.argv[1])
cards=json.loads((dist/'cards.json').read_text())
names={44:'Nihozaro Uniwersalna 2',47:'Nihozaro dla par',50:'Nihozaro Rodzice i dzieci',53:'Nihozaro Nastolatek',56:'Zestaw 2 gier Nihozaro — Uniwersalna 2 i dla par',59:'Zestaw 2 gier Nihozaro — Rodzice i dzieci oraz Nastolatek',62:'Zestaw 3 gier Nihozaro — Uniwersalna 2, dla par oraz Rodzice i dzieci',65:'Zestaw 4 gier Nihozaro — Bestsellery'}
feed=ET.Element('SHOP')
for pid in (44,47,50,53):
 images=sorted(media.glob(f'gallery-{pid}-*.webp'))
 if not images:continue
 product=ET.SubElement(feed,'SHOPITEM')
 ET.SubElement(product,'CODE').text=str(pid)
 gallery=ET.SubElement(product,'IMAGES')
 for i,img in enumerate(images):
  alt=cards.get(img.stem,names[pid]+(' – zdjęcie '+str(i+1) if i else ''))
  ET.SubElement(gallery,'IMAGE',description=alt).text=cdn+img.name
 print(pid,len(gallery))
schema=ET.RelaxNG(ET.parse('/private/tmp/niho-ref/products-supplier-v10.rng'))
schema.assertValid(feed)
dist.joinpath('galerie.xml').write_bytes(ET.tostring(feed,encoding="utf-8",xml_declaration=True,pretty_print=True))
