// State and helpers shared by all screens.
import { COURSES, type Card, type Course, type Lang, type Topic } from './content.ts'
import { loadDecks, toFlip, type Deck } from './decks.ts'
import type { State } from './engine.ts'
import type { Sync } from './merge.ts'
import { PINYIN, words } from './pinyin.ts'
import { load, save } from './store.ts'

export const root = document.querySelector<HTMLDivElement>('#app')!
export const store: { state: State; sync: Sync | null; decks: Deck[] } = { ...load(), decks: [] }

export const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!
export const $$ = <T extends HTMLElement = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)]
export const esc = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
export const plural = (n: number, one: string, many: string) => `${n.toLocaleString('de-CH')} ${n === 1 ? one : many}`

export function persist(): void {
  if (!save(store.state, store.sync)) alert('Der Fortschritt konnte nicht gespeichert werden. Bitte exportiere ein Backup.')
}
export async function refreshDecks(): Promise<void> {
  try { store.decks = await loadDecks() } catch { store.decks = [] }
}
export const course = (): Course => COURSES.find(c => c.id === store.state.settings.course)!
/** Own decks belong to the course that was open when they were added. */
export const myDecks = (): Deck[] => store.decks.filter(d => (d.course ?? 'de') === course().id)
/** Everything a daily session can draw from: the course plus its active decks. */
export const activeCards = (c: Course = course()): Card[] =>
  [...c.cards, ...store.decks.filter(d => d.active && (d.course ?? 'de') === c.id).flatMap(toFlip)]
export const cardsOf = (t: Topic): Card[] => {
  const deck = store.decks.find(d => `deck:${d.id}` === t)
  return deck ? toFlip(deck) : COURSES.flatMap(c => c.cards).filter(c => c.topic === t)
}
export const topicName = (t: Topic): string =>
  COURSES.find(c => c.topics[t])?.topics[t] ?? store.decks.find(d => `deck:${d.id}` === t)?.name ?? 'Stapel'

/** Course text as HTML. Chinese words carry their pinyin above. */
export function show(text: string, lang: Lang): string {
  if (lang !== 'zh') return lang === 'it' ? `<span lang="it">${esc(text)}</span>` : esc(text)
  return `<span lang="zh-CN">${words(text).map(({ word, marks }) =>
    word ? `<span class="word"><ruby>${esc(word)}<rt>${esc(PINYIN.get(word) ?? '')}</rt></ruby>${marks}</span>` : marks).join('')}</span>`
}
