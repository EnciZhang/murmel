// Chinese text is stored with a space between words, so each word can show its pinyin.
import { CHINESE, EXTRA } from './content/chinese.ts'

export const PINYIN = new Map<string, string>(Object.entries(EXTRA))
for (const m of CHINESE.matchAll(/^= (\S+) (.+?) \|/gm)) PINYIN.set(m[1], m[2])

/** Splits "我 喝 茶。" into words and the marks after them. */
export const words = (text: string): { word: string; marks: string }[] => text.split(' ').filter(Boolean).map(t => {
  const m = /^(.*?)([，。！？]*)$/.exec(t)!
  return { word: m[1], marks: m[2] }
})
export const pinyinOf = (text: string): string => words(text).map(w => PINYIN.get(w.word) ?? '').join(' ').trim()

const TONES = ['aāáǎà', 'eēéěè', 'iīíǐì', 'oōóǒò', 'uūúǔù', 'üǖǘǚǜ', 'AĀÁǍÀ', 'EĒÉĚÈ', 'OŌÓǑÒ']
/** Every version of a word that differs in the tone of exactly one syllable. */
export function toneVariants(pinyin: string): string[] {
  const out: string[] = []
  for (const [i, ch] of [...pinyin].entries()) {
    const row = TONES.find(r => r.indexOf(ch) > 0)
    if (row) for (const other of row.slice(1)) if (other !== ch) out.push([...pinyin].map((c, k) => (k === i ? other : c)).join(''))
  }
  return out
}
/** Pinyin as it is typed on a phone: no tones, no spaces, v or u for ü. */
export const plainPinyin = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f\s'’\d]/g, '').replace(/v/gi, 'u').toLowerCase()
