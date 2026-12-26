# Murmel

Fast German practice (B1/B2, Swiss spelling) with spaced repetition. An installable web app with no server: progress and imported decks stay on the device.

- `npm run dev`: develop
- `npm test`: test the learning logic, the content and the deck importer
- `npm run build`, then `npm run preview`: run the installable, offline version

Every push to `main` is tested, built and published to GitHub Pages.

| File | What it does |
| --- | --- |
| `src/content.ts`, `src/content/` | All exercises, one per line. The format is explained at the top of `grammar.ts`. Never change or reuse a number, because progress is stored against it. |
| `src/engine.ts` | Scheduling (FSRS), streak, card selection, answer checking, backups |
| `src/session.ts` | The lesson |
| `src/importer.ts`, `src/decks.ts`, `src/deckview.ts` | Reading Anki packages and tables, storing decks, the deck screens |
| `src/scene.ts`, `src/marmot.ts` | Illustration and icon. Run `npm run icons` after changing the marmot's head. |
| `tools/voice/` | Records the sentences |

## Recordings

After adding or changing sentences, record the new ones:

    cd tools/voice
    npm install
    sh download.sh        # once, about 400 MB
    node generate.mjs

The voices are computer-generated with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (model: OpenRAIL-M licence). `helper.js` comes from the [Supertonic repository](https://github.com/supertone-inc/supertonic) (MIT licence), with an adjustable thread count.

Next: quests, level test with a shareable page, sync between devices, Italian, AI practice.
