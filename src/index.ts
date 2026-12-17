import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { check, newState, statusPage, update, type Site } from "./monitor.ts";

const sites: Site[] = JSON.parse(readFileSync(process.env.SITES_FILE ?? "sites.json", "utf8"));
const interval = Math.max(10, Number(process.env.INTERVAL_SECONDS) || 60) * 1000;
const webhook = process.env.DISCORD_WEBHOOK_URL;
const rows = sites.map(site => ({ ...site, state: newState() }));

async function notify(content: string) {
  console.log(content);
  if (!webhook) return;
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`Discord error: ${res.status}`);
  } catch (e) {
    console.error("Discord unreachable", e);
  }
}

async function run() {
  await Promise.all(rows.map(async row => {
    const { ok, ms } = await check(row.url);
    const event = update(row.state, ok, ms);
    if (event === "down") await notify(`🔴 ${row.name} çöktü / is down`);
    if (event === "up") await notify(`🟢 ${row.name} geri geldi / is back up`);
  }));
  setTimeout(run, interval);
}

createServer((_req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(statusPage(rows));
}).listen(Number(process.env.PORT) || 3000, () => console.log("Uptime Bekçisi çalışıyor"));

run();
