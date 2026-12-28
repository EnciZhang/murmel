// The account server (Supabase): login and requests. The key is public by design; access is decided
// by the login and the rules in supabase/schema.sql.
import type { PhotoProblem } from './i18n.ts'

const URL_ = import.meta.env.VITE_CLOUD_URL ?? 'https://rwhoikmbckewpbfazvqn.supabase.co'
const PUBLIC_KEY = 'sb_publishable_VbinQjbDw0N8eDFCN8Ykhw_pYM7wUj9'
const KEY = 'murmel-login'

type Init = Omit<RequestInit, 'headers'> & { headers?: Record<string, string> }
interface Login { access: string; refresh: string; expires: number }
/** "offline": no connection. "login": signing in again is needed. "server": the server refused or failed. */
export class CloudError extends Error {
  kind: 'offline' | 'login' | 'server'
  constructor(kind: 'offline' | 'login' | 'server', detail = '') { super(`${kind} ${detail}`); this.kind = kind }
}

const stored = (): Login | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null') as Login | null } catch { return null } }

async function send(path: string, init: Init, ms = 20_000): Promise<Response> {
  try {
    return await fetch(URL_ + path, { ...init, signal: AbortSignal.timeout(ms), headers: { apikey: PUBLIC_KEY, 'Content-Type': 'application/json', ...init.headers } })
  } catch { throw new CloudError('offline') }
}

async function token(grant: 'password' | 'refresh_token', body: object): Promise<{ id: string; email: string }> {
  const r = await send(`/auth/v1/token?grant_type=${grant}`, { method: 'POST', body: JSON.stringify(body) })
  if (r.status === 400 || r.status === 401 || r.status === 403) throw new CloudError('login')
  if (!r.ok) throw new CloudError('server', String(r.status))
  const t = await r.json() as { access_token: string; refresh_token: string; expires_in: number; user: { id: string; email: string } }
  localStorage.setItem(KEY, JSON.stringify({ access: t.access_token, refresh: t.refresh_token, expires: Date.now() + t.expires_in * 1000 } satisfies Login))
  return t.user
}

export const signIn = (email: string, password: string) => token('password', { email, password })

export async function signOut(): Promise<void> {
  const l = stored()
  localStorage.removeItem(KEY)
  if (l) await send('/auth/v1/logout?scope=local', { method: 'POST', headers: { Authorization: `Bearer ${l.access}` } }).catch(() => {})
}

/** A valid access token, renewed when needed. Only one tab renews at a time. */
async function access(force = false): Promise<string> {
  const before = stored()
  if (!before) throw new CloudError('login')
  if (!force && before.expires > Date.now() + 60_000) return before.access
  const renew = async () => {
    const l = stored()
    if (!l) throw new CloudError('login')
    if (l.access === before.access) await token('refresh_token', { refresh_token: l.refresh })
    return stored()!.access
  }
  return navigator.locks ? await navigator.locks.request('murmel-login', renew) : renew()
}

/** A request as the signed-in person. */
async function signed(path: string, init: Init, ms?: number): Promise<Response> {
  const attempt = async (force: boolean) => send(path, { ...init, headers: { ...init.headers, Authorization: `Bearer ${await access(force)}` } }, ms)
  const r = await attempt(false)
  return r.status === 401 ? attempt(true) : r
}

async function api(path: string, init: Init = {}): Promise<Response> {
  const r = await signed(`/rest/v1/${path}`, init)
  if (!r.ok) throw new CloudError('server', `${r.status} ${(await r.text()).slice(0, 200)}`)
  return r
}

const PAGE = 500
/** Everything in a table that changed after the given number, oldest first. */
export async function* changes<T extends { seq: number }>(table: 'events' | 'docs', after: number): AsyncGenerator<T[]> {
  for (;;) {
    const rows = await (await api(`${table}?select=*&seq=gt.${after}&order=seq.asc&limit=${PAGE}`)).json() as T[]
    if (rows.length) { yield rows; after = rows.at(-1)!.seq }
    if (rows.length < PAGE) return
  }
}

export async function upload(table: 'events' | 'docs', rows: object[]): Promise<void> {
  const how = table === 'events' ? 'ignore' : 'merge' // an event that arrived before is not stored twice
  await api(`${table}?on_conflict=user_id,id`, { method: 'POST', body: JSON.stringify(rows), headers: { Prefer: `resolution=${how}-duplicates,return=minimal` } })
}

export class PhotoError extends Error {
  problem: PhotoProblem
  constructor(problem: PhotoProblem) { super(problem); this.problem = problem }
}
const SAID: PhotoProblem[] = ['notAllowed', 'notReady', 'credit', 'refused', 'tooMuch']

/** Has photos (JPEG, base64) read by the function in supabase/functions/photo-cards. */
export async function readPhotos(photos: string[], lang: string): Promise<{ title: string; cards: { front: string; back: string }[] }> {
  const r = await signed('/functions/v1/photo-cards', { method: 'POST', body: JSON.stringify({ lang, photos }) }, 155_000)
  if (r.status === 401) throw new CloudError('login')
  if (r.status === 404) throw new PhotoError('notReady') // the function is not installed yet
  const data = await r.json().catch(() => ({})) as { error?: string; title?: unknown; cards?: unknown }
  if (!r.ok) throw new PhotoError(SAID.find(p => p === data.error) ?? 'busy')
  if (!Array.isArray(data.cards)) throw new PhotoError('busy')
  return { title: String(data.title ?? ''), cards: data.cards.map(c => ({ front: String(c?.front ?? ''), back: String(c?.back ?? '') })) }
}
