// The SVG is self-contained so GitHub can serve it as an ordinary image.
const round = n => +n.toFixed(2);
const series = (length, draw) => Array.from({ length }, (_, i) => draw(i)).join('');

// Single-line lettering for the small technical caption, on a 9 × 14 grid.
const glyphs = {
  P: 'M0 14V0H5C10 0 10 8 5 8H0',
  Y: 'M0 0L4.5 7.5L9 0M4.5 7.5V14',
  T: 'M0 0H9M4.5 0V14',
  H: 'M0 0V14M0 7H9M9 0V14',
  O: 'M0 4.5C0 -2 9 -2 9 4.5V9.5C9 16 0 16 0 9.5Z',
  N: 'M0 14V0L9 14V0',
  L: 'M0 0V14H9',
  I: 'M1 0H8M1 14H8M4.5 0V14',
  U: 'M0 0V9.5C0 16 9 16 9 9.5V0',
  X: 'M0 0L9 14M9 0L0 14',
  D: 'M0 0H3.5Q9 0 9 5.5V8.5Q9 14 3.5 14H0Z',
  C: 'M9 3.6C8.5 -1.6 0 -1.5 0 4.5V9.5C0 15.5 8.5 15.6 9 10.4',
  K: 'M0 0V14M9 0L0 8.8M4 5L9 14',
  E: 'M9 0H0V14H9M0 7H7.5',
  R: 'M0 14V0H5C10 0 10 7.5 5 7.5H0M4.5 7.5L9 14'
};
function stack() {
  const word = (s, x) => [...s].map((c, i) => `<path transform="translate(${x + i*16})" d="${glyphs[c]}"/>`).join('');
  return `<g class="caption" fill="none" stroke="#cec4e4" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">
    ${word('PYTHON',0)}${word('LINUX',133)}${word('DOCKER',250)}
  </g><path fill="#aa78ff" d="M111 1Q112 6 117 7Q112 8 111 13Q110 8 105 7Q110 6 111 1M228 1Q229 6 234 7Q229 8 228 13Q227 8 222 7Q227 6 228 1"/>`;
}

function sky() {
  let seed = 113;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dust = series(114, () => {
    const x = round(412 + random() * 540), y = round(8 + random() * 212);
    const fade = Math.min(1, (x - 412) / 140, y / 30, (960 - x) / 42);
    return `<circle cx="${x}" cy="${y}" r="${round(.36 + random() * .96)}" opacity="${round(fade * (.14 + random() * .72))}"/>`;
  });
  const points = [[513,134,5],[584,60,8],[622,179,4],[672,27,3],[867,62,7],[918,146,4],[479,203,3],[829,182,5],[762,27,3]];
  return `<g fill="#b394f6">${dust}</g>` + points.map(([x,y,r], i) =>
    `<g transform="translate(${x} ${y}) scale(${r})"><path class="spark s${i % 3}" fill="#dcc4ff" d="M0 -1.2Q.08 -.08 .9 0Q.08 .08 0 1.2Q-.08 .08 -.9 0Q-.08 -.08 0 -1.2"/></g>`
  ).join('');
}

function waves() {
  // The paths share a horizon. Varying their control points fans out the two ridges.
  const path = t => `M-8 ${round(259 + 39*t)}C170 ${round(180 + 98*t)} 300 ${round(348 - 142*t)} 482 ${round(253 - 29*t)}S739 ${round(89 + t*301)} 977 ${round(227 - t*127)}`;
  const strands = series(22, i => {
    const t = i / 21;
    return `<path d="${path(t)}" opacity="${round(.16 + Math.pow(1-t, 3) * .68)}"/>`;
  });
  const currents = [0,.16,.53,.9].map((t, i) =>
    `<path class="pulse s${i}" d="${path(t)}" pathLength="1032" stroke="url(#beam)" stroke-dasharray="1 1031" stroke-dashoffset="-${[525,878,324,696][i]}" stroke-width="3.1" stroke-linecap="round"/>`
  ).join('');
  return `<g fill="none" stroke="url(#wave)" stroke-width="1">${strands}${currents}</g>`;
}

const geometry = `
  <defs>
    <radialGradient id="halo">
      <stop stop-color="#aa47ff" stop-opacity=".36"/>
      <stop offset=".48" stop-color="#8c44f9" stop-opacity=".16"/>
      <stop offset="1" stop-color="#8434fc" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="wave">
      <stop stop-color="#8953fc" stop-opacity="0"/>
      <stop offset=".21" stop-color="#8247fa" stop-opacity=".6"/>
      <stop offset=".58" stop-color="#c592ff"/>
      <stop offset=".8" stop-color="#9463ff"/>
      <stop offset="1" stop-color="#8f69ed" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="beam">
      <stop stop-color="#9971ff" stop-opacity="0"/>
      <stop offset=".35" stop-color="#daaaff"/>
      <stop offset=".75" stop-color="#efe4ff"/>
      <stop offset="1" stop-color="#d7a6ff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="rim" x2="0" y2="1">
      <stop stop-color="#cba6ff" stop-opacity=".85"/>
      <stop offset="1" stop-color="#9651ff" stop-opacity=".04"/>
    </linearGradient>
  </defs>
  <ellipse cx="751" cy="134" rx="245" ry="155" fill="url(#halo)"/>
  ${sky()}
  <g transform="translate(751 125) rotate(-17)" fill="none">
    <circle r="103" stroke="url(#rim)" opacity=".52"/>
    <circle r="111" stroke="#9960e2" stroke-dasharray="1 6" opacity=".52"/>
    <ellipse rx="186" ry="45" stroke="url(#rim)" opacity=".86"/>
    <ellipse rx="203" ry="55" stroke="url(#rim)" opacity=".34"/>
    <g class="orbit"><ellipse rx="186" ry="45" pathLength="800" stroke="#c69dff" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 799.9" stroke-dashoffset="-370"/></g>
  </g>`;

const styles = `
  @media (prefers-color-scheme: light) {
    .name { fill: #211a34 }
    .name path[fill] { fill: #8140df }
    .caption { stroke: #544369 }
    .spark { fill: #9554dd }
  }`;
const motion = `
  @keyframes twinkle { 50% { opacity: .35; transform: scale(.64) } }
  @keyframes travel { to { stroke-dashoffset: -1032 } }
  @keyframes hover { 50% { transform: translateY(-4px) } }
  @keyframes revolve { to { stroke-dashoffset: -1170 } }
  @media (prefers-reduced-motion: no-preference) {
    .spark { animation: twinkle 5s ease-in-out infinite }
    .pulse { animation: travel 13s linear infinite; stroke-dashoffset: 0 }
    .s1 { animation-delay: -3.2s }
    .s2 { animation-delay: -7.5s }
    .s0 { animation-delay: -11s }
    .s3 { animation-delay: -5.8s }
    .orbit ellipse { animation: revolve 26s linear infinite }
    .cat { animation: hover 7s ease-in-out infinite }
  }`;

export function scene({ name, logo, mobile, animated }) {
  const picture = `${geometry}${waves()}<g class="cat">${logo}</g>`;
  return `<style>${styles}${animated ? motion : ''}</style>
    <g transform="${mobile ? 'translate(-145 115) scale(.66)' : 'translate(0 0)'}">${picture}</g>
    <g transform="${mobile ? 'translate(0 -25)' : 'translate(0 9) scale(1.3)'}">
      ${name.replace('<g ', '<g class="name" ')}
    </g>
    <g transform="${mobile ? 'translate(6 103) scale(.95)' : 'translate(9 182) scale(1.16)'}">${stack()}</g>`;
}
