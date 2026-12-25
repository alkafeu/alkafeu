import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { scene } from './scene.mjs';
import { link } from './links.mjs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const save = (path, data) => writeFileSync(new URL(path, root), data);
const sky = read('sources/sky.webp').toString('base64');
// Word outlines in Golos Text keep the typography independent of installed fonts.
const labels = JSON.parse(read('sources/captions.json'));
function caption(key, cx, baseline, size, color) {
  const label = labels[key];
  if (!label) throw new Error('Missing caption ' + key);
  if (cx === undefined) return label;
  const scale = size / 1000;
  const x = +(cx - label.width * scale / 2).toFixed(2);
  return `<path transform="translate(${x} ${baseline}) scale(${scale})" fill="${color}" d="${label.d}"/>`;
}
for (const mobile of [false, true]) {
  const suffix = mobile ? '-mobile' : '';
  save(`assets/rooftop${suffix}.svg`, scene(sky,caption,mobile));
  for (const key of ['bot','check','repos','contact']) {
    save(`assets/menu-${key}${suffix}.svg`, link(key,caption,mobile));
  }
}

mkdirSync(new URL('.preview/', root), {recursive:true});
const body = read('README.md').toString().replaceAll('assets/', '../assets/');
save('.preview/index.html', `<!doctype html>
<html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>alkafeu · StealthCat</title>
<style>
:root{color-scheme:light dark}body{margin:0 auto;max-width:898px;padding:12px;font:16px/1.5 system-ui,sans-serif}
main{border:1px solid #878fa54f;padding:24px;border-radius:6px}
p{margin:0 0 16px}p:last-child{margin:0}img{max-width:100%;height:auto;vertical-align:middle}
a{text-decoration:none;color:light-dark(#0969da,#4493f8)}
@media(max-width:600px){main{padding:16px}}
</style><main>${body}</main></html>\n`);
