import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CARDS } from './content.ts'
import * as e from './engine.ts'
import * as m from './merge.ts'

const now = new Date(2026, 11, 28, 10)
const at = (days: number, hour = 10) => new Date(2026, 11, 28 + days, hour)
/** Answers a card the way a lesson does. */
const answer = (s: e.State, y: m.Sync, i: number, grade: 1 | 3, when: Date) => {
  const fresh = !s.memory[CARDS[i].id]
  e.record(s, CARDS[i], grade, when)
  m.noteReview(y, s, CARDS[i], grade, fresh, when)
}
const device = (s = e.newState()) => ({ s, y: m.link(s, [], 'u', 'a@example.com', now) })
const wire = (evs: m.Event[]) => JSON.parse(JSON.stringify(evs)) as m.Event[]

test('two devices end up the same, whatever order changes arrive in', () => {
  const a = device(), b = device()
  answer(a.s, a.y, 0, 3, at(0)); answer(a.s, a.y, 1, 1, at(0)); e.finishSession(a.s, at(0)); m.noteDone(a.y, at(0))
  answer(b.s, b.y, 1, 3, at(1)); answer(b.s, b.y, 2, 3, at(1))
  const ea = wire(a.y.outbox), eb = wire(b.y.outbox)
  for (const ev of [...eb, ...ea]) m.apply(a.s, a.y, ev)
  for (const ev of [...ea, ...eb]) m.apply(b.s, b.y, ev)
  assert.deepEqual(a.s.memory, b.s.memory); assert.deepEqual(a.s.days, b.s.days); assert.deepEqual(a.s.topics, b.s.topics)
  assert.equal(a.s.days['2026-12-28'].n, 2); assert.equal(a.s.days['2026-12-28'].done, true); assert.equal(a.s.days['2026-12-29'].n, 2)
  assert.equal(a.s.memory[CARDS[1].id].last_review, at(1).toISOString(), 'the latest answer counts')
})

test('progress from before the account is handed over once, not doubled', () => {
  const old = e.newState()
  for (let i = 0; i < 12; i++) e.record(old, CARDS[i], 3, at(-1))
  e.finishSession(old, at(-1)); e.record(old, CARDS[20], 1, at(0, 8))
  const copy = () => JSON.parse(JSON.stringify(old)) as e.State
  const a = device(copy()), b = device(copy()), c = device()
  answer(a.s, a.y, 30, 3, at(0, 12))
  const all = wire([...a.y.outbox, ...b.y.outbox])
  for (const d of [a, b, c]) for (const ev of all) m.apply(d.s, d.y, ev)
  for (const d of [a, b, c]) {
    assert.equal(d.s.days['2026-12-27'].n, 12); assert.equal(d.s.days['2026-12-28'].n, 2)
    assert.equal(Object.keys(d.s.memory).length, 14); assert.equal(e.streak(d.s, now).count, 1)
  }
})

test('settings: the account wins, but a brought-along streak is kept', () => {
  const s = e.newState(); s.settings.imported = { count: 300, through: '2026-12-27' }
  const { y } = device(s)
  m.applySettings(s, y, { ...e.newState().settings, newPerDay: 30 }, now)
  assert.equal(s.settings.newPerDay, 30); assert.equal(s.settings.imported?.count, 300); assert.ok(y.dirty.settings > m.BEFORE)
  delete y.dirty.settings
  m.applySettings(s, y, e.newState().settings, now)
  assert.equal(s.settings.imported, null, 'removing it on another device works later')
})

test('a local change is only replaced by a newer one', () => {
  const { y } = device()
  assert.ok(m.accepts(y, 'settings', m.BEFORE), 'a newly linked device never overrules the account')
  y.dirty.settings = '2026-12-28T10:00:00.000Z'
  assert.equal(m.accepts(y, 'settings', '2026-12-28T09:00:00+00:00'), false); assert.ok(m.accepts(y, 'settings', '2026-12-28T11:00:00+00:00'))
})

test('deleted decks lose their progress, built-in cards never do', () => {
  const s = e.newState(); e.record(s, CARDS[0], 3, now)
  for (const d of ['aa1', 'bb2']) { s.memory[`${d}-0`] = { ...s.memory[CARDS[0].id] }; s.topics[`deck:${d}`] = { n: 1, ok: 1 } }
  m.prune(s, ['bb2'])
  assert.deepEqual(Object.keys(s.memory).sort(), ['bb2-0', CARDS[0].id].sort()); assert.ok(s.topics['deck:bb2'] && !s.topics['deck:aa1'])
  assert.ok(CARDS.every(c => !c.id.includes('-')))
})

test('sync data survives storage, and damaged data is ignored', () => {
  const { y } = device()
  assert.deepEqual(m.parseSync(JSON.parse(JSON.stringify(y))), y)
  for (const bad of [null, 3, {}, { user: 'x' }, { ...y, outbox: 4 }]) assert.equal(m.parseSync(bad), null)
})

test('settings: the chosen course travels with the account, and old settings mean German', () => {
  const { s, y } = device()
  m.applySettings(s, y, { ...e.newState().settings, course: 'zh', pinyin: false }, now)
  assert.deepEqual([s.settings.course, s.settings.pinyin], ['zh', false])
  m.applySettings(s, y, { newPerDay: 15, audio: true, slow: false, imported: null }, now)
  assert.deepEqual([s.settings.course, s.settings.pinyin], ['de', true])
})
