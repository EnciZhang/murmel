// Pure merge logic for syncing: no network and no storage, so it can be tested directly.
import type { Card } from './content.ts'
import * as e from './engine.ts'

/** One row of the "events" table. "base" is the progress a device had before it was linked to an account. */
export interface Event {
  id: string; device: string; kind: 'review' | 'done' | 'base'; at: string; day: string
  card: string | null; topic: string | null; grade: number | null; fresh: boolean | null; data: unknown
}
type Counts = Pick<e.State, 'days' | 'topics'>
export interface Sync {
  user: string; email: string; device: string
  /** The last change seen in each table. */
  events: number; docs: number
  /** Events not yet sent, and when each changed settings or deck document was changed. */
  outbox: Event[]; dirty: Record<string, string>
  /** The part of days and topics that comes from "base" events. */
  base: Counts
}

/** Marks a document that existed before linking: it is sent only if the account has none. */
export const BEFORE = '1970-01-01T00:00:00.000Z'

const copy = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T
export const hasProgress = (s: e.State) => Object.keys(s.memory).length > 0 || Object.keys(s.days).length > 0

/** Links this device to an account. Progress made here so far is handed over once. */
export function link(s: e.State, deckIds: string[], user: string, email: string, now: Date): Sync {
  const y: Sync = {
    user, email, device: crypto.randomUUID(), events: 0, docs: 0, outbox: [],
    dirty: Object.fromEntries(['settings', ...deckIds.map(id => `deck:${id}`)].map(id => [id, BEFORE])),
    base: copy({ days: s.days, topics: s.topics }),
  }
  if (hasProgress(s)) y.outbox.push({ ...blank(y, now), kind: 'base', data: copy(s) })
  return y
}

const blank = (y: Sync, now: Date): Event => ({
  id: crypto.randomUUID(), device: y.device, kind: 'done', at: now.toISOString(), day: e.dayKey(now),
  card: null, topic: null, grade: null, fresh: null, data: null,
})

/** Notes an answer that was just recorded in the state. */
export function noteReview(y: Sync, s: e.State, c: Card, grade: number, fresh: boolean, now: Date): void {
  y.outbox.push({ ...blank(y, now), kind: 'review', card: c.id, topic: c.topic, grade, fresh, data: copy(s.memory[c.id]) })
}
export const noteDone = (y: Sync, now: Date) => { y.outbox.push(blank(y, now)) }

const day = (s: Counts, k: string) => (s.days[k] ??= { n: 0, ok: 0, fresh: 0, done: false })

/** The most recent answer to a card decides when it comes back. */
function remember(s: e.State, id: string, m: e.StoredMemory): void {
  const have = s.memory[id]
  if (!have || Date.parse(m.last_review ?? '') > (Date.parse(have.last_review ?? '') || 0)) s.memory[id] = m
}

/** Adds an event from another device. Events from this device are already in its state. */
export function apply(s: e.State, y: Sync, ev: Event): void {
  if (ev.device === y.device) return
  if (ev.kind === 'done') { day(s, ev.day).done = true; return }
  if (ev.kind === 'review' && ev.card && ev.topic) {
    const m = ev.data as e.StoredMemory | null
    if (m && !Number.isNaN(Date.parse(m.due)) && Number.isFinite(m.stability)) remember(s, ev.card, m)
    const ok = ev.grade === e.AGAIN ? 0 : 1
    const d = day(s, ev.day)
    d.n++; d.ok += ok; if (ev.fresh) d.fresh++
    const t = (s.topics[ev.topic as Card['topic']] ??= { n: 0, ok: 0 })
    t.n++; t.ok += ok
    return
  }
  if (ev.kind === 'base') {
    // Two devices may both hold the same old history (from a backup), so it is combined, not added up.
    let old: e.State
    try { old = e.parseState(JSON.stringify(ev.data)) } catch { return }
    for (const [id, m] of Object.entries(old.memory)) remember(s, id, m)
    const more = (a: number, b: number) => Math.max(0, a - b)
    for (const [k, d] of Object.entries(old.days)) {
      const b = day(y.base, k), to = day(s, k)
      to.n += more(d.n, b.n); to.ok += more(d.ok, b.ok); to.fresh += more(d.fresh, b.fresh); to.done ||= d.done
      y.base.days[k] = { n: Math.max(d.n, b.n), ok: Math.max(d.ok, b.ok), fresh: Math.max(d.fresh, b.fresh), done: d.done || b.done }
    }
    for (const [k, t] of Object.entries(old.topics) as [Card['topic'], { n: number; ok: number }][]) {
      const b = (y.base.topics[k] ??= { n: 0, ok: 0 }), to = (s.topics[k] ??= { n: 0, ok: 0 })
      to.n += more(t.n, b.n); to.ok += more(t.ok, b.ok)
      y.base.topics[k] = { n: Math.max(t.n, b.n), ok: Math.max(t.ok, b.ok) }
    }
  }
}

/** Whether a document from the account should replace the one here. */
export const accepts = (y: Sync, id: string, updated: string) => !y.dirty[id] || y.dirty[id] === BEFORE || Date.parse(updated) > Date.parse(y.dirty[id])

/** Takes over the account's settings, but never loses a streak brought along from elsewhere. */
export function applySettings(s: e.State, y: Sync, data: unknown, now: Date): void {
  const mine = s.settings.imported, first = y.dirty.settings === BEFORE
  s.settings = e.parseState(JSON.stringify({ v: 1, memory: {}, days: {}, settings: data })).settings
  delete y.dirty.settings
  if (first && mine && !s.settings.imported) { s.settings.imported = mine; y.dirty.settings = now.toISOString() }
}

/** Removes progress on own decks that no longer exist. */
export function prune(s: e.State, deckIds: string[]): void {
  const gone = (id: string) => !deckIds.includes(id)
  for (const t of Object.keys(s.topics)) if (t.startsWith('deck:') && gone(t.slice(5))) delete s.topics[t as Card['topic']]
  // Cards of own decks are named "<deck>-<number>"; built-in cards have no hyphen.
  for (const id of Object.keys(s.memory)) { const m = /^([a-z0-9]+)-\d+/.exec(id); if (m && gone(m[1])) delete s.memory[id] }
}

/** Checks the sync data stored on this device. */
export function parseSync(raw: unknown): Sync | null {
  const y = raw as Sync | null | undefined
  return y && typeof y === 'object' && typeof y.user === 'string' && typeof y.device === 'string' && Array.isArray(y.outbox)
    && !!y.dirty && !!y.base?.days && !!y.base.topics && Number.isFinite(y.events) && Number.isFinite(y.docs) ? y : null
}
