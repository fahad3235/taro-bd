import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find(d => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html");
let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };

for (const width of [1280, 390]) {
  const port = 9910 + (width % 20);
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets;
    for (let i = 0; i < 50; i++) {
      try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; }
      catch { await new Promise(r => setTimeout(r, 200)); }
    }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url);
    };
    const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url });
    await new Promise(r => setTimeout(r, 700));
    const ev = async expr => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`);
    await new Promise(r => setTimeout(r, 500));

    check(`${width} title`, await ev(`document.title.includes("Taro BD")`));
    check(`${width} 7 tabs`, await ev(`document.querySelectorAll("#tabs button").length===7`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#app .card").length===8`));
    check(`${width} kochu visible`, await ev(`document.body.textContent.includes("কচু")`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));

    await ev(`document.querySelector('[data-tab="types"]').click()`);
    check(`${width} 7 types`, await ev(`document.querySelectorAll("#app .card").length===7`));
    await ev(`const i=document.getElementById("q");i.value="লতিরাজ";i.dispatchEvent(new Event("input"))`);
    check(`${width} bn search`, await ev(`document.querySelectorAll("#app .card").length===1`));
    await ev(`const i2=document.getElementById("q");i2.value="zzzz";i2.dispatchEvent(new Event("input"))`);
    check(`${width} empty state`, await ev(`!!document.querySelector("#app .empty")`));
    await ev(`const i3=document.getElementById("q");i3.value="";i3.dispatchEvent(new Event("input"));document.querySelector('[data-fav="mukhi"]').click()`);
    check(`${width} favourite persisted`, await ev(`JSON.parse(localStorage.getItem("taro-bd-favs")).includes("mukhi")`));

    await ev(`document.querySelector('[data-tab="planner"]').click();document.getElementById("calc").click()`);
    check(`${width} planner mukhi band`, await ev(`document.getElementById("planOut").textContent.includes("1,335")&&document.getElementById("planOut").textContent.includes("2,137")`));
    await ev(`document.getElementById("kind").value="loti";document.getElementById("calc").click()`);
    check(`${width} planner loti pieces`, await ev(`document.getElementById("planOut").textContent.includes("5,075")`));
    await ev(`document.getElementById("area").value="-5";document.getElementById("calc").click()`);
    check(`${width} planner invalid rejected`, await ev(`!!document.querySelector("#planOut .err")`));
    await ev(`document.getElementById("kcalc").click()`);
    check(`${width} kitchen 480g`, await ev(`document.getElementById("kitOut").textContent.includes("480")`));

    await ev(`document.querySelector('[data-tab="log"]').click()`);
    check(`${width} log empty state`, await ev(`!!document.querySelector("#app .empty")`));
    await ev(`document.getElementById("lkg").value="12.5";document.getElementById("ladd").click()`);
    check(`${width} log added+persisted`, await ev(`JSON.parse(localStorage.getItem("taro-bd-log")).length===1&&document.body.textContent.includes("12.5")`));
    await ev(`document.getElementById("ld").value="2999-01-01";document.getElementById("lkg").value="1";document.getElementById("ladd").click()`);
    check(`${width} future log rejected`, await ev(`!!document.querySelector("#lerr .err")&&JSON.parse(localStorage.getItem("taro-bd-log")).length===1`));

    await ev(`document.querySelector('[data-tab="quiz"]').click()`);
    check(`${width} 8 quiz questions`, await ev(`document.querySelectorAll("fieldset").length===8`));
    await ev(`[0,1,1,1,1,1,1,1].forEach((a,i)=>{document.querySelector('input[name="q'+i+'"][value="'+a+'"]').click()});document.getElementById("qsub").click()`);
    check(`${width} quiz 8/8 + best saved`, await ev(`document.body.textContent.includes("8/8")&&localStorage.getItem("taro-bd-quiz-best")==="8"`));

    await ev(`document.getElementById("langBtn").click()`);
    check(`${width} bangla toggle`, await ev(`document.documentElement.lang==="bn"&&document.body.textContent.includes("কুইজ")`));
    check(`${width} lang persisted`, await ev(`localStorage.getItem("taro-bd-lang")==="bn"`));

    await ev(`document.querySelector('[data-tab="data"]').click();document.getElementById("eraseTxt").value="DELETE";document.getElementById("erase").click()`);
    check(`${width} erase clears data`, await ev(`localStorage.getItem("taro-bd-log")===null&&localStorage.getItem("taro-bd-favs")===null`));

    check(`${width} 0 page errors`, errors.length === 0);
    check(`${width} 0 network requests`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} smoke tests passed`);
process.exit(fail ? 1 : 0);
