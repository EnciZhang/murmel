// State and helpers shared by all screens.
import { CARDS, TOPICS, type BuiltIn, type Card, type Topic } from './content.ts'
import { loadDecks, toFlip, type Deck } from './decks.ts'
import type { State } from './engine.ts'
import type { Sync } from './merge.ts'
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
/** Everything a daily session can draw from: the built-in exercises plus active decks. */
export const activeCards = (): Card[] => [...CARDS, ...store.decks.filter(d => d.active).flatMap(toFlip)]
export const cardsOf = (t: Topic): Card[] => {
  const deck = store.decks.find(d => `deck:${d.id}` === t)
  return deck ? toFlip(deck) : CARDS.filter(c => c.topic === t)
}
export const topicName = (t: Topic): string =>
  TOPICS[t as BuiltIn] ?? store.decks.find(d => `deck:${d.id}` === t)?.name ?? 'Stapel'
