const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const pages = [
  ['index.html', 'app.js', ''],
  ['brand.html', 'brand.js', '?brand=techcombank'],
  ['compare.html', 'compare.js', '?brands=techcombank,vietcombank'],
];

async function requests(directory, page, script, location) {
  const html = fs.readFileSync(path.join(directory, page), 'utf8');
  const dataset = { assetRoot: html.match(/data-asset-root="([^"]+)"/)?.[1] };
  const element = { addEventListener() {}, style: { setProperty() {} } };
  const document = { documentElement: { dataset }, querySelector: () => element, querySelectorAll: () => [] };
  const urls = [];
  const fetch = async (input) => {
    urls.push(new URL(input, location).pathname);
    return { ok: false, status: 404 };
  };
  await vm.runInNewContext(fs.readFileSync(path.join(directory, script), 'utf8'),
    { URL, URLSearchParams, document, fetch, location, console, window: {} });
  return urls;
}

const layouts = [
  [__dirname, '/gallery/', '/tokens/index.json', 'source'],
  [process.argv[2] || __dirname, '/vietnam-brand-design-systems/', '/vietnam-brand-design-systems/tokens/index.json', 'Pages'],
];

for (const [directory, route, expected, layout] of layouts) {
  for (const [page, script, search] of pages) {
    test(layout + ' ' + page + ' requests manifest beneath the correct directory', async () => {
      const location = new URL(route + page + search, 'https://example.test');
      assert.deepEqual(await requests(directory, page, script, location), [expected]);
    });
  }
}

test('Pages includes the provenance document linked by the brand guides', () => {
  const source = path.join(__dirname, '..', 'docs', 'PROVENANCE.md');
  const deployed = path.join(layouts[1][0], 'docs', 'PROVENANCE.md');
  assert.deepEqual(fs.readFileSync(deployed), fs.readFileSync(source));
});
