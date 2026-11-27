import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9351;
const url = process.argv[2];
const out = process.argv[3];
const width = Number(process.argv[4] || 1760);

const browser = spawn(CHROME, [
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${process.env.TEMP}\\chrome-qa-new`,
  "--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-gpu",
  `--window-size=${width},1200`, "about:blank",
], { stdio: "ignore" });

let wsUrl = null;
for (let i = 0; i < 80 && !wsUrl; i++) {
  try { wsUrl = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; } catch { await sleep(200); }
}
const sock = new WebSocket(wsUrl);
await new Promise((ok, fail) => { sock.onopen = ok; sock.onerror = fail; });
let nextId = 0;
const pending = new Map();
sock.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const { ok, fail } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? fail(new Error(JSON.stringify(m.error))) : ok(m.result);
  }
};
const raw = (method, params = {}, sessionId) => {
  const id = ++nextId;
  return new Promise((ok, fail) => { pending.set(id, { ok, fail }); sock.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) })); });
};
const { targetId } = await raw("Target.createTarget", { url: "about:blank" });
const { sessionId } = await raw("Target.attachToTarget", { targetId, flatten: true });
await raw("Page.enable", {}, sessionId);
await raw("Page.navigate", { url }, sessionId);
await sleep(1800);
const metrics = await raw("Page.getLayoutMetrics", {}, sessionId);
const h = Math.ceil(metrics.cssContentSize.height);
await raw("Emulation.setDeviceMetricsOverride", { width, height: h, deviceScaleFactor: 1, mobile: false }, sessionId);
await sleep(300);
const shot = await raw("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }, sessionId);
writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log(out, width, h);
sock.close();
browser.kill();
