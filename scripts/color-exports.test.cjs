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

// CSS and the CommonJS Tailwind theme expose the same recommended family
// stacks (plus the documented implementation fallback) and spacing/radii.
// The CSS export also carries the repository's full type scale.
function fontStack(value) {
  const families = Array.isArray(value) ? [...value] : [value];
  return [...families, 'sans-serif'];
}

function normalizeFamily(value) {
  return value.trim().replace(/^(['"])(.*)\1$/, '$2');
}

function dimensionGroup(group) {
  return Object.fromEntries(Object.entries(group)
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, token]) => {
      assert.equal(token.$type, 'dimension', key);
      return [key, token.$value.value + token.$value.unit];
    }));
}

function cssGroup(css, slug, prefix) {
  const full = '--' + slug + '-' + prefix;
  const values = {};
  for (const [, name, value] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    if (!name.startsWith(full)) continue;
    const key = name.slice(full.length);
    assert.ok(!Object.hasOwn(values, key), slug + ': duplicate CSS variable ' + name);
    values[key] = value.trim();
  }
  return values;
}

for (const { slug } of brands) {
  const file = path.join(root, 'brands', slug);
  test(slug + ': CSS typography, spacing and radii match DTCG', () => {
    const tokens = require(file + '.json');
    const css = fs.readFileSync(file + '.css', 'utf8');
    const families = { '': fontStack(tokens.font.family.$value) };
    if (tokens.font['family-display']) {
      families['-display'] = fontStack(tokens.font['family-display'].$value);
    }
    const actual = Object.fromEntries(Object.entries(cssGroup(css, slug, 'font-family'))
      .map(([key, value]) => [key, value.split(',').map(normalizeFamily)]));
    assert.deepEqual(actual, families);
    assert.deepEqual(cssGroup(css, slug, 'space-'), dimensionGroup(tokens.spacing));
    assert.deepEqual(cssGroup(css, slug, 'radius-'), dimensionGroup(tokens.radius));
    for (const [field, prefix] of [['fontSize', 'font-size-'], ['lineHeight', 'line-height-'], ['fontWeight', 'font-weight-']]) {
      const expected = Object.fromEntries(Object.entries(tokens.font.scale)
        .filter(([key]) => !key.startsWith('$'))
        .map(([key, scale]) => {
          const value = scale[field].$value;
          return [key, typeof value === 'object' ? value.value + value.unit : String(value)];
        }));
      assert.deepEqual(cssGroup(css, slug, prefix), expected);
    }
  });

  test(slug + ': Tailwind families, spacing and radii match DTCG', () => {
    const tokens = require(file + '.json');
    const theme = require(file + '.tailwind.js').theme.extend;
    const families = { sans: fontStack(tokens.font.family.$value) };
    if (tokens.font['family-display']) {
      families.display = fontStack(tokens.font['family-display'].$value);
    }
    const actual = Object.fromEntries(Object.entries(theme.fontFamily)
      .map(([key, value]) => [key, value.map(normalizeFamily)]));
    assert.deepEqual(actual, families);
    assert.deepEqual(theme.spacing, dimensionGroup(tokens.spacing));
    assert.deepEqual(theme.borderRadius, dimensionGroup(tokens.radius));
  });
}
