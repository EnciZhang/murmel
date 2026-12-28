# Murmel

Fast German practice (B1/B2, Swiss spelling) with spaced repetition. An installable web app that works from the device. Signing in is optional and keeps progress and decks the same on several devices.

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
| `src/sync.ts`, `src/merge.ts`, `src/cloud.ts`, `src/account.ts` | Syncing, merge rules, requests to the account server, login screens |
| `supabase/schema.sql` | Database tables and access rules. Paste into the Supabase SQL Editor after changing it; rerunning is safe. |
| `src/scene.ts`, `src/marmot.ts` | Illustration and icon. Run `npm run icons` after changing the marmot's head. |
| `tools/voice/` | Records the sentences |

## Recordings

After adding or changing sentences, record the new ones:

    cd tools/voice
    npm install
    sh download.sh        # once, about 400 MB
    node generate.mjs

The voices are computer-generated with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (model: OpenRAIL-M licence). `helper.js` comes from the [Supertonic repository](https://github.com/supertone-inc/supertonic) (MIT licence), with an adjustable thread count.

Next: quests, level test with a shareable page, decks from photos, Italian, Chinese, AI practice.
