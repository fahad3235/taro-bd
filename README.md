# Taro BD — কচু

Offline bilingual (English / বাংলা) guide to taro — **kachu/kochu** (*Colocasia esculenta*) — in Bangladesh: the mukhi (cormel) and latiraj/pani (stolon) types, kharif season, calcium-oxalate safety, a field + kitchen planner, a harvest log and a quiz. Zero network requests, zero dependencies, works from `file://`.

**Live:** https://fahad3235.github.io/taro-bd/ · **Repo:** https://github.com/fahad3235/taro-bd
Muse Project Factory Ω run **#738** (2026-12-25, 09:00 Asia/Dhaka slot).

## Problem

Kachu is a lean-season staple and a flood-season income crop in Bangladesh, but practical knowledge — which type is which, when to plant and lift, why raw kachu itches and must never be eaten raw, what yield to expect — is scattered across BARI/BBS/FAO documents. Taro BD puts source-labelled facts, a planner and a personal harvest log into one offline page a farmer or home cook can open on any phone.

## Features

1. **Guide** — 8 source-labelled facts: the seven traditional types, BBS 2024-25 national numbers (134 thousand tonnes on ~25 thousand acres), latiraj (BARI Panikachu-1) flood-season earnings, kharif calendar, named varieties (Bilasi, BARI Mukhikachu-1/2/3), FAO planting practice, oxalate safety, USDA nutrition.
2. **Types & look-alikes** — 7 entries (mukhi, latiraj, pani, man, shak, mura + ol the look-alike) with EN/বাংলা search, group filter and favourites.
3. **Planner** — field: area in decimal → yield band (mukhi mid = BBS national average 13.2 t/ha; loti band spans trial 9.9 to BARI 24 t/ha), latiraj planting pieces at FAO's ≈38,000/ha, optional value at *your* price; kitchen: dish × servings → grams. Validated inputs, outputs labelled estimates.
4. **Quality & Safety** — 6 cards: buying, loti freshness, the itch test, storage, leaf blight, saving chhara seed.
5. **Harvest log** — localStorage log (date/kind/kg/note), future dates rejected, running total.
6. **Quiz** — 8 bilingual questions with explanations and a persisted best score.
7. **Data** — JSON export, strict-validated import, typed-DELETE erase. EN/বাংলা toggle persisted, Bengali digits, 390px mobile layout.

## Stack

Vanilla HTML/CSS/JS, no build step, no dependencies. `js/core.js` holds data + pure logic (UMD: browser global + Node `module.exports` for tests); `js/app.js` is the UI. All state in `localStorage`.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/taro-bd.git
cd taro-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 64 unit tests: data integrity, planner math, validation, quiz, search
node tests/smoke.mjs      # 46 headless-Chromium smoke checks @1280px and @390px (needs a Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

Latest results: **64/64 unit + 46/46 smoke**, 0 page errors, 0 network requests, no horizontal overflow. See `TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages from `main` root. Any static host works; there is no server, database or environment variable.

## Data sources (verified 2026-12-25)

- BBS Yearbook of Agricultural Statistics 2025, Table 2.1.1 (via Agro News Today) — mukhi area/yield/production.
- IJSES 5(5), 2021 — latiraj productivity/profitability at Joypurhat; seven traditional types.
- FAO TECA technology 5750 (rev. Dec 2020) — latiraj practice: spacing, 38,000 pieces/ha, fertiliser.
- Bangladesh Journal of Agricultural Research 2016 (via Agro News Today) — BARI mukhi trials, kharif calendar.
- BARC Fertilizer Recommendation Guide 2024; BAMIS; BSMRAU variety list (via Agro News Today) — named varieties.
- USDA FoodData Central FDC 169308 / 170543 — nutrition; calcium-oxalate safety guidance.

## Limitations

- Planner outputs are estimates anchored to the cited national/trial figures — not a promise for any specific field. No live prices are fetched or shown.
- Variety release years come from the BSMRAU list, not BARI's own list; BARI Mukhikachu-1/3 were not in that list.
- Not medical advice: the oxalate/kidney-stone note is general information only.
- Log/favourites live only in the browser; export JSON to back them up.

## Status

PUBLISHED_AND_VERIFIED — run #738 of the Muse Project Factory. No secrets in code; text files only.
