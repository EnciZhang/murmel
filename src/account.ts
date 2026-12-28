// The account part of the settings, and the login form.
import { $, esc, plural, root, store } from './app.ts'
import { CloudError } from './cloud.ts'
import { ICONS } from './icons.ts'
import { hasProgress } from './merge.ts'
import { login, logout, status, syncNow } from './sync.ts'

function line(): string {
  const n = store.sync?.outbox.length ?? 0
  const open = n ? ` ${plural(n, 'Eintrag wartet', 'Einträge warten')} noch.` : ''
  switch (status.now) {
    case 'busy': return 'Wird synchronisiert …'
    case 'offline': return `Keine Verbindung.${open} Dein Fortschritt ist auf diesem Gerät gespeichert.`
    case 'login': return 'Bitte melde dich neu an, damit dein Fortschritt weiter synchronisiert wird.'
    case 'server': return `Das Konto antwortet gerade nicht richtig.${open} Dein Fortschritt ist auf diesem Gerät gespeichert.`
    default: return status.last ? `Synchronisiert um ${status.last.toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' })}` : 'Noch nicht synchronisiert'
  }
}

export function account(): string {
  if (!store.sync) return `<h2>Konto</h2><section class="panel"><p class="tip">Mit einem Konto bleiben dein Fortschritt und deine Karten auf allen Geräten gleich.</p>
    <div class="actions"><button id="login" class="primary">Anmelden</button></div></section>`
  return `<h2>Konto</h2><section class="panel rows"><div class="row"><span>${esc(store.sync.email)}<small id="sync" role="status">${line()}</small></span>
      <button id="again" class="small">${status.now === 'login' ? 'Anmelden' : 'Aktualisieren'}</button></div>
    <div class="row"><span>Abmelden<small>Entfernt deinen Fortschritt von diesem Gerät. Im Konto bleibt er erhalten.</small></span><button id="logout" class="small">Abmelden</button></div></section>`
}

/** Updates the status without redrawing the settings, which could interrupt typing. */
export function wireStatus(): void {
  const note = root.querySelector('#sync'), again = root.querySelector('#again')
  if (note) note.textContent = line()
  if (again) again.textContent = status.now === 'login' ? 'Anmelden' : 'Aktualisieren'
}

export function wireAccount(show: () => void, open: () => void): void {
  if (!store.sync) { $('#login').onclick = open; return }
  $('#again').onclick = () => { if (status.now === 'login') open(); else void syncNow() }
  $('#logout').onclick = async () => {
    if (!confirm('Abmelden? Dein Fortschritt wird von diesem Gerät entfernt und bleibt in deinem Konto.')) return
    const button = $<HTMLButtonElement>('#logout')
    button.disabled = true
    const done = await logout()
    if (!done && confirm('Ein Teil deines Fortschritts ist noch nicht in deinem Konto. Wenn du dich jetzt abmeldest, geht er verloren. Trotzdem abmelden?')) await logout(true)
    show()
  }
}

export function loginView(show: () => void): void {
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="Zurück">${ICONS.back}</button></header><main><h1>Anmelden</h1>
    <form id="form"><label class="field">E-Mail<input id="email" type="email" autocomplete="username" autocapitalize="off" required value="${esc(store.sync?.email ?? '')}"></label>
      <label class="field">Passwort<input id="password" type="password" autocomplete="current-password" required></label>
      ${!store.sync && (hasProgress(store.state) || store.decks.length) ? '<p class="tip">Der Fortschritt auf diesem Gerät wird in dein Konto übernommen.</p>' : ''}
      <p id="message" role="status"></p>
      <div class="actions"><button id="go" class="primary">Anmelden</button></div></form></main>`
  scrollTo(0, 0)
  $('#back').onclick = show
  $<HTMLFormElement>('#form').onsubmit = async ev => {
    ev.preventDefault()
    const go = $<HTMLButtonElement>('#go'), tell = (m: string) => { const el = root.querySelector('#message'); if (el) el.textContent = m }
    go.disabled = true
    tell('Einen Moment …')
    try {
      const result = await login($<HTMLInputElement>('#email').value.trim(), $<HTMLInputElement>('#password').value)
      if (result === 'ok') { if (root.querySelector('#form')) show(); return }
      tell(`Auf diesem Gerät ist noch ${store.sync?.email} angemeldet. Melde dieses Konto zuerst ab.`)
    } catch (err) {
      const kind = err instanceof CloudError ? err.kind : 'server'
      tell(kind === 'login' ? 'E-Mail oder Passwort stimmt nicht.' : kind === 'offline' ? 'Keine Verbindung. Versuche es später nochmals.' : 'Das Konto antwortet gerade nicht richtig. Versuche es später nochmals.')
    }
    go.disabled = false
  }
}
