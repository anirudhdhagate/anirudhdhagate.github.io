import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const dir = new URL('.react-build/', root);
await mkdir(dir, { recursive: true });
const output = new URL('render.mjs', dir);
await build({
  entryPoints: [new URL('src/render.jsx', root).pathname],
  outfile: output.pathname, bundle: true, platform: 'node', format: 'esm',
  packages: 'external', define: { 'process.env.NODE_ENV': '"production"' },
});
const { renderPage } = await import(output);
const pages = JSON.parse(await readFile(new URL('src/pages.json', root), 'utf8'));
await Promise.all(pages.map(page => writeFile(new URL(page.page, root), renderPage(page))));
