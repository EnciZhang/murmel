const synth = window.speechSynthesis as SpeechSynthesis | undefined
let current = 0

function germanVoice(): SpeechSynthesisVoice | null | undefined {
  const all = synth?.getVoices() ?? []
  if (!all.length) return undefined // list not loaded yet: let the system pick by language
  const de = all.filter(v => v.lang.toLowerCase().startsWith('de'))
  return de.find(v => /premium|enhanced|natural/i.test(v.name)) ?? de.find(v => v.localService) ?? de[0] ?? null
}
synth?.getVoices()

/** Reads German aloud. Resolves when finished, or at once if there is no German voice. */
export function speak(text: string): Promise<void> {
  const voice = germanVoice()
  if (!synth || voice === null) return Promise.resolve()
  synth.cancel()
  const id = ++current
  const u = new SpeechSynthesisUtterance(text)
  u.lang = voice?.lang ?? 'de-DE'
  if (voice) u.voice = voice
  return new Promise(resolve => {
    const end = () => { if (id === current) resolve() }
    u.onend = end; u.onerror = end
    setTimeout(end, 1500 + text.length * 90)
    synth.speak(u)
  })
}

export function hush(): void { current++; synth?.cancel() }
