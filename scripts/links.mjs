// Four individual SVGs keep the whole menu clickable in GitHub's Markdown renderer.
const art = {
  bot: [
    '................',
    '..22........22..',
    '..4322....2234..',
    '..433322223334..',
    '..433333333334..',
    '.24333333333332.',
    '.43333333333332.',
    '.43311333311332.',
    '.43311333311332.',
    '.43333333333332.',
    '.43333311333332.',
    '..233333333332..',
    '...2222222222...',
    '.....111111.....',
    '................',
    '................'
  ],
  check: [
    '................',
    '..444444444444..',
    '.43333333333332.',
    '.43111111111132.',
    '.43114111111132.',
    '.43111411111132.',
    '.43111141111132.',
    '.43111411111132.',
    '.43114114444132.',
    '.43111111111132.',
    '.42222222222222.',
    '..222222222222..',
    '......3333......',
    '....44444444....',
    '....22222222....',
    '................'
  ],
  repos: [
    '.....444444.....',
    '...4433333344...',
    '..433333333334..',
    '.43113333331132.',
    '.43111111111132.',
    '4311111111111332',
    '4311111111111132',
    '4311111111111132',
    '4311111111111132',
    '4231111111111322',
    '.43133111111332.',
    '.43113111113332.',
    '..431111111332..',
    '...4331111132...',
    '.....211112.....',
    '................'
  ],
  contact: [
    '................',
    '.............44.',
    '...........4432.',
    '.........443332.',
    '.......44334332.',
    '.....443334332..',
    '...44333443332..',
    '.4433344133332..',
    '.2233431333332..',
    '...2231333332...',
    '.....21333332...',
    '.....21223332...',
    '.....22..2232...',
    '.....2.....22...',
    '................',
    '................'
  ]
};
const palettes = {
  bot: ['#342138','#d7702a','#ffd05b','#fff5ba'],
  check: ['#0d1945','#3778d8','#65ddec','#d6ffff'],
  repos: ['#1a143e','#8152c5','#c696ff','#f4e0ff'],
  contact: ['#692862','#c7468a','#ff8eb9','#ffe0ee']
};

function sprite(key) {
  const paths=['','','',''];
  art[key].forEach((row,y) => {
    for(const run of row.matchAll(/([1-4])\1*/g)) {
      paths[+run[1]-1]+=`M${run.index} ${y}h${run[0].length}v1h-${run[0].length}Z`;
    }
  });
  return `<path fill="#0b0b30" stroke="#0b0b30" stroke-width="1.25" transform="translate(0 1)" d="${paths.join('')}"/>` +
    paths.map((d,i)=>`<path d="${d}" fill="${palettes[key][i]}"/>`).join('');
}

export function link(key,caption,mobile) {
  const label=mobile?({bot:'service',check:'code',repos:'repos',contact:'contact'})[key]:key;
  const w=mobile?120:180,h=mobile?112:100;
  const left=key==='bot', right=key==='contact';
  const railX=left?1:-20,railW=w+(left||right?19:40);
  const x=left?9:right?2:4, width=w-(left||right?11:8);
  const center=x+width/2;
  const ink=palettes[key][2];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <title>${caption(key).label}</title>
  <defs>
    <linearGradient id="frame" x2="0" y2="1">
      <stop stop-color="#655ca9"/><stop offset=".18" stop-color="#332d67"/><stop offset="1" stop-color="#191644"/>
    </linearGradient>
    <linearGradient id="key" x2="0" y2="1">
      <stop stop-color="#45427a"/><stop offset=".04" stop-color="#343364"/><stop offset="1" stop-color="#1b193c"/>
    </linearGradient>
    <radialGradient id="halo">
      <stop stop-color="${ink}" stop-opacity=".24"/><stop offset="1" stop-color="${ink}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="${railX}" y="5" width="${railW}" height="${h-6}" rx="15" fill="#12112c"/>
  <rect x="${railX}" y="1" width="${railW}" height="${h-7}" rx="15" fill="url(#frame)" stroke="#0f102d" stroke-width="2"/>
  <rect x="${railX+2}" y="3" width="${railW-4}" height="${h-11}" rx="13" fill="none" stroke="#8179bc"/>
  <path d="M${railX+16} 3h${railW-32}" stroke="#c6bbff" stroke-width="1.5"/>
  <rect x="${x}" y="11" width="${width}" height="${h-22}" rx="10" fill="#0a0926"/>
  <rect x="${x}" y="8" width="${width}" height="${h-23}" rx="10" fill="url(#key)" stroke="#10102b" stroke-width="2"/>
  <rect x="${x+2}" y="10" width="${width-4}" height="${h-27}" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".14"/>
  <ellipse cx="${center}" cy="38" rx="${Math.min(50,w/2-9)}" ry="30" fill="url(#halo)"/>
  <g transform="translate(${center - (mobile?24:20)} 14) scale(${mobile?3:2.5})" shape-rendering="crispEdges">${sprite(key)}</g>
  ${caption(label,center,h-25,mobile?20:17,'#fffbf0')}
  <path d="M${center-15} ${h-13}h30" stroke="${ink}" stroke-width="2"/>
</svg>\n`;
}
