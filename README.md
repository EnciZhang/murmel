# Murmel

Fast language practice with spaced repetition: German B1/B2 (Swiss spelling), Italian and Chinese A1 to B1 (simplified characters, with pinyin), with a choice of where to start. An installable web app that works from the device. Signing in is optional and keeps progress and decks the same on several devices.

- `npm run dev`: develop
- `npm test`: test the learning logic, the content and the deck importer
- `npm run build`, then `npm run preview`: run the installable, offline version

Every push to `main` is tested, built and published to GitHub Pages.

| File | What it does |
| --- | --- |
| `src/content.ts`, `src/content/` | All exercises, one per line. The format is explained at the top of `grammar.ts`. Never change or reuse a number, because progress is stored against it. The Italian and Chinese courses are learned in order and introduce their words first. |
| `src/engine.ts` | Scheduling (FSRS), streak, card selection, answer checking, backups |
| `src/session.ts` | The lesson |
| `src/importer.ts`, `src/decks.ts`, `src/deckview.ts` | Reading Anki packages and tables, storing decks, the deck screens |
| `src/sync.ts`, `src/merge.ts`, `src/cloud.ts`, `src/account.ts` | Syncing, merge rules, requests to the account server, login screens |
| `src/i18n.ts` | All interface texts in German, English, Italian and Chinese. The interface follows the course unless another language is chosen in the settings. |
| `supabase/schema.sql` | Database tables and access rules. Paste into the Supabase SQL Editor after changing it; rerunning is safe. |
| `src/photo.ts`, `supabase/functions/photo-cards/` | Cards from photos: the screens, and the function on Supabase that asks Claude |
| `src/scene.ts`, `src/marmot.ts` | Illustration and icon. Run `npm run icons` after changing the marmot's head. |
| `tools/voice/` | Records the words and sentences |

## Cards from photos

Photos are read by Claude through a Supabase Edge Function, which keeps the API key secret. Setup:

1. Supabase, **Edge Functions**, **Secrets**: add `ANTHROPIC_API_KEY`, and `ALLOWED_EMAILS` with the accounts that may use it, separated by commas. Everyone else is refused.
2. **Edge Functions**, **Deploy a new function**, **Via Editor**: name it `photo-cards`, replace the code with `supabase/functions/photo-cards/index.ts`, and deploy. Do this again after changing the file.

Set a monthly spending limit in the Claude Console. Never put the key into this repository.

## Recordings

After adding or changing sentences, record the new ones:

    cd tools/voice
    npm install
    sh download.sh        # once, about 400 MB
    sh download-zh.sh     # once, about 340 MB
    node generate.mjs

The Chinese voices are computer-generated with [Kokoro 82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache 2.0), the German and Italian ones with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (model: OpenRAIL-M licence). `helper.js` comes from the [Supertonic repository](https://github.com/supertone-inc/supertonic) (MIT licence), with an adjustable thread count.

Next: quests, level test with a shareable page, AI practice.
