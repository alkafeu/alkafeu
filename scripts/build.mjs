import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { create, openSync } from 'fontkit';
import wawoff2 from 'wawoff2';
import { marked } from 'marked';
import { scene } from './scene.mjs';
import { navigation } from './links.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const assets = join(root, 'assets');
const previews = join(root, '.preview');
mkdirSync(previews, { recursive: true });
const typeface = openSync(join(root, 'sources/Manrope.ttf'));
const siteBrandTypeface = create(Buffer.from(await wawoff2.decompress(readFileSync(join(root, 'sources/Manrope-site-latin.woff2')))));
const fonts = new Map();
const colors = { text: '#faf7ff', muted: '#b9b2c4', accent: '#c291ff' };
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const svg = (width, height, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><title>${esc(title)}</title>${body}</svg>`;
const save = (name, source) => writeFileSync(join(assets, name), source);
const render = (source) => new Resvg(source, { font: { loadSystemFonts: false } }).render();

function lettering(content, x, y, size, { weight = 500, color = colors.text, spacing = 0, siteBrand = false, accentDot = false } = {}) {
  const fontKey = `${siteBrand ? 'site' : 'body'}-${weight}`;
  if (!fonts.has(fontKey)) fonts.set(fontKey, (siteBrand ? siteBrandTypeface : typeface).getVariation({ wght: weight }));
  const font = fonts.get(fontKey);
  const run = font.layout(content);
  const scale = size / font.unitsPerEm;
  let advance = 0;
  let paths = '';
  run.glyphs.forEach((glyph, i) => {
    if (glyph.id === 0) throw new Error(`Manrope has no glyph for ${content}`);
    const p = run.positions[i];
    const d = glyph.path.toSVG();
    if (d) paths += `<path${accentDot && glyph.codePoints.includes(46) ? ` fill="${colors.accent}"` : ''} transform="translate(${advance + p.xOffset} ${p.yOffset})" d="${d}"/>`;
    advance += p.xAdvance + spacing / scale;
  });
  return { body: `<g fill="${color}" transform="translate(${x} ${y}) scale(${scale} ${-scale})">${paths}</g>`, width: advance * scale - spacing };
}
const label = (...args) => lettering(...args).body;
const logoBytes = readFileSync(join(assets, 'stealthcat-logo.png'));
const logo = (x, y, size) => `<image x="${x}" y="${y}" width="${size}" height="${size}" href="data:image/png;base64,${logoBytes.toString('base64')}"/>`;
const pngImage = (data, x, y, width, height) => `<image x="${x}" y="${y}" width="${width}" height="${height}" href="data:image/png;base64,${data.toString('base64')}"/>`;

// Keep the site's original Manrope wordmark. Scale it as a unit for each layout.
const name = lettering('alkafeu.', 0, 105, 96, {
  weight: 750, spacing: -96 * 1.1 / 23, siteBrand: true, accentDot: true
}).body;
function identity(mobile, animated) {
  const body = scene({ name, logo: logo(643, 14, 216), mobile, animated });
  return svg(mobile ? 480 : 960, mobile ? 324 : 306, body, 'alkafeu. Python, Linux, Docker.');
}
for (const mobile of [false, true]) for (const animated of [false, true]) {
  save(`identity${mobile ? '-mobile' : ''}${animated ? '' : '-static'}.svg`, identity(mobile, animated));
}

const navLabels = { website: 'stealthcat.xyz', github: 'GitHub', bot: '@stealthcatbot', telegram: '@alkafeu' };
for (const [key, content] of Object.entries(navLabels)) {
  const type = lettering(content, 0, 23, 21, { weight: 500, color: colors.accent, siteBrand: true });
  save(`nav-${key}.svg`, navigation(key, content, type.body, Math.ceil(type.width)));
}

const readme = readFileSync(join(root, 'README.md'), 'utf8');
const preview = `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>alkafeu · StealthCat</title>
<style>
  :root{color-scheme:light dark;background:#fff;color:#1f2328;--border:#d1d9e0;--accent:#0969da}
  @media(prefers-color-scheme:dark){:root{color:#f0f6fc;background:#0d1117;--border:#3d444d;--accent:#4493f8}}
  *{box-sizing:border-box}
  body{margin:0;padding:24px;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  main{max-width:898px;margin:auto;padding:24px;border:1px solid var(--border);border-radius:6px;overflow-wrap:break-word}
  img{max-width:100%;height:auto;vertical-align:middle}
  a{color:var(--accent);text-decoration:none}
  a:hover{text-decoration:underline}
  p{margin:0 0 16px}p:last-child{margin-bottom:0}
  .meta{font:12px/1.5 Consolas,monospace;margin-bottom:16px}
  @media(max-width:600px){body{padding:12px}main{padding:16px}}
</style></head>
<body><main><div class="meta">alkafeu / README.md</div>
${marked.parse(readme).replaceAll('assets/', '../assets/')}
</main></body></html>`;
writeFileSync(join(previews, 'index.html'), preview);

// Render compact snapshots for offline review. The HTML preview follows the OS theme.
const intro = readme.split('<p>')[2].split('</p>')[0]
  .replace(/<\/?(?:a|strong)\b[^>]*>/g, '').replaceAll('&nbsp;', ' ').trim().split(/<br>\s*/);
const links = [...readme.matchAll(/src="(assets\/nav-\w+\.svg)"[^>]*width="(\d+)"/g)];
for (const mobile of [false, true]) {
  const width = mobile ? 344 : 898;
  const inset = mobile ? 16 : 24;
  const contentWidth = width - 2 * inset;
  const identityHeight = (mobile ? 324 / 480 : 306 / 960) * contentWidth;
  const top = 58;
  let y = top + identityHeight + 28;
  let caption = '';
  for (const sentence of intro) {
    let line = '';
    for (const word of sentence.split(/\s+/)) {
      const next = line ? line + ' ' + word : word;
      if (lettering(next, 0, 0, 16).width > contentWidth) {
        caption += label(line, inset, y, 16);
        y += 24;
        line = word;
      } else line = next;
    }
    caption += label(line, inset, y, 16);
    y += 24;
  }
  let x = inset;
  let nav = '';
  for (const [, path, pixels] of links) {
    const linkWidth = Number(pixels);
    if (x + linkWidth > width - inset) { x = inset; y += 30; }
    nav += pngImage(render(readFileSync(join(root, path))).asPng(), x, y, linkWidth, 27);
    x += linkWidth + 2;
  }
  const height = y + 28 + inset;
  const sheet = svg(width, height, `
    <rect width="${width}" height="${height}" rx="6" fill="#0d1117"/>
    ${label('alkafeu / README.md', inset, 32, 12, { color: '#e6edf3' })}
    ${pngImage(render(identity(mobile, false)).asPng(), inset, top, contentWidth, identityHeight)}
    ${caption}${nav}
  `, 'alkafeu. StealthCat и Server Check.');
  writeFileSync(join(previews, mobile ? 'mobile.png' : 'preview.png'), render(sheet).asPng());
}
console.log('Built profile artwork, navigation and previews.');
