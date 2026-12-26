import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { marmotHead } from '../src/marmot.ts'
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2c6f79"/><stop offset="1" stop-color="#a9cdc4"/></linearGradient></defs><rect width="120" height="120" fill="url(#s)"/><path d="M0 84l24-26 14 13 22-30 25 31 13-11 22 22v37H0z" fill="#dfeceb" opacity=".55"/><path d="M0 100c30-12 80-14 120-2v22H0z" fill="#1d5c56"/><svg x="19" y="28" width="82" height="82" viewBox="17 6 66 66">${marmotHead()}</svg></svg>`
await writeFile('public/icon.svg', svg)
for (const n of [180, 192, 512]) await sharp(Buffer.from(svg), { density: 400 }).resize(n, n).png().toFile(`public/icon-${n}.png`)
