from extract import *
from concurrent.futures import ThreadPoolExecutor
import subprocess
d=page('cat-707').xpath('//*[@class="category__secondDescription"]//img/@src')
k=page('cat-719').xpath('//*[@class="category__secondDescription"]//img/@src')
def get(it):
 i,url=it
 assert url.startswith('https://cdn.myshoptet.com/usr/www.clovecinahra.sk/')
 subprocess.run(['curl','-fsSL','--retry','2',url,'-o',str(BASE/f'gift-{i:02d}')],check=True)
with ThreadPoolExecutor(max_workers=4) as pool:list(pool.map(get,enumerate(d[:6]+[d[6],d[7],k[2],d[-1]],1)))
