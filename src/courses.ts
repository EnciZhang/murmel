// Choosing between the German, Italian and Chinese course.
import { $, $$, activeCards, course, persist, plural, root, store } from './app.ts'
import { COURSES, type Lang } from './content.ts'
import * as e from './engine.ts'
import { ICONS } from './icons.ts'
import { syncSoon, touched } from './sync.ts'

export function coursesView(leave: () => void): void {
  const { state } = store, now = new Date()
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="Zurück">${ICONS.back}</button></header><main><h1>Kurs wählen</h1>
    <ul class="courses">${COURSES.map(c => {
      const seen = c.cards.filter(x => state.memory[x.id]).length, due = e.dueCards(state, activeCards(c), now).length
      return `<li><button data-course="${c.id}" ${c.id === course().id ? 'aria-current="true"' : ''}><i class="badge">${c.badge}</i>
        <span><b>${c.name}</b> ${c.level}<small>${seen ? `${seen} von ${c.cards.length} Karten gesehen${due ? `, ${plural(due, 'Wiederholung', 'Wiederholungen')} fällig` : ''}` : `${c.cards.length} Karten, noch nicht begonnen`}</small></span>${c.id === course().id ? ICONS.check : ''}</button></li>`
    }).join('')}</ul>
    <p class="tip foot">Jeder Kurs merkt sich deinen Stand. Die Tage in Folge zählen für alle zusammen.</p></main>`
  scrollTo(0, 0)
  $('#back').onclick = leave
  $$('[data-course]').forEach(b => { b.onclick = () => {
    if (b.dataset.course !== course().id) {
      state.settings.course = b.dataset.course as Lang
      touched('settings'); persist(); syncSoon()
    }
    leave()
  } })
}
