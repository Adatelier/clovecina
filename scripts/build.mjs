import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { Script } from 'node:vm';
const base = new URL('../', import.meta.url);
const file = path => new URL(path, base);
const read = name => readFile(file('src/' + name), 'utf8');
const rebase = css => css.replace(/(url\(\s*["']?)\/(?!\/)/gi, '$1https://www.clovecinahra.sk/');
const [css, headCss, bodyCss, head, before, js, after] = await Promise.all(['clv-all.css','head.css','body.css','head.js','body-before.js','clv-all.js','body-after.js'].map(read));
const outputs = {
  'clv-all.css': rebase(css),
  'clv-all.js': js,
  'clv.css': rebase(css + '\n' + headCss),
  'clv-body.css': rebase(bodyCss),
  'clv-head.js': head,
  'clv-body-before.js': before,
  'clv-body-after.js': after
};
for (const [name, content] of Object.entries(outputs)) {
  if (name.endsWith('.js')) new Script(content, { filename: name });
}
await mkdir(file('dist/'), { recursive: true });
for (const [name, content] of Object.entries(outputs)) await writeFile(file('dist/' + name), content);
console.log('CDN assets generated and JavaScript syntax checked.');
