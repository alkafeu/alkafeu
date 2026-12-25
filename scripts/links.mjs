const icons = {
  website: '<path fill-rule="evenodd" d="M12 1a11 11 0 1 1 0 22 11 11 0 1 1 0-22Zm-3.5 2.5a9.3 9.3 0 0 0-5.8 7.6h4.2q.1-4.4 1.6-7.6ZM2.7 12.9a9.3 9.3 0 0 0 5.8 7.6q-1.5-3.2-1.6-7.6Zm18.6 0h-4.2q-.1 4.4-1.6 7.6a9.3 9.3 0 0 0 5.8-7.6Zm0-1.8a9.3 9.3 0 0 0-5.8-7.6q1.5 3.2 1.6 7.6ZM8.6 11.1h6.8c-.3-11.2-6.5-11.2-6.8 0Zm6.8 1.8H8.6c.3 11.2 6.5 11.2 6.8 0Z"/>',
  bot: '<path fill-rule="evenodd" d="M11 2h2v4h3q5 0 5 5v1h2v5h-2q-.2 5-5 5H8q-5 0-5-5H1v-5h2v-1q0-5 5-5h3ZM8 8q-3 0-3 3v6q0 3 3 3h8q3 0 3-3v-6q0-3-3-3Zm0 4h2.3v4H8zm5.7 0H16v4h-2.3z"/>',
  telegram: '<path d="M2.4 10.9 20.7 3c1.4-.55 2.3.15 2 1.86l-3.15 15.1c-.26 1.33-1.16 1.53-2.24.8l-5.05-3.74-2.68 2.58c-.3.3-.56.5-1.05.5l.4-5.3L18.6 6.1c.42-.37-.09-.53-.64-.18L6.03 13.45l-4.92-1.54q-1.57-.53 1.29-1.01Z"/>',
  github: '<path fill-rule="evenodd" d="M12 1a11 11 0 0 0-3.49 21.43c.55.1.76-.23.76-.53v-2.09c-3.08.68-3.73-1.3-3.73-1.3-.5-1.29-1.21-1.63-1.21-1.63-.99-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.99 1.69 2.59 1.2 3.22.91.1-.72.39-1.21.7-1.49-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.2 1.13-2.96-.12-.28-.49-1.41.11-2.93 0 0 .92-.29 3.03 1.13a10.38 10.38 0 0 1 5.52 0c2.1-1.42 3.02-1.13 3.02-1.13.6 1.52.23 2.65.11 2.93.71.76 1.13 1.76 1.13 2.96 0 4.23-2.58 5.16-5.04 5.43.4.34.75 1.01.75 2.04v3.11c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"/>'
};

export function navigation(key, label, paths, width) {
  const size = key === 'website' || key === 'bot' ? 204 : 140;
  if (width + 30 > size) throw new Error(`Navigation label too long: ${label}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="38" viewBox="0 0 ${size} 38" role="img">
  <title>${label}</title>
  <style>@media(prefers-color-scheme:light){g[fill]{fill:#713bc1}}</style>
  <g fill="#c291ff" transform="translate(0 7)">${icons[key]}</g>
  <g transform="translate(30 4)">${paths}</g>
</svg>`;
}
