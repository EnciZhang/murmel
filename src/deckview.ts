// The "Karten" tab: the learner's decks, and importing new ones.
import { $, $$, course, esc, myDecks, persist, plural, refreshDecks, root, store } from './app.ts'
import type { Topic } from './content.ts'
import { createDeck, removeDeck, saveDeck, toFlip } from './decks.ts'
import * as e from './engine.ts'
import { ICONS } from './icons.ts'
import type { Parsed } from './importer.ts'
import { start } from './session.ts'
import { syncSoon, touched } from './sync.ts'

const MAX_FILE = 300e6

export function decks(): string {
  const now = new Date()
  const { name, level, cards: own } = course()
  const known = own.filter(c => store.state.memory[c.id]).length
  const mine = myDecks().map(d => {
    const cards = toFlip(d), due = e.dueCards(store.state, cards, now).length
    const fresh = cards.filter(c => !store.state.memory[c.id]).length
    return `<li class="deck"><div class="line"><div><b>${esc(d.name)}</b><small>${plural(cards.length, 'Karte', 'Karten')}, ${due} fällig, ${fresh} neu</small></div>
        <button class="small" data-play="${d.id}">Üben</button></div>
      <div class="line"><label class="switch"><input type="checkbox" data-mix="${d.id}" ${d.active ? 'checked' : ''}><i></i>In die tägliche Lektion mischen</label>
        <button class="round" data-drop="${d.id}" aria-label="${esc(d.name)} löschen">${ICONS.trash}</button></div></li>`
  }).join('')
  return `<main><h1>Karten</h1>
    <ul class="panel"><li class="deck"><div class="line"><div><b>Murmel ${name} ${level}</b><small>${plural(own.length, 'Übung', 'Übungen')}, ${known} schon gesehen</small></div></div></li>${mine}</ul>
    <h2>Eigene Karten hinzufügen</h2>
    <p class="tip">Ein Anki-Stapel (.apkg) oder eine Tabelle (.csv) mit Vorder- und Rückseite. ${store.sync ? 'Der Text wird mit deinem Konto synchronisiert, Bilder und Töne bleiben auf diesem Gerät.' : 'Die Datei bleibt auf deinem Gerät.'}</p>
    <div class="actions"><button id="pick" class="primary">${ICONS.file}Datei auswählen</button><button id="paste" class="plain">Text einfügen</button></div>
    <input id="deckfile" type="file" hidden>
    <p id="message" role="status"></p></main>`
}

const tell = (m: string) => { const el = root.querySelector('#message'); if (el) el.textContent = m }

export function wireDecks(show: () => void): void {
  const find = (id?: string) => store.decks.find(d => d.id === id)!
  $$('[data-play]').forEach(b => { b.onclick = () => start(show, `deck:${b.dataset.play}` as Topic) })
  $$<HTMLInputElement>('[data-mix]').forEach(b => { b.onchange = () => { const d = find(b.dataset.mix); d.active = b.checked; void saveDeck(d); touched(`deck:${d.id}`); persist(); syncSoon() } })
  $$('[data-drop]').forEach(b => { b.onclick = async () => {
    const d = find(b.dataset.drop)
    if (!confirm(`"${d.name}" mit ${plural(d.cards.length, 'Karte', 'Karten')} und dem Lernstand dazu löschen? Das lässt sich nicht rückgängig machen.`)) return
    await removeDeck(d.id)
    e.forget(store.state, `deck:${d.id}`, d.cards.map(c => c.id))
    touched(`deck:${d.id}`)
    persist(); await refreshDecks(); show(); syncSoon()
  } })
  const input = $<HTMLInputElement>('#deckfile')
  $('#pick').onclick = () => input.click()
  $('#paste').onclick = () => pasteView(show)
  input.onchange = async () => {
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    if (file.size > MAX_FILE) return tell('Diese Datei ist grösser als 300 MB. Exportiere den Stapel in Anki ohne Medien.')
    tell('Karten werden gelesen …')
    try { review(await read(file), show) } catch (err) { tell(await explain(err)) }
  }
}

async function explain(err: unknown): Promise<string> {
  const { ImportError } = await import('./importer.ts')
  if (!(err instanceof ImportError)) console.warn(err)
  return err instanceof ImportError ? err.message : 'Diese Datei konnte ich nicht lesen. Exportiere sie in Anki nochmals als .apkg oder speichere die Tabelle als CSV.'
}

async function read(file: File): Promise<Parsed> {
  const { ImportError, parseAnki, parseText } = await import('./importer.ts')
  const name = file.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ')
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (/\.xlsx?$/i.test(file.name)) throw new ImportError('Excel-Dateien kann ich nicht direkt lesen. Speichere die Tabelle in Excel als CSV.')
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) return parseAnki(bytes, name, async () => {
    const [sql, wasm] = await Promise.all([import('sql.js'), import('sql.js/dist/sql-wasm.wasm?url')])
    return sql.default({ locateFile: () => wasm.default })
  })
  // Excel on Windows often saves CSV files in the older Windows encoding.
  let text: string
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { text = new TextDecoder('windows-1252').decode(bytes) }
  return parseText(text, name)
}

function pasteView(show: () => void): void {
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="Zurück">${ICONS.back}</button></header><main><h1>Text einfügen</h1>
    <label class="field">Name<input id="name" value="Meine Karten" maxlength="80"></label>
    <label class="field">Karten<small>Eine Karte pro Zeile. Vorder- und Rückseite mit Strichpunkt, Komma oder Tab trennen.</small>
      <textarea id="text" rows="9" placeholder="der Umzug; the move&#10;sich beeilen; to hurry"></textarea></label>
    <p id="message" role="status"></p>
    <div class="actions"><button id="go" class="primary">Vorschau</button></div></main>`
  scrollTo(0, 0)
  $('#back').onclick = show
  $('#go').onclick = async () => {
    try {
      const { parseText } = await import('./importer.ts')
      review(parseText($<HTMLTextAreaElement>('#text').value, $<HTMLInputElement>('#name').value.trim() || 'Meine Karten'), show)
    } catch (err) { tell(await explain(err)) }
  }
}

/** Lets the learner check which field is the front and which is the back before anything is saved. */
async function review(parsed: Parsed, show: () => void): Promise<void> {
  const { toCards } = await import('./importer.ts')
  const picks = parsed.groups.map(() => ({ use: true, front: 0, back: 1, both: false }))
  const cards = (i: number) => { const p = picks[i]; return p.use ? toCards(parsed.groups[i], p.front, p.back, p.both) : [] }
  const options = (g: number, chosen: number) => parsed.groups[g].fields.map((f, i) => `<option value="${i}" ${i === chosen ? 'selected' : ''}>${esc(f)}</option>`).join('')

  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="Abbrechen">${ICONS.back}</button></header><main><h1>Import prüfen</h1>
    <label class="field">Name<input id="name" value="${esc(parsed.name)}" maxlength="80"></label>
    ${parsed.groups.map((g, i) => `<section class="panel group" data-g="${i}">
      ${parsed.groups.length > 1 ? `<label class="switch"><input type="checkbox" data-k="use" checked><i></i><b>${esc(g.name)}</b></label>` : ''}
      ${g.cloze ? '<p class="tip">Lückentexte: jede Lücke wird eine Karte.</p>' : `<div class="pair">
        <label class="field">Vorderseite<select data-k="front">${options(i, 0)}</select></label>
        <label class="field">Rückseite<select data-k="back">${options(i, 1)}</select></label></div>
        <label class="switch"><input type="checkbox" data-k="both"><i></i>Auch umgekehrt abfragen</label>`}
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
        || (picks[i].use ? '<li><small>Mit dieser Auswahl entstehen keine Karten. Wähle andere Felder.</small></li>' : '')
    })
    const save = $<HTMLButtonElement>('#save')
    save.textContent = `${plural(sum, 'Karte', 'Karten')} importieren`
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
    tell('Karten werden gespeichert …')
    await new Promise(r => setTimeout(r, 30))
    try {
      const deck = await createDeck($<HTMLInputElement>('#name').value.trim() || parsed.name, parsed.groups.flatMap((_, i) => cards(i)), parsed.media, course().id)
      touched(`deck:${deck.id}`)
      persist(); await refreshDecks(); show(); syncSoon()
      tell(`${plural(deck.cards.length, 'Karte', 'Karten')} importiert.`)
    } catch (err) {
      console.warn(err); save.disabled = false
      tell('Der Stapel konnte nicht gespeichert werden. Vielleicht ist zu wenig Speicher frei.')
    }
  }
  paint()
}
