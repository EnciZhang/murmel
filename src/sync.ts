// Keeps this device and the account in step. The app always works from the copy on the device.
import { persist, store } from './app.ts'
import { changes, CloudError, signIn, signOut, upload } from './cloud.ts'
import { loadDecks, parseDecks, removeDeck, saveDeck, turns, type Deck } from './decks.ts'
import { newState } from './engine.ts'
import * as m from './merge.ts'

interface Doc { id: string; seq: number; updated_at: string; deleted: boolean; data: unknown }
export type Status = 'idle' | 'busy' | 'offline' | 'login' | 'server'
export const status: { now: Status; last: Date | null } = { now: 'idle', last: null }
let onChange: (dataChanged: boolean) => void = () => {}
export const watch = (f: typeof onChange) => { onChange = f }

const waiting = () => !!store.sync && (store.sync.outbox.length > 0 || Object.keys(store.sync.dirty).length > 0)

let timer: ReturnType<typeof setTimeout> | undefined
/** Syncs soon, bundling several quick changes. */
export function syncSoon(ms = 2500): void {
  if (!store.sync) return
  clearTimeout(timer)
  timer = setTimeout(() => void syncNow(), ms)
}

let running: Promise<void> | null = null
export function syncNow(): Promise<void> {
  if (!store.sync) return Promise.resolve()
  return running ??= round().finally(() => {
    running = null
    if (status.now === 'idle' && waiting()) syncSoon()
  })
}

async function round(): Promise<void> {
  status.now = 'busy'; onChange(false)
  let changed = false
  try { changed = await exchange(); status.now = 'idle'; status.last = new Date() } catch (err) {
    status.now = err instanceof CloudError ? err.kind : 'server'
    if (status.now === 'server') console.warn('Sync failed:', err)
  }
  onChange(changed)
}

/**
 * Order matters. Decks are sent before answers and fetched after them, so a device that sees
 * an answer always also sees the deck it belongs to.
 */
async function exchange(): Promise<boolean> {
  const y = store.sync!
  const left = () => store.sync !== y // signed out meanwhile
  let changed = false
  // Stops here if the decks cannot be read: missing decks would otherwise look deleted.
  store.decks = await loadDecks()
  for await (const rows of changes<m.Event & { seq: number }>('events', y.events)) {
    if (left()) return false
    for (const ev of rows) { m.apply(store.state, y, ev); if (ev.device !== y.device) changed = true }
    y.events = rows.at(-1)!.seq
    persist()
  }
  for await (const rows of changes<Doc>('docs', y.docs)) {
    for (const d of rows) {
      if (left()) return false
      if (m.accepts(y, d.id, d.updated_at)) { await take(y, d); changed = true }
    }
    y.docs = rows.at(-1)!.seq
    persist()
  }
  if (changed) {
    store.decks = await loadDecks()
    m.prune(store.state, store.decks.map(d => d.id))
    persist()
  }
  for (const [id, since] of Object.entries(y.dirty)) {
    if (left()) return false
    const data = id === 'settings' ? store.state.settings : pack(id.slice(5))
    await upload('docs', [{ id, updated_at: since === m.BEFORE ? new Date().toISOString() : since, deleted: !data, data }])
    if (y.dirty[id] === since) delete y.dirty[id] // unless it changed again meanwhile
    persist()
  }
  while (y.outbox.length) {
    if (left()) return false
    const batch = y.outbox.slice(0, 200)
    await upload('events', batch)
    y.outbox.splice(0, batch.length)
    persist()
  }
  return changed
}

/** A deck without its pictures and sounds, which stay on the device. */
function pack(id: string): object | null {
  const d = store.decks.find(d => d.id === id)
  return d ? { name: d.name, active: d.active, course: d.course ?? 'de', turn: turns(d), cards: d.cards.map(c => ({ id: c.id, front: c.front, back: c.back })) } : null
}

async function take(y: m.Sync, d: Doc): Promise<void> {
  if (d.id === 'settings') return m.applySettings(store.state, y, d.data, new Date())
  const id = d.id.slice(5)
  if (d.deleted) await removeDeck(id)
  else {
    const [deck] = parseDecks([{ ...(d.data as object), id }])
    if (!deck) return
    const old = new Map(store.decks.find(x => x.id === id)?.cards.map(c => [c.id, c]))
    await saveDeck({ ...deck, cards: deck.cards.map(c => ({ ...c, fm: old.get(c.id)?.fm ?? [], bm: old.get(c.id)?.bm ?? [] })) })
  }
  delete y.dirty[d.id]
}

/** Call after changing settings or a deck, before persist(). */
export function touched(doc: 'settings' | `deck:${Deck['id']}`): void {
  if (store.sync) store.sync.dirty[doc] = new Date().toISOString()
}

/** Signs in. Progress already on this device joins the account. Throws a CloudError. */
export async function login(email: string, password: string): Promise<'ok' | 'other'> {
  const user = await signIn(email, password)
  if (store.sync && store.sync.user !== user.id) { await signOut(); status.now = 'login'; return 'other' }
  store.sync ??= m.link(store.state, store.decks.map(d => d.id), user.id, user.email, new Date())
  persist()
  await syncNow()
  return 'ok'
}

/** Signs out and clears this device. Returns false if unsent progress would be lost and `force` is not set. */
export async function logout(force = false): Promise<boolean> {
  clearTimeout(timer)
  if (!force) {
    await running
    if (waiting()) await syncNow()
    if (waiting()) return false
  }
  store.sync = null
  for (const d of store.decks) await removeDeck(d.id)
  store.state = newState()
  store.decks = []
  persist()
  await signOut()
  Object.assign(status, { now: 'idle', last: null })
  return true
}
