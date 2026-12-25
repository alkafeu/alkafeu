// Tiny5 pixel cells. One cell equals 1/8 em, matching the lettering on /test.
const alphabet = {
  a: ['0000', '0110', '1010', '1010', '0110'],
  l: ['10', '10', '10', '10', '10'],
  k: ['1000', '1010', '1100', '1010', '1010'],
  f: ['010', '100', '110', '100', '100'],
  e: ['0000', '0100', '1110', '1000', '0110'],
  u: ['0000', '1010', '1010', '1010', '0110']
};
const palette = [
  ['#fffbec', '#c1b6ff', '#8460db', '#41288e', '#0c0a44'],
  ['#ffd7fc', '#f398e9', '#c65cca', '#773999', '#0c0a44']
];

function title(x, y, unit) {
  const paths = ['', ''];
  let cursor = 0;
  [...'alkafeu'].forEach((letter, i) => {
    const rows = alphabet[letter];
    rows.forEach((row, j) => {
      for (const run of row.matchAll(/1+/g)) {
        const length = run[0].length * unit;
        paths[i < 4 ? 0 : 1] += `M${Math.round(cursor) + run.index*unit} ${j*unit}h${length}v${unit}h-${length}Z`;
      }
    });
    cursor += (rows[0].length - 0.264) * unit;
  });
  const start = x - Math.round((cursor - 0.736*unit)/2);
  const defs = paths.map((d,i)=>`<path id="part${i}" d="${d}"/>`).join('');
  const layers = [1.04, .76, .52, .256, 0].map((dy, j) =>
    paths.map((_, i) => `<use href="#part${i}" y="${Math.round(dy*unit)}" fill="${palette[i][4-j]}"/>`).join('')
  ).join('');
  return `<defs>${defs}</defs><g transform="translate(${start} ${y})" shape-rendering="crispEdges">${layers}</g>`;
}

// Stepped edge, two-tone highlight and paw from the site's ticket.
function ticket(x,y,scale,caption,mobile) {
  const edge = 'M9 0H299V4H304V8H309V4H314V0H383V4H388V8H392V83H388V88H383V92H314V88H309V84H304V88H299V92H9V88H4V83H0V8H4V4H9Z';
  return `<g transform="translate(${x} ${y}) scale(${scale}) translate(-196 0)">
    <defs>
      <linearGradient id="gold" x2="0" y2="1">
        <stop stop-color="#fff1a8"/><stop offset=".055" stop-color="#fff1a8"/>
        <stop offset=".055" stop-color="#ffdf72"/><stop offset=".945" stop-color="#ffce52"/>
        <stop offset=".945" stop-color="#ed9137"/>
      </linearGradient>
      <linearGradient id="tear" x2="0" y2="1">
        <stop stop-color="#ffe69b"/><stop offset=".055" stop-color="#ffe69b"/>
        <stop offset=".055" stop-color="#ffc957"/><stop offset=".945" stop-color="#ffad42"/>
        <stop offset=".945" stop-color="#e67929"/>
      </linearGradient>
      <path id="edge" d="${edge}"/>
      <clipPath id="stub"><path d="M306 0H392V92H306Z"/></clipPath>
    </defs>
    <use href="#edge" y="12" fill="#141039" stroke="#151032" stroke-width="6"/>
    <use href="#edge" y="6" fill="#a34925" stroke="#281743" stroke-width="6"/>
    <use href="#edge" fill="url(#gold)"/>
    <use href="#edge" clip-path="url(#stub)" fill="url(#tear)"/>
    <path d="M306 9V85" stroke="#ac5833" stroke-width="3.5" stroke-dasharray="5 5"/>
    <g transform="translate(325 21) scale(2.4)" fill="#8f4129">
      <path d="M6 2h3v1h1v4H9v1H6V7H5V3h1zm6 0h3v1h1v4h-1v1h-3V7h-1V3h1zM2 7h2v1h1v3H4v1H2v-1H1V8h1zm15 0h2v1h1v3h-1v1h-2v-1h-1V8h1zM8 9h5v1h1v2h2v2h1v3h-1v1h-4v-1H9v1H5v-1H4v-3h1v-2h2v-2h1z"/>
    </g>
    ${mobile ? caption('brand',153,58,35,'#251740')
             : caption('brand',153,41,31,'#251740')+caption('project',153,71,21,'#59314a')}
  </g>`;
}

function night() {
  const stars = [[218,30],[1331,26],[1568,73],[179,197],[383,284],[1155,361],[1212,103],[587,43],[1500,412],[296,368]];
  return `<style>
    @media (prefers-reduced-motion:no-preference) {
      .shimmer { animation: sparkle 4s steps(6,end) infinite }
      .beacon { animation: sparkle 2.4s steps(4,end) infinite }
      .meteor { animation: fall 13s linear infinite }
      .blink { animation: blink 8s step-end infinite }
    }
    @keyframes sparkle { 0%, 100% { opacity:0 } 54% { opacity:1 } }
    @keyframes fall {
      0%, 62% { opacity:0; transform:translate(0,0) }
      63% { opacity:1 }
      69%,100% { opacity:0; transform:translate(-260px,126px) }
    }
    @keyframes blink { 0%,65%,100% { opacity:0 } 63% { opacity:1 } }
  </style>
  <g fill="#fffbed">
    ${stars.map(([x,y],i)=>`<path class="shimmer" opacity="0" style="animation-delay:-${i*.69}s" transform="translate(${x} ${y})" d="M-1 -8H1V-2H3V-1H8V1H3V2H1V8H-1V2H-3V1H-8V-1H-3V-2H-1Z"/>`).join('')}
    <path class="beacon" opacity="0" d="M302 458h6v4h-6Z"/>
  </g>
  <g transform="translate(1296 42)">
    <g class="meteor" opacity="0" fill="#fffceb">
      <path d="M0 0h5v5h-5Z"/><path opacity=".6" d="M5 0h5v-2h5v-2h5v-2h6v-2h6v2h-6v2h-6v2h-5v2h-5v2H5Z"/>
    </g>
  </g>
  <g class="blink" opacity="0">
    <path fill="#0c0924" d="M1280 473h27v22h-27zm42-6h27v23h-27z"/>
    <path fill="#edb65e" d="M1284 482h4v2h12v-2h4v3h-4v2h-12v-2h-4zm42-5h4v2h11v-2h4v3h-4v2h-11v-2h-4z"/>
  </g>`;
}

export function scene(sky,caption,mobile) {
  const [left,w,h] = mobile ? [190,1380,941] : [0,1672,852];
  const center = mobile ? 822 : 836;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${left} 0 ${w} ${h}" role="img">
  <title>alkafeu · Python · Linux · Docker — StealthCat VPN</title>
  <defs><clipPath id="frame"><rect x="${left}" width="${w}" height="${h}" rx="22"/></clipPath></defs>
  <image width="1672" height="941" clip-path="url(#frame)" href="data:image/webp;base64,${sky}"/>
  ${night()}
  ${title(center, mobile?84:90, mobile?40:32)}
  ${caption('stack',center,mobile?410:365,mobile?61:40,'#ffffff')}
  ${ticket(center,mobile?462:420,mobile?1.53:1.13,caption,mobile)}
</svg>\n`;
}
