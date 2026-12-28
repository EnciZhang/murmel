import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { CARDS, COURSES, type Card, type Level } from './content.ts'
import { parseDecks, toFlip, turns, type Deck } from './decks.ts'
import * as e from './engine.ts'
import { PINYIN, toneVariants, words } from './pinyin.ts'

const now = new Date(2026, 11, 20, 18)
const on = (n: number) => e.dayKey(e.addDays(now, n))
const done = { n: 15, ok: 12, fresh: 5, done: true }

test('content: ids are unique and every card is well formed', () => {
  const all = COURSES.flatMap(c => c.cards)
  assert.equal(new Set(all.map(c => c.id)).size, all.length)
  assert.ok(all.every(c => !c.id.includes('-')), 'a hyphen would look like a deck card')
  for (const c of all) {
    const s = e.fullSentence(c)
    assert.ok(!/[{}|ß]|\s\s|\s[.,?]/.test(s), s)
    if (c.kind === 'pick') {
      const right = e.gap(c.de).answers[0]
      assert.ok(c.wrong.length >= 2 && c.wrong.every(w => w.trim()), c.id)
      assert.equal(new Set([right, ...c.wrong]).size, c.wrong.length + 1, c.id)
    }
    if (c.kind === 'order') for (const a of c.alt ?? [])
      assert.equal([...a.split(' ')].sort().join(), c.chunks.join(' ').split(' ').sort().join(), c.id)
  }
})

test('streak: counts back from today, or yesterday if today is open', () => {
  const s = e.newState()
  assert.deepEqual(e.streak(s, now), { count: 0, today: false })
  s.days[on(-1)] = done; s.days[on(-2)] = done
  assert.deepEqual(e.streak(s, now), { count: 2, today: false })
  s.days[on(0)] = done
  assert.deepEqual(e.streak(s, now), { count: 3, today: true })
  delete s.days[on(-1)]
  assert.equal(e.streak(s, now).count, 1)
})

test('streak: an imported streak continues, breaks on a gap, never double counts', () => {
  const s = e.newState()
  s.settings.imported = { count: 400, through: on(-1) }
  assert.equal(e.streak(s, now).count, 400)
  s.days[on(0)] = done
  assert.equal(e.streak(s, now).count, 401)
  s.days[on(-1)] = done; s.days[on(-2)] = done // also practised here on imported days
  assert.equal(e.streak(s, now).count, 401)
  const gap = e.newState()
  gap.settings.imported = { count: 400, through: on(-3) }
  gap.days[on(0)] = done
  assert.equal(e.streak(gap, now).count, 1)
})

test('a few answers alone do not make a practice day', () => {
  const s = e.newState()
  s.days[on(0)] = { n: 3, ok: 3, fresh: 3, done: false }
  assert.equal(e.streak(s, now).today, false)
})

test('checking: umlaut spellings pass, wrong endings fail', () => {
  assert.ok(e.checkTyped(' koennten ', ['Könnten']))
  assert.ok(e.checkTyped('größere', ['grössere']))
  assert.ok(!e.checkTyped('grösseren', ['grössere']))
  assert.ok(e.checkOrder(['b', 'a'], ['a', 'b'], ['b a']))
  assert.ok(!e.checkOrder(['b', 'a'], ['a', 'b']))
})

test('scheduling: missed cards return sooner than known ones', () => {
  const s = e.newState()
  const [a, b, c] = CARDS
  e.record(s, a, e.AGAIN, now); e.record(s, b, e.GOOD, now); e.record(s, c, e.EASY, now)
  const due = (x: typeof a) => Date.parse(s.memory[x.id].due)
  assert.ok(due(a) < due(b) && due(b) < due(c))
  assert.ok(!e.isDue(s.memory[a.id], now))
  assert.ok(e.isDue(s.memory[a.id], e.addDays(now, 1)))
  assert.deepEqual(s.days[on(0)], { n: 3, ok: 2, fresh: 3, done: false })
})

test('sessions: respect the daily limit, and extra practice always exists', () => {
  const s = e.newState()
  const first = e.plannedSession(s, CARDS, now)
  assert.equal(first.length, 15)
  assert.ok(new Set(first.map(c => c.topic)).size >= 12)
  assert.ok(first.filter(c => c.kind === 'type').length <= 7)
  for (const c of first) e.record(s, c, e.GOOD, now)
  assert.equal(e.plannedSession(s, CARDS, now).length, 0)
  assert.equal(e.extraSession(s, CARDS, now).length, 15)
  for (const c of CARDS) if (!s.memory[c.id]) e.record(s, c, e.GOOD, now)
  assert.equal(e.extraSession(s, CARDS, now).length, 15)
  const kinds = e.arrange(first).map(c => c.kind === 'type')
  assert.deepEqual(kinds, [...kinds].sort())
})

test('weak topics get more new cards', () => {
  const s = e.newState()
  for (const t of new Set(CARDS.map(c => c.topic))) s.topics[t] = { n: 20, ok: 19 }
  s.topics.endungen = { n: 20, ok: 6 }
  const got = e.freshCards(s, CARDS, 15).filter(c => c.topic === 'endungen').length
  assert.ok(got >= 5, String(got))
})

test('backup: round trips, and rejects other files', () => {
  const s = e.newState()
  e.record(s, CARDS[0], e.GOOD, now)
  s.settings.imported = { count: 12, through: on(-1) }
  assert.deepEqual(e.parseState(JSON.stringify(s)), s)
  assert.throws(() => e.parseState('{"hello":1}'))
  assert.throws(() => e.parseState('nope'))
})

test('sampling: two learners get different first sessions', () => {
  const ids = () => e.freshCards(e.newState(), CARDS, 15).map(c => c.id).join()
  assert.notEqual(ids(), ids())
})

test('audio names are unique per sentence', () => {
  const sentences = new Set(CARDS.map(e.fullSentence))
  assert.equal(new Set([...sentences].map(x => e.audioName(x))).size, sentences.size)
})

test('every built-in sentence has a recording', () => {
  const missing = COURSES.flatMap(c => c.cards.map(e.spoken).filter(s => !existsSync(`public/audio/${e.audioName(s, c.id)}.mp3`)))
  assert.deepEqual(missing, [], 'run node tools/voice/generate.mjs')
})

test('practising one topic stays inside it and is never empty', () => {
  const s = e.newState(), cards = CARDS.filter(c => c.topic === 'passiv')
  e.record(s, cards[0], e.AGAIN, e.addDays(now, -2))
  const got = e.focusSession(s, cards, now)
  assert.equal(got.length, 15)
  assert.equal(got[0].id, cards[0].id)
  assert.equal(new Set(got.map(c => c.id)).size, 15)
})

const course = (id: string) => COURSES.find(c => c.id === id)!
/** Plays one lesson a day and returns the state and the lessons. */
function study(all: Card[], days: number, level: Level = 0) {
  const s = e.newState(), lessons: Card[][] = []
  s.settings.level = { it: level, zh: level }
  for (let d = 0; d < days; d++) {
    const plan = e.plannedSession(s, e.offered(s, all), e.addDays(now, d))
    for (const c of plan) {
      if (!s.memory[c.id]) for (const id of [...c.needs ?? [], ...(c.assumes ?? []).filter(a => a[1] >= level).map(a => a[0])]) assert.ok(s.memory[id], `${c.id} came before ${id}`)
      e.record(s, c, e.GOOD, e.addDays(now, d))
    }
    lessons.push(plan)
  }
  return { s, lessons }
}

test('beginner courses: words come first, units in order, and everything is reached', () => {
  for (const id of ['it', 'zh']) {
    const { cards, topics } = course(id), { s, lessons } = study(cards, 400)
    assert.ok(lessons[0].length === 15 && lessons[0].every(c => c.kind === 'word'), id)
    assert.ok(lessons[0].every(c => Object.keys(topics).indexOf(c.topic) <= 1))
    assert.deepEqual(cards.filter(c => !s.memory[c.id]).map(c => c.id), [])
  }
})

test('starting higher skips the units below, and nothing above stays locked', () => {
  for (const id of ['it', 'zh']) for (const level of [1, 2] as const) {
    const { cards } = course(id), { s, lessons } = study(cards, 300, level)
    assert.ok(lessons[0].length === 15 && lessons.flat().every(c => c.level! >= level), id)
    assert.deepEqual(cards.filter(c => c.level! >= level && !s.memory[c.id]).map(c => c.id), [])
  }
})

test('a skipped unit can still be practised, with its own words first', () => {
  const s = e.newState(), { cards } = course('zh'), unit = cards.filter(c => c.topic === 'zh.essen')
  for (let d = 0; d < 60; d++) for (const c of e.focusSession(s, unit, e.addDays(now, d))) {
    if (!s.memory[c.id]) assert.ok((c.needs ?? []).every(n => s.memory[n]), c.id)
    e.record(s, c, e.GOOD, e.addDays(now, d))
  }
  assert.deepEqual(unit.filter(c => !s.memory[c.id]).map(c => c.id), [])
  const later = e.addDays(now, 900)
  assert.ok(e.dueCards(s, unit, later).length > 0)
  assert.equal(e.plannedSession(s, e.offered(s, cards), later).filter(c => c.level! < 2).length, 0, 'easy cards stay out of the daily lesson')
})

test('the level survives saving, and older saves start at the upper level', () => {
  const s = e.newState(); s.settings.level = { it: 1, zh: 0 }
  assert.deepEqual(e.parseState(JSON.stringify(s)).settings.level, { it: 1, zh: 0 })
  const old = JSON.parse(JSON.stringify(s)); delete old.settings.level
  assert.deepEqual(e.parseState(JSON.stringify(old)).settings.level, { it: 2, zh: 2 })
  old.settings.level = { it: 7, zh: 'x' }
  assert.deepEqual(e.parseState(JSON.stringify(old)).settings.level, { it: 2, zh: 2 })
})

test('photo cards take turns between the two languages, imported decks do not', () => {
  const cards = [{ id: 'a-0', front: 'il viaggio', back: 'the trip', fm: [], bm: [] }], deck = { id: 'a', name: 'x', active: true, course: 'it' as const, cards }
  const s = e.newState(), asked = (d: Deck) => e.reversed(s, toFlip(d)[0]), seen: boolean[] = []
  for (let d = 0; d < 4; d++) { seen.push(asked({ ...deck, turn: true })); assert.equal(asked({ ...deck, turn: false }), false); e.record(s, toFlip(deck)[0], d === 2 ? e.AGAIN : e.GOOD, e.addDays(now, d * 30)) }
  assert.deepEqual(seen, [false, true, false, true])
  assert.equal(turns(deck), true, 'older photo decks')
  assert.equal(turns({ ...deck, cards: [{ ...cards[0], bm: ['a.mp3'] }] }), false, 'older Anki decks')
  assert.equal(turns({ ...deck, cards: [...cards, { ...cards[0], id: 'a-1', front: 'the trip', back: 'il viaggio' }] }), false, 'already in both directions')
  assert.deepEqual(parseDecks([{ ...deck, turn: false }, { ...deck, turn: true }, deck]).map(d => d.turn), [false, true, undefined])
})

test('courses keep separate daily limits', () => {
  const s = e.newState()
  for (const c of e.plannedSession(s, course('it').cards, now)) e.record(s, c, e.GOOD, now)
  assert.equal(e.plannedSession(s, course('it').cards, now).length, 0)
  assert.equal(e.plannedSession(s, course('zh').cards, now).length, 15)
})

test('chinese: every word has pinyin and is taught before it is used', () => {
  const { cards, topics } = course('zh'), units = Object.keys(topics)
  const unit = new Map(cards.filter(c => c.kind === 'word').map(c => [e.fullSentence(c), units.indexOf(c.topic)]))
  for (const c of cards) for (const text of [e.fullSentence(c), ...(c.kind === 'pick' ? c.wrong : [])]) for (const { word } of words(text)) if (word) {
    assert.ok(PINYIN.get(word), `${c.id}: ${word}`)
    assert.ok((unit.get(word) ?? 0) <= units.indexOf(c.topic), `${c.id}: ${word} comes later`)
  }
  for (const c of cards) if (c.kind === 'tone') {
    const v = toneVariants(c.pinyin)
    assert.ok(v.length >= 3 && !v.includes(c.pinyin) && new Set(v).size === v.length, c.id)
  }
})

test('wrong answers never include a second right one', () => {
  for (const { cards } of COURSES) for (const c of cards) if (c.kind === 'word' || c.kind === 'listen') {
    const n = c.kind === 'word' ? 3 : 2, d = e.decoys(c, cards, n)
    assert.equal(d.length, n, c.id)
    assert.equal(new Set([c.en, ...d.map(x => x.en)]).size, n + 1)
  }
  const two = course('zh').cards.find(c => c.id === 'zh:二')!
  assert.ok(!e.decoys(two, course('zh').cards, 15).some(c => c.id === 'zh:两'))
})

test('checking: Italian accents are optional, Chinese may be typed as pinyin', () => {
  assert.ok(e.checkTyped('parlero', ['parlerò'], 'it') && e.checkTyped('c’è', ["c'è"], 'it') && !e.checkTyped('parlo', ['parlerò'], 'it'))
  for (const x of ['水', 'shui', 'shuǐ', 'shui3', 'Shuǐ ']) assert.ok(e.checkTyped(x, ['水'], 'zh'), x)
  assert.ok(!e.checkTyped('cha', ['水'], 'zh') && !e.checkTyped('茶', ['水'], 'zh'))
})
