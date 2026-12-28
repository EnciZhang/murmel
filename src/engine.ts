// Pure learning logic: no DOM and no storage, so it can be tested directly.
import { createEmptyCard, fsrs, type Card as Memory, type Grade } from 'ts-fsrs'
import { langOf, type Card, type Lang, type Level, type Topic } from './content.ts'
import type { UiLang } from './i18n.ts'
import { pinyinOf, plainPinyin } from './pinyin.ts'

export type StoredMemory = Omit<Memory, 'due' | 'last_review'> & { due: string; last_review?: string }
export interface Day { n: number; ok: number; fresh: number; done: boolean }
export interface State {
  v: 1
  memory: Record<string, StoredMemory>
  days: Record<string, Day>
  topics: Partial<Record<Topic, { n: number; ok: number }>>
  settings: { newPerDay: number; audio: boolean; slow: boolean; course: Lang; pinyin: boolean; ui: UiLang | 'course'; level: { it: Level; zh: Level }; imported: { count: number; through: string } | null }
}

export const SESSION_SIZE = 15
/** Answers that count as a practice day even if the session is left early. */
export const ACTIVE_DAY = 10
export const AGAIN = 1, HARD = 2, GOOD = 3, EASY = 4

// Short-term steps are off: the session itself repeats missed cards until they are right.
const scheduler = fsrs({ enable_fuzz: true, enable_short_term: false, maximum_interval: 365 })

export const newState = (): State => ({
  v: 1, memory: {}, days: {}, topics: {},
  settings: { newPerDay: 15, audio: true, slow: false, course: 'de', pinyin: true, ui: 'course', level: { it: 2, zh: 2 }, imported: null },
})

// ---------- dates (local calendar days)
export const dayKey = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const addDays = (d: Date, n: number): Date =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)

// ---------- streak
const active = (day?: Day) => !!day && (day.done || day.n >= ACTIVE_DAY)

export function streak(s: State, now: Date): { count: number; today: boolean } {
  const today = active(s.days[dayKey(now)])
  let d = today ? now : addDays(now, -1)
  let count = 0
  while (active(s.days[dayKey(d)])) { count++; d = addDays(d, -1) }
  // An imported streak carries on if practice here reaches back to its last day.
  const imp = s.settings.imported
  if (imp) {
    const reached = dayKey(d)
    if (reached <= imp.through) {
      const firstHere = addDays(d, 1)
      const overlap = Math.round((+addDays(new Date(imp.through + 'T12:00'), 1) - +firstHere) / 864e5)
      count += Math.max(0, imp.count - Math.max(0, overlap))
    }
  }
  return { count, today }
}

// ---------- choosing cards
export const isDue = (m: StoredMemory, now: Date) => dayKey(new Date(m.due)) <= dayKey(now)

export function dueCards(s: State, cards: Card[], now: Date): Card[] {
  return cards
    .filter(c => s.memory[c.id] && isDue(s.memory[c.id], now))
    .sort((a, b) => s.memory[a.id].due.localeCompare(s.memory[b.id].due))
}

export const topicScore = (s: State, t: Topic): number => {
  const r = s.topics[t]
  return ((r?.ok ?? 0) + 1) / ((r?.n ?? 0) + 2)
}

/** In a beginner course, new cards come from the next few in order. */
const WINDOW = 20

/** The level a course was started at. */
const startLevel = (s: State, c: Card): Level => { const l = langOf(c.topic); return l === 'de' ? 0 : s.settings.level[l] }

/** Words and cards from photos take turns: first the language being learned, next time English. */
export const reversed = (s: State, c: Card): boolean =>
  (c.kind === 'word' || (c.kind === 'flip' && c.turn)) && (s.memory[c.id]?.reps ?? 0) % 2 === 1

/** What the daily lesson may use: nothing from below the chosen level, not even as a review. */
export const offered = (s: State, cards: Card[]): Card[] => cards.filter(c => (c.level ?? 0) >= startLevel(s, c))

type Random = () => number
const draw = <T,>(list: T[], random: Random): T => list[Math.floor(random() * list.length)]

/**
 * New cards, drawn at random but not blindly: topics with more mistakes come up more often,
 * every topic still gets its turn, and exercise types are mixed.
 * Beginner courses go step by step, and a sentence waits until its words are known.
 * Words of skipped levels count as known.
 */
export function freshCards(s: State, cards: Card[], count: number, random: Random = Math.random): Card[] {
  const pool = new Map<Topic, Card[]>()
  const seen = new Map<Topic, number>()
  let steps = 0
  for (const c of cards) {
    if (s.memory[c.id]) seen.set(c.topic, (seen.get(c.topic) ?? 0) + 1)
    else if (c.needs?.some(id => !s.memory[id]) || c.assumes?.some(([id, level]) => !s.memory[id] && level >= startLevel(s, c)) || (c.step !== undefined && ++steps > WINDOW)) continue
    else if (pool.has(c.topic)) pool.get(c.topic)!.push(c)
    else pool.set(c.topic, [c])
  }
  const out: Card[] = []
  const kinds = new Map<string, number>()
  while (out.length < count && pool.size) {
    let best: Topic | null = null, bestCost = Infinity
    for (const t of pool.keys()) {
      const cost = ((seen.get(t) ?? 0) + 1) * topicScore(s, t) ** 2 * (1 + random() * 0.4)
      if (cost < bestCost) { best = t; bestCost = cost }
    }
    const list = pool.get(best!)!
    const used = (c: Card) => kinds.get(c.kind) ?? 0
    const least = Math.min(...new Set(list.map(used)))
    const card = draw(list.filter(c => used(c) === least), random)
    list.splice(list.indexOf(card), 1)
    out.push(card)
    kinds.set(card.kind, least + 1)
    seen.set(best!, (seen.get(best!) ?? 0) + 1)
    if (!list.length) pool.delete(best!)
  }
  return out
}

export function plannedSession(s: State, cards: Card[], now: Date): Card[] {
  const due = dueCards(s, cards, now).slice(0, SESSION_SIZE)
  // Counted per course, so practising one language leaves the other's new cards untouched.
  const today = cards.filter(c => { const m = s.memory[c.id]; return m?.reps === 1 && dayKey(new Date(m.last_review ?? 0)) === dayKey(now) }).length
  const allowance = Math.max(0, s.settings.newPerDay - today)
  return [...due, ...freshCards(s, cards, Math.min(SESSION_SIZE - due.length, allowance))]
}

/** Extra practice is never blocked: new cards first, then whatever is due soonest. */
export function extraSession(s: State, cards: Card[], now: Date): Card[] {
  const fresh = freshCards(s, cards, SESSION_SIZE)
  const chosen = new Set(fresh.map(c => c.id))
  const today = dayKey(now)
  const ahead = cards
    .filter(c => s.memory[c.id] && !chosen.has(c.id))
    .sort((a, b) => {
      const ma = s.memory[a.id], mb = s.memory[b.id]
      const ta = +(dayKey(new Date(ma.last_review ?? 0)) === today), tb = +(dayKey(new Date(mb.last_review ?? 0)) === today)
      return ta - tb || ma.due.localeCompare(mb.due)
    })
  return [...fresh, ...ahead].slice(0, SESSION_SIZE)
}

export function shuffle<T>(list: T[], random: Random = Math.random): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** Random order, but typing cards last, so the phone keyboard opens only once. */
export function arrange(cards: Card[], random: Random = Math.random): Card[] {
  const mixed = shuffle(cards, random)
  return [...mixed.filter(c => c.kind !== 'type'), ...mixed.filter(c => c.kind === 'type')]
}

// ---------- checking answers
export function gap(de: string): { before: string; answers: string[]; after: string } {
  const m = /^(.*?)\{(.+?)\}(.*)$/.exec(de)
  if (!m) throw new Error(`No gap in: ${de}`)
  return { before: m[1], answers: m[2].split('|'), after: m[3] }
}

const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/ß/g, 'ss')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
  .replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ').trim()

const plain = (s: string) => norm(s.replace(/[’`´]/g, "'")).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
/** Umlauts may be spelled out, Italian accents left off, and Chinese typed as characters or pinyin. */
export function checkTyped(input: string, answers: string[], lang: Lang = 'de'): boolean {
  if (lang === 'zh') return answers.some(a => a === input.replace(/\s/g, '') || plainPinyin(pinyinOf(a)) === plainPinyin(input))
  const same = lang === 'it' ? plain : norm
  return answers.some(a => same(a) === same(input))
}
export const checkOrder = (picked: string[], right: string[], alt: string[] = []) =>
  [right.join(' '), ...alt].includes(picked.join(' '))

export function fullSentence(c: Card): string {
  if (c.kind === 'say' || c.kind === 'word' || c.kind === 'tone' || c.kind === 'listen') return c.de
  if (c.kind === 'flip') return c.back
  if (c.kind === 'order') return `${c.given} ${c.chunks.join(' ')}${c.end}`
  const g = gap(c.de)
  return g.before + g.answers[0] + g.after
}

const meanings = (en: string) => en.replace(/\(.*?\)/g, '').split(/[,/]/).map(m => m.trim()).filter(Boolean)
/** Cards to offer as wrong answers: from the same unit, and never with a meaning that would also be right. */
export function decoys(c: Card, pool: Card[], count: number, random: Random = Math.random): Card[] {
  const word = c.kind === 'word', out: Card[] = [], taken = new Set([c.en, ...meanings(c.en)])
  for (const x of shuffle(pool.filter(x => x.topic === c.topic && x.id !== c.id && (word ? x.kind === 'word' : x.kind !== 'word' && x.kind !== 'tone')), random)) {
    const all = [x.en, ...(word ? meanings(x.en) : [])]
    if (out.length === count) break
    if (all.some(m => taken.has(m))) continue
    all.forEach(m => taken.add(m)); out.push(x)
  }
  return out
}

/** The sentence as it is read aloud. Chinese is stored with spaces between words. */
export const plainText = (text: string, lang: Lang) => (lang === 'zh' ? text.replaceAll(' ', '') : text)
export const spoken = (c: Card) => plainText(fullSentence(c), c.topic.startsWith('zh.') ? 'zh' : 'de')

/** Speed shows familiarity: fast typing means easy, long hesitation means hard. */
export function autoGrade(c: Card, ok: boolean, ms: number): Grade {
  if (!ok) return AGAIN
  if (ms > 30_000) return HARD
  return c.kind === 'type' && ms < 6_000 ? EASY : GOOD
}

/** A short, stable file name for the recording of a sentence. */
export function audioName(text: string, lang: Lang = 'de'): string {
  const sentence = lang === 'de' ? text : `${lang}:${text}`
  let a = 0xdeadbeef, b = 0x41c6ce57
  for (const ch of sentence) {
    const c = ch.codePointAt(0)!
    a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (b >>> 0).toString(16).padStart(8, '0') + (a >>> 0).toString(16).padStart(8, '0')
}

// ---------- recording
/** Records the first answer to a card in a session. In-session repeats are not recorded. */
export function record(s: State, c: Card, grade: Grade, now: Date): void {
  const old = s.memory[c.id]
  const next = scheduler.next(old ?? createEmptyCard(now), now, grade).card
  s.memory[c.id] = JSON.parse(JSON.stringify(next, (_, v) => typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v)) as StoredMemory
  const ok = grade === AGAIN ? 0 : 1
  const day = (s.days[dayKey(now)] ??= { n: 0, ok: 0, fresh: 0, done: false })
  day.n++; day.ok += ok
  if (!old) day.fresh++
  const t = (s.topics[c.topic] ??= { n: 0, ok: 0 })
  t.n++; t.ok += ok
}

/** Forgets everything learned about cards that no longer exist, such as a deleted deck. */
export function forget(s: State, topic: Topic, ids: string[]): void {
  for (const id of ids) delete s.memory[id]
  delete s.topics[topic]
}

export function finishSession(s: State, now: Date): void {
  (s.days[dayKey(now)] ??= { n: 0, ok: 0, fresh: 0, done: false }).done = true
}

// ---------- backups
const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
const int = (x: unknown, max = 1e6) => Math.min(max, Math.max(0, Math.floor(Number(x)) || 0))
const isDay = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x)

/** Rebuilds a state from untrusted JSON. Throws if it is not a Murmel backup. */
export function parseState(json: string): State {
  const raw: unknown = JSON.parse(json)
  if (!isObj(raw) || raw.v !== 1 || !isObj(raw.memory) || !isObj(raw.days)) throw new Error('not a backup')
  const s = newState()
  for (const [id, m] of Object.entries(raw.memory)) {
    if (isObj(m) && !Number.isNaN(Date.parse(String(m.due))) && Number.isFinite(m.stability)) s.memory[id] = m as unknown as StoredMemory
  }
  for (const [k, d] of Object.entries(raw.days)) {
    if (isDay(k) && isObj(d)) s.days[k] = { n: int(d.n), ok: int(d.ok), fresh: int(d.fresh), done: d.done === true }
  }
  if (isObj(raw.topics)) for (const [k, t] of Object.entries(raw.topics)) {
    if (isObj(t)) s.topics[k as Topic] = { n: int(t.n), ok: int(t.ok) }
  }
  if (isObj(raw.settings)) {
    const { newPerDay, audio, slow, course, pinyin, ui, level, imported } = raw.settings
    s.settings.newPerDay = int(newPerDay, 50)
    s.settings.audio = audio !== false
    s.settings.slow = slow === true
    s.settings.course = course === 'it' || course === 'zh' ? course : 'de'
    s.settings.pinyin = pinyin !== false
    s.settings.ui = ui === 'de' || ui === 'en' || ui === 'it' || ui === 'zh' ? ui : 'course'
    if (isObj(level)) for (const l of ['it', 'zh'] as const) if (level[l] === 0 || level[l] === 1) s.settings.level[l] = level[l]
    if (isObj(imported) && isDay(imported.through)) s.settings.imported = { count: int(imported.count, 20000), through: imported.through }
  }
  return s
}

/** Practice of one topic or deck: due cards first, then new ones, then whatever is due soonest. */
export function focusSession(s: State, cards: Card[], now: Date): Card[] {
  const due = dueCards(s, cards, now).slice(0, SESSION_SIZE)
  const taken = new Set(due.map(c => c.id))
  return [...due, ...extraSession(s, cards.filter(c => !taken.has(c.id)), now)].slice(0, SESSION_SIZE)
}
