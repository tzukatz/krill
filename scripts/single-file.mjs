// Turns dist/ into one self-contained HTML file (dist/fathom.html) you can open
// straight from disk or share as a single file. Run after `vite build`.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
let html = readFileSync(join(dist, 'index.html'), 'utf8');

html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/, (_, p) => {
  const js = readFileSync(join(dist, p), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="module">${js}</script>`;
});
html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/, (_, p) => `<style>${readFileSync(join(dist, p), 'utf8')}</style>`);
html = html.replace(/href="\.\/favicon\.svg"/, () => `href="data:image/svg+xml,${encodeURIComponent(readFileSync(join(dist, 'favicon.svg'), 'utf8'))}"`);

if (/src="\.\/assets|href="\.\/assets/.test(html)) throw new Error('an asset was not inlined');
writeFileSync(join(dist, 'fathom.html'), html);
console.log(`wrote dist/fathom.html (${(html.length / 1024).toFixed(0)} KB)`);
