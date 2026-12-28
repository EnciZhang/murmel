import { $, $$, activeCards, cardsOf, course, esc, persist, plural, root, show, store, topicName } from './app.ts'
import { COURSES, langOf, type Card, type FlipCard, type Topic } from './content.ts'
import { mediaUrl } from './decks.ts'
import * as e from './engine.ts'
import { ICONS } from './icons.ts'
import { toneVariants } from './pinyin.ts'
import { noteDone, noteReview } from './merge.ts'
import { hush, play, prefetch, speak, unlock } from './speech.ts'
import { keepStorage } from './store.ts'
import { syncSoon } from './sync.ts'

/** Starts today's session, or one topic or deck. Must be called from a tap, so sound is allowed. */
export function start(leave: () => void, focus?: Topic): void {
  unlock()
  keepStorage()
  const { state } = store, now = new Date()
  const cards = focus ? cardsOf(focus) : activeCards()
  const plan = focus ? e.focusSession(state, cards, now) : e.plannedSession(state, cards, now)
  const queue = e.arrange(plan.length ? plan : e.extraSession(state, cards, now))
  if (queue.length) session(queue, leave, () => start(leave, focus))
}

function session(queue: Card[], leave: () => void, again: () => void): void {
  const { state } = store
  const sound = state.settings.audio
  const total = queue.length
  const recorded = new Set<string>(), solved = new Set<string>(), introduced = new Set<string>()
  const missed: Card[] = []
  let urls: string[] = []
  let card: Card, began = 0, step = 0
  /** What Enter or "Weiter" does now. Null while an answer is expected. */
  let advance: (() => void) | null = null

  if (sound) void prefetch(queue)

  root.className = 'lesson'
  root.innerHTML = `
    <header><button id="quit" class="round" aria-label="Lektion beenden">${ICONS.close}</button>
      <div class="bar" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${total}"><i></i></div></header>
    <main><p id="task"></p><div id="stage"></div>
      <form id="answer" hidden><input id="typed" aria-label="Antwort" placeholder="Antwort" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="primary" disabled>Prüfen</button></form>
      <div id="feedback" aria-live="polite"></div></main>`
  const stage = $('#stage'), feedback = $('#feedback'), form = $<HTMLFormElement>('#answer'), typed = $<HTMLInputElement>('#typed')
  const check = form.querySelector('button')!

  const say = (c: Card) => (sound ? speak(e.spoken(c), langOf(c.topic), state.settings.slow) : Promise.resolve())
  /** Pinyin above the characters: always there after answering, before that only if wanted. */
  const pinyin = (on: boolean) => { root.classList.toggle('hidepinyin', !on) }
  const clear = () => { hush(); urls.forEach(u => URL.revokeObjectURL(u)); urls = [] }
  $('#quit').onclick = () => { step++; clear(); document.onkeydown = null; leave() }
  typed.oninput = () => {
    check.disabled = !typed.value.trim()
    const blank = stage.querySelector('.blank')
    if (blank && !advance) { blank.textContent = typed.value; blank.classList.toggle('filled', !!typed.value) }
  }
  form.onsubmit = ev => {
    ev.preventDefault()
    if (advance) return advance()
    if (card.kind !== 'type' || !typed.value.trim()) return
    settle(e.checkTyped(typed.value, e.gap(card.de).answers, langOf(card.topic)), typed.value.trim())
  }
  document.onkeydown = ev => {
    if (ev.target === typed || ev.repeat) return
    if (ev.key === 'Enter' && advance) { ev.preventDefault(); advance() }
    const n = Number(ev.key)
    if (n >= 1 && n <= 9) stage.querySelectorAll<HTMLButtonElement>('.choices button')[n - 1]?.click()
  }

  const next = () => {
    advance = null; step++
    clear()
    const bar = $('.bar')
    bar.setAttribute('aria-valuenow', String(solved.size))
    bar.querySelector('i')!.style.width = `${(solved.size / total) * 100}%`
    const c = queue.shift()
    if (!c) return finish()
    card = c
    feedback.innerHTML = ''
    root.classList.toggle('typing', c.kind === 'type')
    form.hidden = c.kind !== 'type'
    // The input is never recreated, so the phone keyboard stays open between typing cards.
    if (c.kind === 'type') { typed.value = ''; typed.placeholder = langOf(c.topic) === 'zh' ? 'Zeichen oder Pinyin' : 'Antwort'; check.disabled = true; form.classList.remove('done'); typed.focus({ preventScroll: true }) } else typed.blur()
    pinyin(state.settings.pinyin && c.kind !== 'tone')
    draw(c)
    began = performance.now()
    scrollTo(0, 0)
  }

  /** Shows the complete sentence with the solution marked. */
  const solution = (c: Card, ok: boolean) => {
    const text = (s: string) => show(s, langOf(c.topic))
    const mark = (s: string) => `<mark class="${ok ? 'ok' : 'no'}">${text(s)}</mark>`
    if (c.kind === 'order') return `${text(c.given)} ${mark(c.chunks.join(' '))}${text(c.end)}`
    if (c.kind === 'type' || c.kind === 'pick') { const g = e.gap(c.de); return text(g.before) + mark(g.answers[0]) + text(g.after) }
    return text(e.fullSentence(c))
  }

  const settle = (ok: boolean, given = '', grade = e.autoGrade(card, ok, performance.now() - began)) => {
    if (advance) return
    if (!recorded.has(card.id)) {
      recorded.add(card.id)
      const now = new Date(), fresh = !state.memory[card.id]
      e.record(state, card, grade, now)
      if (store.sync) noteReview(store.sync, state, card, grade, fresh, now)
      if (!ok) missed.push(card)
    }
    if (ok) solved.add(card.id)
    else queue.splice(Math.min(4, queue.length), 0, card)
    if (!queue.length) {
      e.finishSession(state, new Date())
      if (store.sync) noteDone(store.sync, new Date())
    }
    persist(); syncSoon()
    if (card.kind === 'say' || card.kind === 'flip') return next()

    advance = next
    form.classList.add('done')
    stage.querySelectorAll('button').forEach(b => { b.disabled = true })
    pinyin(true)
    const answered = card, line = stage.querySelector<HTMLElement>('.sentence')!
    line.innerHTML = solution(card, ok)
    line.hidden = false
    stage.querySelector('#text')?.remove()
    feedback.innerHTML = `<div class="note ${ok ? 'ok' : 'no'}">
      <p class="verdict">${ok ? ICONS.check : ''}<span>${ok ? 'Richtig' : `Nicht ganz${given ? `: <s>${esc(given)}</s>` : ''}`}</span>
        ${sound ? `<button id="replay" class="round" aria-label="Nochmal anhören">${ICONS.sound}</button>` : ''}</p>
      ${!ok && !stage.querySelector('.english') ? `<p>${esc(card.en)}</p>` : ''}
      ${!ok && card.why ? `<p>${esc(card.why)}</p>` : ''}
      <button id="next" class="primary">Weiter</button></div>`
    $('#next').onclick = next
    if (sound) $('#replay').onclick = () => { step++; void say(answered) } // replaying also stops the automatic advance
    const heard = say(card)
    // A correct answer moves on by itself. A mistake waits, so there is time to read why.
    if (ok) {
      const at = step
      void Promise.all([heard, new Promise(r => setTimeout(r, 900))]).then(() => { if (at === step) next() })
    }
  }

  /** Answer buttons in random order. Right and wrong are told apart by position, not by their text. */
  const choose = (right: string, wrong: string[], html: (s: string) => string = esc) => {
    const options = e.shuffle([right, ...wrong])
    stage.insertAdjacentHTML('beforeend', `<div class="choices">${options.map(o => `<button>${html(o)}</button>`).join('')}</div>`)
    $$<HTMLButtonElement>('.choices button').forEach((b, i) => { b.onclick = () => {
      const ok = options[i] === right
      b.classList.add(ok ? 'right' : 'wrong')
      settle(ok, html === esc ? options[i] : e.plainText(options[i], langOf(card.topic)))
    } })
  }
  const listenButton = (c: Card, size = '') => {
    if (!sound) return
    stage.insertAdjacentHTML('beforeend', `<button id="hear" class="hear ${size}" aria-label="Nochmal anhören">${ICONS.sound}</button>`)
    $('#hear').onclick = () => { void say(c) }
  }

  const grades = () => {
    stage.insertAdjacentHTML('beforeend', '<div class="choices grades"><button>Nochmal</button><button>Gut</button><button>Leicht</button></div>')
    const value = [e.AGAIN, e.GOOD, e.EASY] as const
    $$<HTMLButtonElement>('.grades button').forEach((b, i) => { b.onclick = () => settle(i > 0, '', value[i]) })
  }

  /** Adds pictures and playable audio of an imported card. The first audio file plays by itself. */
  const attach = async (c: FlipCard, names: string[]) => {
    const at = step
    const box = document.createElement('div')
    box.className = 'media'
    stage.querySelector('.flip:last-of-type')!.append(box)
    const sounds: string[] = []
    for (const n of names) {
      const m = await mediaUrl(c.topic, n).catch(() => null)
      if (!m) continue
      if (at !== step) return URL.revokeObjectURL(m.url)
      urls.push(m.url)
      if (m.image) box.insertAdjacentHTML('beforeend', `<img src="${m.url}" alt="">`)
      else {
        const b = document.createElement('button')
        b.className = 'round'; b.ariaLabel = 'Anhören'; b.innerHTML = ICONS.sound
        b.onclick = () => { play(m.url).catch(() => { b.disabled = true }) }
        box.append(b); sounds.push(m.url)
      }
    }
    if (sound && sounds[0]) play(sounds[0]).catch(() => {})
  }

  const draw = (c: Card) => {
    const task = $('#task'), lang = langOf(c.topic)
    const pool = COURSES.find(x => x.id === lang)!.cards
    if (c.kind === 'word') {
      const memory = state.memory[c.id]
      if (!memory && !introduced.has(c.id)) {
        // First meeting: show it, then ask a few cards later.
        introduced.add(c.id)
        task.textContent = 'Neues Wort'
        pinyin(true)
        stage.innerHTML = `<p class="sentence new">${show(c.de, lang)}</p><p class="english">${esc(c.en)}</p>`
        listenButton(c)
        stage.insertAdjacentHTML('beforeend', '<div class="actions"><button id="got" class="primary">Weiter</button></div>')
        advance = () => { queue.splice(Math.min(3, queue.length), 0, c); next() }
        $('#got').onclick = advance
        void say(c)
        return
      }
      const others = e.decoys(c, pool, 3)
      if (memory && memory.reps % 2) {
        task.textContent = `Wie heisst das auf ${course().id === lang ? course().name : COURSES.find(x => x.id === lang)!.name}?`
        stage.innerHTML = `<p class="sentence">${esc(c.en)}</p>`
        return choose(c.de, others.map(o => e.fullSentence(o)), s => show(s, lang))
      }
      task.textContent = 'Was bedeutet das?'
      stage.innerHTML = `<p class="sentence new">${show(c.de, lang)}</p>`
      choose(c.en, others.map(o => o.en))
      void say(c)
      return
    }
    if (c.kind === 'tone') {
      task.textContent = 'Welche Töne hat das Wort?'
      stage.innerHTML = `<p class="sentence new">${show(c.de, lang)}</p><p class="english">${esc(c.en)}</p>`
      listenButton(c)
      choose(c.pinyin, e.shuffle(toneVariants(c.pinyin)).slice(0, 3))
      void say(c)
      return
    }
    if (c.kind === 'listen') {
      task.textContent = sound ? 'Was hörst du?' : 'Was bedeutet das?'
      stage.innerHTML = `<p class="sentence" ${sound ? 'hidden' : ''}>${show(c.de, lang)}</p>`
      listenButton(c, 'big')
      if (sound) {
        stage.insertAdjacentHTML('beforeend', '<button id="text" class="small">Text zeigen</button>')
        $('#text').onclick = () => { $('.sentence').hidden = false; $('#text').remove() }
      }
      choose(c.en, e.decoys(c, pool, 2).map(o => o.en))
      void say(c)
      return
    }
    if (c.kind === 'say' || c.kind === 'flip') {
      task.textContent = c.kind === 'say' ? `Sag es auf ${COURSES.find(x => x.id === lang)!.name}` : topicName(c.topic)
      const front = c.kind === 'say' ? c.en : c.front
      const size = front.length > 140 ? 'long' : ''
      stage.innerHTML = `<div class="flip"><p class="sentence ${size}">${esc(front)}</p></div><button id="reveal" class="primary">Aufdecken</button>`
      if (c.kind === 'flip' && c.frontMedia.length) void attach(c, c.frontMedia)
      const reveal = () => {
        advance = null
        $('#reveal').remove()
        if (c.kind === 'say') {
          stage.innerHTML = `<p class="english">${esc(c.en)}</p><p class="sentence">${show(c.de, lang)}</p>${c.why ? `<p class="tip">${esc(c.why)}</p>` : ''}`
          pinyin(true)
          void say(c)
        } else {
          stage.insertAdjacentHTML('beforeend', `<div class="flip back"><p class="sentence ${c.back.length > 140 ? 'long' : ''}">${esc(c.back)}</p></div>`)
          if (c.backMedia.length) void attach(c, c.backMedia)
        }
        grades()
      }
      $('#reveal').onclick = reveal
      advance = reveal
      return
    }
    if (c.kind === 'order') {
      task.textContent = 'Ordne die Wörter'
      const mixed = e.shuffle(c.chunks.map((_, i) => i))
      if (mixed.every((x, i) => x === i)) mixed.reverse()
      const picked: number[] = []
      const paint = () => {
        stage.innerHTML = `<p class="sentence">${show(c.given, lang)} ${picked.map(i => `<button class="chip" data-i="${i}">${show(c.chunks[i], lang)}</button>`).join(' ')}${picked.length < c.chunks.length ? '<span class="blank"></span>' : ''}${show(c.end, lang)}</p>
          <p class="english">${esc(c.en)}</p>
          <div class="choices chips">${mixed.map(i => `<button data-i="${i}" ${picked.includes(i) ? 'class="used" disabled' : ''}>${show(c.chunks[i], lang)}</button>`).join('')}</div>`
        $$<HTMLButtonElement>('#stage button').forEach(b => { b.onclick = () => {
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
    task.textContent = topicName(c.topic)
    stage.innerHTML = `<p class="sentence">${show(g.before, lang)}<span class="blank"></span>${show(g.after, lang)}</p><p class="english">${esc(c.en)}</p>
      ${c.kind === 'type' && c.hint ? `<span class="hint">${esc(c.hint)}</span>` : ''}`
    if (c.kind === 'pick') choose(g.answers[0], c.wrong, s => show(s, lang))
  }

  const finish = () => {
    const { count } = e.streak(state, new Date())
    const right = total - missed.length
    const text = (c: Card) => (c.kind === 'flip' ? esc(c.front) : show(e.fullSentence(c), langOf(c.topic)))
    const sub = (c: Card) => (c.kind === 'flip' ? c.back : c.en)
    document.onkeydown = null
    root.className = 'finish'
    root.innerHTML = `<main>
      <div class="ring" style="--p:${right / total}"><strong>${right}<small> / ${total}</small></strong></div>
      <h1>${right === total ? 'Alles richtig' : 'Lektion geschafft'}</h1>
      <p class="quiet">${right === total ? 'Diese Karten siehst du erst in einer Weile wieder.' : `${plural(missed.length, 'Karte kommt', 'Karten kommen')} morgen wieder.`} ${plural(count, 'Tag', 'Tage')} in Folge.</p>
      ${missed.length ? `<h2>Zum Nachlesen</h2><ul class="list">${missed.map(c => `<li><b>${text(c)}</b><small>${esc(sub(c))}</small></li>`).join('')}</ul>` : ''}
      <div class="actions"><button id="more" class="primary">Weiter üben</button><button id="home" class="plain">Fertig</button></div></main>`
    $('#more').onclick = again
    $('#home').onclick = leave
    scrollTo(0, 0)
  }
  next()
}
