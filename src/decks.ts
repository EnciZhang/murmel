// The learner's own decks, kept in IndexedDB on this device.
import type { FlipCard, Lang } from './content.ts'
import type { DraftCard } from './importer.ts'

/**
 * Decks from before there were several courses have no course: they belong to German.
 * turn: every second time the back is the question. Set for cards made from photos.
 */
export interface Deck { id: string; name: string; active: boolean; course?: Lang; turn?: boolean; cards: { id: string; front: string; back: string; fm: string[]; bm: string[] }[] }
interface MediaFile { type: string; data: ArrayBuffer }

let opening: Promise<IDBDatabase> | undefined
const database = () => opening ??= new Promise((resolve, reject) => {
  const r = indexedDB.open('murmel', 1)
  r.onupgradeneeded = () => { r.result.createObjectStore('decks', { keyPath: 'id' }); r.result.createObjectStore('media') }
  r.onsuccess = () => resolve(r.result)
  r.onerror = () => { opening = undefined; reject(r.error) }
})

async function run<T>(stores: string[], mode: IDBTransactionMode, work: (t: IDBTransaction) => IDBRequest<T> | void): Promise<T> {
  const t = (await database()).transaction(stores, mode)
  const request = work(t)
  return new Promise((resolve, reject) => {
    t.oncomplete = () => resolve(request?.result as T)
    t.onabort = t.onerror = () => reject(t.error)
  })
}

export const loadDecks = () => run<Deck[]>(['decks'], 'readonly', t => t.objectStore('decks').getAll())
export const saveDeck = (d: Deck) => run(['decks'], 'readwrite', t => { t.objectStore('decks').put(d) })
export const removeDeck = (id: string) => run(['decks', 'media'], 'readwrite', t => {
  t.objectStore('decks').delete(id)
  t.objectStore('media').delete(IDBKeyRange.bound(`${id}/`, `${id}/\uffff`))
})

const TYPES: Record<string, string> = { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', wav: 'audio/wav', ogg: 'audio/ogg', opus: 'audio/ogg', oga: 'audio/ogg', flac: 'audio/flac', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif' }
const typeOf = (name: string) => TYPES[name.split('.').pop()!.toLowerCase()]

export async function createDeck(name: string, drafts: DraftCard[], media: (name: string) => Uint8Array | undefined, course: Lang, turn = false): Promise<Deck> {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
  const files = new Map<string, MediaFile>()
  const keep = (names: string[]) => [...new Set(names)].filter(n => {
    if (files.has(n)) return true
    const type = typeOf(n), data = type && media(n)
    if (!data) return false
    files.set(n, { type, data: data.slice().buffer })
    return true
  })
  const cards = drafts.map((d, i) => ({ id: `${id}-${i}`, front: d.front.text, back: d.back.text, fm: keep(d.front.media), bm: keep(d.back.media) }))
    .filter(c => (c.front || c.fm.length) && (c.back || c.bm.length))
  const deck: Deck = { id, name, active: true, course, turn, cards }
  await run(['decks', 'media'], 'readwrite', t => {
    t.objectStore('decks').put(deck)
    for (const [n, f] of files) t.objectStore('media').put(f, `${id}/${n}`)
  })
  return deck
}

/** Older decks do not say where they come from. Plain text is treated like cards from photos, unless each card already has its mirror image. */
export function turns(d: Deck): boolean {
  if (d.turn !== undefined) return d.turn
  const pairs = new Set(d.cards.map(c => `${c.front}\n${c.back}`))
  return d.cards.every(c => !c.fm.length && !c.bm.length) && !d.cards.some(c => pairs.has(`${c.back}\n${c.front}`))
}

/** Cards whose picture or sound is only on another device are left out. */
export const toFlip = (d: Deck): FlipCard[] => d.cards.filter(c => (c.front || c.fm.length) && (c.back || c.bm.length)).map(c => ({
  kind: 'flip', turn: turns(d), id: c.id, topic: `deck:${d.id}`, en: '', why: '',
  front: c.front, back: c.back, frontMedia: c.fm, backMedia: c.bm,
}))

export async function mediaUrl(topic: string, name: string): Promise<{ url: string; image: boolean } | null> {
  const f = await run<MediaFile | undefined>(['media'], 'readonly', t => t.objectStore('media').get(`${topic.slice(5)}/${name}`))
  return f ? { url: URL.createObjectURL(new Blob([f.data], { type: f.type })), image: f.type.startsWith('image/') } : null
}

/** Checks decks from a backup file, which could contain anything. */
export function parseDecks(raw: unknown): Deck[] {
  if (!Array.isArray(raw)) return []
  const text = (x: unknown) => (typeof x === 'string' ? x : '')
  return raw.filter(d => d && /^[a-z0-9]+$/.test(text(d.id)) && Array.isArray(d.cards)).map(d => ({
    id: d.id, name: text(d.name) || 'Stapel', active: d.active !== false, course: d.course === 'it' || d.course === 'zh' ? d.course : 'de', ...(typeof d.turn === 'boolean' ? { turn: d.turn } : {}),
    cards: d.cards.filter((c: Record<string, unknown>) => c && text(c.id).startsWith(`${d.id}-`))
      .map((c: Record<string, unknown>) => ({ id: text(c.id), front: text(c.front), back: text(c.back), fm: [], bm: [] })),
  }))
}
