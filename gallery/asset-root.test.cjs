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

test('All Pages brand guides link to the packaged provenance document', async () => {
  const [directory, route] = layouts[1];
  const origin = 'https://example.test';
  const deployRoot = new URL(route, origin);
  const rootAttribute = fs.readFileSync(path.join(directory, 'brand.html'), 'utf8')
    .match(/data-asset-root="([^"]+)"/)?.[1];
  const script = fs.readFileSync(path.join(directory, 'brand.js'), 'utf8');
  const artifactFile = url => {
    const {origin: actualOrigin, pathname} = new URL(url);
    assert.equal(actualOrigin, deployRoot.origin);
    assert.ok(pathname.startsWith(route), `URL escaped the project path: ${url}`);
    return path.join(directory, pathname.slice(route.length));
  };
  const {brands} = JSON.parse(fs.readFileSync(path.join(directory, 'tokens/index.json')));
  assert.ok(brands.length > 0);
  const source = fs.readFileSync(path.join(__dirname, '..', 'docs', 'PROVENANCE.md'));
  for (const {slug} of brands) {
    const elements = new Map();
    const document = {
      documentElement: {dataset: {assetRoot: rootAttribute}},
      querySelector(selector) {
        if (!elements.has(selector)) elements.set(selector, {
          innerHTML: '', value: '', style: {setProperty() {}}, addEventListener() {},
        });
        return elements.get(selector);
      },
      querySelectorAll() { return []; },
    };
    const fetch = async url => {
      const body = fs.readFileSync(artifactFile(url), 'utf8');
      return {ok: true, text: async () => body, json: async () => JSON.parse(body)};
    };
    const location = new URL('brand.html?brand=' + encodeURIComponent(slug), deployRoot);
    await vm.runInNewContext(script, {URL, URLSearchParams, document, fetch, location, window: {}});
    assert.equal(document.querySelector('.detail-main').innerHTML, '', `Could not render ${slug}`);
    const html = document.querySelector('#full-guide').innerHTML;
    const link = [...html.matchAll(/href="([^"]+)"/g)]
      .map(([, href]) => href)
      .find(href => new URL(href, location).pathname.endsWith('/docs/PROVENANCE.md'));
    assert.ok(link, `No provenance link rendered for ${slug}`);
    assert.deepEqual(fs.readFileSync(artifactFile(link)), source, `Broken provenance link for ${slug}`);
  }
});

for (const [directory, route, , layout] of layouts) {
  if (layout === 'Pages' && !process.argv[2]) continue;
  for (const [input, expected] of [
    ['retired,viettel,vinamilk,techcombank,zalo', 'viettel,vinamilk,techcombank'],
    ['old-one,old-two,viettel,vinamilk', 'viettel,vinamilk'],
    ['viettel,retired,viettel,vinamilk,techcombank', 'viettel,vinamilk,techcombank'],
    ['retired,viettel,retired', null],
  ]) {
    test(layout + ' Compare resolves valid distinct brands in order: ' + input, async () => {
      const location = new URL(route + 'compare.html?brands=' + input, 'https://example.test');
      const html = fs.readFileSync(path.join(directory, 'compare.html'), 'utf8');
      const assetRoot = html.match(/data-asset-root="([^"]+)"/)[1];
      const grid = { innerHTML: '', style: { setProperty() {} } };
      const back = {};
      const requests = [];
      const document = { documentElement: { dataset: { assetRoot } },
        querySelector: () => grid, querySelectorAll: () => [back] };
      const fetch = async url => {
        const file = new URL(url).pathname.slice(layout === 'Pages' ? route.length : 1);
        requests.push(file);
        const body = fs.readFileSync(path.join(layout === 'Pages' ? directory : path.join(directory, '..'), file), 'utf8');
        return { ok: true, text: async () => body, json: async () => JSON.parse(body) };
      };
      const script = fs.readFileSync(path.join(directory, 'compare.js'), 'utf8');
      await vm.runInNewContext(script, { URL, URLSearchParams, document, fetch, location });
      if (expected === null) {
        assert.match(grid.innerHTML, /could not be found/);
        assert.equal(back.href, undefined);
        assert.deepEqual(requests, ['tokens/index.json']);
      } else {
        const details = [...grid.innerHTML.matchAll(/href='(brand\.html[^']+)'/g)]
          .map(([, href]) => new URL(href.replaceAll('&amp;', '&'), location));
        assert.equal(details.map(url => url.searchParams.get('brand')).join(','), expected);
        assert.ok(details.every(url => url.searchParams.get('compare') === expected));
        assert.equal(new URL(back.href).searchParams.get('compare'), expected);
      }
    });
  }
}
