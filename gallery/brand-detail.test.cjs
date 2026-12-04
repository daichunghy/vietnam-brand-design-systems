const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(__dirname, 'brand.js'), 'utf8');
const manifest = require('../tokens/index.json');

for (const brand of manifest.brands) {
  test(`brand detail renders specimen, guide and tokens for ${brand.slug}`, async () => {
    const elements = new Map();
    const document = {
      documentElement: {dataset: {assetRoot: "../"}},
      querySelector(selector) {
        if (!elements.has(selector)) {
          elements.set(selector, {
            addEventListener() {},
            style: {setProperty() {}},
            innerHTML: '',
            textContent: '',
            value: '',
          });
        }
        return elements.get(selector);
      },
      querySelectorAll() { return []; },
    };
    const fetch = async url => {
      const file = path.join(root, new URL(url).pathname);
      const content = fs.readFileSync(file, 'utf8');
      return {ok: true, json: async () => JSON.parse(content), text: async () => content};
    };
    await vm.runInNewContext(source, {
      document, fetch, URL, URLSearchParams, window: {},
      location: new URL('https://atlas.test/gallery/brand.html?brand=' + brand.slug),
    });

    const error = document.querySelector('.detail-main').innerHTML;
    assert.equal(error, '', `detail initialization produced an error: ${error}`);
    assert.equal(document.querySelector('#brand-name').textContent, brand.name);
    assert.match(document.querySelector('#ui-specimen').innerHTML, /Constructed interface specimen/);
    assert.match(document.querySelector('#full-guide').innerHTML, /<h1\b/);
    assert.match(document.querySelector('#token-rows').innerHTML, /color\.primary/);
    assert.match(document.querySelector('#source-summary').innerHTML, /brand evidence claims/);
  });
}

for (const [scenario, modernOK, legacyResult, expected] of [
  ['modern write succeeds', true, true, 'HEX copied'],
  ['fallback succeeds', false, true, 'HEX copied'],
  ['fallback returns false', false, false, 'Could not copy to clipboard.'],
  ['fallback throws', false, 'throws', 'Could not copy to clipboard.'],
  ['fallback is unavailable', false, undefined, 'Could not copy to clipboard.'],
]) {
  test(`brand detail copy feedback when ${scenario}`, async () => {
    const listeners = new Map();
    const elements = new Map();
    let selected;
    let fallbackCalls = 0;
    let modernCalls = 0;
    const button = {focus() { document.activeElement = this; }};
    const document = {
      documentElement: {dataset: {assetRoot: "../"}},
      activeElement: button,
      body: {children: [], append(node) { this.children.push(node); }},
      querySelector(selector) {
        if (!elements.has(selector)) elements.set(selector, {
          addEventListener(event, handler) { listeners.set(selector + ':' + event, handler); },
          classList: {add() {}, remove() {}}, style: {setProperty() {}},
          innerHTML: '', textContent: '', value: '',
        });
        return elements.get(selector);
      },
      querySelectorAll() { return []; },
      createElement(tag) {
        assert.equal(tag, 'textarea');
        return {style: {}, select() { selected = this.value; document.activeElement = this; },
          remove() { document.body.children.splice(document.body.children.indexOf(this), 1); }};
      },
    };
    if (legacyResult !== undefined) document.execCommand = command => {
      fallbackCalls++;
      assert.equal(command, 'copy');
      if (legacyResult === 'throws') throw new Error('Simulated copy error');
      return legacyResult;
    };
    const fetch = async url => {
      const content = fs.readFileSync(path.join(root, new URL(url).pathname), 'utf8');
      return {ok: true, json: async () => JSON.parse(content), text: async () => content};
    };
    await vm.runInNewContext(source, {
      document, fetch, URL, URLSearchParams, window: {},
      location: new URL('https://atlas.test/gallery/brand.html?brand=viettel'),
      clearTimeout() {}, setTimeout() { return 1; },
      navigator: {clipboard: {async writeText(value) {
        modernCalls++;
        assert.equal(value, '#EE0033');
        if (!modernOK) throw new Error('Simulated refusal');
      }}},
    });
    listeners.get('#brand-palette:click')({target: {
      closest() { return {dataset: {copy: '#EE0033'}}; },
    }});
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(document.querySelector('#toast').textContent, expected);
    assert.equal(modernCalls, 1);
    assert.equal(fallbackCalls, !modernOK && legacyResult !== undefined ? 1 : 0);
    if (fallbackCalls) assert.equal(selected, '#EE0033');
    assert.equal(document.body.children.length, 0);
    assert.equal(document.activeElement, button);
  });
}
