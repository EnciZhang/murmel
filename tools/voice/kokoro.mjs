// Runs the Kokoro 82M v1.1-zh speech model on text whose pronunciation is already known.
import { readFileSync } from 'node:fs'
import * as ort from 'onnxruntime-node'
import { phonemes } from './chinese.mjs'

const RATE = 24000
// Spoken alone, words come out with nearly the same melody whatever their tone. Inside a longer text the tones are
// clear, so a word is spoken in the middle of "这个字是, …, 你听懂了吗?" and cut out. The model reports how long each sign lasts.
const BEFORE = 'ㄓㄜ4/ㄍㄜ4/ㄗㄭ4/ㄕ十4, ', AFTER = ', ㄋㄧ3/ㄊ应1/ㄉ我3/ㄌㄜ5/ㄇㄚ5?'

export async function loadKokoro(dir) {
  const { vocab } = JSON.parse(readFileSync(`${dir}/tokenizer.json`, 'utf8')).model
  const session = await ort.InferenceSession.create(`${dir}/model.onnx`, { intraOpNumThreads: Number(process.env.THREADS) || 2 })
  const voices = {}
  /** Speaks signs and returns the sound with the start time of every sign, in samples. */
  async function run(signs, voice, speed) {
    const ids = [...signs].map(ch => { if (vocab[ch] === undefined) throw new Error(`The model does not know ${ch} in ${signs}`); return vocab[ch] })
    const table = (voices[voice] ??= new Float32Array(new Uint8Array(readFileSync(`${dir}/${voice}.bin`)).buffer))
    const out = await session.run({
      input_ids: new ort.Tensor('int64', BigInt64Array.from([0, ...ids, 0], BigInt), [1, ids.length + 2]),
      // A voice has one style for every length of text.
      style: new ort.Tensor('float32', table.slice((ids.length - 1) * 256, ids.length * 256), [1, 256]),
      speed: new ort.Tensor('float32', Float32Array.of(speed), [1]),
    })
    const wav = out.waveform.data, lengths = [...out.duration.data].map(Number)
    const unit = wav.length / lengths.reduce((a, b) => a + b, 0)
    let at = lengths[0]
    return { wav, starts: lengths.slice(1).map(n => { const t = at * unit; at += n; return t }) }
  }
  async function speak(text, voice, speed = 0.95, alone = /[。！？]$/.test(text)) {
    const signs = phonemes(text)
    if (alone) return { signs, ...await run(signs, voice, speed) }
    const word = signs.replace(/\.$/, ''), n = [...BEFORE].length, m = [...word].length
    const { wav, starts } = await run(BEFORE + word + AFTER, voice, speed)
    const from = Math.max(0, starts[n] - RATE * 0.05 | 0), to = starts[n + m] + RATE * 0.08 | 0, fade = RATE * 0.012
    const cut = wav.slice(from, to).map((x, i, all) => x * Math.min(1, i / fade, (all.length - 1 - i) / fade))
    return { signs: word, wav: cut, starts: starts.slice(n, n + m + 1).map(t => t - from) }
  }
  return speak
}
