/**
 * Server-side client for the NVIDIA NIM chat API (OpenAI-compatible).
 *
 * Used only by /api/chat. Keys come from the same variables the lead
 * enrichment uses (NVIDIA_API_KEY, NVIDIA_API_KEY_2, ...) and are never sent
 * to the browser.
 *
 * Model choice: the enrichment model (nemotron-3-super-120b) is a reasoning
 * model and takes about a minute per call when it "thinks". For chat we
 * switch thinking off with `chat_template_kwargs.enable_thinking = false`,
 * which brings the same model to under a second (measured 5 Oct 2026).
 * A smaller sibling is the fallback.
 */

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

const BASE_URL = (process.env.NVIDIA_BASE_URL?.trim() || "https://integrate.api.nvidia.com/v1").replace(/\/$/, "");
const PRIMARY_MODEL = process.env.NVIDIA_CHAT_MODEL?.trim() || "nvidia/nemotron-3-super-120b-a12b";
const FALLBACK_MODEL = process.env.NVIDIA_CHAT_FALLBACK_MODEL?.trim() || "nvidia/nemotron-3.5-lightning-30b-a3b";

function keys(): string[] {
  const names = ["NVIDIA_API_KEY", "NVIDIA_API_KEY_2", "NVIDIA_API_KEY_3", "NVIDIA_API_KEY_4"];
  return names.map((n) => process.env[n]?.trim()).filter((k): k is string => !!k);
}

export const isLlmConfigured = () => keys().length > 0;

// A key that returned 401/403/429 sits out for a while so the next request
// goes straight to a healthy one.
const benched = new Map<string, number>();
let cursor = 0;

function pickKeys(): string[] {
  const all = keys();
  const now = Date.now();
  const healthy = all.filter((k) => (benched.get(k) ?? 0) < now);
  const pool = healthy.length ? healthy : all;
  const start = cursor++ % Math.max(1, pool.length);
  return [...pool.slice(start), ...pool.slice(0, start)];
}

/** Removes any reasoning the model leaked, and trims the result. */
function clean(text: string): string {
  return text
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^\s*(here'?s a thinking process|thinking process)[\s\S]*?(?=\n\n|$)/i, "")
    .trim();
}

async function call(model: string, apiKey: string, messages: ChatMessage[], timeoutMs: number): Promise<{ ok: true; text: string } | { ok: false; status: number }> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const res = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.2,
        top_p: 0.9,
        max_tokens: 420,
        chat_template_kwargs: { enable_thinking: false },
      }),
      signal: ctl.signal,
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) benched.set(apiKey, Date.now() + 10 * 60_000);
      if (res.status === 429) benched.set(apiKey, Date.now() + 30_000);
      return { ok: false, status: res.status };
    }
    const json = (await res.json()) as { choices?: { message?: { content?: string | null } }[] };
    const text = clean(json.choices?.[0]?.message?.content ?? "");
    return text ? { ok: true, text } : { ok: false, status: 204 };
  } catch {
    return { ok: false, status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

/** Returns the model's reply, or null if every attempt failed (the caller then answers from the FAQ). */
export async function chatComplete(messages: ChatMessage[], timeoutMs = 9000): Promise<string | null> {
  const ordered = pickKeys();
  if (ordered.length === 0) return null;
  const started = Date.now();
  // Attempt 1: primary model on the best key. Attempt 2: fallback model on the next key.
  const attempts: [string, string][] = [[PRIMARY_MODEL, ordered[0]]];
  attempts.push([FALLBACK_MODEL, ordered[1] ?? ordered[0]]);
  for (const [model, key] of attempts) {
    const left = timeoutMs - (Date.now() - started);
    if (left < 1500) break;
    const r = await call(model, key, messages, Math.min(left, 6500));
    if (r.ok) return r.text;
  }
  return null;
}
