import { langOf, type Card, type Lang } from './content.ts'
import { audioName, spoken } from './engine.ts'

// German and Italian sentences have recordings. Chinese, and anything missing, is read by the device's own voice.
const player = new Audio()
const synth = window.speechSynthesis as SpeechSynthesis | undefined
let current = 0, unlocked = false, lastUrl = ''

const urlOf = (sentence: string, lang: Lang) => `./audio/${audioName(sentence, lang)}.mp3`

/** iPhones only allow sound after a tap: call this from the tap that starts a session. */
export function unlock(): void {
  if (unlocked) return
  unlocked = true
  const wav = new Uint8Array(46)
  const v = new DataView(wav.buffer)
  ;[[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']].forEach(([at, s]) => [...(s as string)].forEach((c, i) => { wav[(at as number) + i] = c.charCodeAt(0) }))
  v.setUint32(4, 38, true); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); v.setUint32(40, 2, true)
  player.src = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
  player.play().catch(() => { unlocked = false })
  synth?.speak(new SpeechSynthesisUtterance(''))
}

/** Plays a file and resolves when it ends. Rejects if it cannot be played. */
export function play(url: string, rate = 1): Promise<void> {
  synth?.cancel()
  const id = ++current
  return new Promise((resolve, reject) => {
    player.onended = () => { if (id === current) resolve() }
    player.onerror = () => { if (id === current) reject(new Error('audio')) }
    player.src = url
    player.defaultPlaybackRate = player.playbackRate = rate
    player.play().catch(err => { if (id === current) reject(err) })
  })
}

async function recording(url: string): Promise<Blob> {
  const r = await fetch(url)
  if (!r.ok || !/audio/.test(r.headers.get('content-type') ?? '')) throw new Error('no recording')
  return r.blob()
}

/** The recordings are a touch fast for learners, so even the normal pace is eased slightly. */
export async function speak(sentence: string, lang: Lang, slow = false): Promise<void> {
  if (lang === 'zh') return device(sentence, lang, slow)
  const id = ++current
  try {
    const blob = await recording(urlOf(sentence, lang))
    if (id !== current) return
    URL.revokeObjectURL(lastUrl)
    lastUrl = URL.createObjectURL(blob)
    await play(lastUrl, slow ? 0.78 : 0.92)
  } catch {
    if (id === current || id + 1 === current) await device(sentence, lang, slow)
  }
}

/** Fetches recordings ahead of time. The service worker keeps them for offline use. */
export async function prefetch(cards: Card[], progress?: (done: number, all: number) => void): Promise<number> {
  const urls = [...new Set(cards.filter(c => c.kind !== 'flip' && langOf(c.topic) !== 'zh').map(c => urlOf(spoken(c), langOf(c.topic))))]
  let next = 0, done = 0, failed = 0
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < urls.length) {
      try { await recording(urls[next++]) } catch { failed++ }
      progress?.(++done, urls.length)
    }
  }))
  return failed
}

const SPOKEN = { de: ['de-DE', /^de/], it: ['it-IT', /^it/], zh: ['zh-CN', /^(zh|cmn)-(cn|hans)/] } as const
/** The device's voices for a language. Chinese means Mandarin, not Cantonese. */
const voicesFor = (lang: Lang) => (synth?.getVoices() ?? []).filter(v => SPOKEN[lang][1].test(v.lang.toLowerCase().replaceAll('_', '-')))

function device(text: string, lang: Lang, slow: boolean): Promise<void> {
  const all = synth?.getVoices() ?? [], fitting = voicesFor(lang)
  const voice = fitting.find(v => /premium|enhanced|natural/i.test(v.name)) ?? fitting.find(v => v.localService) ?? fitting[0]
  if (!synth || (all.length && !voice)) return Promise.resolve()
  synth.cancel()
  const id = ++current
  const u = new SpeechSynthesisUtterance(text)
  u.lang = voice?.lang ?? SPOKEN[lang][0]
  u.rate = slow ? 0.65 : 0.85
  if (voice) u.voice = voice
  return new Promise(resolve => {
    const end = () => { if (id === current) resolve() }
    u.onend = end; u.onerror = end
    setTimeout(end, 1500 + text.length * (lang === 'zh' ? 450 : 110))
    synth.speak(u)
  })
}
synth?.getVoices()

export function hush(): void { current++; player.pause(); synth?.cancel() }
