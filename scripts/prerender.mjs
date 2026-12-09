// Post-build step: renders the academic CV to static HTML and injects it, plus JSON-LD,
// into dist/index.html. Crawlers (Google Scholar, link previews, curl) then see the full CV.
//
// Progressive enhancement: the static HTML has every <details> open, so the content is
// readable without JavaScript. A tiny inline script (in index.html, right after #root)
// collapses them before first paint when JS runs; React then hydrates the same markup.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = resolve(import.meta.dirname, '..');
const htmlPath = resolve(root, 'dist/index.html');

const vite = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});

try {
  const { render, jsonLd } = await vite.ssrLoadModule('/src/entry-server.tsx');

  // Open every <details> in the static markup (no-JS readers see everything).
  const appHtml = render().replace(/<details(?=[\s>])/g, '<details open=""');

  let html = await readFile(htmlPath, 'utf8');
  const rootTag = '<div id="root"></div>';
  const ldMarker = '<!--app-jsonld-->';
  if (!html.includes(rootTag)) throw new Error(`prerender: ${rootTag} not found in dist/index.html`);
  if (!html.includes(ldMarker)) throw new Error(`prerender: ${ldMarker} not found in dist/index.html`);

  html = html
    .replace(rootTag, `<div id="root">${appHtml}</div>`)
    .replace(ldMarker, `<script type="application/ld+json">\n${jsonLd()}\n</script>`);

  await writeFile(htmlPath, html);
  console.log(`prerender: wrote ${htmlPath} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
} finally {
  await vite.close();
}
