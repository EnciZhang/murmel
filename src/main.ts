import '@fontsource-variable/hanken-grotesk'
import './style.css'
import { $, $$, activeCards, course, esc, myDecks, persist, plural, refreshDecks, root, store, topicName } from './app.ts'
import { langOf, type Topic } from './content.ts'
import { decks, wireDecks } from './deckview.ts'
import { parseDecks, removeDeck, saveDeck } from './decks.ts'
import * as e from './engine.ts'
import { ICONS } from './icons.ts'
import { lightNow, scene } from './scene.ts'
import { coursesView } from './courses.ts'
import { account, loginView, wireAccount, wireStatus } from './account.ts'
import { start } from './session.ts'
import { prefetch } from './speech.ts'
import { load } from './store.ts'
import { syncNow, syncSoon, touched, watch } from './sync.ts'

const SCREENS = {
  home: { name: 'Heute', html: home, wire: wireHome },
  decks: { name: 'Karten', html: decks, wire: () => wireDecks(() => show()) },
  progress: { name: 'Fortschritt', html: progress, wire: wireProgress },
  settings: { name: 'Einstellungen', html: settings, wire: wireSettings },
}
type View = keyof typeof SCREENS
let view: View = 'home'

function show(next: View = view): void {
  view = next
  document.onkeydown = null
  root.className = view
  root.innerHTML = SCREENS[view].html() + `<nav>${(Object.keys(SCREENS) as View[]).map(id =>
    `<button data-go="${id}" ${view === id ? 'aria-current="page"' : ''}>${ICONS[id]}<span>${SCREENS[id].name}</span></button>`).join('')}</nav>`
  $$('nav [data-go]').forEach(b => { b.onclick = () => { show(b.dataset.go as View); scrollTo(0, 0) } })
  SCREENS[view].wire()
}
const back = () => { show(); scrollTo(0, 0) }
const switchCourse = () => coursesView(back)

// ---------- home
const percent = (t: Topic) => { const r = store.state.topics[t]; return r?.n ? Math.round((r.ok / r.n) * 100) : null }
/** Topics with enough answers to judge, weakest first. */
const weakest = () => (Object.keys(store.state.topics) as Topic[])
  .filter(t => (store.state.topics[t]?.n ?? 0) >= 3 && (percent(t) ?? 100) < 90 && !t.startsWith('deck:') && langOf(t) === course().id)
  .sort((a, b) => e.topicScore(store.state, a) - e.topicScore(store.state, b)).slice(0, 3)

const topicRow = (t: Topic) => {
  const p = percent(t)
  return `<li><button data-topic="${esc(t)}"><span>${esc(topicName(t))}</span><b>${p === null ? 'neu' : `${p} %`}</b>${ICONS.next}<span class="bar"><i style="width:${p ?? 0}%"></i></span></button></li>`
}
const wireTopics = () => $$('[data-topic]').forEach(b => { b.onclick = () => start(back, b.dataset.topic as Topic) })

function home(): string {
  const { state } = store, now = new Date(), cards = activeCards()
  const { count, today } = e.streak(state, now)
  const plan = e.plannedSession(state, cards, now)
  const due = e.dueCards(state, cards, now).length
  const fresh = plan.filter(c => !state.memory[c.id]).length
  const { id, badge, name, cards: own, topics } = course()
  // The unit a beginner course has reached: the one with the first card not seen yet.
  const units = Object.keys(topics), at = id === 'de' ? undefined : own.find(c => !state.memory[c.id])?.topic
  const light = lightNow(now, matchMedia('(prefers-color-scheme: dark)').matches)
  const h = now.getHours()
  const hello = h < 5 ? 'Gute Nacht' : h < 11 ? 'Guten Morgen' : h < 18 ? 'Guten Tag' : 'Guten Abend'
  const monday = e.addDays(now, -((now.getDay() + 6) % 7))
  const week = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d, i) => {
    const key = e.dayKey(e.addDays(monday, i)), day = state.days[key]
    const on = day && (day.done || day.n >= e.ACTIVE_DAY)
    return `<li class="${on ? 'on' : ''} ${key === e.dayKey(now) ? 'now' : ''}"><i>${on ? ICONS.check : ''}</i>${d}</li>`
  }).join('')
  const weak = weakest()
  return `<div class="hero ${light}">${scene(light, today)}
      <div class="over"><p>${hello}</p><p class="streak"><strong>${count.toLocaleString('de-CH')}</strong>${count === 1 ? 'Tag' : 'Tage'} in Folge</p></div>
      <button id="course" class="coursechip" aria-label="Kurs wechseln, jetzt ${name}">${badge}${ICONS.down}</button></div>
    <main>
      <section class="today">
        <h1>${plan.length ? 'Deine Lektion' : 'Für heute geschafft'}</h1>
        <p class="tip">${plan.length ? [due && plural(due, 'Wiederholung', 'Wiederholungen'), fresh && plural(fresh, 'neue Karte', 'neue Karten')].filter(Boolean).join(' und ') : 'Du kannst jederzeit weiterüben.'}</p>
        ${at ? `<p class="tip">Einheit ${units.indexOf(at) + 1} von ${units.length}: ${esc(topicName(at))}</p>` : ''}
        <button id="start" class="primary">${plan.length ? 'Lektion starten' : 'Weiterüben'}</button>
      </section>
      <ul class="week" aria-label="Diese Woche">${week}</ul>
      ${weak.length ? `<h2>Hier lohnt sich Übung</h2><ul class="topics">${weak.map(topicRow).join('')}</ul>` : ''}
    </main>`
}
function wireHome(): void { $('#start').onclick = () => start(back); $('#course').onclick = switchCourse; wireTopics() }

// ---------- progress
const WEEKS = 18
const heat = (n: number) => n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4
const longDate = (d: Date) => d.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' })

function progress(): string {
  const { state } = store, now = new Date()
  const first = e.addDays(now, -((now.getDay() + 6) % 7) - (WEEKS - 1) * 7)
  let cells = '', months = '', lastMonth = -1
  for (let w = 0; w < WEEKS; w++) {
    const monday = e.addDays(first, w * 7)
    // A month that is almost over gets no label: it would run into the next one.
    if (monday.getMonth() !== lastMonth && w < WEEKS - 1 && (w || e.addDays(monday, 14).getMonth() === monday.getMonth())) months += `<span style="grid-column:${w + 1}">${monday.toLocaleDateString('de-CH', { month: 'short' }).replace('.', '')}</span>`
    lastMonth = monday.getMonth()
    for (let i = 0; i < 7; i++) {
      const d = e.addDays(monday, i), n = state.days[e.dayKey(d)]?.n ?? 0
      cells += d > e.addDays(now, 0) ? '<i></i>' : `<button class="h${heat(n)}" aria-label="${longDate(d)}: ${plural(n, 'Antwort', 'Antworten')}"></button>`
    }
  }
  const { id, name, topics } = course(), beginner = id !== 'de'
  const all = [...Object.keys(topics), ...myDecks().map(d => `deck:${d.id}`)] as Topic[]
  const n = all.reduce((a, t) => a + (state.topics[t]?.n ?? 0), 0), ok = all.reduce((a, t) => a + (state.topics[t]?.ok ?? 0), 0)
  const memory = activeCards().flatMap(c => state.memory[c.id] ?? [])
  if (!beginner) all.sort((a, b) => Number(!state.topics[a]) - Number(!state.topics[b]) || e.topicScore(state, a) - e.topicScore(state, b))
  const rows = all.map(topicRow).join('')
  return `<main><h1>Fortschritt</h1>
    <section class="panel"><div class="months" style="--w:${WEEKS}">${months}</div><div class="heatmap" style="--w:${WEEKS}">${cells}</div>
      <p class="legend"><span id="picked">Tippe auf einen Tag</span><span class="scale">weniger <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> mehr</span></p></section>
    <h2>${name}</h2>
    <dl class="near"><div><dd>${memory.length.toLocaleString('de-CH')}</dd><dt>Karten gelernt</dt></div>
      <div><dd>${memory.filter(m => m.scheduled_days >= 21).length.toLocaleString('de-CH')}</dd><dt>sitzen fest</dt></div>
      <div><dd>${n ? `${Math.round((ok / n) * 100)} %` : '–'}</dd><dt>richtig</dt></div></dl>
    <h2>${beginner ? 'Einheiten' : 'Themen'}</h2><p class="tip">${beginner ? 'In der Reihenfolge des Kurses. Tippe auf eine Einheit, um sie gezielt zu üben.' : 'Das Schwächste steht oben. Tippe auf ein Thema, um es gezielt zu üben.'}</p><ul class="topics">${rows}</ul></main>`
}
function wireProgress(): void {
  $$<HTMLButtonElement>('.heatmap button').forEach(b => { b.onclick = () => { $('#picked').textContent = b.ariaLabel } })
  wireTopics()
}

// ---------- settings
function settings(): string {
  const { newPerDay, audio, slow, pinyin, imported } = store.state.settings, now = course()
  return `<main><h1>Einstellungen</h1>
    ${account()}
    <h2>Lernen</h2>
    <section class="panel rows">
      <div class="row"><span>Kurs<small>${now.name} ${now.level}</small></span><button id="course" class="small">Wechseln</button></div>
      ${now.id === 'zh' ? `<label class="row switch"><span>Pinyin immer zeigen<small>Sonst erst nach der Antwort</small></span><input id="pinyin" type="checkbox" ${pinyin ? 'checked' : ''}><i></i></label>` : ''}
      <label class="row"><span>Neue Karten pro Tag<small>Pro Kurs, Wiederholungen kommen dazu</small></span>
        <select id="fresh">${[5, 10, 15, 20, 30, 50].map(n => `<option ${n === newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="row"><span>Duolingo-Serie<small>Tage bis und mit gestern</small></span>
        <input id="duo" type="number" inputmode="numeric" min="0" max="20000" placeholder="0" value="${imported?.count ?? ''}"></label>
    </section>
    <h2>Ton</h2>
    <section class="panel rows">
      <label class="row switch"><span>Sätze vorlesen</span><input id="audio" type="checkbox" ${audio ? 'checked' : ''}><i></i></label>
      <label class="row switch"><span>Langsam sprechen</span><input id="slow" type="checkbox" ${slow ? 'checked' : ''}><i></i></label>
      ${now.id === 'zh' ? '<div class="row"><span>Stimme<small>Chinesisch liest die Stimme deines Geräts vor</small></span></div>' : `<div class="row"><span>Für unterwegs<small id="offline">Alle Aufnahmen für ${now.name} laden, damit sie ohne Internet laufen</small></span><button id="fetch" class="small">Laden</button></div>`}
    </section>
    <h2>Backup</h2>
    <section class="panel"><p class="tip">${store.sync ? 'Dein Fortschritt liegt auf diesem Gerät und in deinem Konto. Du kannst zusätzlich eine Kopie speichern.' : 'Dein Fortschritt liegt nur auf diesem Gerät. Exportiere ab und zu eine Kopie.'} Bilder und Töne aus eigenen Stapeln sind nicht dabei.</p>
      <div class="${store.sync ? 'actions' : 'pair'}"><button id="export" class="plain">Exportieren</button>${store.sync ? '' : '<button id="import" class="plain">Importieren</button>'}</div></section>
    <input id="file" type="file" accept=".json,application/json" hidden>
    <p id="message" role="status"></p>
    <p class="tip foot">Die Stimmen sind computergeneriert.</p></main>`
}

function wireSettings(): void {
  const { state } = store
  const tell = (m: string) => { $('#message').textContent = m }
  const changed = () => { touched('settings'); persist(); syncSoon() }
  wireAccount(() => show('settings'), () => loginView(() => show('settings')))
  $<HTMLInputElement>('#duo').onchange = ev => {
    const count = Math.min(20000, Math.max(0, Math.floor(Number((ev.target as HTMLInputElement).value)) || 0))
    state.settings.imported = count ? { count, through: e.dayKey(e.addDays(new Date(), -1)) } : null
    changed(); tell(count ? `Serie übernommen: ${plural(count, 'Tag', 'Tage')}.` : 'Übernommene Serie entfernt.')
  }
  $<HTMLSelectElement>('#fresh').onchange = ev => { state.settings.newPerDay = Number((ev.target as HTMLSelectElement).value); changed() }
  $<HTMLInputElement>('#audio').onchange = ev => { state.settings.audio = (ev.target as HTMLInputElement).checked; changed() }
  $<HTMLInputElement>('#slow').onchange = ev => { state.settings.slow = (ev.target as HTMLInputElement).checked; changed() }
  $('#course').onclick = switchCourse
  const pinyin = root.querySelector<HTMLInputElement>('#pinyin')
  if (pinyin) pinyin.onchange = () => { state.settings.pinyin = pinyin.checked; changed() }
  if (course().id !== 'zh') $('#fetch').onclick = async () => {
    const button = $<HTMLButtonElement>('#fetch'), note = $('#offline')
    button.disabled = true
    const failed = await prefetch(course().cards, (n, all) => { note.textContent = `${n} von ${all} geladen` })
    note.textContent = failed ? `${failed} Aufnahmen fehlen noch. Versuche es mit besserem Internet nochmals.` : 'Alle Aufnahmen sind offline verfügbar'
    button.disabled = false
  }
  $('#export').onclick = async () => {
    const file = new File([JSON.stringify({ ...state, decks: store.decks })], `murmel-${e.dayKey(new Date())}.json`, { type: 'application/json' })
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }) } catch { /* share sheet closed */ }
      return
    }
    const url = URL.createObjectURL(file)
    Object.assign(document.createElement('a'), { href: url, download: file.name }).click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }
  const file = $<HTMLInputElement>('#file')
  if (!store.sync) $('#import').onclick = () => file.click()
  file.onchange = async () => {
    const chosen = file.files?.[0]
    file.value = ''
    if (!chosen) return
    try {
      const text = await chosen.text()
      const incoming = e.parseState(text)
      const saved = parseDecks((JSON.parse(text) as { decks?: unknown }).decks)
      if (!confirm('Dein jetziger Fortschritt und deine Stapel werden durch das Backup ersetzt. Fortfahren?')) return
      // A deck that is already here keeps its pictures and sounds.
      for (const d of store.decks) if (!saved.some(x => x.id === d.id)) await removeDeck(d.id)
      for (const d of saved) if (!store.decks.some(x => x.id === d.id)) await saveDeck(d)
      store.state = incoming
      persist(); await refreshDecks(); show('settings')
      $('#message').textContent = 'Backup importiert.'
    } catch { tell('Diese Datei ist kein Murmel-Backup.') }
  }
}

await refreshDecks()
show()
// Fresh data from the account appears at once, except where it would disturb: in a lesson, an import or a form.
watch(changed => {
  if (root.className === 'settings') wireStatus()
  else if (changed && root.className === view) show()
})
void syncNow()
addEventListener('online', () => void syncNow())
// Another tab saved newer progress: use it instead of overwriting it.
addEventListener('storage', ev => {
  if (ev.key !== 'murmel' || root.className !== view) return
  Object.assign(store, load())
  void refreshDecks().then(() => { if (root.className === view) show() })
})
// Returning to the app on a new day should show the new day.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return
  if (root.className === 'home') show('home')
  void syncNow()
})
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(err => console.warn('Offline mode unavailable:', err))
