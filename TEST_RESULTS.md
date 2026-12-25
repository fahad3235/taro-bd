# Test results — taro-bd (run #738, 2026-12-25)

Real runs in the factory VM, Node + headless Chromium (Playwright `chromium_headless_shell-1187`) over `file://`.

## Unit — `node tests/run-tests.js`

**64/64 passed.** Covers: data integrity (8 facts / 7 types / 6 quality / 8 quiz / 4 dishes, bilingual, sourced), planner math (1 ha mukhi mid 13,200 kg; loti 38,000 pieces; value), planner validation (area/kind/price), kitchen portions + validation, Bengali digits/formatting, harvest-log validation (future date, kg, note length), strict import validation, quiz scoring, type search/filter.

One test expectation was corrected during the run (search "kachu" in leaf group legitimately matches man + shak kachu = 2, test had asserted 0; code was right, test fixed, suite re-run green).

## Smoke — `node tests/smoke.mjs`

**46/46 passed** (23 checks × 1280px and 390px): title, 7 tabs, 8 fact cards, কচু visible, no horizontal overflow, 7 types, বাংলা search, empty state, favourite persisted, planner mukhi band + loti pieces + invalid-input rejection, kitchen 480 g, log empty state → add/persist → future-date rejection, 8 quiz questions, quiz 8/8 with best score saved, বাংলা toggle + persistence, typed-DELETE erase, **0 page errors, 0 network requests**.

## Not tested

Real-device touch, screen readers, and GitHub Pages behaviour beyond HTTP 200 + content check after publish.
