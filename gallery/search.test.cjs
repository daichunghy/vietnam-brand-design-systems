const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const manifest = require('../tokens/index.json');

async function gallery(query = "") {
  const location = new URL('https://atlas.test/gallery/index.html' + query);
  const history = {state: null, replaceState(_state, _unused, next) {location.href = next.href;}};
  const elements = new Map();
  class FakeElement {
    constructor(selector) {
      this.selector = selector;
      this.events = {};
      this.value = '';
      this.attributes = new Map();
      this.classes = new Set();
      this.classList = { add: name => this.classes.add(name), remove: name => this.classes.delete(name), toggle: (name, on) => on ? this.classes.add(name) : this.classes.delete(name) };
    }
    setAttribute(name, value) { this.attributes.set(name, value); }
    addEventListener(name, handler) { this.events[name] = handler; }
    querySelector() { return null; }
    querySelectorAll() { return []; }
    focus() { document.activeElement = this; }
    closest(selectors) {
      if (selectors === '[data-compare]' && this.dataset?.compare) return this;
      if (selectors === '[data-remove-compare]' && this.dataset?.removeCompare) return this;
      const name = { '#search': 'input', '#industry': 'select', '#source': 'select', '#editor': 'textarea' }[this.selector];
      return name && selectors.split(', ').includes(name) ? this : null;
    }
  }
  const document = {
    documentElement: { dataset: { assetRoot: '../' } },
    events: {},
    addEventListener(name, handler) { this.events[name] = handler; },
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, new FakeElement(selector));
      return elements.get(selector);
    },
  };
  const fetch = async (url) => {
    const file = path.join(root, new URL(url).pathname);
    const body = fs.readFileSync(file, 'utf8');
    return {ok: true, json: async () => JSON.parse(body), text: async () => body};
  };
  await vm.runInNewContext(source, { document, fetch, history, clearTimeout: () => {}, setTimeout: () => {}, HTMLElement: FakeElement, CSS: {escape: value => value}, URL, URLSearchParams, location });
  const queryDirectory = (query, industry = '', evidence = '') => {
    const search = document.querySelector('#search');
    search.value = query;
    document.querySelector('#industry').value = industry;
    document.querySelector('#source').value = evidence;
    search.events.input();
    const html = document.querySelector('#brand-grid').innerHTML;
    return { html, empty: !document.querySelector('#empty-state').hidden };
  };
  queryDirectory.press = (target, options = {}, dialogOpen = false) => {
    document.querySelector('#detail-dialog').open = dialogOpen;
    const element = document.querySelector(target);
    element.focus();
    const event = {
      key: 'k', ctrlKey: true, metaKey: false, target: element,
      preventDefault() { this.defaultPrevented = true; },
      ...options,
    };
    document.events.keydown(event);
    return { focused: document.activeElement.selector, prevented: !!event.defaultPrevented };
  };
  queryDirectory.toggleCompare = (slug) => {
    const grid = document.querySelector('#brand-grid');
    const htmlBefore = grid.innerHTML;
    const pick = new FakeElement('compare-button');
    pick.dataset = { compare: slug };
    pick.textContent = 'Compare';
    pick.focus();
    const toggle = () => {
      grid.events.click({ target: pick });
      return {
        pressed: pick.attributes.get('aria-pressed'),
        selected: pick.classes.has('selected'),
        label: pick.textContent,
        trayHidden: document.querySelector('#compare-tray').hidden,
        gridUnchanged: grid.innerHTML === htmlBefore,
      };
    };
    return [toggle(), toggle()];
  };
  queryDirectory.add = (slug) => {
    const pick = new FakeElement('compare-button');
    pick.dataset = { compare: slug };
    document.querySelector('#brand-grid').events.click({ target: pick });
    return pick.attributes.get('aria-pressed');
  };
  queryDirectory.tray = () => ({
    count: document.querySelector('#compare-count').textContent,
    html: document.querySelector('#compare-selection').innerHTML,
  });
  queryDirectory.remove = (slug) => {
    const button = new FakeElement('remove-button');
    button.dataset = { removeCompare: slug };
    button.focus();
    document.querySelector('#compare-selection').events.click({ target: button });
  };
  queryDirectory.url = () => new URL(location.href);
  return queryDirectory;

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


test('Ctrl+K or Meta+K focuses search from outside it', async () => {
  const directory = await gallery();
  const expected = { focused: '#search', prevented: true };
  assert.deepEqual(directory.press('#brandmark'), expected);
  assert.deepEqual(directory.press('#brandmark', { ctrlKey: false, metaKey: true }), expected);
});

test('the shortcut does not steal focus from another field or an open dialog', async () => {
  const directory = await gallery();
  assert.deepEqual(directory.press('#editor'), { focused: '#editor', prevented: false });
  assert.deepEqual(directory.press('#industry'), { focused: '#industry', prevented: false });
  assert.deepEqual(directory.press('#detail-dialog', {}, true), { focused: '#detail-dialog', prevented: false });
});

test('the shortcut does not consume IME composition or extra modifier keys', async () => {
  const directory = await gallery();
  for (const options of [{ isComposing: true }, { altKey: true }, { shiftKey: true }, { metaKey: true }, { ctrlKey: false }]) {
    assert.deepEqual(directory.press('#brandmark', options), { focused: '#brandmark', prevented: false });
  }
});

test('already consumed keyboard events leave focus alone', async () => {
  const directory = await gallery();
  assert.deepEqual(directory.press('#brandmark', { defaultPrevented: true }), { focused: '#brandmark', prevented: true });
});

test('adding and removing a compare pick does not rebuild the focused grid', async () => {
  const directory = await gallery();
  const slug = 'viettel';
  const brand = manifest.brands.find(item => item.slug === slug);
  assert.ok(directory('').html.includes(`aria-label="Compare ${brand.name}" aria-pressed="false">Compare</button>`));
  assert.deepEqual(directory.toggleCompare(slug), [
    { pressed: 'true', selected: true, label: 'Compare', trayHidden: false, gridUnchanged: true },
    { pressed: 'false', selected: false, label: 'Compare', trayHidden: true, gridUnchanged: true },
  ]);
});

test('selection remains in the tray across filtering and can free a slot', async () => {
  const directory = await gallery();
  for (const slug of ['viettel', 'phuc-long', 'the-gioi-di-dong']) {
    assert.equal(directory.add(slug), 'true');
  }
  const result = directory('bach hoa xanh');
  assert.doesNotMatch(result.html, /data-compare="viettel"/);
  assert.match(directory.tray().html, /aria-label="Remove Viettel"/);
  assert.match(directory('viettel').html, /aria-label="Compare Viettel" aria-pressed="true">Compare<\/button>/);
  assert.equal(directory.tray().count, '3 selected');
  assert.notEqual(directory.add('bach-hoa-xanh'), 'true');
  directory.remove('viettel');
  assert.equal(directory.tray().count, '2 selected');
  assert.equal(directory.add('bach-hoa-xanh'), 'true');
  assert.equal(directory.tray().count, '3 selected');
  assert.doesNotMatch(directory.tray().html, /aria-label="Remove Viettel"/);
  assert.match(directory.tray().html, /aria-label="Remove Bách Hóa Xanh"/);
});

test('restore only valid distinct comparison slugs, preserving their order and the limit', async () => {
  const page = await gallery('?compare=retired,zalo,zalo,techcombank,momo,fpt');
  const {count, html} = page.tray();
  assert.equal(count, '3 selected');
  assert.deepEqual([...html.matchAll(/data-remove-compare="([^"]+)"/g)].map(([, slug]) => slug),
    ['zalo', 'techcombank', 'momo']);
  assert.match(page('').html, /data-compare="zalo"[^>]*aria-pressed="true"/);
});

test('update the compare URL on removal and keep unrelated params', async () => {
  const page = await gallery('?utm_source=qa');
  page.add('zalo');
  page.add('techcombank');
  assert.equal(page.url().searchParams.get('compare'), 'zalo,techcombank');
  page.remove('zalo');
  assert.equal(page.url().searchParams.get('compare'), 'techcombank');
  page.remove('techcombank');
  assert.equal(page.url().searchParams.get('compare'), null);
  assert.equal(page.url().searchParams.get('utm_source'), 'qa');
  assert.equal(page.tray().count, '0 selected');
});

test('all compare view links retain the resolved picks on the source and Pages mounts', async () => {
  const source = fs.readFileSync(path.join(__dirname, 'compare.js'), 'utf8');
  const compareHtml = fs.readFileSync(path.join(__dirname, 'compare.html'), 'utf8');
  for (const route of ['/gallery/', '/vietnam-brand-design-systems/']) {
    const urlRoot = route === '/gallery/' ? '/' : route;
    const location = new URL(route + 'compare.html?brands=zalo,retired,techcombank', 'https://atlas.test');
    const links = [...compareHtml.matchAll(/<a[^>]+data-return-directory/g)].map(() => ({href:'./'}));
    const grid = {style: {setProperty(){}}, innerHTML:''};
    const document = {
      documentElement:{dataset:{assetRoot:route==='/gallery/'?'../':'./'}},
      querySelector() {return grid;},
      querySelectorAll(selector) {assert.equal(selector,'[data-return-directory]'); return links;},
    };
    const fetch = async asset => {
      const pathname = new URL(asset).pathname;
      assert.ok(pathname.startsWith(urlRoot));
      const body = fs.readFileSync(path.join(root,pathname.slice(urlRoot.length)), 'utf8');
      return {ok:true,json:async()=>JSON.parse(body),text:async()=>body};
    };
    await vm.runInNewContext(source,{document,fetch,URL,URLSearchParams,location});
    assert.equal(links.length,3);
    for (const link of links) {
      const url = new URL(link.href,location);
      assert.equal(url.pathname,route);
      assert.equal(url.searchParams.get('compare'),'zalo,techcombank');
    }
    assert.equal((grid.innerHTML.match(/class='compare-card'/g)||[]).length,2);
    assert.deepEqual([...grid.innerHTML.matchAll(/href='(brand\.html[^']+)'/g)].map(([, href]) => {
      const url = new URL(href.replaceAll('&amp;', '&'), location);
      return [url.pathname, url.searchParams.get('brand'), url.searchParams.get('compare')];
    }), [
      [route + 'brand.html', 'zalo', 'zalo,techcombank'],
      [route + 'brand.html', 'techcombank', 'zalo,techcombank'],
    ]);

  }
});
