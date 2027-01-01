const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..', 'tokens');
const { brands } = require(path.join(root, 'index.json'));

// The repository's color exports are flat, opaque #RRGGBB values.
// The Python validator separately validates the underlying DTCG objects.
function flattenColors(group, prefix = '', colors = {}) {
  for (const [name, child] of Object.entries(group)) {
    if (name.startsWith('$')) continue;
    const key = prefix ? prefix + '-' + name : name;
    if (!Object.hasOwn(child, '$value')) {
      flattenColors(child, key, colors);
      continue;
    }
    assert.equal(child.$type, 'color', key);
    const value = child.$value;
    assert.equal(value.alpha ?? 1, 1, key + ': opaque exports cannot represent alpha');
    assert.ok(!Object.hasOwn(colors, key), 'duplicate flattened color: ' + key);
    colors[key] = '#' + value.components.map(c =>
      Math.round(c * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
  }
  return colors;
}

function cssColors(css, slug) {
  const prefix = '--' + slug + '-color-';
  const colors = {};
  for (const [, name, value] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    if (!name.startsWith(prefix)) continue;
    const key = name.slice(prefix.length);
    assert.ok(!Object.hasOwn(colors, key), slug + ': duplicate CSS color ' + key);
    colors[key] = value.trim().toUpperCase();
  }
  return colors;
}

for (const { slug } of brands) {
  const file = path.join(root, 'brands', slug);
  test(slug + ': every DTCG color has a matching CSS variable', () => {
    const expected = flattenColors(require(file + '.json').color);
    const css = fs.readFileSync(file + '.css', 'utf8');
    assert.deepEqual(cssColors(css, slug), expected);
  });
  test(slug + ': every DTCG color has a matching Tailwind theme key', () => {
    const expected = flattenColors(require(file + '.json').color);
    const theme = require(file + '.tailwind.js').theme.extend.colors;
    const actual = Object.fromEntries(Object.entries(theme).map(([key, value]) => [key, value.toUpperCase()]));
    assert.deepEqual(actual, expected);
  });
}
