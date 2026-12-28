const icon = (d: string) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
export const ICONS = {
  home: icon('<path d="M3 18.500 9.200 8l4 6.500 2.300-3.500L21 18.500z"/><circle cx="17" cy="6" r="1.800"/>'),
  decks: icon('<rect x="7" y="8" width="13" height="12" rx="2.500"/><path d="M4 15.500V6.500A2.500 2.500 0 0 1 6.500 4H16"/>'),
  progress: icon('<path d="M5 20v-6M12 20V9M19 20V4"/>'),
  settings: icon('<path d="M4 7.500h9M17 7.500h3M4 16.500h3M11 16.500h9"/><circle cx="15" cy="7.500" r="2"/><circle cx="9" cy="16.500" r="2"/>'),
  down: icon('<path d="M7 10l5 5 5-5"/>'),
  close: icon('<path d="M6 6l12 12M18 6 6 18"/>'),
  back: icon('<path d="M15 5l-7 7 7 7"/>'),
  next: icon('<path d="M9 5l7 7-7 7"/>'),
  check: icon('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
  sound: icon('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  file: icon('<path d="M12 15V4M8 8l4-4 4 4M4 15v3.500A1.500 1.500 0 0 0 5.500 20h13a1.500 1.500 0 0 0 1.500-1.500V15"/>'),
  camera: icon('<path d="M4.500 8H8l1.500-2.500h5L16 8h3.500A1.500 1.500 0 0 1 21 9.500v8a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500v-8A1.500 1.500 0 0 1 4.500 8z"/><circle cx="12" cy="13" r="3.200"/>'),
  trash: icon('<path d="M4 7h16M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13"/>'),
}
