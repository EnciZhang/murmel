// Records every sentence once and saves small MP3 files: German and Italian with the Supertonic 3 speech model,
// Chinese with Kokoro 82M v1.1-zh. Run download.sh, download-zh.sh and "npm install" here first, then: node generate.mjs
// Existing recordings are kept; recordings of sentences that no longer exist are removed.
import { mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { createMp3Encoder } from 'wasm-media-encoders'
import { COURSES } from '../../src/content.ts'
import { audioName, fullSentence, spoken } from '../../src/engine.ts'
import { loadTextToSpeech, loadVoiceStyle } from './helper.js'
import { loadKokoro } from './kokoro.mjs'

const here = import.meta.dirname
const [, , mode, ...voicesAsked] = process.argv
const OUT = mode === 'sample' ? `${here}/samples` : `${here}/../../public/audio`
const VOICES = voicesAsked.length ? voicesAsked : ['F1', 'M1'] // a woman and a man, taking turns
const [part, parts] = mode?.includes('/') ? mode.split('/').map(Number) : [1, 1]

mkdirSync(OUT, { recursive: true })
const tts = await loadTextToSpeech(`${here}/model/onnx`)
let kokoro // loaded only when there is something Chinese to record
const styles = new Map(VOICES.map(v => [v, loadVoiceStyle([`${here}/model/voice_styles/${v}.json`])]))
const encoder = await createMp3Encoder()

/** Cuts silence at both ends, evens out the volume and leaves a short pause. */
function tidy(wav, rate) {
  const loud = 0.012
  let a = 0, b = wav.length - 1
  while (a < b && Math.abs(wav[a]) < loud) a++
  while (b > a && Math.abs(wav[b]) < loud) b--
  a = Math.max(0, a - rate * 0.06 | 0); b = Math.min(wav.length, b + rate * 0.14 | 0)
  const cut = Float32Array.from(wav.slice(a, b))
  let sum = 0, peak = 0
  for (const x of cut) { sum += x * x; peak = Math.max(peak, Math.abs(x)) }
  const gain = Math.min(0.1 / Math.sqrt(sum / cut.length || 1), 0.93 / (peak || 1))
  return cut.map(x => x * gain)
}
function mp3(samples, rate) {
  encoder.configure({ sampleRate: rate, channels: 1, bitrate: 64 })
  return Buffer.concat([Buffer.from(encoder.encode([samples])), Buffer.from(encoder.finalize())])
}
async function record(text, lang, voice, file, source = text) {
  if (lang === 'zh') {
    kokoro ??= await loadKokoro(`${here}/model/zh`)
    const samples = tidy((await kokoro(source, voice === 'F1' ? 'zf_001' : 'zm_010')).wav, 24000)
    writeFileSync(`${file}.part`, mp3(samples, 24000)); renameSync(`${file}.part`, file)
    return samples.length / 24000
  }
  const { wav, duration } = await tts.call(text, lang, styles.get(voice), 8, 0.98)
  const samples = tidy(wav.slice(0, Math.floor(tts.sampleRate * duration[0])), tts.sampleRate)
  writeFileSync(`${file}.part`, mp3(samples, tts.sampleRate)); renameSync(`${file}.part`, file)
  return samples.length / tts.sampleRate
}

if (mode === 'sample') {
  const texts = ['Könnten wir die Sitzung auf Donnerstag verschieben?', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.']
  for (const v of VOICES) for (const [i, t] of texts.entries()) {
    const s = performance.now(), len = await record(t, 'de', v, `${OUT}/${v}-${i + 1}.mp3`)
    console.log(v, i + 1, len.toFixed(1), 's audio in', ((performance.now() - s) / 1000).toFixed(1), 's')
  }
} else {
  // Chinese keeps its spaces between words as the source, because the pronunciation is looked up word by word.
  const wanted = COURSES.flatMap(c => [...new Map(c.cards.map(x => [spoken(x), fullSentence(x)]))].map(([text, source]) => ({ text, source, lang: c.id, file: `${audioName(text, c.id)}.mp3` })))
  const have = new Set(readdirSync(OUT))
  if (parts === 1) { const keep = new Set(wanted.map(w => w.file)); for (const f of have) if (!keep.has(f)) rmSync(`${OUT}/${f}`) }
  const todo = wanted.filter((w, i) => !have.has(w.file) && i % parts === part - 1)
  for (const [i, w] of todo.entries()) {
    const len = await record(w.text, w.lang, VOICES[parseInt(w.file[0], 16) % VOICES.length], `${OUT}/${w.file}`, w.source)
    // Speech far shorter or longer than its text usually means skipped or repeated words.
    const pace = w.text.length / len, [low, high] = w.lang === 'zh' ? [1.2, 6.5] : [8, 24]
    if (pace < low || pace > high) console.log('check', w.file, pace.toFixed(1), 'characters/s:', w.text)
    if (i % 50 === 49) console.log(i + 1, 'of', todo.length)
  }
  console.log('done', todo.length)
}
