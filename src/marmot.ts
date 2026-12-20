export type Mood = 'awake' | 'happy'

/** The face alone, drawn on a 120 x 120 canvas. Also used for the app icon. */
export function marmotFace(mood: Mood): string {
  const eyes = {
    awake: '<circle cx="43" cy="54" r="5"/><circle cx="77" cy="54" r="5"/><circle cx="44.8" cy="52.2" r="1.7" fill="#fff"/><circle cx="78.8" cy="52.2" r="1.7" fill="#fff"/>',
    happy: '<path d="M37 56q6-8 12 0M71 56q6-8 12 0" fill="none" stroke="#2b1c17" stroke-width="3.5" stroke-linecap="round"/>',
  }[mood]
  return `
  <circle cx="27" cy="27" r="11" fill="#8a5b40"/><circle cx="93" cy="27" r="11" fill="#8a5b40"/>
  <circle cx="27" cy="28" r="5.5" fill="#d99a80"/><circle cx="93" cy="28" r="5.5" fill="#d99a80"/>
  <path d="M60 14c27 0 42 18 42 43 0 28-19 41-42 41S18 85 18 57c0-25 15-43 42-43z" fill="#a8744f"/>
  <path d="M60 14c9 0 15 2 21 5-5 9-12 14-21 14s-16-5-21-14c6-3 12-5 21-5z" fill="#8a5b40"/>
  <ellipse cx="46" cy="74" rx="18" ry="15" fill="#f1dcc3"/><ellipse cx="74" cy="74" rx="18" ry="15" fill="#f1dcc3"/>
  <rect x="53.5" y="77" width="6.5" height="11" rx="2" fill="#fff"/><rect x="60" y="77" width="6.5" height="11" rx="2" fill="#fff"/>
  <path d="M60 70v6M60 76q-6 5-12 1M60 76q6 5 12 1" fill="none" stroke="#5a382a" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse cx="60" cy="66" rx="7.5" ry="5.5" fill="#2b1c17"/>
  <circle cx="30" cy="69" r="6" fill="#f08a6b" opacity=".55"/><circle cx="90" cy="69" r="6" fill="#f08a6b" opacity=".55"/>
  <g fill="#2b1c17">${eyes}</g>`
}

/** Marmot peeking over a mountain ridge. */
export const scene = (mood: Mood): string => `
<svg class="scene" viewBox="0 0 360 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <circle class="sun" cx="284" cy="52" r="24"/>
  <path class="far" d="M0 190V118l52-46 34 28 48-62 52 68 36-30 50 44 42-38 46 40v68z"/>
  <svg x="112" y="44" width="136" height="136" viewBox="0 0 120 120">${marmotFace(mood)}</svg>
  <path class="near" d="M0 190v-32c54-24 108-18 168-8s128 12 192-12v52z"/>
  <g class="flower"><circle cx="64" cy="158" r="4"/><circle cx="71" cy="163" r="4"/><circle cx="62" cy="166" r="4"/><circle cx="302" cy="164" r="4"/><circle cx="309" cy="169" r="4"/><circle cx="300" cy="172" r="4"/></g>
</svg>`
