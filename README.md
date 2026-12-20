# Murmel

Fast German practice (B1/B2, Swiss spelling) with spaced repetition. An installable web app with no server: progress stays on the device.

- `npm run dev`: develop
- `npm test`: test the learning logic and the content
- `npm run build`, then `npm run preview`: run the installable, offline version

| File | What it does |
| --- | --- |
| `src/content.ts` | All cards. Never change or reuse a card id, because progress is stored against it. |
| `src/engine.ts` | Scheduling (FSRS), streak, card selection, answer checking, backups |
| `src/main.ts` | Screens |
| `src/marmot.ts` | Mascot and icon. Run `npm run icons` after changing it. |

Next: quests, Anki deck import, level test with a shareable page, cloud sync, Italian, AI practice.

Every push to `main` is tested, built and published to GitHub Pages.
