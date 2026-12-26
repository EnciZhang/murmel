import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { CARDS } from './content.ts'
import * as e from './engine.ts'

const now = new Date(2026, 11, 20, 18)
const on = (n: number) => e.dayKey(e.addDays(now, n))
const done = { n: 15, ok: 12, fresh: 5, done: true }

test('content: ids are unique and every card is well formed', () => {
  assert.equal(new Set(CARDS.map(c => c.id)).size, CARDS.length)
  for (const c of CARDS) {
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
  assert.equal(new Set([...sentences].map(e.audioName)).size, sentences.size)
})

test('every built-in sentence has a recording', () => {
  const missing = CARDS.map(e.fullSentence).filter(s => !existsSync(`public/audio/${e.audioName(s)}.mp3`))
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
