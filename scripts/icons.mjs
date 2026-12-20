import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { marmotFace } from '../src/marmot.ts'
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#3f5bd9"/><circle cx="60" cy="62" r="48" fill="#ffc978"/><svg x="18" y="20" width="84" height="84" viewBox="0 0 120 120">${marmotFace('awake')}</svg></svg>`
await writeFile('public/icon.svg', svg)
for (const n of [180, 192, 512]) await sharp(Buffer.from(svg), { density: 400 }).resize(n, n).png().toFile(`public/icon-${n}.png`)
