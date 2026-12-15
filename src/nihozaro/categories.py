from extract import *
import sys
cdn='https://cdn.jsdelivr.net/gh/Adatelier/clovecina@'+sys.argv[1]+'/dist/nihozaro/media/'
assert re.fullmatch('[a-f0-9]{40}',sys.argv[1])
out=HERE/'dist'
def inner(e,t):
 temp=html.fromstring('<div>'+t+'</div>')
 for k in list(e):e.remove(k)
 e.text=temp.text
 e.extend(list(temp))
def a(path,t):
 return f'<a style="color:#293e2e;font-weight:bold;text-decoration:underline" href="/{path}/">{t}</a>'
u=a('nihozaro-uniwersalna-2','Nihozaro Uniwersalna 2')
p=a('nihozaro-dla-par','Nihozaro dla par')
r=a('nihozaro-rodzice-i-dzieci','Nihozaro Rodzice i dzieci')
t=a('nihozaro-nastolatek','Nihozaro Nastolatek')
b=a('zestaw-4-gier-nihozaro---bestsellery','Bestsellery')
call=a('kontakt','Zadzwoń');email=a('kontakt','napisz')
contact=f'{call} do nas lub {email}. Jesteśmy do Twojej dyspozycji codziennie do 22.00, również w weekendy.'
benefits=[
('Pozwala mówić prawdę','Od 12 lat wsłuchujemy się w ludzkie historie i znamy sekret, o którym chcą mówić nasze relacje. Chcemy uczynić świat lepszym miejscem.<br> Także ten wewnętrzny, bo to od niego wszystko się zaczyna.'),
('Otwiera oczy','Przynosi chwile olśnienia i zachwytu, dzięki którym widzisz przed sobą zupełnie nową osobę, choć znacie się od zawsze.'),
('Jest dla każdego','Czy introwertycy też sobie poradzą? Bez trudu! Pytania dotyczą spraw bliskich nam wszystkim. Możesz dzielić się, czym tylko chcesz, możesz też po prostu słuchać. Możesz być sobą, cokolwiek to w tej chwili oznacza.'),
('Z Nihozaro odnajdziesz siebie','Poznawanie bliskich jest wspaniałe. A przy okazji wyruszysz w fascynującą podróż do siebie. To najpiękniejsza podróż, w jaką możesz się w życiu wybrać. No i jak, walizki spakowane?'),
('To świetny prezent','Co podarować komuś, kto ma wszystko? Nihozaro to osobisty i oryginalny sposób na trafiony prezent. #nieMaZaCo :)'),
('Nikt nie przegrywa','W czasach rywalizacji, wyróżniania się i porównań znajdziesz tu schronienie, w którym niczego nie musisz osiągać. Wygrywasz już w chwili, gdy zaczynasz grać! Bo właśnie robisz ogromny krok ku lepszym relacjom.')]
reviews={719:[
'Kochana Danko, podarowaliśmy waszą grę mojej siostrze i od razu zagraliśmy. Była z nami też nasza mama. Było cuuudownie. Muszę powiedzieć, że jeszcze nigdy nasze spotkanie nie było tak piękne.',
'Dzięki Nihozaro poruszyliśmy z mężem tematy, o których rozmowa nigdy by nam nie przyszła do głowy. Odkryliśmy, jak bardzo nam na sobie zależy i za jak wiele rzeczy się cenimy. O wielu z nich nie mieliśmy pojęcia. Dziękujemy ❤️',
'Dla mnie to niesamowite karty, które zadają mi pytania. Tyle pytań bliskich mojemu sercu, których nikt mi dotąd nie zadał. A nagle odkrywam, że nie tylko ja tak mam. I widzę, że kiedy zaczynam mówić, szczerze opowiadać o tym, co naprawdę mam w sercu, otwiera się wiele innych serc.'],
722:[
'Regularnie gramy w Nihozaro, w wersję uniwersalną, dla rodziców z dziećmi i dla par. Gra podsuwa nam ciekawe tematy, na które nie przyszłoby nam do głowy rozmawiać.',
'Graliśmy w Nihozaro na wakacjach. Dwa małżeństwa. Nocami, do trzeciej. Panowie, początkowo powściągliwi, pięknie się rozgadali. Było coś magicznego w odkrywaniu, ilu rzeczy dowiedzieliśmy się o sobie nawzajem. Choć niektórzy z nas znają się nawet od 30 lat, część tych historii usłyszeliśmy po raz pierwszy.',
'Nihozaro to wspaniała zachęta, by wartościowo spędzać czas z bliskimi. Łagodnie i życzliwie pomaga rozmawiać o sprawach może zapomnianych, omijanych albo tak oczywistych, że się nad nimi nie zastanawiamy. Daje swobodę, uczy szacunku, można grać w zależności od nastroju. Niczego nie nakazuje, nie zachęca do rywalizacji, łączy i uwrażliwia ♥️.'],
725:[
'Na razie wypróbowaliśmy rodzinną wersję Nihozaro. Wozimy ją w samochodzie i właśnie tam, skąd w czasie jazdy nikt nie może wyjść, gra nam się najlepiej. ::)))))) Cała nasza rodzinka ma z tego frajdę. Podoba nam się, że rozmawiamy o rzeczach, które same nie przyszłyby nam do głowy. Poznajemy się z kolejnych stron i przez zabawę wzmacniamy nasze rodzinne więzi. Dziękujemy.',
'Do tej pory graliśmy z babcią i dziećmi w wieku 5 i 7 lat. Świetnie się bawiliśmy. Pytania są fajne, dzieci mają frajdę z wymyślania odpowiedzi, główkują i skupiają się, bo babcia jest naszą surową prowadzącą.',
'Nihozaro Uniwersalna leży u nas na stole w jadalni. Kiedy tylko mamy ochotę, wyciągamy 2–3 pytania, zastanawiamy się, a potem wracamy do codziennych zajęć. A że dzieciom też bardzo się podoba, pod choinką znajdą specjalne wydanie dla siebie.']}
for i in [707,719,722,725,728,731]:
 d=page(f'cat-{i}').xpath('//*[@class="category__secondDescription"]')[0]
 why=d.xpath('./div[@class="why-clovecina-section"]')
 if why:
  why=why[0]
  why.xpath('.//h2')[0].text='Dlaczego ludzie kochają Nihozaro?'
  slider=why.xpath('.//*[contains(@class,"swiper-container")]')[0];slider.set('class',slider.get('class')+' clv-gift-benefits');slider.set('tabindex','0');slider.set('aria-label','Dlaczego Nihozaro?')
  for j,(node,(title,detail)) in enumerate(zip(why.xpath('.//*[@class="why-clovecina-item"]'),benefits,strict=True),1):
   icon=node.xpath('.//img')[0];icon.set('src',cdn+f'gift-{j:02d}.webp');icon.set('alt',title);icon.set('loading','lazy')
   inner(node[1],f'<strong>{title}</strong>');inner(node[2],detail)
 if i!=731:
  s=d.xpath('./section')[0]
  if i in (707,728):
   title='Świąteczny poradnik prezentowy'
   lead='Co sprawi radość osobom, na których Ci zależy? Możliwość, by <strong>się wygadać, zostać wysłuchanym i usłyszeć tych, których kochają</strong>. Wybierz prezent w zależności od tego, z kim będą się nim cieszyć. Przyda się w święta i przez cały rok.'
   blocks=[('Wspólny wieczór z bliskimi',[f'Z przyjaciółmi, przy rodzinnym stole lub w odwiedzinach u mamy sięgnij po {u}. Sprawdzi się, jeśli znacie się od lat i chcecie pójść w rozmowie o krok dalej.',f'Na randkę, rocznicę lub zwyczajny wieczór we dwoje jest {p}.']),('Zabawa z dziećmi i nastolatkami',[f'{r} to prezent od babci, dziadka lub rodziców dla dzieci w wieku od 4 do 10 lat.',f'Dla starszych dzieci od 13. roku życia wybierz {t}.'])]
   promo=f'Chcesz wybrać prezenty dla całej rodziny i przyjaciół? W korzystnym zestawie {b} znajdziesz cztery gry. <strong>Zaoszczędzisz 53,92 zł</strong> w porównaniu z zakupem gier osobno.'
   helptext='<strong>Potrzebujesz pomocy w wyborze?</strong> '+contact
  elif i==719:
   title='Co sprawi radość każdej kobiecie?'
   lead='Kiedy może <strong>się wygadać</strong>, kiedy ktoś jej <strong>naprawdę słucha</strong> i kiedy sama może <strong>usłyszeć tych, których kocha.</strong>'
   blocks=[('Gry na wspólne chwile',[f'Z przyjaciółkami i mamą zagra w {u}, z partnerem w {p}, a z dziećmi w {r}. Ze starszymi z kolei w {t}.'])]
   promo=f'Możesz podarować jej wszystkie te gry i jeszcze <strong>zaoszczędzić 53,92 zł</strong>, wybierając zestaw {b}.'
   helptext='<strong>Jeszcze przed chwilą trwały poszukiwania oryginalnego prezentu na święta. A teraz już go masz.</strong> Potrzebujesz porady? '+contact
  elif i==722:
   title='Okaż mu zainteresowanie i ciekawość, dzięki której znów poznasz go z nieco innej strony!'
   lead='Prezent, z którego będzie korzystał w święta i przez cały rok.'
   blocks=[('Gry na wspólne chwile',[f'Z przyjaciółmi zagra w {u}, z partnerką w {p}. A z dziećmi, zarówno młodszymi, jak i starszymi, w {r} oraz {t}.'])]
   promo=f'Jeśli przy okazji lubisz oszczędzać, w zestawie {b} znajdziesz wszystkie te gry razem i <strong>zaoszczędzisz 53,92 zł!</strong>'
  else:
   title='Poradnik prezentowy dla dzieci i nastolatków'
   lead=''
   blocks=[('Dla dzieci',[f'{r} to świetny prezent od babci, dziadka lub rodziców. Dla dzieci w wieku od 4 do 10 lat.']),('Dla nastolatków',[f'{t} to idealna gra dla starszych dzieci od 13. roku życia.'])]
   promo=f'Chcesz wybrać prezenty także dla reszty rodziny i przyjaciół? Nasz zestaw {b} w korzystnej cenie ucieszy i małych, i dużych. <strong>Zaoszczędzisz 53,92 zł</strong> w porównaniu z zakupem gier osobno.'
   helptext='<strong>Masz pytanie lub potrzebujesz porady?</strong> '+contact+' :)'
   perex=page('cat-725').xpath('//*[@class="category-perex"]')[0][-1]
   perex.set('id','clv-prezenty-film');perex[0].set('title','Prezenty dla dzieci i nastolatków – film')
   (out/'cat-725-top.txt').write_text(html.tostring(perex,encoding='unicode'))
  s.set('aria-label',title)
  inner(s[0][0],'<span aria-hidden="true" style="margin-right:.35em">🎁</span>'+title)
  if lead:inner(s[0][1],lead)
  for extra in list(s[1])[len(blocks):]:s[1].remove(extra)
  for card,(heading,lines) in zip(s[1],blocks,strict=True):
   inner(card[0],heading)
   for para,text in zip(card.xpath('.//p'),lines,strict=True):inner(para,text)
  inner(s[2].xpath('.//p')[0],promo)
  if i!=722:inner(s[3][0],helptext)
  for x in s.xpath('.//img'):
   filename=x.get('src').split('/')[-1].split('?')[0]
   opts=[('46-2',7,'Wspólna gra z przyjaciółmi'),('78-5',8,'Nihozaro dla par'),('clv-poradna-deti',9,'Rodzice i dzieci'),('close.jpg',9,'Rodzice i dzieci'),('278_',53,'Nihozaro Nastolatek'),('303_',65,'Zestaw czterech gier Nihozaro'),('daniela',10,'Daniela i Alexandra')]
   sel=next(((key,alt) for prefix,key,alt in opts if filename.startswith(prefix)),None)
   if not sel:
    parent=x.getparent()
    if parent.tag=='a':parent.getparent().remove(parent)
    else:parent.remove(x)
    continue
   n,alt=sel
   x.set('src',cdn+(f'gift-{n:02d}.webp' if n<20 else f'gallery-{n}-01.webp'));x.set('alt',alt);x.set('loading','lazy')
  if i in reviews:
   rev=d.xpath('./section')[1]
   rev.set('aria-label','Wasze doświadczenia z Nihozaro');rev[0].text='Wasze doświadczenia z Nihozaro'
   for q,text in zip(rev.xpath('.//blockquote'),reviews[i],strict=True):
    inner(q[-1],'„'+text+'”')
    for stars in q.xpath('.//*[@aria-label]'):stars.set('aria-label','5 na 5 gwiazdek')
   last=rev.xpath('.//a')[-1];last.set('href','/nihozaro-dla-par/#clv-parova-hodnotenia');last.text='Więcej opinii o Nihozaro'
 for st in d.xpath('./style'):d.remove(st)
 val=''.join(html.tostring(el,encoding='unicode') for el in d).strip()
 assert not re.search(r'človečin|clovecinahra|onerror|<script|javascript:|[ľťšžčďĽŤŠŽČĎ]|€|\bEUR\b',val,re.I),(i,re.findall('.{0,14}[ľťšžčďĽŤŠŽČĎ].{0,30}',val))
 assert all(a.startswith(('/nihozaro-','/zestaw','/kontakt/','tel:')) for a in d.xpath('.//a/@href')),d.xpath('.//a/@href')
 (out/f'cat-{i}.txt').write_text(val)
 print(i,len(val),len(d.xpath('.//img')),len(d.xpath('.//a')))
