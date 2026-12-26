const DEFS = `
  <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b98a60"/><stop offset="1" stop-color="#7f5539"/></linearGradient>
  <linearGradient id="belly" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ecd2ac"/><stop offset="1" stop-color="#cfa679"/></linearGradient>`

const eyes = (happy: boolean) => happy
  ? '<path d="M35.5 33q3.5-4.2 7 0M57.5 33q3.5-4.2 7 0" fill="none" stroke="#2a1b15" stroke-width="2" stroke-linecap="round"/>'
  : '<circle cx="39" cy="32" r="3"/><circle cx="61" cy="32" r="3"/><circle cx="40" cy="31" r="1" fill="#fff"/><circle cx="62" cy="31" r="1" fill="#fff"/>'

const head = (happy: boolean) => `
  <circle cx="28.5" cy="17" r="6.5" fill="#7f5539"/><circle cx="71.5" cy="17" r="6.5" fill="#7f5539"/>
  <circle cx="29" cy="17.5" r="3.2" fill="#c4907a"/><circle cx="71" cy="17.5" r="3.2" fill="#c4907a"/>
  <path d="M50 8c17 0 27 11 27 26 0 14-11 23-27 23S23 48 23 34C23 19 33 8 50 8z" fill="url(#fur)"/>
  <path d="M50 8c7 0 13 2 17 5.5-3 6-9 10.5-17 10.5s-14-4.5-17-10.5C37 10 43 8 50 8z" fill="#6a4530" opacity=".75"/>
  <path d="M50 35c9 0 16 4.5 16 11s-7 10-16 10-16-3.5-16-10 7-11 16-11z" fill="url(#belly)"/>
  <rect x="46.8" y="47" width="3" height="5" rx="1" fill="#fff"/><rect x="50.2" y="47" width="3" height="5" rx="1" fill="#fff"/>
  <path d="M50 42.5V46M50 46q-3.5 3-7 .6M50 46q3.5 3 7 .6" fill="none" stroke="#4d3022" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M45.5 38.5q4.5-3 9 0-1 4.5-4.5 4.5t-4.5-4.5z" fill="#2a1b15"/>
  <g fill="#2a1b15">${eyes(happy)}</g>`

/** The whole animal, standing upright the way marmots do on watch. 100 x 140 units. */
export const marmot = (happy: boolean) => `<defs>${DEFS}</defs>
  <path d="M78 112c14-2 20 8 15 16-4 6-16 6-22 2z" fill="#6a4530"/>
  <path d="M50 44c21 0 34 26 34 54 0 26-13 38-34 38S16 124 16 98c0-28 13-54 34-54z" fill="url(#fur)"/>
  <path d="M50 62c13 0 20 18 20 38s-7 32-20 32-20-12-20-32 7-38 20-38z" fill="url(#belly)"/>
  <ellipse cx="35" cy="134" rx="12" ry="5" fill="#5b3a28"/><ellipse cx="65" cy="134" rx="12" ry="5" fill="#5b3a28"/>
  <path d="M25 68c-6 12-4 22 10 25 5 1 7-5 3-8-5-3-6-8-5-15z" fill="#7f5539"/><path d="M75 68c6 12 4 22-10 25-5 1-7-5-3-8 5-3 6-8 5-15z" fill="#7f5539"/>
  ${head(happy)}`

/** Head only, for the app icon. */
export const marmotHead = () => `<defs>${DEFS}</defs>${head(false)}`
