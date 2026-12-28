// Photos to cards: prepares the photos, has them read, and lets the learner check every card.
import { $, $$, course, esc, myDecks, persist, refreshDecks, root, store, t } from './app.ts'
import { CloudError, PhotoError, readPhotos } from './cloud.ts'
import { createDeck } from './decks.ts'
import { ICONS } from './icons.ts'
import { syncSoon, touched } from './sync.ts'

const MAX_PHOTOS = 4
const LONG_SIDE = 2000 // sharp enough for a full page of small print

const tell = (m: string) => { const el = root.querySelector('#message'); if (el) el.textContent = m }

/** A smaller JPEG as base64. Drawing it anew also removes the place and time a phone stores in photos. */
async function shrink(file: Blob): Promise<string> {
  const image = new Image(), url = URL.createObjectURL(file)
  try {
    image.src = url
    await image.decode()
    const scale = Math.min(1, LONG_SIDE / Math.max(image.naturalWidth, image.naturalHeight)), canvas = document.createElement('canvas')
    canvas.width = Math.round(image.naturalWidth * scale); canvas.height = Math.round(image.naturalHeight * scale)
    const pen = canvas.getContext('2d')!
    pen.fillStyle = '#fff'; pen.fillRect(0, 0, canvas.width, canvas.height) // transparent screenshots
    pen.drawImage(image, 0, 0, canvas.width, canvas.height)
    const data = canvas.toDataURL('image/jpeg', .85)
    if (!data.startsWith('data:image/jpeg')) throw new Error('no picture')
    return data.slice(data.indexOf(',') + 1)
  } catch { throw new PhotoError('badPhoto') } finally { URL.revokeObjectURL(url) }
}

function explain(err: unknown): string {
  const x = t()
  if (err instanceof PhotoError) return x.photoErrors[err.problem]
  if (err instanceof CloudError) return err.kind === 'login' ? x.signInAgain : err.kind === 'offline' ? `${x.offline} ${x.tryLater}` : x.photoErrors.busy
  console.warn(err)
  return x.photoErrors.busy
}

export async function photosToCards(files: File[], show: () => void): Promise<void> {
  const x = t(), { id: lang } = course()
  if (!store.sync) return tell(x.importErrors.photo)
  if (files.length > MAX_PHOTOS) return tell(x.photoErrors.tooMany)
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="${x.cancel}">${ICONS.back}</button></header>
    <main class="waiting"><i class="spinner"></i><h1>${x.photoReading}</h1><p class="tip" role="status">${x.photoWait}</p></main>`
  scrollTo(0, 0)
  const waiting = $('.waiting'), gone = () => !waiting.isConnected
  $('#back').onclick = show
  try {
    const photos: string[] = []
    for (const f of files) photos.push(await shrink(f)) // one after the other: large photos need much memory
    if (gone()) return
    const { title, cards } = await readPhotos(photos, lang)
    if (gone()) return
    if (!cards.length) throw new PhotoError('empty')
    check(title, cards, show)
  } catch (err) {
    if (gone()) return
    show(); tell(explain(err))
  }
}

function check(title: string, cards: { front: string; back: string }[], show: () => void): void {
  const x = t(), { id: lang } = course()
  const known = new Set(myDecks().flatMap(d => d.cards.map(c => c.front.trim())))
  root.className = 'sheet'
  root.innerHTML = `<header><button id="back" class="round" aria-label="${x.cancel}">${ICONS.back}</button></header><main><h1>${x.photoCheck}</h1>
    <p class="tip">${x.photoCheckTip}</p>
    <label class="field">${x.name}<input id="name" value="${esc(title || x.myCards)}" maxlength="80"></label>
    <section class="panel"><ul class="drafts">${cards.map((c, i) => {
      const old = known.has(c.front)
      return `<li><label class="pick"><input type="checkbox" ${old ? '' : 'checked'} aria-label="${esc(c.front)}"><i>${ICONS.check}</i></label><div>
        <input value="${esc(c.front)}" maxlength="300" aria-label="${x.front} ${i + 1}" ${lang === 'zh' ? 'lang="zh-CN"' : `lang="${lang}"`} autocapitalize="off" autocomplete="off">
        <input value="${esc(c.back)}" maxlength="300" aria-label="${x.backSide} ${i + 1}" lang="en" autocapitalize="off" autocomplete="off">${old ? `<small>${x.photoKnown}</small>` : ''}</div></li>`
    }).join('')}</ul></section>
    <label class="switch both"><input type="checkbox" id="both"><i></i>${x.both}</label>
    <p id="message" role="status"></p>
    <div class="actions"><button id="save" class="primary"></button></div></main>`
  scrollTo(0, 0)

  const drafts = () => $$('.drafts li').flatMap(li => {
    const [use, front, back] = li.querySelectorAll('input'), f = front.value.trim(), b = back.value.trim()
    if (!use.checked || !f || !b) return []
    const a = { front: { text: f, media: [] }, back: { text: b, media: [] } }
    return $<HTMLInputElement>('#both').checked ? [a, { front: a.back, back: a.front }] : [a]
  })
  const paint = () => {
    const n = drafts().length, save = $<HTMLButtonElement>('#save')
    save.textContent = x.importCards(n); save.disabled = !n
  }
  $('main').oninput = paint
  $('#back').onclick = () => { if (confirm(x.photoDiscard)) show() }
  $('#save').onclick = async () => {
    $<HTMLButtonElement>('#save').disabled = true
    tell(x.saving)
    try {
      const deck = await createDeck($<HTMLInputElement>('#name').value.trim() || x.myCards, drafts(), () => undefined, lang)
      touched(`deck:${deck.id}`)
      persist(); await refreshDecks(); show(); syncSoon()
      tell(x.imported(deck.cards.length))
    } catch (err) { console.warn(err); paint(); tell(x.deckFailed) }
  }
  paint()
}
