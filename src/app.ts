// State and helpers shared by all screens.
import { COURSES, type Card, type Course, type Lang, type Topic } from './content.ts'
import { loadDecks, toFlip, type Deck } from './decks.ts'
import { offered, type State } from './engine.ts'
import type { Sync } from './merge.ts'
import { TEXTS, type Texts, type UiLang } from './i18n.ts'
import { PINYIN, words } from './pinyin.ts'
import { load, save } from './store.ts'

export const root = document.querySelector<HTMLDivElement>('#app')!
export const store: { state: State; sync: Sync | null; decks: Deck[] } = { ...load(), decks: [] }

export const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!
export const $$ = <T extends HTMLElement = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)]
export const esc = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)

/** The interface follows the course, unless another language was chosen in the settings. */
export const uiLang = (): UiLang => { const { ui, course } = store.state.settings; return ui === 'course' ? course : ui }
/** The texts of the interface in the current language. */
export const t = (): Texts => TEXTS[uiLang()]

export function persist(): void {
  if (!save(store.state, store.sync)) alert(t().saveFailed)
}
export async function refreshDecks(): Promise<void> {
  try { store.decks = await loadDecks() } catch { store.decks = [] }
}
export const course = (): Course => COURSES.find(c => c.id === store.state.settings.course)!
/** Own decks belong to the course that was open when they were added. */
export const myDecks = (): Deck[] => store.decks.filter(d => (d.course ?? 'de') === course().id)
/** Everything a daily session can draw from: the course from the chosen level on, plus its active decks. */
export const activeCards = (c: Course = course()): Card[] =>
  [...offered(store.state, c.cards), ...store.decks.filter(d => d.active && (d.course ?? 'de') === c.id).flatMap(toFlip)]
export const cardsOf = (topic: Topic): Card[] => {
  const deck = store.decks.find(d => `deck:${d.id}` === topic)
  return deck ? toFlip(deck) : COURSES.flatMap(c => c.cards).filter(c => c.topic === topic)
}
export const topicName = (topic: Topic): string => {
  const title = COURSES.find(c => c.topics[topic])?.topics[topic]
  return title ? title[uiLang()] ?? title.en ?? title.de! : store.decks.find(d => `deck:${d.id}` === topic)?.name ?? t().deck
}

/** Course text as HTML. Chinese words carry their pinyin above. */
export function show(text: string, lang: Lang): string {
  if (lang !== 'zh') return lang === 'it' ? `<span lang="it">${esc(text)}</span>` : esc(text)
  return `<span lang="zh-CN">${words(text).map(({ word, marks }) =>
    word ? `<span class="word"><ruby>${esc(word)}<rt>${esc(PINYIN.get(word) ?? '')}</rt></ruby>${marks}</span>` : marks).join('')}</span>`
}
