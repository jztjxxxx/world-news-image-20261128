# The World in One Day — Saturday 28 November 2026

An entry for the [make.fun](https://make.fun/bounty/news-image-20261128) bounty **news-image-20261128**: sum up 28 November 2026's world news in a single 1024×1024 image.

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/jztjxxxx/world-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/jztjxxxx/world-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

## What's in the image

One newspaper-style front page carrying **48 stories from 9 regions**, all happened or first reported on Saturday 28 November 2026:

- 16 illustrated, numbered story cards — Myanmar's air strikes (21 dead at a wedding) lead, followed by the Kunar school blast and Russia's claim of 1,246 drones downed
- a world map whose numbered pins match the pictured stories, plus a Saturday-in-UTC timeline
- 32 numbered one-line briefs, a stat strip, a region-count band, and a DATE CHECK box listing the older stories deliberately left out (wires read up to 04:53 UTC)
- every card carries a certainty tag — OFFICIAL, CONFIRMED, REPORTED or CLAIM — and its sources

Every illustration is an original flat drawing written as inline SVG in `poster.html` — no photographs and no AI-generated imagery.

## How it works

- `poster.html` — the front page: layout, text and all artwork in one file
- `render.mjs` — renders `poster.html` to `entry.png` (1024×1024) with headless Chromium via Playwright
- `entry.png` — the rendered poster the entry submits
- `main.ts` — the entry program: copies `entry.png` to `/output/entry.png`, byte for byte, offline, identical on every run

Run the entry the way the judges do:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
