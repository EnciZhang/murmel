import assert from 'node:assert/strict'
import { test } from 'node:test'
import { COURSES } from './content.ts'
import { TEXTS, type Texts, type UiLang } from './i18n.ts'

/** Every text as a plain string, with functions called on sample values. */
function flat(x: Texts): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(x)) {
    if (typeof v === 'string') out[k] = v
    else if (typeof v === 'function') for (const n of [1, 2]) out[`${k}${n}`] = String((v as (...a: unknown[]) => string)(/howToSay|sayIt/.test(k) ? 'it' : n, 7, 7))
    else for (const [k2, v2] of Object.entries(v)) out[`${k}.${k2}`] = v2 as string
  }
  return out
}

test('interface: every text exists in every language and is really translated', () => {
  const de = flat(TEXTS.de)
  for (const l of ['en', 'it', 'zh'] as UiLang[]) {
    const same = Object.entries(flat(TEXTS[l])).filter(([k, v]) => { assert.ok(v && !/undefined|\[object/.test(v), `${l} ${k}`); return v === de[k] }).map(([k]) => k)
    // Words that are the same in both languages, and pure numbers.
    const fine = /^(backup|name|weekdays\.\d|percent\d|levels\.1|deckInfo\d|otherAccount\d)$/
    assert.deepEqual(same.filter(k => !fine.test(k)), [], l)
  }
  assert.ok(Object.values(de).every(v => !v.includes('ß')))
})

test('interface: every unit has a title in German, English and its own language', () => {
  for (const c of COURSES) if (c.id !== 'de') for (const [k, t] of Object.entries(c.topics)) assert.ok(t.de && t.en && t[c.id], k)
})
