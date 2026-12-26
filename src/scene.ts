import { marmot } from './marmot.ts'

export type Light = 'dawn' | 'day' | 'dusk' | 'night'
export function lightNow(now: Date, dark: boolean): Light {
  const h = now.getHours()
  if (dark || h < 5 || h >= 21) return 'night'
  return h < 9 ? 'dawn' : h < 17 ? 'day' : 'dusk'
}

/** A mountain ridge: midpoint displacement with a fixed seed, so it always looks the same. */
function ridge(seed: number, base: number, height: number, roughness: number, detail: number): string {
  let s = seed
  const random = () => { s = (s * 16807) % 2147483647; return s / 2147483647 - 0.5 }
  let points = [random(), random() + 0.35, random(), random() + 0.4, random()].map(v => v * height)
  let size = height * 0.75
  for (let i = 0; i < detail; i++) {
    points = points.flatMap((p, k) => (k + 1 < points.length ? [p, (p + points[k + 1]) / 2 + random() * size] : [p]))
    size *= roughness
  }
  const step = 400 / (points.length - 1)
  return points.map((p, i) => `${i ? 'L' : 'M'}${(i * step - 5).toFixed(1)} ${(base - p).toFixed(1)}`).join('') + 'V300H-5z'
}
const ALPS = ridge(7331, 122, 74, 0.52, 5)
const RANGE = ridge(90210, 158, 34, 0.5, 5)
const HILLS = ridge(4242, 178, 15, 0.45, 4)

/** Lake Zurich towards the Alps, with a marmot on the near bank. */
export const scene = (light: Light, happy: boolean): string => `
<svg class="scene ${light}" viewBox="0 0 390 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop class="sky1"/><stop class="sky2" offset=".62"/></linearGradient>
    <linearGradient id="alps" x1="0" y1="40" x2="0" y2="170" gradientUnits="userSpaceOnUse"><stop class="snow"/><stop class="snow" offset=".28"/><stop class="rock" offset=".62"/><stop class="haze" offset="1"/></linearGradient>
    <linearGradient id="range" x1="0" y1="120" x2="0" y2="196" gradientUnits="userSpaceOnUse"><stop class="mid"/><stop class="haze" offset="1"/></linearGradient>
    <linearGradient id="lake" x1="0" y1="192" x2="0" y2="262" gradientUnits="userSpaceOnUse"><stop class="haze"/><stop class="water" offset="1"/></linearGradient>
    <linearGradient id="bank" x1="0" y1="225" x2="0" y2="300" gradientUnits="userSpaceOnUse"><stop class="grass1"/><stop class="grass2" offset="1"/></linearGradient>
    <radialGradient id="glow"><stop class="sun" stop-opacity=".9"/><stop class="sun" offset=".25" stop-opacity=".35"/><stop class="sun" offset="1" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="390" height="300" fill="url(#sky)"/>
  <g class="stars"><circle cx="210" cy="34" r="1"/><circle cx="246" cy="62" r=".8"/><circle cx="352" cy="48" r="1.1"/><circle cx="318" cy="22" r=".8"/><circle cx="180" cy="70" r=".7"/><circle cx="150" cy="24" r=".9"/><circle cx="374" cy="88" r=".7"/></g>
  <circle cx="286" cy="66" r="74" fill="url(#glow)"/><circle class="disc" cx="286" cy="66" r="13"/>
  <path d="${ALPS}" fill="url(#alps)"/><path d="${RANGE}" fill="url(#range)"/><path class="hills" d="${HILLS}"/>
  <rect y="192" width="390" height="108" fill="url(#lake)"/>
  <g class="ripples"><path d="M248 204h62M262 211h40M236 219h84M268 228h34M40 208h46M84 216h30M20 226h52"/></g>
  <g class="boat"><path d="M106 199l0-19 11 19z"/><path d="M104 199l0-15-7 15z" opacity=".7"/><path d="M95 201h25l-4 4h-17z"/></g>
  <path d="M-5 262c60-26 128-20 196-14 78 6 134-8 204-24v80H-5z" fill="url(#bank)"/>
  <g class="tufts"><path d="M32 262q-2-8-6-11M34 262q0-9 2-13M36 262q3-6 7-8M196 257q-2-7-5-9M198 257q1-8 4-11M352 243q-2-8-6-10M354 243q1-9 3-12M356 243q3-5 7-7"/></g>
  <ellipse cx="292" cy="252" rx="32" ry="4" fill="#0b1a18" opacity=".22"/>
  <svg x="258" y="156" width="70" height="98" viewBox="0 0 100 140">${marmot(happy)}</svg>
</svg>`
