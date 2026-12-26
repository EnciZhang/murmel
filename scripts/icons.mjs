// Draws the app icon. It is a simpler, rounder marmot than the one in the app, so it reads at small sizes.
import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const eye = x => `<ellipse cx="${x}" cy="284" rx="27" ry="31" fill="#2b1a14"/><circle cx="${x + 9}" cy="272" r="10.5" fill="#fff"/><circle cx="${x - 9}" cy="297" r="5" fill="#fff" opacity=".75"/>`
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7cc3cf"/><stop offset="1" stop-color="#fbe3c4"/></linearGradient>
    <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c08a5c"/><stop offset="1" stop-color="#a06a44"/></linearGradient>
    <linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff3df"/><stop offset="1" stop-color="#f6dcb8"/></linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M-10 330 92 214q14-15 28 0l46 52 60-74q14-16 28 0l70 86 50-56q13-14 26 0l122 128v170H-10z" fill="#fff" opacity=".5"/>
  <circle cx="134" cy="156" r="45" fill="#8f5d3b"/><circle cx="378" cy="156" r="45" fill="#8f5d3b"/>
  <circle cx="137" cy="160" r="24" fill="#f0ab98"/><circle cx="375" cy="160" r="24" fill="#f0ab98"/>
  <path d="M256 104c108 0 172 74 172 178 0 42-8 72-22 98 22 34 34 82 36 142H70c2-60 14-108 36-142-14-26-22-56-22-98 0-104 64-178 172-178z" fill="url(#fur)"/>
  <path d="M256 104c42 0 78 11 105 31-15 47-54 77-105 77s-90-30-105-77c27-20 63-31 105-31z" fill="#8f5d3b"/>
  <path d="M256 300c30-26 112-12 112 50 0 48-52 74-112 74s-112-26-112-74c0-62 82-76 112-50z" fill="url(#face)"/>
  <path d="M162 522c4-44 42-72 94-72s90 28 94 72z" fill="url(#face)"/>
  ${eye(178)}${eye(334)}
  <ellipse cx="132" cy="338" rx="27" ry="18" fill="#f58f7c" opacity=".65"/><ellipse cx="380" cy="338" rx="27" ry="18" fill="#f58f7c" opacity=".65"/>
  <path d="M239 369h34v23q0 9-9 9h-1.500q-6.500 0-6.500-6 0 6-6.500 6H248q-9 0-9-9z" fill="#fff"/><path d="M256 371v24" stroke="#e3c9a6" stroke-width="3"/>
  <path d="M256 344v20m0 0q-9 17-29 13q-8-2-12-9M256 364q9 17 29 13q8-2 12-9" fill="none" stroke="#5a3727" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M229 324q27-16 54 0 5 26-27 26t-27-26z" fill="#3a231b"/><ellipse cx="247" cy="325" rx="8" ry="4" fill="#fff" opacity=".45"/>
  <g transform="translate(372 150) rotate(16)"><g fill="#fff">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-27" rx="14" ry="23" transform="rotate(${a})"/>`).join('')}</g><circle r="14" fill="#ffc548"/></g>
</svg>`
await writeFile('public/icon.svg', svg)
for (const n of [180, 192, 512]) await sharp(Buffer.from(svg), { density: 144 }).resize(n, n).png().toFile(`public/icon-${n}.png`)
