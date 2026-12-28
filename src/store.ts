import { newState, parseState, type State } from './engine.ts'
import { parseSync, type Sync } from './merge.ts'

const KEY = 'murmel'

export function load(): { state: State; sync: Sync | null } {
  const saved = localStorage.getItem(KEY)
  if (!saved) return { state: newState(), sync: null }
  try {
    return { state: parseState(saved), sync: parseSync((JSON.parse(saved) as { sync?: unknown }).sync) }
  } catch {
    localStorage.setItem(`${KEY}-unreadable`, saved) // keep it recoverable rather than overwrite it
    return { state: newState(), sync: null }
  }
}

/** Progress and sync data are stored together, so they can never disagree. Returns false if the browser refused. */
export function save(state: State, sync: Sync | null): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(sync ? { ...state, sync } : state)); return true } catch { return false }
}

export const keepStorage = () => { void navigator.storage?.persist?.() }
