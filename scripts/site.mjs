// Bundles the gallery into one self-contained file: site/dist/index.html
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('..', import.meta.url);
const out = await build({ entryPoints: [new URL('site/app.js', root).pathname], bundle: true, minify: true, format: 'iife', write: false });
const html = await readFile(new URL('site/template.html', root), 'utf8');
const notice = await readFile(new URL('THIRD_PARTY_NOTICES.md', root), 'utf8');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
await mkdir(new URL('site/dist/', root), { recursive: true });
await writeFile(new URL('site/dist/index.html', root), html
  .replace('__NOTICE__', () => escape(notice))
  .replace('__SCRIPT__', () => out.outputFiles[0].text.replaceAll('</script', '<\\/script')));
console.log('site/dist/index.html');
