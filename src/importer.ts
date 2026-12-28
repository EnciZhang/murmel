// Reads Anki packages (.apkg, .colpkg) and text files (.csv, .tsv, .txt) into plain notes.
// Loaded only when needed. Nothing is uploaded: files are read on the device.
import { decompress as unzstd } from 'fzstd'
import { unzipSync } from 'fflate'
import type { ImportProblem } from './i18n.ts'
import type { Database, SqlJsStatic } from 'sql.js'

export interface NoteGroup { name: string; fields: string[]; notes: string[][]; cloze: boolean }
export interface Parsed { name: string; groups: NoteGroup[]; media: (name: string) => Uint8Array | undefined }
export interface Side { text: string; media: string[] }
export interface DraftCard { front: Side; back: Side }

export class ImportError extends Error {
  problem: ImportProblem
  constructor(problem: ImportProblem) { super(problem); this.problem = problem }
}
const MAX_CARDS = 20_000

// ---------- fields: Anki stores HTML, the app shows plain text plus media
const ENTITIES: Record<string, string> = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', eacute: 'é', egrave: 'è', agrave: 'à', hellip: '…', ndash: '–', mdash: '—' }
const decode = (s: string) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (all, e: string) => {
  if (e[0] !== '#') return ENTITIES[e] ?? all
  const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
  return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all
})

export function toSide(html: string): Side {
  const media: string[] = []
  const text = html
    .replace(/\[sound:([^\]]+)\]/gi, (_, f: string) => { media.push(decode(f)); return ' ' })
    .replace(/<img[^>]*?\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/gi, (_, a, b, c) => {
      let f = decode(a ?? b ?? c)
      try { f = decodeURIComponent(f) } catch { /* not URL-encoded */ }
      media.push(f); return ' '
    })
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(div|p|li|tr|h\d)>/gi, '\n')
    .replace(/<\/?[a-z!][^>]*>/gi, '')
  return { text: decode(text).replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim(), media }
}

// ---------- turning notes into cards
const CLOZE = /\{\{c(\d+)::([\s\S]*?)(?:::([\s\S]*?))?\}\}/g

export function toCards(g: NoteGroup, front: number, back: number, both: boolean): DraftCard[] {
  const out: DraftCard[] = []
  for (const note of g.notes) {
    if (out.length >= MAX_CARDS) break
    if (g.cloze) {
      const text = note[0] ?? ''
      const answer = toSide(text.replace(CLOZE, '$2') + (note[1] ? `<br><br>${note[1]}` : ''))
      const numbers = new Set([...text.matchAll(CLOZE)].map(m => m[1]))
      for (const n of numbers) {
        const question = text.replace(CLOZE, (_, k, word, hint) => k === n ? `[${hint ?? '…'}]` : word)
        out.push({ front: toSide(question), back: answer })
      }
      continue
    }
    const a = toSide(note[front] ?? ''), b = toSide(note[back] ?? '')
    // Audio and pictures often sit in fields of their own: show them with the answer.
    note.forEach((f, i) => { if (i !== front && i !== back) b.media.push(...toSide(f).media) })
    if (!(a.text || a.media.length) || !(b.text || b.media.length)) continue
    out.push({ front: a, back: b })
    if (both && b.text) out.push({ front: { text: b.text, media: [] }, back: { text: a.text, media: [...a.media, ...b.media] } })
  }
  return out
}

// ---------- text files
/** The text of a file. Pictures and other files without text are refused, as they would become thousands of senseless cards. */
export function decodeText(bytes: Uint8Array): string {
  const head = String.fromCharCode(...bytes.subarray(0, 12))
  if (/^(\xff\xd8\xff|\x89PNG|GIF8|RIFF[^]{4}WEBP|[^]{4}ftyp(hei|hev|mif1|msf1|avif))/.test(head)) throw new ImportError('photo')
  // Excel's "Unicode text" is UTF-16.
  const utf16 = head.startsWith('\xff\xfe') ? 'utf-16le' : head.startsWith('\xfe\xff') ? 'utf-16be' : ''
  if (!utf16 && (head.startsWith('%PDF') || bytes.includes(0))) throw new ImportError('notText')
  if (utf16) return new TextDecoder(utf16).decode(bytes)
  // Excel on Windows often saves CSV files in the older Windows encoding.
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { return new TextDecoder('windows-1252').decode(bytes) }
}

export function parseText(raw: string, name: string): Parsed {
  let text = raw.replace(/^\ufeff/, '').replace(/\r\n?/g, '\n')
  let sep = ''
  // Anki's own text export starts with lines such as "#separator:tab".
  for (let m; (m = /^#([\w ]+):(.*)\n/.exec(text)); text = text.slice(m[0].length)) {
    if (m[1] === 'separator') sep = ({ tab: '\t', comma: ',', semicolon: ';', pipe: '|', space: ' ', colon: ':' } as Record<string, string>)[m[2].trim().toLowerCase()] ?? m[2]
  }
  if (!sep) {
    const lines = text.split('\n').filter(l => l.trim()).slice(0, 20)
    const share = (c: string) => lines.filter(l => l.includes(c)).length
    sep = ['\t', ';', ',', '|', '='].map(c => ({ c, n: share(c) })).reduce((a, b) => (b.n > a.n ? b : a)).c
  }
  const rows: string[][] = []
  let row: string[] = [], cell = '', quoted = false
  const endRow = () => { row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = '' }
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ } else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"' && !cell.trim()) { quoted = true; cell = '' }
    else if (c === sep) { row.push(cell.trim()); cell = '' }
    else if (c === '\n') endRow()
    else cell += c
  }
  endRow()
  const width = Math.max(0, ...rows.map(r => r.length))
  const notes = rows.filter(r => r.length > 1)
  if (width < 2 || !notes.length) throw new ImportError('columns')
  return {
    name, media: () => undefined,
    groups: [{ name: '', cloze: false, notes, fields: Array.from({ length: width }, (_, i) => String(i + 1)) }],
  }
}

// ---------- Anki packages
const isZstd = (b: Uint8Array) => b[0] === 0x28 && b[1] === 0xb5 && b[2] === 0x2f && b[3] === 0xfd
const open = (b: Uint8Array) => (isZstd(b) ? unzstd(b) : b)

/** The newer media list is a protobuf: repeated entry(1) { name(1) string, ... }. */
function mediaNames(b: Uint8Array): string[] {
  const text = new TextDecoder(), names: string[] = []
  const varint = (at: number): [number, number] => {
    let v = 0, shift = 0, x
    do { x = b[at++]; v += (x & 127) * 2 ** shift; shift += 7 } while (x & 128)
    return [v, at]
  }
  for (let i = 0; i < b.length;) {
    let tag, len; [tag, i] = varint(i); [len, i] = varint(i)
    const end = i + len
    let name = ''
    if (tag === 10) while (i < end) {
      let t, n; [t, i] = varint(i)
      if ((t & 7) === 0) { [, i] = varint(i); continue }
      ;[n, i] = varint(i)
      if (t === 10) name = text.decode(b.subarray(i, i + n))
      i += n
    }
    names.push(name); i = end
  }
  return names
}

function groupsFrom(db: Database): NoteGroup[] {
  const rows = (sql: string) => db.exec(sql)[0]?.values ?? []
  const has = (t: string) => rows(`SELECT 1 FROM sqlite_master WHERE type='table' AND name='${t}'`).length > 0
  const groups = new Map<string, NoteGroup>()
  if (has('notetypes')) {
    for (const [id, name, config] of rows('SELECT CAST(id AS TEXT), name, config FROM notetypes')) {
      // Notetype config is a protobuf whose first field, kind = 1, marks a cloze type.
      const c = config as Uint8Array
      groups.set(String(id), { name: String(name), fields: [], notes: [], cloze: c?.[0] === 8 && c[1] === 1 })
    }
    for (const [id, ord, name] of rows('SELECT CAST(ntid AS TEXT), ord, name FROM fields')) {
      const g = groups.get(String(id)); if (g) g.fields[Number(ord)] = String(name)
    }
  } else {
    const models = JSON.parse(String(rows('SELECT models FROM col')[0]?.[0] ?? '{}')) as Record<string, { name: string; type: number; flds: { name: string }[] }>
    for (const [id, m] of Object.entries(models)) groups.set(id, { name: m.name, fields: m.flds.map(f => f.name), notes: [], cloze: m.type === 1 })
  }
  for (const [mid, flds] of rows('SELECT CAST(mid AS TEXT), flds FROM notes ORDER BY id')) groups.get(String(mid))?.notes.push(String(flds).split('\x1f'))
  return [...groups.values()].filter(g => g.notes.length).sort((a, b) => b.notes.length - a.notes.length)
}

export async function parseAnki(file: Uint8Array, name: string, sql: () => Promise<SqlJsStatic>): Promise<Parsed> {
  let zip: Record<string, Uint8Array>
  try {
    zip = unzipSync(file, { filter: f => /^(collection\.anki(2|21|21b)|media)$/.test(f.name) })
  } catch { throw new ImportError('zip') }
  // Newer exports also contain a dummy collection.anki2, so the newest format wins.
  const data = zip['collection.anki21b'] ?? zip['collection.anki21'] ?? zip['collection.anki2']
  if (!data) throw new ImportError('noDeck')
  const db = new (await sql()).Database(open(data))
  let groups: NoteGroup[]
  try { groups = groupsFrom(db) } finally { db.close() }
  if (!groups.length) throw new ImportError('empty')

  const index = new Map<string, string>()
  if (zip.media?.length) {
    const list = open(zip.media)
    if (list[0] === 0x7b) for (const [k, v] of Object.entries(JSON.parse(new TextDecoder().decode(list)) as Record<string, string>)) index.set(v, k)
    else mediaNames(list).forEach((n, i) => index.set(n, String(i)))
  }
  return {
    name, groups,
    media: wanted => {
      const key = index.get(wanted) ?? index.get(wanted.normalize('NFC'))
      if (key === undefined) return undefined
      const hit = unzipSync(file, { filter: f => f.name === key })[key]
      return hit && open(hit)
    },
  }
}
