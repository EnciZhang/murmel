// Turns the course's own pinyin into the notation of Kokoro v1.1-zh (bopomofo-like signs plus tone numbers).
// The signs are those of misaki's zh_frontend.py (Apache 2.0, adapted from PaddleSpeech).
import { PINYIN, words } from '../../src/pinyin.ts'

const SIGNS = Object.fromEntries('b:ㄅ p:ㄆ m:ㄇ f:ㄈ d:ㄉ t:ㄊ n:ㄋ l:ㄌ g:ㄍ k:ㄎ h:ㄏ j:ㄐ q:ㄑ x:ㄒ zh:ㄓ ch:ㄔ sh:ㄕ r:ㄖ z:ㄗ c:ㄘ s:ㄙ a:ㄚ o:ㄛ e:ㄜ ie:ㄝ ai:ㄞ ei:ㄟ ao:ㄠ ou:ㄡ an:ㄢ en:ㄣ ang:ㄤ eng:ㄥ er:ㄦ i:ㄧ u:ㄨ v:ㄩ ii:ㄭ iii:十 ve:月 ia:压 ian:言 iang:阳 iao:要 in:阴 ing:应 iong:用 iou:又 ong:中 ua:穵 uai:外 uan:万 uang:王 uei:为 uen:文 ueng:瓮 uo:我 van:元 vn:云'
  .split(' ').map(x => x.split(':')))
const MARKS = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 }
const INITIAL = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/

/** "shuǐ" → { initial: 'sh', final: 'uei', tone: 3 }, or null if it is not a syllable. */
export function syllable(text) {
  let tone = 5, s = ''
  for (const ch of text.toLowerCase().normalize('NFD')) if (MARKS[ch]) { if (tone !== 5) return null; tone = MARKS[ch] } else s += ch === '\u0308' ? '' : ch
  if (/ü|ǖ|ǘ|ǚ|ǜ/.test(text.toLowerCase())) s = s.replace('u', 'v')
  const initial = INITIAL.exec(s)?.[0] ?? ''
  if (/^[iuv]/.test(s)) return null // written with y or w when there is no consonant
  let f = s.slice(initial.length)
  if (!initial) {
    if (f.startsWith('yu')) f = 'v' + f.slice(2)
    else if (f.startsWith('yi')) f = f.slice(1)
    else if (f.startsWith('y')) f = 'i' + f.slice(1)
    else if (f.startsWith('wu')) f = f.slice(1)
    else if (f.startsWith('w')) f = 'u' + f.slice(1)
    if (s === 'yong') f = 'iong'
  } else if ('jqx'.includes(initial)) f = f.replace(/^u/, 'v')
  f = { iu: 'iou', ui: 'uei', un: 'uen', von: 'iong' }[f] ?? f
  if (f === 'i' && ['z', 'c', 's'].includes(initial)) f = 'ii'
  if (f === 'i' && ['zh', 'ch', 'sh', 'r'].includes(initial)) f = 'iii'
  return SIGNS[f] && (initial || !/^[bpm]/.test(s)) ? { initial, final: f, tone } : null
}

/** Splits a word's pinyin into one syllable per character. A final 儿 is an r-colour on the syllable before it. */
export function syllables(word, pinyin = PINYIN.get(word)) {
  const erhua = word.length > 1 && word.endsWith('儿') && !/ér/.test(pinyin)
  const count = word.length - (erhua ? 1 : 0)
  const text = erhua ? pinyin.replace(/r$/, '') : pinyin
  const found = []
  const split = (rest, n, out) => {
    rest = rest.replace(/^[\s'’]+/, '')
    if (!n) { if (!rest) found.push(out); return }
    for (let i = Math.min(6, rest.length); i > 0; i--) {
      const s = /[\s'’]/.test(rest.slice(0, i)) ? null : syllable(rest.slice(0, i))
      if (s) split(rest.slice(i), n - 1, [...out, s])
    }
  }
  split(text.normalize('NFC'), count, [])
  // Pinyin rule: a syllable that starts with a, o or e needs an apostrophe before it, so prefer splits without one.
  const good = found.filter(x => x.slice(1).every(s => s.initial || !/^[aoe]/.test(s.final))) 
  const best = (good.length ? good : found)[0]
  if (!best) throw new Error(`Cannot split ${word} ${pinyin}`)
  if (erhua) best.at(-1).erhua = true
  return best.map(s => ({ ...s }))
}

const NUMBERS = '一二三四五六七八九十'
/** How the tones are really spoken: 不 and 一 adapt to what follows, and of two third tones the first rises. */
export function spokenTones(text) {
  const list = words(text).filter(w => w.word || w.marks).map(w => ({ ...w, sounds: w.word ? syllables(w.word) : [] }))
  list.forEach((w, i) => {
    const next = w.marks ? undefined : list[i + 1], tone = next?.sounds[0]?.tone
    if (!tone) return
    if (w.word === '不' && tone === 4) w.sounds[0].tone = 2
    if (w.word === '一' && !NUMBERS.includes(list[i - 1]?.word ?? '-') && !NUMBERS.includes(next.word) && !['点', '月', '号'].includes(next.word))
      w.sounds[0].tone = tone === 4 ? 2 : 4
  })
  let run = []
  const settle = () => {
    // Long runs are spoken in groups of two, counted from the end.
    for (let end = run.length; end > 1; end -= 2) {
      run[end - 2].tone = 2
      if (end === 3) { run[0].tone = 2; break }
    }
    run = []
  }
  for (const w of list) {
    for (const s of w.sounds) if (s.tone === 3) run.push(s); else settle()
    if (w.marks) settle()
  }
  settle()
  return list
}

export function phonemes(text) {
  const list = spokenTones(text)
  const out = list.map((w, i) => {
    const sounds = w.sounds.map(s => {
      const f = s.erhua ? (s.final === 'e' ? SIGNS.er : `${SIGNS[s.final]}R`) : SIGNS[s.final]
      return `${SIGNS[s.initial] ?? ''}${f}${s.tone}`
    }).join('')
    const marks = w.marks.replace(/，/g, ', ').replace(/。/g, '. ').replace(/！/g, '! ').replace(/？/g, '? ')
    return sounds + (marks || (list[i + 1]?.word ? '/' : ''))
  }).join('').trim()
  return /[.!?]$/.test(out) ? out : `${out}.`
}
