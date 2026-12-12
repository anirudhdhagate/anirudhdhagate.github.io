import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const pages = JSON.parse(await read('src/pages.json'));
const { renderPage } = await import(new URL('.react-build/render.mjs', root));
for (const page of pages) {
  test(`${page.page}: current build, active nav, assets and theme hooks`, async () => {
    const html = await read(page.page);
    assert.equal(html, renderPage(page));
    assert.ok(html.includes(`<title>${page.title}</title>`));
    assert.ok(html.includes(`<li class="active"><a href="${page.page}">`));
    for (const id of ['wrapper', 'header', 'nav', 'main', 'footer', 'copyright']) {
      assert.equal(html.split(`id="${id}"`).length - 1, 1, id);
    }
    for (const target of pages) assert.ok(html.includes(`href="${target.page}"`));
    assert.ok(html.includes('href="assets/css/main.css"'));
    assert.ok(html.includes('src="assets/js/main.js"'));
  });
}
