"use strict";
(function () {
  const C = window.TaroCore;
  const LS = { lang: "taro-bd-lang", log: "taro-bd-log", favs: "taro-bd-favs", best: "taro-bd-quiz-best" };
  let lang = localStorage.getItem(LS.lang) === "bn" ? "bn" : "en";
  let tab = "guide";
  let typeQuery = "", typeGroup = "all";
  let favs = load(LS.favs, []);
  let log = load(LS.log, []);
  let quizAnswers = {}, quizDone = false;

  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  const T = {
    en: { title: "Taro BD — কচু", sub: "Offline bilingual guide to kachu (taro) in Bangladesh: mukhi & latiraj, seasons, safety, planner, harvest log and quiz.",
      tabs: { guide: "Guide", types: "Types", planner: "Planner", quality: "Quality & Safety", log: "Harvest Log", quiz: "Quiz", data: "Data" },
      source: "Source", search: "Search types… (mukhi, loti, ol…)", all: "All", corm: "Corm types", stolon: "Stolon types", leaf: "Leaf types", lookalike: "Look-alike",
      noTypes: "No type matches. Try “mukhi” or clear the search.", fav: "★ Favourite", unfav: "☆ Favourite",
      fieldTitle: "Field planner (estimate)", area: "Area (decimal)", kind: "Crop", mukhi: "Mukhi kachu (cormels)", loti: "Latiraj (stolon/loti)",
      price: "Your expected price (Tk/kg, optional)", calc: "Estimate", ha: "hectare", yieldBand: "Yield band", kg: "kg", value: "Value at your price", tk: "Tk",
      pieces: "Planting pieces needed (≈38,000/ha, FAO note)",
      planNote: "Estimate only. Mukhi mid = BBS 2024-25 national average 13.2 t/ha; loti band spans trial 9.9 to BARI 24 t/ha. Your soil, water and care decide the real harvest. No live prices are used.",
      kitchenTitle: "Kitchen planner", dish: "Dish", servings: "Servings", need: "You need about", grams: "g",
      kitchenNote: "Guide portions before peeling/trimming. Always cook kachu until completely tender — never eat it raw.",
      errArea: "Enter an area between 0 and 100,000 decimal.", errPrice: "Price must be 0–100,000 Tk/kg.", errServ: "Servings must be a whole number 1–500.",
      logTitle: "Harvest log", date: "Date", logKind: "What", logKg: "Kg harvested", note: "Note (optional)", add: "Add entry",
      kinds: { mukhi: "Mukhi cormels", loti: "Loti", shak: "Shak", other: "Other" },
      emptyLog: "No harvests logged yet. Add your first lifting above.", total: "Total logged", del: "Delete",
      errFuture: "Date cannot be in the future.", errKg: "Kg must be above 0.", errDate: "Pick a valid date.",
      quizTitle: "Kachu quiz", submit: "See my score", again: "Try again", best: "Best score", score: "You scored",
      dataTitle: "Your data", export: "Export JSON", import: "Import JSON", erase: "Erase all my data",
      eraseWarn: "Type DELETE to erase log, favourites and quiz best.", erased: "All local data erased.",
      importOk: "Import complete.", importBad: "That file is not a valid Taro BD export. Nothing was changed.",
      dataNote: "Everything stays in this browser (localStorage). No account, no network, no tracking.",
      foot: "Taro BD · Run #738 · Facts labelled with sources · Planner outputs are estimates · Never eat kachu raw." },
    bn: { title: "কচু BD — Taro", sub: "বাংলাদেশের কচুর অফলাইন দ্বিভাষিক গাইড: মুখী ও লতিরাজ, মৌসুম, নিরাপত্তা, পরিকল্পনা, ফসল তোলার খাতা ও কুইজ।",
      tabs: { guide: "গাইড", types: "ধরন", planner: "পরিকল্পনা", quality: "মান ও নিরাপত্তা", log: "ফসলের খাতা", quiz: "কুইজ", data: "ডেটা" },
      source: "উৎস", search: "ধরন খুঁজুন… (মুখী, লতি, ওল…)", all: "সব", corm: "কন্দের ধরন", stolon: "লতির ধরন", leaf: "পাতার ধরন", lookalike: "দেখতে মিল",
      noTypes: "কোনো ধরন মিলল না। “মুখী” লিখুন বা খোঁজ মুছুন।", fav: "★ পছন্দের", unfav: "☆ পছন্দের",
      fieldTitle: "জমির পরিকল্পনা (আনুমানিক)", area: "জমি (শতাংশ/ডেসিমাল)", kind: "ফসল", mukhi: "মুখী কচু (কন্দ)", loti: "লতিরাজ (লতি)",
      price: "আপনার প্রত্যাশিত দাম (টাকা/কেজি, ঐচ্ছিক)", calc: "হিসাব করুন", ha: "হেক্টর", yieldBand: "ফলনের সীমা", kg: "কেজি", value: "আপনার দামে মূল্য", tk: "টাকা",
      pieces: "বীজ-খণ্ড লাগবে (হেক্টরে ≈৩৮,০০০, FAO নোট)",
      planNote: "শুধু আনুমানিক। মুখীর মাঝের মান = বিবিএস ২০২৪-২৫ জাতীয় গড় ১৩.২ টন/হেক্টর; লতির সীমা পরীক্ষার ৯.৯ থেকে বারির ২৪ টন/হেক্টর। আসল ফলন নির্ভর করে আপনার মাটি, পানি ও যত্নে। কোনো লাইভ দাম ব্যবহার হয় না।",
      kitchenTitle: "রান্নাঘরের পরিকল্পনা", dish: "পদ", servings: "কতজনের জন্য", need: "আপনার লাগবে প্রায়", grams: "গ্রাম",
      kitchenNote: "খোসা ছাড়ানো/ছাঁটাইয়ের আগের নির্দেশক পরিমাণ। কচু সবসময় পুরো নরম হওয়া পর্যন্ত রান্না করুন — কাঁচা খাবেন না।",
      errArea: "০ থেকে ১,০০,০০০ শতাংশের মধ্যে জমি দিন।", errPrice: "দাম ০–১,০০,০০০ টাকা/কেজির মধ্যে হতে হবে।", errServ: "জনসংখ্যা ১–৫০০-এর পূর্ণ সংখ্যা হতে হবে।",
      logTitle: "ফসল তোলার খাতা", date: "তারিখ", logKind: "কী", logKg: "তোলা কেজি", note: "নোট (ঐচ্ছিক)", add: "যোগ করুন",
      kinds: { mukhi: "মুখী কন্দ", loti: "লতি", shak: "শাক", other: "অন্যান্য" },
      emptyLog: "এখনো কোনো ফসল লেখা হয়নি। উপরে প্রথম তোলা যোগ করুন।", total: "মোট লেখা", del: "মুছুন",
      errFuture: "তারিখ ভবিষ্যতের হতে পারবে না।", errKg: "কেজি ০-এর বেশি হতে হবে।", errDate: "সঠিক তারিখ বাছুন।",
      quizTitle: "কচু কুইজ", submit: "আমার স্কোর দেখুন", again: "আবার চেষ্টা", best: "সেরা স্কোর", score: "আপনার স্কোর",
      dataTitle: "আপনার ডেটা", export: "JSON রপ্তানি", import: "JSON আমদানি", erase: "আমার সব ডেটা মুছুন",
      eraseWarn: "খাতা, পছন্দ ও কুইজের সেরা মুছতে DELETE লিখুন।", erased: "সব স্থানীয় ডেটা মোছা হয়েছে।",
      importOk: "আমদানি সম্পন্ন।", importBad: "এই ফাইলটি বৈধ Taro BD রপ্তানি নয়। কিছুই বদলায়নি।",
      dataNote: "সবকিছু এই ব্রাউজারেই থাকে (localStorage)। কোনো অ্যাকাউন্ট, নেটওয়ার্ক বা ট্র্যাকিং নেই।",
      foot: "Taro BD · রান #৭৩৮ · তথ্যে উৎস দেওয়া · পরিকল্পনার হিসাব আনুমানিক · কচু কাঁচা খাবেন না।" }
  };
  const t = () => T[lang];
  const app = document.getElementById("app");

  function render() {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    document.getElementById("title").textContent = t().title;
    document.getElementById("subtitle").textContent = t().sub;
    document.getElementById("langBtn").textContent = lang === "bn" ? "English" : "বাংলা";
    document.getElementById("foot").textContent = t().foot;
    const nav = document.getElementById("tabs");
    nav.innerHTML = Object.keys(t().tabs).map(k =>
      `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}" class="${tab === k ? "on" : ""}">${esc(t().tabs[k])}</button>`).join("");
    nav.querySelectorAll("button").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    ({ guide: vGuide, types: vTypes, planner: vPlanner, quality: vQuality, log: vLog, quiz: vQuiz, data: vData })[tab]();
  }

  function vGuide() {
    app.innerHTML = `<div class="grid">${C.FACTS.map(f => `
      <article class="card"><h3>${f.icon} ${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p>
      <p class="src">${esc(t().source)}: ${esc(f.src)}</p></article>`).join("")}</div>`;
  }

  function vTypes() {
    const groups = ["all", "corm", "stolon", "leaf", "lookalike"];
    const list = C.searchTypes(typeQuery, typeGroup);
    app.innerHTML = `
      <div class="row"><input id="q" type="search" placeholder="${esc(t().search)}" value="${esc(typeQuery)}" aria-label="${esc(t().search)}">
      <select id="g" aria-label="group">${groups.map(g => `<option value="${g}" ${typeGroup === g ? "selected" : ""}>${esc(t()[g])}</option>`).join("")}</select></div>
      ${list.length ? `<div class="grid">${list.map(x => `
        <article class="card"><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p>
        <button type="button" class="fav" data-fav="${x.id}">${favs.includes(x.id) ? esc(t().fav) : esc(t().unfav)}</button></article>`).join("")}</div>`
      : `<p class="empty">${esc(t().noTypes)}</p>`}`;
    const q = document.getElementById("q");
    q.oninput = () => { typeQuery = q.value; const pos = q.selectionStart; vTypes(); const nq = document.getElementById("q"); nq.focus(); nq.setSelectionRange(pos, pos); };
    document.getElementById("g").onchange = e => { typeGroup = e.target.value; vTypes(); };
    app.querySelectorAll("[data-fav]").forEach(b => b.onclick = () => {
      const id = b.dataset.fav;
      favs = favs.includes(id) ? favs.filter(f => f !== id) : favs.concat(id);
      save(LS.favs, favs); vTypes();
    });
  }

  function vPlanner() {
    app.innerHTML = `
      <section class="card wide"><h3>${esc(t().fieldTitle)}</h3>
        <label>${esc(t().area)} <input id="area" type="number" min="0" step="any" value="33"></label>
        <label>${esc(t().kind)} <select id="kind"><option value="mukhi">${esc(t().mukhi)}</option><option value="loti">${esc(t().loti)}</option></select></label>
        <label>${esc(t().price)} <input id="price" type="number" min="0" step="any" placeholder="—"></label>
        <button type="button" id="calc" class="primary">${esc(t().calc)}</button>
        <div id="planOut" aria-live="polite"></div><p class="src">${esc(t().planNote)}</p></section>
      <section class="card wide"><h3>${esc(t().kitchenTitle)}</h3>
        <label>${esc(t().dish)} <select id="dish">${C.DISHES.map(d => `<option value="${d.id}">${esc(d[lang])}</option>`).join("")}</select></label>
        <label>${esc(t().servings)} <input id="serv" type="number" min="1" max="500" value="4"></label>
        <button type="button" id="kcalc" class="primary">${esc(t().calc)}</button>
        <div id="kitOut" aria-live="polite"></div><p class="src">${esc(t().kitchenNote)}</p></section>`;
    document.getElementById("calc").onclick = () => {
      const area = parseFloat(document.getElementById("area").value);
      const priceRaw = document.getElementById("price").value;
      const price = priceRaw === "" ? null : parseFloat(priceRaw);
      const r = C.planField(area, document.getElementById("kind").value, price);
      const out = document.getElementById("planOut");
      if (r.error) { out.innerHTML = `<p class="err">${esc(r.error === "price" ? t().errPrice : t().errArea)}</p>`; return; }
      out.innerHTML = `<p><strong>${C.fmt(r.ha, lang, 3)} ${esc(t().ha)}</strong> · ${esc(t().yieldBand)}:
        ${C.fmt(r.kg.low, lang)}–${C.fmt(r.kg.high, lang)} ${esc(t().kg)} (mid ${C.fmt(r.kg.mid, lang)} ${esc(t().kg)})</p>
        ${r.pieces ? `<p>${esc(t().pieces)}: <strong>${C.fmt(r.pieces, lang)}</strong></p>` : ""}
        ${r.value ? `<p>${esc(t().value)}: ${C.fmt(r.value.low, lang)}–${C.fmt(r.value.high, lang)} ${esc(t().tk)} (mid ${C.fmt(r.value.mid, lang)} ${esc(t().tk)})</p>` : ""}`;
    };
    document.getElementById("kcalc").onclick = () => {
      const r = C.planKitchen(document.getElementById("dish").value, parseInt(document.getElementById("serv").value, 10));
      const out = document.getElementById("kitOut");
      if (r.error) { out.innerHTML = `<p class="err">${esc(t().errServ)}</p>`; return; }
      out.innerHTML = `<p>${esc(t().need)} <strong>${C.fmt(r.grams, lang)} ${esc(t().grams)}</strong> — ${esc(r.dish[lang])} × ${C.fmt(r.servings, lang)}</p>`;
    };
  }

  function vQuality() {
    app.innerHTML = `<div class="grid">${C.QUALITY.map(q => `
      <article class="card"><h3>${esc(q[lang].t)}</h3><p>${esc(q[lang].b)}</p></article>`).join("")}</div>`;
  }

  function vLog() {
    const today = new Date().toISOString().slice(0, 10);
    const total = log.reduce((s, e) => s + e.kg, 0);
    app.innerHTML = `
      <section class="card wide"><h3>${esc(t().logTitle)}</h3>
        <label>${esc(t().date)} <input id="ld" type="date" value="${today}" max="${today}"></label>
        <label>${esc(t().logKind)} <select id="lk">${Object.keys(t().kinds).map(k => `<option value="${k}">${esc(t().kinds[k])}</option>`).join("")}</select></label>
        <label>${esc(t().logKg)} <input id="lkg" type="number" min="0" step="any"></label>
        <label>${esc(t().note)} <input id="ln" type="text" maxlength="200"></label>
        <button type="button" id="ladd" class="primary">${esc(t().add)}</button>
        <div id="lerr" aria-live="polite"></div></section>
      ${log.length ? `<p><strong>${esc(t().total)}: ${C.fmt(total, lang, 1)} ${esc(t().kg)}</strong></p>
        <ul class="loglist">${log.map((e, i) => `<li><span>${esc(lang === "bn" ? C.toBnDigits(e.date) : e.date)} · ${esc(t().kinds[e.kind] || e.kind)} · ${C.fmt(e.kg, lang, 1)} ${esc(t().kg)}${e.note ? " · " + esc(e.note) : ""}</span>
        <button type="button" data-del="${i}">${esc(t().del)}</button></li>`).join("")}</ul>`
      : `<p class="empty">${esc(t().emptyLog)}</p>`}`;
    document.getElementById("ladd").onclick = () => {
      const e = { date: document.getElementById("ld").value, kind: document.getElementById("lk").value,
                  kg: parseFloat(document.getElementById("lkg").value), note: document.getElementById("ln").value.trim() };
      const err = C.validateLogEntry(e, today);
      if (err) {
        document.getElementById("lerr").innerHTML = `<p class="err">${esc(err === "future" ? t().errFuture : err === "kg" ? t().errKg : t().errDate)}</p>`;
        return;
      }
      log = [e].concat(log); save(LS.log, log); vLog();
    };
    app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      log.splice(+b.dataset.del, 1); save(LS.log, log); vLog();
    });
  }

  function vQuiz() {
    const best = load(LS.best, null);
    app.innerHTML = `<section class="card wide"><h3>${esc(t().quizTitle)}</h3>
      ${best != null ? `<p class="src">${esc(t().best)}: ${C.fmt(best, lang)}/${C.fmt(C.QUIZ.length, lang)}</p>` : ""}
      ${C.QUIZ.map((q, i) => `<fieldset><legend>${C.fmt(i + 1, lang)}. ${esc(q.q[lang])}</legend>
        ${q.opts.map((o, j) => `<label class="opt"><input type="radio" name="q${i}" value="${j}" ${quizAnswers[i] === j ? "checked" : ""} ${quizDone ? "disabled" : ""}> ${esc(o[lang])}</label>`).join("")}
        ${quizDone ? `<p class="${quizAnswers[i] === q.a ? "ok" : "err"}">${esc(q.why[lang])}</p>` : ""}</fieldset>`).join("")}
      ${quizDone ? `<p><strong>${esc(t().score)} ${C.fmt(C.quizScore(quizAnswers).score, lang)}/${C.fmt(C.QUIZ.length, lang)}</strong></p>
        <button type="button" id="qagain" class="primary">${esc(t().again)}</button>`
      : `<button type="button" id="qsub" class="primary">${esc(t().submit)}</button>`}</section>`;
    app.querySelectorAll("input[type=radio]").forEach(r => r.onchange = () => { quizAnswers[+r.name.slice(1)] = +r.value; });
    const sub = document.getElementById("qsub");
    if (sub) sub.onclick = () => {
      quizDone = true;
      const s = C.quizScore(quizAnswers).score;
      if (best == null || s > best) save(LS.best, s);
      vQuiz();
    };
    const ag = document.getElementById("qagain");
    if (ag) ag.onclick = () => { quizAnswers = {}; quizDone = false; vQuiz(); };
  }

  function vData() {
    app.innerHTML = `<section class="card wide"><h3>${esc(t().dataTitle)}</h3><p>${esc(t().dataNote)}</p>
      <div class="row"><button type="button" id="exp" class="primary">${esc(t().export)}</button>
      <label class="filebtn">${esc(t().import)} <input id="imp" type="file" accept="application/json" hidden></label></div>
      <label>${esc(t().eraseWarn)} <input id="eraseTxt" type="text" autocomplete="off"></label>
      <button type="button" id="erase" class="danger">${esc(t().erase)}</button>
      <div id="dmsg" aria-live="polite"></div></section>`;
    document.getElementById("exp").onclick = () => {
      const blob = new Blob([JSON.stringify({ app: "taro-bd", version: 1, log, favs, best: load(LS.best, null) }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "taro-bd-export.json"; a.click();
      URL.revokeObjectURL(a.href);
    };
    document.getElementById("imp").onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(txt => {
        let obj; try { obj = JSON.parse(txt); } catch (err) { obj = null; }
        const msg = document.getElementById("dmsg");
        if (!obj || C.validateImport(obj)) { msg.innerHTML = `<p class="err">${esc(t().importBad)}</p>`; return; }
        log = obj.log; favs = obj.favs || [];
        save(LS.log, log); save(LS.favs, favs);
        if (Number.isInteger(obj.best)) save(LS.best, obj.best);
        msg.innerHTML = `<p class="ok">${esc(t().importOk)}</p>`;
      });
    };
    document.getElementById("erase").onclick = () => {
      if (document.getElementById("eraseTxt").value !== "DELETE") return;
      log = []; favs = []; quizAnswers = {}; quizDone = false;
      [LS.log, LS.favs, LS.best].forEach(k => localStorage.removeItem(k));
      document.getElementById("dmsg").innerHTML = `<p class="ok">${esc(t().erased)}</p>`;
      document.getElementById("eraseTxt").value = "";
    };
  }

  document.getElementById("langBtn").onclick = () => {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem(LS.lang, lang);
    render();
  };
  render();
})();
