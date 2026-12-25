"use strict";
const C = require("../js/core.js");
let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
const near = (a, b, eps) => Math.abs(a - b) <= (eps || 0.01);

/* data integrity */
check("8 facts", C.FACTS.length === 8);
check("facts bilingual + sourced", C.FACTS.every(f => f.en.t && f.en.b && f.bn.t && f.bn.b && f.src));
check("fact ids unique", new Set(C.FACTS.map(f => f.id)).size === 8);
check("7 types", C.TYPES.length === 7);
check("types bilingual", C.TYPES.every(x => x.en.n && x.en.d && x.bn.n && x.bn.d));
check("type groups valid", C.TYPES.every(x => ["corm", "stolon", "leaf", "lookalike"].includes(x.group)));
check("ol is lookalike", C.TYPES.find(x => x.id === "ol").group === "lookalike");
check("6 quality cards bilingual", C.QUALITY.length === 6 && C.QUALITY.every(q => q.en.t && q.bn.t));
check("8 quiz bilingual", C.QUIZ.length === 8 && C.QUIZ.every(q => q.q.en && q.q.bn && q.opts.length === 4 && q.why.en && q.why.bn));
check("quiz answers in range", C.QUIZ.every(q => q.a >= 0 && q.a < 4));
check("4 dishes", C.DISHES.length === 4 && C.DISHES.every(d => d.gramsPerServing > 0));

/* planner math */
const oneHaDecimal = 1 / C.PLAN.decimalToHa;
const mukhi = C.planField(oneHaDecimal, "mukhi", null);
check("1ha mukhi mid 13200kg", near(mukhi.kg.mid, 13200, 1));
check("1ha mukhi band 10000-16000", near(mukhi.kg.low, 10000, 1) && near(mukhi.kg.high, 16000, 1));
check("mukhi has no pieces", mukhi.pieces === undefined);
const loti = C.planField(oneHaDecimal, "loti", 50);
check("1ha loti pieces 38000", loti.pieces === 38000);
check("1ha loti mid 20000kg", near(loti.kg.mid, 20000, 1));
check("loti value mid", near(loti.value.mid, 1000000, 50));
check("33 decimal ha", near(C.planField(33, "mukhi", null).ha, 0.1335, 0.001));
check("band order low<mid<high", mukhi.kg.low < mukhi.kg.mid && mukhi.kg.mid < mukhi.kg.high);
check("no price no value", C.planField(33, "mukhi", null).value === undefined);
check("zero price no value", C.planField(33, "mukhi", 0).value === undefined);

/* planner validation */
check("area 0 rejected", C.planField(0, "mukhi", null).error === "area");
check("area negative rejected", C.planField(-5, "mukhi", null).error === "area");
check("area NaN rejected", C.planField(NaN, "mukhi", null).error === "area");
check("area huge rejected", C.planField(100001, "mukhi", null).error === "area");
check("bad kind rejected", C.planField(33, "potato", null).error === "kind");
check("negative price rejected", C.planField(33, "mukhi", -1).error === "price");
check("huge price rejected", C.planField(33, "mukhi", 100001).error === "price");

/* kitchen */
check("kitchen 4x120=480", C.planKitchen("cormel-curry", 4).grams === 480);
check("kitchen loti 2x100=200", C.planKitchen("loti", 2).grams === 200);
check("kitchen bad dish", C.planKitchen("pizza", 2).error === "dish");
check("kitchen 0 servings", C.planKitchen("loti", 0).error === "servings");
check("kitchen fractional servings", C.planKitchen("loti", 2.5).error === "servings");
check("kitchen 501 servings", C.planKitchen("loti", 501).error === "servings");

/* digits + fmt */
check("bn digits", C.toBnDigits("2026") === "২০২৬");
check("fmt en grouping", C.fmt(13200, "en") === "13,200");
check("fmt bn digits", C.fmt(13200, "bn") === "১৩,২০০");
check("fmt decimals", C.fmt(0.1335, "en", 3) === "0.134");

/* log validation */
const today = "2026-12-25";
check("valid entry", C.validateLogEntry({ date: "2026-12-20", kind: "mukhi", kg: 12.5, note: "x" }, today) === null);
check("future rejected", C.validateLogEntry({ date: "2026-12-26", kind: "mukhi", kg: 1 }, today) === "future");
check("today allowed", C.validateLogEntry({ date: today, kind: "loti", kg: 1 }, today) === null);
check("bad date rejected", C.validateLogEntry({ date: "20-12-2026", kind: "mukhi", kg: 1 }, today) === "date");
check("bad kind rejected", C.validateLogEntry({ date: today, kind: "rice", kg: 1 }, today) === "kind");
check("kg 0 rejected", C.validateLogEntry({ date: today, kind: "mukhi", kg: 0 }, today) === "kg");
check("kg NaN rejected", C.validateLogEntry({ date: today, kind: "mukhi", kg: NaN }, today) === "kg");
check("long note rejected", C.validateLogEntry({ date: today, kind: "mukhi", kg: 1, note: "x".repeat(201) }, today) === "note");
check("null entry rejected", C.validateLogEntry(null, today) === "shape");

/* import validation */
check("valid import", C.validateImport({ app: "taro-bd", log: [{ date: "2026-01-01", kind: "shak", kg: 2 }], favs: ["mukhi"] }) === null);
check("wrong app rejected", C.validateImport({ app: "other", log: [] }) === "shape");
check("log not array rejected", C.validateImport({ app: "taro-bd", log: {} }) === "shape");
check("bad entry in import rejected", C.validateImport({ app: "taro-bd", log: [{ date: "x", kind: "mukhi", kg: 1 }] }) === "date");
check("bad favs rejected", C.validateImport({ app: "taro-bd", log: [], favs: [1] }) === "favs");

/* quiz */
check("quiz all correct", C.quizScore(C.QUIZ.map(q => q.a)).score === 8);
check("quiz none", C.quizScore({}).score === 0);
check("quiz total", C.quizScore({}).total === 8);

/* search */
check("search all", C.searchTypes("", "all").length === 7);
check("search mukhi", C.searchTypes("mukhi", "all").length === 1);
check("search bn name", C.searchTypes("লতিরাজ", "all").length === 1);
check("search tag flood", C.searchTypes("flood", "all")[0].id === "latiraj");
check("group stolon", C.searchTypes("", "stolon").length === 2);
check("group lookalike", C.searchTypes("", "lookalike").length === 1);
check("search no match", C.searchTypes("zzzz", "all").length === 0);
check("search+group combined", C.searchTypes("kachu", "leaf").length === 2);
check("search+group excludes others", C.searchTypes("mukhi", "leaf").length === 0);

console.log(`\n${pass}/${pass + fail} unit tests passed`);
process.exit(fail ? 1 : 0);
