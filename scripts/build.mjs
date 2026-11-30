import { readFile, mkdir, writeFile } from 'node:fs/promises';

const base = new URL('../', import.meta.url);
const file = path => new URL(path, base);
const css = await readFile(file('src/clv-all.css'), 'utf8');
const js = await readFile(file('src/clv-all.js'), 'utf8');
await mkdir(file('dist/'), { recursive: true });
await writeFile(file('dist/clv-all.css'), css.replace(/(url\(\s*["']?)\/(?!\/)/gi, '$1https://www.clovecinahra.sk/'));
await writeFile(file('dist/clv-all.js'), js);
console.log('Baseline CDN assets generated.');
