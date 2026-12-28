// Choosing between the German, Italian and Chinese course.
import { $, $$, activeCards, course, persist, root, store, t } from './app.ts'
import { COURSES, type Lang } from './content.ts'
import * as e from './engine.ts'
import { OWN_NAMES } from './i18n.ts'
import { ICONS } from './icons.ts'
import { syncSoon, touched } from './sync.ts'

export function coursesView(leave: () => void): void {
  const { state } = store, now = new Date(), x = t()
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="${x.back}">${ICONS.back}</button></header><main><h1>${x.chooseCourse}</h1>
    <ul class="courses">${COURSES.map(c => {
      const cards = e.offered(state, c.cards), seen = cards.filter(k => state.memory[k.id]).length, due = e.dueCards(state, activeCards(c), now).length
      return `<li><button data-course="${c.id}" ${c.id === course().id ? 'aria-current="true"' : ''}><i class="badge">${c.badge}</i>
        <span><b>${OWN_NAMES[c.id]}</b> ${c.level}<small>${seen ? [x.seenOf(seen, cards.length), due ? x.reviewsDue(due) : ''].filter(Boolean).join(' · ') : x.notStarted(cards.length)}</small></span>${c.id === course().id ? ICONS.check : ''}</button></li>`
    }).join('')}</ul>
    <p class="tip foot">${x.courseNote}</p></main>`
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
