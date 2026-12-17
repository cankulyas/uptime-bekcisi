export interface Site { name: string; url: string }
export interface State { up: boolean; fails: number; history: number[] }

export const newState = (): State => ({ up: true, fails: 0, history: [] });

export async function check(url: string, timeoutMs = 10_000): Promise<{ ok: boolean; ms: number }> {
  const start = Date.now();
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    await res.body?.cancel();
    return { ok: res.ok, ms: Date.now() - start };
  } catch {
    return { ok: false, ms: Date.now() - start };
  }
}

/** Reports "down" after 2 failures in a row (avoids false alarms), "up" on recovery. */
export function update(s: State, ok: boolean, ms: number): "down" | "up" | null {
  s.history = [...s.history, ms].slice(-100);
  s.fails = ok ? 0 : s.fails + 1;
  if (s.up && s.fails >= 2) { s.up = false; return "down"; }
  if (!s.up && ok) { s.up = true; return "up"; }
  return null;
}

const escape = (t: string) => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

export function statusPage(rows: { name: string; state: State }[]): string {
  const body = rows.map(({ name, state }) => {
    const h = state.history;
    const avg = h.length ? Math.round(h.reduce((a, b) => a + b, 0) / h.length) : 0;
    const status = !h.length ? "⏳" : state.up ? "🟢" : "🔴";
    return `<tr><td>${status}</td><td>${escape(name)}</td><td>${avg} ms</td></tr>`;
  }).join("");
  return `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="30"><title>Durum / Status</title><body style="font-family:sans-serif;max-width:32rem;margin:2rem auto;padding:0 1rem"><h1>Durum / Status</h1><table cellpadding="8">${body}</table></body></html>`;
}
