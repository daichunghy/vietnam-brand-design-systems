const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const location = new URL('https://atlas.test/gallery/index.html');
const manifest = require('../tokens/index.json');

async function gallery() {
  const elements = new Map();
  const document = {
    documentElement: { dataset: { assetRoot: '../' } },
    querySelector(selector) {
      if (!elements.has(selector)) {
        elements.set(selector, {
          value: '',
          events: {},
          addEventListener(name, handler) { this.events[name] = handler; },
        });
      }
      return elements.get(selector);
    },
  };
  const fetch = async (url) => {
    const file = path.join(root, new URL(url).pathname);
    const body = fs.readFileSync(file, 'utf8');
    return {ok: true, json: async () => JSON.parse(body), text: async () => body};
  };
  await vm.runInNewContext(source, { document, fetch, URL, URLSearchParams, location });
  return (query, industry = '', evidence = '') => {
    const search = document.querySelector('#search');
    search.value = query;
    document.querySelector('#industry').value = industry;
    document.querySelector('#source').value = evidence;
    search.events.input();
    const html = document.querySelector('#brand-grid').innerHTML;
    return { html, empty: !document.querySelector('#empty-state').hidden };
  };
}

for (const [query, slug] of [
  ['    BACH HOA XANH ', 'bach-hoa-xanh'],
  ['the gioi di dong', 'the-gioi-di-dong'],
  ['Phuc Long', 'phuc-long'],
  ['hoa phat', 'hoa-phat'],
  ['Bách Hóa Xanh'.normalize('NFD'), 'bach-hoa-xanh'],
  ['Thế Giới Di Động', 'the-gioi-di-dong'],
]) {
  test(`directory search finds ${slug} for ${query}`, async () => {
    const {html, empty} = (await gallery())(query);
    assert.equal(empty, false);
    assert.ok(html.includes(`data-compare="${slug}"`));
    const brand = manifest.brands.find(brand => brand.slug === slug);
    assert.ok(html.includes(brand.name));
  });
}

test('search still combines industry and evidence filters', async () => {
  const search = await gallery();
  const brand = manifest.brands.find(brand => brand.slug === 'the-gioi-di-dong');
  assert.ok(search('the gioi di dong', brand.industry, 'unverified').html.includes('data-compare="the-gioi-di-dong"'));
  assert.equal(search('the gioi di dong', 'an unrelated industry').empty, true);
});

test('empty and unmatched queries still behave normally', async () => {
  const search = await gallery();
  assert.equal((search('').html.match(/data-compare=/g) || []).length, manifest.brands.length);
  assert.equal(search('zz-invalid-not-a-brand-zz').empty, true);
});
