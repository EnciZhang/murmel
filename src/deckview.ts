// The "Karten" tab: the learner's decks, and importing new ones.
import { $, $$, course, esc, myDecks, persist, refreshDecks, root, store, t } from './app.ts'
import type { Topic } from './content.ts'
import { createDeck, removeDeck, saveDeck, toFlip } from './decks.ts'
import * as e from './engine.ts'
import { OWN_NAMES } from './i18n.ts'
import { ICONS } from './icons.ts'
import type { Parsed } from './importer.ts'
import { photosToCards } from './photo.ts'
import { start } from './session.ts'
import { syncSoon, touched } from './sync.ts'

const MAX_FILE = 300e6
const EXAMPLES = { de: 'der Umzug; the move&#10;sich beeilen; to hurry', it: 'il viaggio; the journey&#10;imparare; to learn', zh: '茶; tea&#10;学习; to learn' }

export function decks(): string {
  const now = new Date(), x = t()
  const { id, level, cards: own } = course()
  const known = own.filter(c => store.state.memory[c.id]).length
  const mine = myDecks().map(d => {
    const cards = toFlip(d), due = e.dueCards(store.state, cards, now).length
    const fresh = cards.filter(c => !store.state.memory[c.id]).length
    return `<li class="deck"><div class="line"><div><b>${esc(d.name)}</b><small>${x.deckInfo(cards.length, due, fresh)}</small></div>
        <button class="small" data-play="${d.id}">${x.practise}</button></div>
      <div class="line"><label class="switch"><input type="checkbox" data-mix="${d.id}" ${d.active ? 'checked' : ''}><i></i>${x.mixIn}</label>
        <button class="round" data-drop="${d.id}" aria-label="${esc(x.deleteDeck(d.name))}">${ICONS.trash}</button></div></li>`
  }).join('')
  return `<main><h1>${x.decks}</h1>
    <ul class="panel"><li class="deck"><div class="line"><div><b>Murmel ${OWN_NAMES[id]} ${level}</b><small>${x.exercises(own.length, known)}</small></div></div></li>${mine}</ul>
    <h2>${x.addCards}</h2>
    <div class="actions"><button id="photo" class="primary">${ICONS.camera}${x.photo}</button></div>
    <p class="tip small-print">${store.sync ? x.photoTip : x.importErrors.photo}</p>
    <p class="tip">${x.addTip} ${store.sync ? x.addAccount : x.addDevice}</p>
    <div class="actions"><button id="pick" class="plain">${ICONS.file}${x.chooseFile}</button><button id="paste" class="plain">${x.pasteText}</button></div>
    <input id="deckfile" type="file" hidden><input id="photofile" type="file" accept="image/*" multiple hidden>
    <p id="message" role="status"></p></main>`
}

const tell = (m: string) => { const el = root.querySelector('#message'); if (el) el.textContent = m }

export function wireDecks(show: () => void): void {
  const find = (id?: string) => store.decks.find(d => d.id === id)!
  $$('[data-play]').forEach(b => { b.onclick = () => start(show, `deck:${b.dataset.play}` as Topic) })
  $$<HTMLInputElement>('[data-mix]').forEach(b => { b.onchange = () => { const d = find(b.dataset.mix); d.active = b.checked; void saveDeck(d); touched(`deck:${d.id}`); persist(); syncSoon() } })
  $$('[data-drop]').forEach(b => { b.onclick = async () => {
    const d = find(b.dataset.drop)
    if (!confirm(t().confirmDelete(d.name, d.cards.length))) return
    await removeDeck(d.id)
    e.forget(store.state, `deck:${d.id}`, d.cards.map(c => c.id))
    touched(`deck:${d.id}`)
    persist(); await refreshDecks(); show(); syncSoon()
  } })
  const input = $<HTMLInputElement>('#deckfile'), camera = $<HTMLInputElement>('#photofile')
  $('#photo').onclick = () => { if (store.sync) camera.click(); else tell(t().importErrors.photo) }
  camera.onchange = () => { const files = [...camera.files ?? []]; camera.value = ''; if (files.length) void photosToCards(files, show) }
  $('#pick').onclick = () => input.click()
  $('#paste').onclick = () => pasteView(show)
  input.onchange = async () => {
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    if (file.size > MAX_FILE) return tell(t().tooBig)
    tell(t().reading)
    try { await review(await read(file), show) } catch (err) {
      if (isPhoto(err)) await photosToCards([file], show); else tell(await explain(err))
    }
  }
}

const isPhoto = (err: unknown) => (err as { problem?: string } | null)?.problem === 'photo'

async function explain(err: unknown): Promise<string> {
  const { ImportError } = await import('./importer.ts')
  if (!(err instanceof ImportError)) console.warn(err)
  return err instanceof ImportError ? t().importErrors[err.problem] : t().unreadable
}

async function read(file: File): Promise<Parsed> {
  const { ImportError, decodeText, parseAnki, parseText } = await import('./importer.ts')
  const name = file.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ')
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (file.type.startsWith('image/')) throw new ImportError('photo')
  if (/\.xlsx?$/i.test(file.name)) throw new ImportError('excel')
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) return parseAnki(bytes, name, async () => {
    const [sql, wasm] = await Promise.all([import('sql.js'), import('sql.js/dist/sql-wasm.wasm?url')])
    return sql.default({ locateFile: () => wasm.default })
  })
  return parseText(decodeText(bytes), name)
}

function pasteView(show: () => void): void {
  const x = t()
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="${x.back}">${ICONS.back}</button></header><main><h1>${x.pasteText}</h1>
    <label class="field">${x.name}<input id="name" value="${x.myCards}" maxlength="80"></label>
    <label class="field">${x.decks}<small>${x.pasteTip}</small>
      <textarea id="text" rows="9" placeholder="${EXAMPLES[course().id]}"></textarea></label>
    <p id="message" role="status"></p>
    <div class="actions"><button id="go" class="primary">${x.preview}</button></div></main>`
  scrollTo(0, 0)
  $('#back').onclick = show
  $('#go').onclick = async () => {
    try {
      const { parseText } = await import('./importer.ts')
      review(parseText($<HTMLTextAreaElement>('#text').value, $<HTMLInputElement>('#name').value.trim() || x.myCards), show)
    } catch (err) { tell(await explain(err)) }
  }
}

/** Lets the learner check which field is the front and which is the back before anything is saved. */
async function review(parsed: Parsed, show: () => void): Promise<void> {
  const { toCards } = await import('./importer.ts')
  const x = t()
  const picks = parsed.groups.map(() => ({ use: true, front: 0, back: 1, both: false }))
  const cards = (i: number) => { const p = picks[i]; return p.use ? toCards(parsed.groups[i], p.front, p.back, p.both) : [] }
  const options = (g: number, chosen: number) => parsed.groups[g].fields.map((f, i) => `<option value="${i}" ${i === chosen ? 'selected' : ''}>${esc(parsed.groups[g].name ? f : x.column(i + 1))}</option>`).join('')

  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="${x.cancel}">${ICONS.back}</button></header><main><h1>${x.checkImport}</h1>
    <label class="field">${x.name}<input id="name" value="${esc(parsed.name)}" maxlength="80"></label>
    ${parsed.groups.map((g, i) => `<section class="panel group" data-g="${i}">
      ${parsed.groups.length > 1 ? `<label class="switch"><input type="checkbox" data-k="use" checked><i></i><b>${esc(g.name || x.table)}</b></label>` : ''}
      ${g.cloze ? `<p class="tip">${x.cloze}</p>` : `<div class="pair">
        <label class="field">${x.front}<select data-k="front">${options(i, 0)}</select></label>
        <label class="field">${x.backSide}<select data-k="back">${options(i, 1)}</select></label></div>
        <label class="switch"><input type="checkbox" data-k="both"><i></i>${x.both}</label>`}
      <ul class="list preview"></ul></section>`).join('')}
    <p id="message" role="status"></p>
    <div class="actions"><button id="save" class="primary"></button></div></main>`
  scrollTo(0, 0)

  const paint = () => {
    let sum = 0
    parsed.groups.forEach((_, i) => {
      const list = cards(i); sum += list.length
      const side = (s: { text: string; media: string[] }) => esc(s.text.slice(0, 160)) || `<em>${esc(s.media[0] ?? '')}</em>`
      $(`[data-g="${i}"] .preview`).innerHTML = list.slice(0, 3).map(c => `<li><b>${side(c.front)}</b><small>${side(c.back)}</small></li>`).join('')
        || (picks[i].use ? `<li><small>${x.noCards}</small></li>` : '')
    })
    const save = $<HTMLButtonElement>('#save')
    save.textContent = x.importCards(sum)
    save.disabled = !sum
  }
  $$('[data-g]').forEach(s => s.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-k]').forEach(el => { el.onchange = () => {
    const p = picks[Number(s.dataset.g)], k = el.dataset.k as keyof typeof p
    if (el instanceof HTMLInputElement) (p[k] as boolean) = el.checked; else (p[k] as number) = Number(el.value)
    paint()
  } }))
  $('#back').onclick = show
  $('#save').onclick = async () => {
    const save = $<HTMLButtonElement>('#save')
    save.disabled = true
    tell(x.saving)
    await new Promise(r => setTimeout(r, 30))
    try {
      const deck = await createDeck($<HTMLInputElement>('#name').value.trim() || parsed.name, parsed.groups.flatMap((_, i) => cards(i)), parsed.media, course().id)
      touched(`deck:${deck.id}`)
      persist(); await refreshDecks(); show(); syncSoon()
      tell(x.imported(deck.cards.length))
    } catch (err) {
      console.warn(err); save.disabled = false
      tell(x.deckFailed)
    }
  }
  paint()
}
