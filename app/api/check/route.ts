import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog";

export type CheckStatus = "up" | "slow" | "down";

export interface CheckResult {
  id: string;
  status: CheckStatus;
  statusCode: number | null;
  latencyMs: number;
  checkedAt: string;
  error: string | null;
}

const TIMEOUT_MS = 8_000;

/**
 * Live health check: a real GET against the provider's own public
 * endpoint, timed server-side. Nothing is invented — a failure is
 * reported as down with the reason, never replaced with a guess.
 */
async function checkOne(id: string): Promise<CheckResult> {
  const api = CATALOG.find((a) => a.id === id);
  const checkedAt = new Date().toISOString();
  if (!api) {
    return { id, status: "down", statusCode: null, latencyMs: 0, checkedAt, error: "Unknown API id" };
  }
  const started = Date.now();
  try {
    const res = await fetch(api.healthUrl, {
      headers: {
        Accept: "application/json",
        "User-Agent": "Free-API-Compass/1.0 (hackathon demo; contact via GitHub ajfaysal)",
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: "follow",
    });
    const latencyMs = Date.now() - started;
    if (!res.ok) {
      return { id, status: "down", statusCode: res.status, latencyMs, checkedAt, error: `HTTP ${res.status}` };
    }
    // Drain the body so the connection closes cleanly; ignore parse errors —
    // a 200 with an odd body still means the API answered.
    await res.text().catch(() => "");
    return {
      id,
      status: latencyMs > 3_000 ? "slow" : "up",
      statusCode: res.status,
      latencyMs,
      checkedAt,
      error: null,
    };
  } catch (err) {
    const latencyMs = Date.now() - started;
    const message = err instanceof Error ? err.message : "network error";
    return {
      id,
      status: "down",
      statusCode: null,
      latencyMs,
      checkedAt,
      error: message.includes("timed out") || message.includes("Timeout") ? "Timed out after 8s" : message,
    };
  }
}

export async function POST(req: Request) {
  let body: { ids?: string[] } = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }
  const ids = Array.isArray(body.ids) && body.ids.length > 0 ? body.ids : CATALOG.map((a) => a.id);
  const known = ids.filter((id) => CATALOG.some((a) => a.id === id));
  if (known.length === 0) {
    return NextResponse.json({ error: "No known API ids supplied." }, { status: 400 });
  }
  // Check in small batches so one slow provider does not block the rest.
  const results: CheckResult[] = [];
  for (let i = 0; i < known.length; i += 6) {
    const batch = await Promise.all(known.slice(i, i + 6).map(checkOne));
    results.push(...batch);
  }
  const up = results.filter((r) => r.status === "up").length;
  const slow = results.filter((r) => r.status === "slow").length;
  const down = results.filter((r) => r.status === "down").length;
  return NextResponse.json({ checked: results.length, up, slow, down, results });
}
