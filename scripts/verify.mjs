import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const readme = read('README.md').toString();
const originals = {
  'assets/stealthcat-logo.png': '35ebd73172697e631a9cb44a423a093c78d697550a1d912a842b2ce28563899a',
  'assets/stealthcat-banner.png': 'b62e22376e1b75b359017becd2762f76994232c8cee1987bc095d8c11f4ff28d',
  'sources/sky.webp': '0618479b7fcada68904f8da555970f7e2222ef7262c19fc903e9e8d8ebd35295'
};
for (const [file, hash] of Object.entries(originals)) {
  assert.equal(sha256(read(file)), hash, 'Unexpected artwork change in ' + file);
}

const targets = {
  rooftop: 'https://stealthcat.xyz/',
  'menu-bot': 'https://t.me/stealthcatbot',
  'menu-check': 'https://github.com/alkafeu/stealthcat-server-check',
  'menu-repos': 'https://github.com/alkafeu?tab=repositories',
  'menu-contact': 'https://t.me/alkafeu'
};
const pictures = [...readme.matchAll(/<a\s+href="([^"]+)">\s*<picture>([\s\S]*?)<\/picture>\s*<\/a>/g)];
assert.equal(pictures.length, Object.keys(targets).length);
for (const [i, [name, url]] of Object.entries(targets).entries()) {
  const [, href, picture] = pictures[i];
  assert.equal(href, url, 'Unexpected link for ' + name);
  assert.match(picture, /media="\(max-width: 600px\)"/);
  assert.match(picture, /alt="[^"]+"/);
  assert.ok(picture.includes('width="' + (i ? '25%' : '100%') + '"'));
  for (const mobile of [false, true]) {
    const path = 'assets/' + name + (mobile ? '-mobile' : '') + '.svg';
    assert.ok(picture.includes((mobile ? 'srcset' : 'src') + '="' + path + '"'), path);
    const svg = read(path).toString();
    assert.match(svg, /^<svg [^>]+>[\s\S]+<\/svg>\s*$/);
    const markup = svg.replace(/base64,[A-Za-z0-9+/=]+/g, 'base64,');
    assert.doesNotMatch(markup, /<(?:script|foreignObject|text)\b|(?:href|src)="https?:|undefined|NaN/i);
    assert.ok(svg.includes('<title>') && svg.includes('<path '), 'Incomplete SVG ' + path);
    if (!i) {
      const expected = mobile ? '190 0 1380 941' : '0 0 1672 852';
      assert.ok(svg.includes('viewBox="' + expected + '"'), 'Bad panorama framing');
      const embedded = svg.match(/href="data:image\/webp;base64,([^"]+)"/);
      assert.ok(embedded, 'Missing panorama');
      assert.equal(sha256(Buffer.from(embedded[1], 'base64')), originals['sources/sky.webp']);
      assert.match(svg, /@media\s*\(prefers-reduced-motion:\s*no-preference\)/);
    } else {
      assert.ok(svg.includes(mobile ? 'viewBox="0 0 120 112"' : 'viewBox="0 0 180 100"'));
    }
  }
}
assert.equal(readme.match(/<\/picture><\/a><a\s/g)?.length, 3, 'Adjacent buttons must not wrap');
assert.doesNotMatch(readme, /TODO|YOUR_USERNAME|example\.com|168\.113\.|195\.63\.|2914\d|PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{16}/i);
console.log('Verified both layouts, five destinations, ten self-contained SVGs and the original artwork.');
