import '@fontsource-variable/nunito'
import './style.css'
import { CARDS, TOPICS, type Card, type Topic } from './content.ts'
import * as e from './engine.ts'
import { scene } from './marmot.ts'
import { hush, speak } from './speech.ts'
import { keepStorage, load, save } from './store.ts'

const app = document.querySelector<HTMLDivElement>('#app')!
let state = load()
let view: 'home' | 'progress' | 'settings' = 'home'

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => app.querySelector<T>(sel)!
const esc = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
const persist = () => {
  if (!save(state)) alert('Der Fortschritt konnte nicht gespeichert werden. Bitte exportiere ein Backup.')
}
const shuffle = <T,>(list: T[]): T[] => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

// ---------- tabs
const tabs = () => `<nav>${([['home', 'Heute'], ['progress', 'Fortschritt'], ['settings', 'Einstellungen']] as const)
  .map(([id, name]) => `<button data-go="${id}" ${view === id ? 'aria-current="page"' : ''}>${name}</button>`).join('')}</nav>`

function show(next: typeof view = view): void {
  view = next
  document.onkeydown = null
  app.className = view
  app.innerHTML = { home, progress, settings }[view]() + tabs()
  app.querySelectorAll<HTMLElement>('[data-go]').forEach(b => { b.onclick = () => { show(b.dataset.go as typeof view); scrollTo(0, 0) } })
  if (view === 'home') $('#start').onclick = start
  if (view === 'progress') wireHeatmap()
  if (view === 'settings') wireSettings()
}

// ---------- home
const streakLine = (count: number) =>
  `<p class="streak"><strong>${count}</strong> ${count === 1 ? 'Tag' : 'Tage'} in Folge</p>`

function home(): string {
  const now = new Date()
  const { count, today } = e.streak(state, now)
  const due = e.dueCards(state, CARDS, now).length
  const plan = e.plannedSession(state, CARDS, now)
  const fresh = plan.filter(c => !state.memory[c.id]).length
  const line = plan.length
    ? [due && plural(due, 'Wiederholung', 'Wiederholungen'), fresh && plural(fresh, 'neue Karte', 'neue Karten')].filter(Boolean).join(' und ')
    : 'Für heute ist alles geschafft.'
  const monday = e.addDays(now, -((now.getDay() + 6) % 7))
  const week = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d, i) => {
    const key = e.dayKey(e.addDays(monday, i)), day = state.days[key]
    const on = day && (day.done || day.n >= e.ACTIVE_DAY)
    return `<li class="${on ? 'on' : ''} ${key === e.dayKey(now) ? 'now' : ''}"><i></i>${d}</li>`
  }).join('')
  return `<main>
    <div class="hero">${scene(today ? 'happy' : 'awake')}</div>
    ${streakLine(count)}
    <ul class="week">${week}</ul>
    <button id="start" class="primary">${plan.length ? 'Los gehts' : 'Trotzdem weiterüben'}</button>
    <p class="quiet">${line}</p>
  </main>`
}

// ---------- session
function start(): void {
  const now = new Date()
  const plan = e.plannedSession(state, CARDS, now)
  session(e.arrange(plan.length ? plan : e.extraSession(state, CARDS, now)))
}

function session(queue: Card[]): void {
  keepStorage()
  const total = queue.length
  const recorded = new Set<string>()
  const solved = new Set<string>()
  const missed: Card[] = []
  let card: Card, began = 0, step = 0
  /** What Enter or "Weiter" does now. Null while an answer is expected. */
  let advance: (() => void) | null = null

  app.className = 'lesson'
  app.innerHTML = `
    <header><button id="quit" aria-label="Beenden">✕</button>
      <div class="bar" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${total}"><i></i></div></header>
    <main><p id="task"></p><div id="stage"></div>
      <form id="answer" hidden><input id="typed" aria-label="Antwort" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="primary">Prüfen</button></form>
      <div id="feedback" aria-live="polite"></div></main>`
  const stage = $('#stage'), feedback = $('#feedback'), form = $<HTMLFormElement>('#answer'), typed = $<HTMLInputElement>('#typed')

  $('#quit').onclick = () => { step++; hush(); show('home') }
  form.onsubmit = ev => {
    ev.preventDefault()
    if (advance) return advance()
    if (card.kind !== 'type' || !typed.value.trim()) return
    settle(e.checkTyped(typed.value, e.gap(card.de).answers), typed.value)
  }
  document.onkeydown = ev => {
    if (ev.target === typed || ev.repeat) return
    if (ev.key === 'Enter' && advance) { ev.preventDefault(); advance() }
    const n = Number(ev.key)
    if (n >= 1 && n <= 9) stage.querySelectorAll<HTMLButtonElement>('.choices button')[n - 1]?.click()
  }

  const next = () => {
    advance = null; step++
    hush()
    const bar = $('.bar')
    bar.setAttribute('aria-valuenow', String(solved.size))
    bar.querySelector('i')!.style.width = `${(solved.size / total) * 100}%`
    const c = queue.shift()
    if (!c) return finish()
    card = c
    feedback.innerHTML = ''
    form.hidden = c.kind !== 'type'
    // The input is never recreated, so the phone keyboard stays open between typing cards.
    if (c.kind === 'type') { typed.value = ''; form.classList.remove('done'); typed.focus() } else typed.blur()
    draw(c)
    began = performance.now()
    scrollTo(0, 0)
  }

  const settle = (ok: boolean, given = '', grade = e.autoGrade(card, ok, performance.now() - began)) => {
    if (advance) return
    if (!recorded.has(card.id)) {
      recorded.add(card.id)
      e.record(state, card, grade, new Date())
      if (!ok) missed.push(card)
    }
    if (ok) solved.add(card.id)
    else queue.splice(Math.min(4, queue.length), 0, card)
    if (!queue.length) e.finishSession(state, new Date())
    persist()
    if (card.kind === 'say') return next()

    advance = next
    form.classList.add('done')
    stage.querySelectorAll('button').forEach(b => { b.disabled = true })
    const sentence = e.fullSentence(card)
    feedback.innerHTML = `<div class="note ${ok ? 'ok' : 'no'}">
      <p class="verdict">${ok ? 'Richtig' : `Nicht ganz: <s>${esc(given)}</s>`}</p>
      <p class="solution">${esc(sentence)}</p>${ok ? '' : `<p>${esc(card.why)}</p>`}
      <button id="next" class="primary">Weiter</button></div>`
    $('#next').onclick = next
    const spoken = state.settings.audio ? speak(sentence) : Promise.resolve()
    // A correct answer moves on by itself. A mistake waits, so there is time to read why.
    if (ok) {
      const at = step
      void Promise.all([spoken, new Promise(r => setTimeout(r, 900))]).then(() => { if (at === step) next() })
    }
  }

  const draw = (c: Card) => {
    const task = $('#task')
    if (c.kind === 'say') {
      task.textContent = 'Sag es auf Deutsch'
      stage.innerHTML = `<p class="sentence">${esc(c.en)}</p><button id="reveal" class="primary">Aufdecken</button>`
      const reveal = () => {
        advance = null
        stage.innerHTML = `<p class="english">${esc(c.en)}</p><p class="sentence">${esc(c.de)}</p><p class="tip">${esc(c.why)}</p>
          <div class="choices grades"><button>Nochmal</button><button>Gut</button><button>Leicht</button></div>`
        const grades = [e.AGAIN, e.GOOD, e.EASY] as const
        stage.querySelectorAll<HTMLButtonElement>('.grades button').forEach((b, i) => { b.onclick = () => settle(i > 0, '', grades[i]) })
        if (state.settings.audio) void speak(c.de)
      }
      $('#reveal').onclick = reveal
      advance = reveal
      return
    }
    if (c.kind === 'order') {
      task.textContent = 'Ordne die Wörter'
      const mixed = shuffle(c.chunks.map((_, i) => i))
      if (mixed.every((x, i) => x === i)) mixed.reverse()
      const picked: number[] = []
      const paint = () => {
        stage.innerHTML = `<p class="sentence">${esc(c.given)} ${picked.map(i => `<button class="chip" data-i="${i}">${esc(c.chunks[i])}</button>`).join(' ')}${picked.length < c.chunks.length ? '<span class="blank"></span>' : ''}${c.end}</p>
          <p class="english">${esc(c.en)}</p>
          <div class="choices chips">${mixed.map(i => `<button data-i="${i}" ${picked.includes(i) ? 'class="used" disabled' : ''}>${esc(c.chunks[i])}</button>`).join('')}</div>`
        stage.querySelectorAll<HTMLButtonElement>('button').forEach(b => { b.onclick = () => {
          const i = Number(b.dataset.i), at = picked.indexOf(i)
          if (at < 0) picked.push(i); else picked.splice(at, 1)
          paint()
          if (picked.length === c.chunks.length) {
            const words = picked.map(x => c.chunks[x])
            settle(e.checkOrder(words, c.chunks, c.alt), words.join(' '))
          }
        } })
      }
      return paint()
    }
    const g = e.gap(c.de)
    const hint = c.kind === 'type' && c.hint ? `<span class="hint">${esc(c.hint)}</span>` : ''
    task.textContent = c.kind === 'type' ? 'Ergänze die Lücke' : 'Was passt?'
    stage.innerHTML = `<p class="sentence">${esc(g.before)}<span class="blank"></span>${esc(g.after)}</p><p class="english">${esc(c.en)}</p>${hint}`
    if (c.kind === 'pick') {
      stage.insertAdjacentHTML('beforeend', `<div class="choices">${shuffle([g.answers[0], ...c.wrong]).map(o => `<button>${esc(o)}</button>`).join('')}</div>`)
      stage.querySelectorAll<HTMLButtonElement>('.choices button').forEach(b => { b.onclick = () => {
        const ok = b.textContent === g.answers[0]
        b.classList.add(ok ? 'right' : 'wrong')
        settle(ok, b.textContent!)
      } })
    }
  }

  const finish = () => {
    app.className = 'finish'
    app.innerHTML = `<main><div class="hero">${scene('happy')}</div>
      ${streakLine(e.streak(state, new Date()).count)}
      <p class="quiet">${total - missed.length} von ${total} beim ersten Versuch richtig</p>
      <button id="more" class="primary">Weiter üben</button><button id="home" class="plain">Fertig</button>
      ${missed.length ? `<h2>Diese kommen morgen wieder</h2><ul class="missed">${missed.map(c => `<li>${esc(e.fullSentence(c))}<small>${esc(c.en)}</small></li>`).join('')}</ul>` : ''}
    </main>`
    $('#more').onclick = start
    $('#home').onclick = () => show('home')
    document.onkeydown = null
    scrollTo(0, 0)
  }
  next()
}

// ---------- progress
const WEEKS = 18
const heat = (n: number) => n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4
const longDate = (d: Date) => d.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' })

function progress(): string {
  const now = new Date()
  const first = e.addDays(now, -((now.getDay() + 6) % 7) - (WEEKS - 1) * 7)
  let cells = '', months = '', lastMonth = -1
  for (let w = 0; w < WEEKS; w++) {
    const monday = e.addDays(first, w * 7)
    if (monday.getMonth() !== lastMonth && w < WEEKS - 1) months += `<span style="grid-column:${w + 1}">${monday.toLocaleDateString('de-CH', { month: 'short' }).replace('.', '')}</span>`
    lastMonth = monday.getMonth()
    for (let i = 0; i < 7; i++) {
      const d = e.addDays(monday, i), n = state.days[e.dayKey(d)]?.n ?? 0
      const label = `${longDate(d)}: ${plural(n, 'Antwort', 'Antworten')}`
      cells += d > e.addDays(now, 0) ? '<i></i>' : `<button class="h${heat(n)}" aria-label="${label}"></button>`
    }
  }
  const days = Object.values(state.days)
  const n = days.reduce((a, d) => a + d.n, 0), ok = days.reduce((a, d) => a + d.ok, 0)
  const learned = CARDS.filter(c => state.memory[c.id])
  const solid = learned.filter(c => state.memory[c.id].scheduled_days >= 21).length
  const rows = (Object.keys(TOPICS) as Topic[])
    .map(t => ({ t, r: state.topics[t] }))
    .sort((a, b) => Number(!a.r) - Number(!b.r) || e.topicScore(state, a.t) - e.topicScore(state, b.t))
    .map(({ t, r }) => {
      const pct = r?.n ? Math.round((r.ok / r.n) * 100) : null
      return `<li><span>${TOPICS[t]}</span><b>${pct === null ? 'neu' : `${pct} %`}</b><div class="bar"><i style="width:${pct ?? 0}%"></i></div></li>`
    }).join('')
  return `<main><h1>Fortschritt</h1>
    <section><div class="months" style="--w:${WEEKS}">${months}</div><div class="heatmap" style="--w:${WEEKS}">${cells}</div>
      <p class="legend"><span id="picked">Tippe auf einen Tag</span><span class="scale">weniger <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> mehr</span></p></section>
    <dl><div><dd>${learned.length}<small> / ${CARDS.length}</small></dd><dt>gelernt</dt></div>
      <div><dd>${solid}</dd><dt>sitzen fest</dt></div>
      <div><dd>${n ? `${Math.round((ok / n) * 100)} %` : '–'}</dd><dt>richtig</dt></div></dl>
    <h2>Deine Themen, schwächste zuerst</h2><ul class="topics">${rows}</ul></main>`
}

function wireHeatmap(): void {
  app.querySelectorAll<HTMLButtonElement>('.heatmap button').forEach(b => { b.onclick = () => { $('#picked').textContent = b.ariaLabel } })
}

// ---------- settings
function settings(): string {
  const { newPerDay, audio, imported } = state.settings
  return `<main><h1>Einstellungen</h1>
    <label class="row"><span>Duolingo-Serie übernehmen<small>Anzahl Tage bis und mit gestern. Danach zählt Murmel weiter.</small></span>
      <input id="duo" type="number" inputmode="numeric" min="0" max="20000" placeholder="0" value="${imported?.count ?? ''}"></label>
    <label class="row"><span>Neue Karten pro Tag<small>Wiederholungen kommen dazu.</small></span>
      <select id="fresh">${[5, 10, 15, 20, 30].map(n => `<option ${n === newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="row"><span>Sätze vorlesen</span><input id="audio" type="checkbox" ${audio ? 'checked' : ''}></label>
    <h2>Backup</h2>
    <p class="tip">Dein Fortschritt liegt nur auf diesem Gerät. Exportiere ab und zu eine Kopie.</p>
    <div class="pair"><button id="export" class="plain">Exportieren</button><button id="import" class="plain">Importieren</button></div>
    <input id="file" type="file" accept=".json,application/json" hidden>
    <p id="message" aria-live="polite"></p></main>`
}

function wireSettings(): void {
  const tell = (m: string) => { $('#message').textContent = m }
  $<HTMLInputElement>('#duo').onchange = ev => {
    const count = Math.min(20000, Math.max(0, Math.floor(Number((ev.target as HTMLInputElement).value)) || 0))
    state.settings.imported = count ? { count, through: e.dayKey(e.addDays(new Date(), -1)) } : null
    persist(); tell(count ? `Serie übernommen: ${plural(count, 'Tag', 'Tage')}.` : 'Übernommene Serie entfernt.')
  }
  $<HTMLSelectElement>('#fresh').onchange = ev => { state.settings.newPerDay = Number((ev.target as HTMLSelectElement).value); persist() }
  $<HTMLInputElement>('#audio').onchange = ev => { state.settings.audio = (ev.target as HTMLInputElement).checked; persist() }
  $('#export').onclick = async () => {
    const file = new File([JSON.stringify(state)], `murmel-${e.dayKey(new Date())}.json`, { type: 'application/json' })
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }) } catch { /* share sheet closed */ }
      return
    }
    const url = URL.createObjectURL(file)
    Object.assign(document.createElement('a'), { href: url, download: file.name }).click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }
  const file = $<HTMLInputElement>('#file')
  $('#import').onclick = () => file.click()
  file.onchange = async () => {
    const chosen = file.files?.[0]
    if (!chosen) return
    try {
      const incoming = e.parseState(await chosen.text())
      if (!confirm('Dein jetziger Fortschritt wird durch das Backup ersetzt. Fortfahren?')) return
      state = incoming; persist(); show('settings')
      $('#message').textContent = 'Backup importiert.'
    } catch { tell('Diese Datei ist kein Murmel-Backup.') } finally { file.value = '' }
  }
}

show()
// Returning to the app on a new day should show the new day.
document.addEventListener('visibilitychange', () => { if (!document.hidden && app.className === 'home') show('home') })
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(err => console.warn('Offline mode unavailable:', err))
