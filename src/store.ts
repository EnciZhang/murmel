import { newState, parseState, type State } from './engine.ts'

const KEY = 'murmel'

export function load(): State {
  const saved = localStorage.getItem(KEY)
  if (!saved) return newState()
  try {
    return parseState(saved)
  } catch {
    localStorage.setItem(`${KEY}-unreadable`, saved) // keep it recoverable rather than overwrite it
    return newState()
  }
}

/** Returns false if the browser refused to store the progress. */
export function save(s: State): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(s)); return true } catch { return false }
}

export const keepStorage = () => { void navigator.storage?.persist?.() }
