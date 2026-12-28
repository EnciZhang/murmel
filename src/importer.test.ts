import assert from 'node:assert/strict'
import { test } from 'node:test'
import { strToU8, zipSync } from 'fflate'
import initSql from 'sql.js'
import { zstdCompressSync } from 'node:zlib'
import { decodeText, ImportError, parseAnki, parseText, toCards, toSide } from './importer.ts'

const sql = () => initSql()
const bytes = (s: string) => strToU8(s)

test('fields: HTML becomes plain text, sounds and pictures are collected', () => {
  assert.deepEqual(toSide('<b>der&nbsp;Zug</b><br>[sound:zug.mp3]<img src="mein%20zug.jpg">'), { text: 'der Zug', media: ['zug.mp3', 'mein zug.jpg'] })
  assert.equal(toSide('<div>eins</div><div>zwei</div>').text, 'eins\nzwei')
  assert.equal(toSide('a &lt; b &amp;&#228;').text, 'a < b &ä')
  assert.equal(toSide('<script>alert(1)</script>hallo').text, 'hallo')
  assert.equal(toSide('3 < 5 und 7 > 2').text, '3 < 5 und 7 > 2')
})

test('text: separators are detected, quotes and Anki headers understood', () => {
  const notes = (s: string) => parseText(s, 'x').groups[0].notes
  assert.deepEqual(notes('der Zug; the train\nja; yes'), [['der Zug', 'the train'], ['ja', 'yes']])
  assert.deepEqual(notes('"a, b",c\r\n"say ""hi""",d'), [['a, b', 'c'], ['say "hi"', 'd']])
  assert.deepEqual(notes('#separator:tab\n#html:true\neins, zwei\tone, two'), [['eins, zwei', 'one, two']])
  assert.deepEqual(notes('\ufeffHaus\thouse\n\n'), [['Haus', 'house']])
  assert.throws(() => parseText('nur eine Spalte\nnoch eine', 'x'), ImportError)
  assert.throws(() => parseText('', 'x'), ImportError)
})

test('files: photos and other files without text are refused, every text encoding is read', () => {
  const problem = (b: number[] | Uint8Array) => { try { decodeText(Uint8Array.from(b)); return 'read' } catch (err) { return (err as ImportError).problem } }
  assert.equal(problem([0xff, 0xd8, 0xff, 0xe1, 1, 2]), 'photo') // JPEG
  assert.equal(problem([0x89, 0x50, 0x4e, 0x47, 13, 10]), 'photo') // PNG
  assert.equal(problem(bytes('\0\0\0\x24ftypheic')), 'photo') // iPhone
  assert.equal(problem(bytes('%PDF-1.7 a;b')), 'notText')
  assert.equal(problem(bytes('a;b\0c')), 'notText')
  assert.equal(decodeText(bytes('Zürich; 苏黎世')), 'Zürich; 苏黎世')
  assert.equal(decodeText(Uint8Array.from([0x5a, 0xfc, 0x72, 0x69, 0x63, 0x68])), 'Zürich') // Windows
  assert.equal(decodeText(Uint8Array.from([0xff, 0xfe, 0x5a, 0, 0xfc, 0])), 'Zü') // UTF-16
})

test('cards: both directions, extra media, empty notes skipped', () => {
  const g = { name: '', cloze: false, fields: ['a', 'b', 'c'], notes: [['der Hund', 'dog', '[sound:h.mp3]'], ['', 'leer', '']] }
  const cards = toCards(g, 0, 1, true)
  assert.equal(cards.length, 2)
  assert.deepEqual(cards[0].back, { text: 'dog', media: ['h.mp3'] })
  assert.equal(cards[1].front.text, 'dog')
})

test('cloze: one card per gap', () => {
  const g = { name: '', cloze: true, fields: ['Text', 'Extra'], notes: [['Ich {{c1::warte}} {{c2::auf::prep}} dich', 'to wait']] }
  const cards = toCards(g, 0, 1, false)
  assert.deepEqual(cards.map(c => c.front.text), ['Ich […] auf dich', 'Ich warte [prep] dich'])
  assert.equal(cards[0].back.text, 'Ich warte auf dich\n\nto wait')
})

test('Anki package, older format', async () => {
  const db = new (await sql()).Database()
  db.run('CREATE TABLE col (models TEXT); CREATE TABLE notes (id INTEGER, mid INTEGER, flds TEXT)')
  db.run('INSERT INTO col VALUES (?)', [JSON.stringify({ 1500000000123: { name: 'Basic', type: 0, flds: [{ name: 'Front' }, { name: 'Back' }] } })])
  db.run('INSERT INTO notes VALUES (1, 1500000000123, ?)', ['Haus\x1fhouse [sound:haus.mp3]'])
  const file = zipSync({ 'collection.anki2': db.export(), media: bytes('{"0":"haus.mp3"}'), 0: bytes('sound!') })
  const p = await parseAnki(file, 'Test', sql)
  assert.deepEqual(p.groups[0].fields, ['Front', 'Back'])
  assert.equal(toCards(p.groups[0], 0, 1, false)[0].back.text, 'house')
  assert.equal(new TextDecoder().decode(p.media('haus.mp3')), 'sound!')
  assert.equal(p.media('fehlt.mp3'), undefined)
})

test('Anki package, current format: compressed, with the placeholder collection ignored', async () => {
  const SQL = await sql()
  const db = new SQL.Database()
  db.run(`CREATE TABLE col (models TEXT); INSERT INTO col VALUES ('');
    CREATE TABLE notetypes (id INTEGER PRIMARY KEY, name TEXT, config BLOB);
    CREATE TABLE fields (ntid INTEGER, ord INTEGER, name TEXT, PRIMARY KEY (ntid, ord)) WITHOUT ROWID;
    CREATE TABLE notes (id INTEGER, mid INTEGER, flds TEXT)`)
  db.run('INSERT INTO notetypes VALUES (1700000000001, ?, ?)', ['Lücke', new Uint8Array([8, 1])])
  db.run("INSERT INTO fields VALUES (1700000000001, 1, 'Extra'), (1700000000001, 0, 'Text')")
  db.run('INSERT INTO notes VALUES (1, 1700000000001, ?)', ['{{c1::Grüezi}} mitenand\x1f'])
  const old = new SQL.Database(); old.run('CREATE TABLE notes (id INTEGER)')
  const zstd = (b: Uint8Array) => new Uint8Array(zstdCompressSync(b))
  const name = bytes('grüezi.mp3')
  const entry = new Uint8Array([10, name.length, ...name, 16, 200, 1, 26, 2, 9, 9]) // name, size, checksum
  const file = zipSync({
    'collection.anki21b': zstd(db.export()), 'collection.anki2': old.export(),
    media: zstd(new Uint8Array([10, entry.length, ...entry])), 0: zstd(bytes('ton')),
  })
  const p = await parseAnki(file, 'Neu', sql)
  assert.equal(p.groups[0].cloze, true)
  assert.deepEqual(p.groups[0].fields, ['Text', 'Extra'])
  assert.equal(toCards(p.groups[0], 0, 1, false)[0].front.text, '[…] mitenand')
  assert.equal(new TextDecoder().decode(p.media('grüezi.mp3')), 'ton')
})

test('other files give a readable error', async () => {
  await assert.rejects(parseAnki(bytes('PK nonsense'), 'x', sql), ImportError)
  await assert.rejects(parseAnki(zipSync({ 'a.txt': bytes('x') }), 'x', sql), ImportError)
})
