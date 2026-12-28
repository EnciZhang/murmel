import '@fontsource-variable/hanken-grotesk'
import './style.css'
import { $, $$, activeCards, course, esc, myDecks, persist, refreshDecks, root, store, t, topicName, uiLang } from './app.ts'
import { langOf, type Level, type Topic } from './content.ts'
import { decks, wireDecks } from './deckview.ts'
import { parseDecks, removeDeck, saveDeck } from './decks.ts'
import * as e from './engine.ts'
import { OWN_NAMES, type UiLang } from './i18n.ts'
import { ICONS } from './icons.ts'
import { lightNow, scene } from './scene.ts'
import { coursesView } from './courses.ts'
import { account, loginView, wireAccount, wireStatus } from './account.ts'
import { start } from './session.ts'
import { prefetch } from './speech.ts'
import { load } from './store.ts'
import { syncNow, syncSoon, touched, watch } from './sync.ts'

const SCREENS = {
  home: { html: home, wire: wireHome },
  decks: { html: decks, wire: () => wireDecks(() => show()) },
  progress: { html: progress, wire: wireProgress },
  settings: { html: settings, wire: wireSettings },
}
type View = keyof typeof SCREENS
let view: View = 'home'

function show(next: View = view): void {
  view = next
  document.onkeydown = null
  root.className = view
  document.documentElement.lang = t().locale
  root.innerHTML = SCREENS[view].html() + `<nav>${(Object.keys(SCREENS) as View[]).map(id =>
    `<button data-go="${id}" ${view === id ? 'aria-current="page"' : ''}>${ICONS[id]}<span>${t()[id]}</span></button>`).join('')}</nav>`
  $$('nav [data-go]').forEach(b => { b.onclick = () => { show(b.dataset.go as View); scrollTo(0, 0) } })
  SCREENS[view].wire()
}
const back = () => { show(); scrollTo(0, 0) }
const switchCourse = () => coursesView(back)

// ---------- home
const percent = (topic: Topic) => { const r = store.state.topics[topic]; return r?.n ? Math.round((r.ok / r.n) * 100) : null }
/** Topics with enough answers to judge, weakest first. */
const weakest = () => (Object.keys(store.state.topics) as Topic[])
  .filter(t => (store.state.topics[t]?.n ?? 0) >= 3 && (percent(t) ?? 100) < 90 && !t.startsWith('deck:') && langOf(t) === course().id)
  .sort((a, b) => e.topicScore(store.state, a) - e.topicScore(store.state, b)).slice(0, 3)

const topicRow = (topic: Topic) => {
  const p = percent(topic)
  return `<li><button data-topic="${esc(topic)}"><span>${esc(topicName(topic))}</span><b>${p === null ? t().unseen : t().percent(p)}</b>${ICONS.next}<span class="bar"><i style="width:${p ?? 0}%"></i></span></button></li>`
}
const wireTopics = () => $$('[data-topic]').forEach(b => { b.onclick = () => start(back, b.dataset.topic as Topic) })

function home(): string {
  const { state } = store, now = new Date(), cards = activeCards(), x = t()
  const { count, today } = e.streak(state, now)
  const plan = e.plannedSession(state, cards, now)
  const due = e.dueCards(state, cards, now).length
  const fresh = plan.filter(c => !state.memory[c.id]).length
  const { id, badge, topics } = course()
  // The unit a beginner course has reached: the one with the first card not seen yet.
  const units = Object.keys(topics), at = id === 'de' ? undefined : cards.find(c => c.step !== undefined && !state.memory[c.id])?.topic
  const light = lightNow(now, matchMedia('(prefers-color-scheme: dark)').matches)
  const h = now.getHours()
  const hello = x.hello[h < 5 ? 'night' : h < 11 ? 'morning' : h < 18 ? 'day' : 'evening']
  const monday = e.addDays(now, -((now.getDay() + 6) % 7))
  const week = x.weekdays.map((d, i) => {
    const key = e.dayKey(e.addDays(monday, i)), day = state.days[key]
    const on = day && (day.done || day.n >= e.ACTIVE_DAY)
    return `<li class="${on ? 'on' : ''} ${key === e.dayKey(now) ? 'now' : ''}"><i>${on ? ICONS.check : ''}</i>${d}</li>`
  }).join('')
  const weak = weakest()
  return `<div class="hero ${light}">${scene(light, today)}
      <div class="over"><p>${hello}</p><p class="streak"><strong>${count.toLocaleString(x.locale)}</strong>${x.streakDays(count)}</p></div>
      <button id="course" class="coursechip" aria-label="${x.switchCourse(OWN_NAMES[id])}">${badge}${ICONS.down}</button></div>
    <main>
      <section class="today">
        <h1>${plan.length ? x.yourLesson : x.doneToday}</h1>
        <p class="tip">${plan.length ? [due && x.reviews(due), fresh && x.newCards(fresh)].filter(Boolean).join(x.and) : x.anytime}</p>
        ${at ? `<p class="tip">${esc(x.unit(units.indexOf(at) + 1, units.length, topicName(at)))}</p>` : ''}
        <button id="start" class="primary">${plan.length ? x.startLesson : x.practiseMore}</button>
      </section>
      <ul class="week" aria-label="${x.thisWeek}">${week}</ul>
      ${weak.length ? `<h2>${x.worthPractising}</h2><ul class="topics">${weak.map(topicRow).join('')}</ul>` : ''}
    </main>`
}
function wireHome(): void { $('#start').onclick = () => start(back); $('#course').onclick = switchCourse; wireTopics() }

// ---------- progress
const WEEKS = 18
const heat = (n: number) => n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4
const longDate = (d: Date) => d.toLocaleDateString(t().locale, { weekday: 'long', day: 'numeric', month: 'long' })

function progress(): string {
  const { state } = store, now = new Date(), x = t()
  const first = e.addDays(now, -((now.getDay() + 6) % 7) - (WEEKS - 1) * 7)
  let cells = '', months = '', lastMonth = -1
  for (let w = 0; w < WEEKS; w++) {
    const monday = e.addDays(first, w * 7)
    // A month that is almost over gets no label: it would run into the next one.
    if (monday.getMonth() !== lastMonth && w < WEEKS - 1 && (w || e.addDays(monday, 14).getMonth() === monday.getMonth())) months += `<span style="grid-column:${w + 1}">${monday.toLocaleDateString(x.locale, { month: 'short' }).replace('.', '')}</span>`
    lastMonth = monday.getMonth()
    for (let i = 0; i < 7; i++) {
      const d = e.addDays(monday, i), n = state.days[e.dayKey(d)]?.n ?? 0
      cells += d > e.addDays(now, 0) ? '<i></i>' : `<button class="h${heat(n)}" aria-label="${longDate(d)}: ${x.answers(n)}"></button>`
    }
  }
  const { id, topics } = course(), beginner = id !== 'de'
  const all = [...Object.keys(topics), ...myDecks().map(d => `deck:${d.id}`)] as Topic[]
  const n = all.reduce((a, t) => a + (state.topics[t]?.n ?? 0), 0), ok = all.reduce((a, t) => a + (state.topics[t]?.ok ?? 0), 0)
  // Counts everything learned, also below the chosen level.
  const memory = [...new Set([...course().cards, ...activeCards()])].flatMap(c => state.memory[c.id] ?? [])
  if (!beginner) all.sort((a, b) => Number(!state.topics[a]) - Number(!state.topics[b]) || e.topicScore(state, a) - e.topicScore(state, b))
  const rows = all.map(topicRow).join('')
  return `<main><h1>${x.progress}</h1>
    <section class="panel"><div class="months" style="--w:${WEEKS}">${months}</div><div class="heatmap" style="--w:${WEEKS}">${cells}</div>
      <p class="legend"><span id="picked">${x.tapDay}</span><span class="scale">${x.less} <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> ${x.more}</span></p></section>
    <h2>${OWN_NAMES[id]}</h2>
    <dl class="near"><div><dd>${memory.length.toLocaleString(x.locale)}</dd><dt>${x.learned}</dt></div>
      <div><dd>${memory.filter(m => m.scheduled_days >= 21).length.toLocaleString(x.locale)}</dd><dt>${x.solid}</dt></div>
      <div><dd>${n ? x.percent(Math.round((ok / n) * 100)) : '–'}</dd><dt>${x.correct}</dt></div></dl>
    <h2>${beginner ? x.units : x.topics}</h2><p class="tip">${beginner ? x.unitsTip : x.topicsTip}</p><ul class="topics">${rows}</ul></main>`
}
function wireProgress(): void {
  $$<HTMLButtonElement>('.heatmap button').forEach(b => { b.onclick = () => { $('#picked').textContent = b.ariaLabel } })
  wireTopics()
}

// ---------- settings
function settings(): string {
  const { newPerDay, audio, slow, pinyin, ui, level, imported } = store.state.settings, now = course(), x = t()
  return `<main><h1>${x.settings}</h1>
    ${account()}
    <h2>${x.learning}</h2>
    <section class="panel rows">
      <div class="row"><span>${x.course}<small>${OWN_NAMES[now.id]} ${now.level}</small></span><button id="course" class="small">${x.change}</button></div>
      ${now.id === 'de' ? '' : `<label class="row"><span>${x.level}<small>${x.levelTip}</small></span>
        <select id="level" class="wide">${x.levels.map((name, i) => `<option value="${i}" ${i === level[now.id as 'it' | 'zh'] ? 'selected' : ''}>${name}</option>`).join('')}</select></label>`}
      <label class="row"><span>${x.appLanguage}${uiLang() === 'en' ? '' : '<small lang="en">App language</small>'}</span>
        <select id="ui" class="wide"><option value="course">${x.likeCourse}</option>${(Object.keys(OWN_NAMES) as UiLang[]).map(l => `<option value="${l}" ${l === ui ? 'selected' : ''}>${OWN_NAMES[l]}</option>`).join('')}</select></label>
      ${now.id === 'zh' ? `<label class="row switch"><span>${x.pinyin}<small>${x.pinyinTip}</small></span><input id="pinyin" type="checkbox" ${pinyin ? 'checked' : ''}><i></i></label>` : ''}
      <label class="row"><span>${x.perDay}<small>${x.perDayTip}</small></span>
        <select id="fresh">${[5, 10, 15, 20, 30, 50].map(n => `<option ${n === newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="row"><span>${x.duo}<small>${x.duoTip}</small></span>
        <input id="duo" type="number" inputmode="numeric" min="0" max="20000" placeholder="0" value="${imported?.count ?? ''}"></label>
    </section>
    <h2>${x.sound}</h2>
    <section class="panel rows">
      <label class="row switch"><span>${x.readAloud}</span><input id="audio" type="checkbox" ${audio ? 'checked' : ''}><i></i></label>
      <label class="row switch"><span>${x.slowly}</span><input id="slow" type="checkbox" ${slow ? 'checked' : ''}><i></i></label>
      <div class="row"><span>${x.onTheGo}<small id="offline">${x.onTheGoTip}</small></span><button id="fetch" class="small">${x.load}</button></div>
    </section>
    <h2>${x.backup}</h2>
    <section class="panel"><p class="tip">${store.sync ? x.backupAccount : x.backupDevice} ${x.backupMedia}</p>
      <div class="${store.sync ? 'actions' : 'pair'}"><button id="export" class="plain">${x.export}</button>${store.sync ? '' : `<button id="import" class="plain">${x.import}</button>`}</div></section>
    <input id="file" type="file" accept=".json,application/json" hidden>
    <p id="message" role="status"></p>
    <p class="tip foot">${x.computerVoices}</p></main>`
}

function wireSettings(): void {
  const { state } = store, x = t()
  const tell = (m: string) => { $('#message').textContent = m }
  const changed = () => { touched('settings'); persist(); syncSoon() }
  wireAccount(() => show('settings'), () => loginView(() => show('settings')))
  $<HTMLInputElement>('#duo').onchange = ev => {
    const count = Math.min(20000, Math.max(0, Math.floor(Number((ev.target as HTMLInputElement).value)) || 0))
    state.settings.imported = count ? { count, through: e.dayKey(e.addDays(new Date(), -1)) } : null
    changed(); tell(count ? x.duoSet(count) : x.duoGone)
  }
  $<HTMLSelectElement>('#fresh').onchange = ev => { state.settings.newPerDay = Number((ev.target as HTMLSelectElement).value); changed() }
  $<HTMLInputElement>('#audio').onchange = ev => { state.settings.audio = (ev.target as HTMLInputElement).checked; changed() }
  $<HTMLInputElement>('#slow').onchange = ev => { state.settings.slow = (ev.target as HTMLInputElement).checked; changed() }
  $('#course').onclick = switchCourse
  $<HTMLSelectElement>('#ui').onchange = ev => { state.settings.ui = (ev.target as HTMLSelectElement).value as UiLang | 'course'; changed(); show('settings') }
  const level = root.querySelector<HTMLSelectElement>('#level')
  if (level) level.onchange = () => { state.settings.level[course().id as 'it' | 'zh'] = Number(level.value) as Level; changed() }
  const pinyin = root.querySelector<HTMLInputElement>('#pinyin')
  if (pinyin) pinyin.onchange = () => { state.settings.pinyin = pinyin.checked; changed() }
  $('#fetch').onclick = async () => {
    const button = $<HTMLButtonElement>('#fetch'), note = $('#offline')
    button.disabled = true
    const failed = await prefetch(course().cards, (n, all) => { note.textContent = x.loaded(n, all) })
    note.textContent = failed ? x.loadFailed(failed) : x.allLoaded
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
      if (!confirm(x.replaceAll)) return
      // A deck that is already here keeps its pictures and sounds.
      for (const d of store.decks) if (!saved.some(x => x.id === d.id)) await removeDeck(d.id)
      for (const d of saved) if (!store.decks.some(x => x.id === d.id)) await saveDeck(d)
      store.state = incoming
      persist(); await refreshDecks(); show('settings')
      $('#message').textContent = t().backupDone
    } catch { tell(x.noBackup) }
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
