import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

// Emits sw.js listing the built files, so the app works offline after one visit.
const offline = {
  name: 'offline',
  apply: 'build',
  generateBundle(_, bundle) {
    const built = Object.keys(bundle).filter(f => f !== 'index.html' && (!f.endsWith('.woff2') || /hanken-grotesk-latin-wght/.test(f)))
    const files = ['./', ...built, 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png']
    const template = readFileSync('scripts/sw.template.js', 'utf8')
    const version = createHash('sha256').update(files.join() + readFileSync('index.html') + template).digest('hex').slice(0, 10)
    const source = template.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files))
    this.emitFile({ type: 'asset', fileName: 'sw.js', source })
  },
}

export default defineConfig({ base: './', plugins: [offline] })
