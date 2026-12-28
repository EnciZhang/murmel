// The account part of the settings, and the login form.
import { $, esc, root, store, t } from './app.ts'
import { CloudError } from './cloud.ts'
import { ICONS } from './icons.ts'
import { hasProgress } from './merge.ts'
import { login, logout, status, syncNow } from './sync.ts'

function line(): string {
  const x = t(), open = x.waiting(store.sync?.outbox.length ?? 0)
  switch (status.now) {
    case 'busy': return x.syncing
    case 'offline': return `${x.offline}${open} ${x.onDevice}`
    case 'login': return x.signInAgain
    case 'server': return `${x.accountTrouble}${open} ${x.onDevice}`
    default: return status.last ? x.syncedAt(status.last.toLocaleTimeString(x.locale, { hour: '2-digit', minute: '2-digit' })) : x.neverSynced
  }
}

export function account(): string {
  const x = t()
  if (!store.sync) return `<h2>${x.account}</h2><section class="panel"><p class="tip">${x.accountTip}</p>
    <div class="actions"><button id="login" class="primary">${x.signIn}</button></div></section>`
  return `<h2>${x.account}</h2><section class="panel rows"><div class="row"><span>${esc(store.sync.email)}<small id="sync" role="status">${line()}</small></span>
      <button id="again" class="small">${status.now === 'login' ? x.signIn : x.refresh}</button></div>
    <div class="row"><span>${x.signOut}<small>${x.signOutTip}</small></span><button id="logout" class="small">${x.signOut}</button></div></section>`
}

/** Updates the status without redrawing the settings, which could interrupt typing. */
export function wireStatus(): void {
  const note = root.querySelector('#sync'), again = root.querySelector('#again')
  if (note) note.textContent = line()
  if (again) again.textContent = status.now === 'login' ? t().signIn : t().refresh
}

export function wireAccount(show: () => void, open: () => void): void {
  if (!store.sync) { $('#login').onclick = open; return }
  $('#again').onclick = () => { if (status.now === 'login') open(); else void syncNow() }
  $('#logout').onclick = async () => {
    if (!confirm(t().confirmSignOut)) return
    const button = $<HTMLButtonElement>('#logout')
    button.disabled = true
    const done = await logout()
    if (!done && confirm(t().confirmLoss)) await logout(true)
    show()
  }
}

export function loginView(show: () => void): void {
  const x = t()
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="${x.back}">${ICONS.back}</button></header><main><h1>${x.signIn}</h1>
    <form id="form"><label class="field">${x.email}<input id="email" type="email" autocomplete="username" autocapitalize="off" required value="${esc(store.sync?.email ?? '')}"></label>
      <label class="field">${x.password}<input id="password" type="password" autocomplete="current-password" required></label>
      ${!store.sync && (hasProgress(store.state) || store.decks.length) ? `<p class="tip">${x.joins}</p>` : ''}
      <p id="message" role="status"></p>
      <div class="actions"><button id="go" class="primary">${x.signIn}</button></div></form></main>`
  scrollTo(0, 0)
  $('#back').onclick = show
  $<HTMLFormElement>('#form').onsubmit = async ev => {
    ev.preventDefault()
    const go = $<HTMLButtonElement>('#go'), tell = (m: string) => { const el = root.querySelector('#message'); if (el) el.textContent = m }
    go.disabled = true
    tell(x.moment)
    try {
      const result = await login($<HTMLInputElement>('#email').value.trim(), $<HTMLInputElement>('#password').value)
      if (result === 'ok') { if (root.querySelector('#form')) show(); return }
      tell(x.otherAccount(store.sync?.email ?? ''))
    } catch (err) {
      const kind = err instanceof CloudError ? err.kind : 'server'
      tell(kind === 'login' ? x.wrongLogin : `${kind === 'offline' ? x.offline : x.accountTrouble} ${x.tryLater}`)
    }
    go.disabled = false
  }
}
