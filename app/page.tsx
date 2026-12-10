"use client";

import { useEffect, useMemo, useState } from "react";
import { CATALOG, CATEGORIES, type ApiCategory, type FreeApi } from "@/lib/catalog";
import type { CheckResult } from "@/app/api/check/route";

type Status = "unchecked" | "up" | "slow" | "down";

const STATUS_LABEL: Record<Status, string> = {
  unchecked: "Not checked",
  up: "● Live",
  slow: "● Slow",
  down: "● Down",
};

const STATUS_CLASS: Record<Status, string> = {
  unchecked: "bg-zinc-800 text-zinc-400",
  up: "bg-emerald-500/15 text-emerald-300",
  slow: "bg-amber-500/15 text-amber-300",
  down: "bg-red-500/15 text-red-300",
};

function fmtLimit(n: number): string {
  if (n < 0) return "Unlimited / not published";
  return n.toLocaleString() + " / month";
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ApiCategory>("All");
  const [noKeyOnly, setNoKeyOnly] = useState(false);
  const [checks, setChecks] = useState<Record<string, CheckResult>>({});
  const [checking, setChecking] = useState(false);
  const [checkSummary, setCheckSummary] = useState<string | null>(null);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [calcApiId, setCalcApiId] = useState("coingecko");
  const [calcCalls, setCalcCalls] = useState(5000);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fac-shortlist") ?? "[]");
      if (Array.isArray(saved)) setShortlist(saved.filter((id) => CATALOG.some((a) => a.id === id)).slice(0, 4));
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("fac-shortlist", JSON.stringify(shortlist));
  }, [shortlist]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((api) => {
      if (category !== "All" && api.category !== category) return false;
      if (noKeyOnly && api.auth !== "No key") return false;
      if (!q) return true;
      return (
        api.name.toLowerCase().includes(q) ||
        api.tagline.toLowerCase().includes(q) ||
        api.tags.some((t) => t.includes(q))
      );
    });
  }, [query, category, noKeyOnly]);

  const counts = useMemo(() => {
    const vals = Object.values(checks);
    return {
      up: vals.filter((r) => r.status === "up").length,
      slow: vals.filter((r) => r.status === "slow").length,
      down: vals.filter((r) => r.status === "down").length,
    };
  }, [checks]);

  async function checkAll() {
    setChecking(true);
    setCheckSummary(null);
    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: CATALOG.map((a) => a.id) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Check failed");
      const map: Record<string, CheckResult> = {};
      for (const r of data.results as CheckResult[]) map[r.id] = r;
      setChecks(map);
      setCheckSummary(`${data.up} live · ${data.slow} slow · ${data.down} down — checked just now, live`);
    } catch (err) {
      setCheckSummary(err instanceof Error ? err.message : "Check failed — try again.");
    } finally {
      setChecking(false);
    }
  }

  function toggleShortlist(id: string) {
    setShortlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 4 ? prev : [...prev, id],
    );
  }

  const calcApi: FreeApi = CATALOG.find((a) => a.id === calcApiId) ?? CATALOG[0];
  const calcPct =
    calcApi.freeCallsPerMonth < 0 ? null : Math.round((calcCalls / calcApi.freeCallsPerMonth) * 100);
  const calcVerdict =
    calcPct === null
      ? "This API publishes no hard monthly cap — watch the rate limit instead."
      : calcPct <= 100
        ? `Fits the free tier — ${calcPct}% of the free limit. $0.`
        : `Over the free tier by ${calcPct - 100}% — you would need a paid plan, a lower call volume, or a second free API.`;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10">
      <header className="mb-8">
        <p className="text-sm font-semibold tracking-wide text-emerald-400">FREE API COMPASS</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">
          Find free APIs that are actually alive.
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Builders on a $0 budget waste hours reading docs for APIs that need a credit card, or
          that died months ago. This compass lists {CATALOG.length} genuinely free APIs — and
          pings each one live, so you see what works right now, not what a blog post claimed in
          2023.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={checkAll}
            disabled={checking}
            className="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-50"
          >
            {checking ? "Checking all APIs live…" : "Check all APIs live"}
          </button>
          <span className="self-center text-sm text-zinc-400">
            {checkSummary ?? "No live check yet — statuses below are from the catalogue, not a ping."}
          </span>
        </div>
        {Object.keys(checks).length > 0 && (
          <p className="mt-2 text-sm text-zinc-400">
            Last check: {counts.up} live · {counts.slow} slow · {counts.down} down
          </p>
        )}
      </header>

      {/* Search + filters */}
      <section className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search APIs — try “crypto”, “weather”, “jokes”…"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 placeholder:text-zinc-500"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3 py-1.5 text-sm ${
                category === c ? "bg-emerald-500 text-zinc-950 font-semibold" : "bg-zinc-800 text-zinc-300"
              }`}
            >
              {c}
            </button>
          ))}
          <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
            <input type="checkbox" checked={noKeyOnly} onChange={(e) => setNoKeyOnly(e.target.checked)} />
            No key required only
          </label>
        </div>
        <p className="mt-3 text-sm text-zinc-500">
          Showing {filtered.length} of {CATALOG.length} APIs
          {shortlist.length > 0 && ` · Shortlist: ${shortlist.length}/4`}
        </p>
      </section>

      {/* Shortlist compare */}
      {shortlist.length > 0 && (
        <section className="mb-6 rounded-xl border border-emerald-800 bg-zinc-900 p-4">
          <h2 className="text-lg font-semibold">Compare your shortlist</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-zinc-400">
                  <th className="py-2 pr-4">API</th>
                  <th className="py-2 pr-4">Free tier</th>
                  <th className="py-2 pr-4">Auth</th>
                  <th className="py-2 pr-4">Rate limit</th>
                  <th className="py-2 pr-4">Live status</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {shortlist.map((id) => {
                  const api = CATALOG.find((a) => a.id === id)!;
                  const st = (checks[id]?.status ?? "unchecked") as Status;
                  return (
                    <tr key={id} className="border-t border-zinc-800">
                      <td className="py-2 pr-4 font-semibold">{api.name}</td>
                      <td className="py-2 pr-4 text-zinc-300">{api.freeLimit}</td>
                      <td className="py-2 pr-4">{api.auth}</td>
                      <td className="py-2 pr-4 text-zinc-300">{api.rateLimit}</td>
                      <td className="py-2 pr-4">
                        <span className={`rounded-full px-2 py-0.5 text-xs ${STATUS_CLASS[st]}`}>
                          {STATUS_LABEL[st]}
                          {checks[id] ? ` · ${checks[id].latencyMs} ms` : ""}
                        </span>
                      </td>
                      <td className="py-2">
                        <button onClick={() => toggleShortlist(id)} className="text-zinc-400 hover:text-red-300">
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Free-tier calculator */}
      <section className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="text-lg font-semibold">Will it fit your free tier?</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <select
            value={calcApiId}
            onChange={(e) => setCalcApiId(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
          >
            {CATALOG.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
          <label className="text-sm text-zinc-300">
            Calls per month:{" "}
            <input
              type="number"
              min={0}
              value={calcCalls}
              onChange={(e) => setCalcCalls(Math.max(0, Number(e.target.value) || 0))}
              className="w-28 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <span className="text-sm text-zinc-400">Free limit: {fmtLimit(calcApi.freeCallsPerMonth)}</span>
        </div>
        <p className="mt-3 font-semibold text-emerald-300">{calcVerdict}</p>
        <p className="mt-1 text-xs text-zinc-500">
          Limits come from each provider&apos;s public docs (December 2026) — always verify in the docs before
          you build on them.
        </p>
      </section>

      {/* API cards */}
      <section className="grid gap-4 md:grid-cols-2">
        {filtered.map((api) => {
          const st = (checks[api.id]?.status ?? "unchecked") as Status;
          const inShortlist = shortlist.includes(api.id);
          return (
            <article key={api.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{api.name}</h3>
                  <p className="text-xs uppercase tracking-wide text-zinc-500">{api.category}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-1 text-xs ${STATUS_CLASS[st]}`}>
                  {STATUS_LABEL[st]}
                  {checks[api.id] ? ` · ${checks[api.id].latencyMs} ms` : ""}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-300">{api.tagline}</p>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-zinc-500">Free tier</dt>
                  <dd className="text-right text-zinc-200">{api.freeLimit}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-zinc-500">Auth</dt>
                  <dd className="text-right">{api.auth}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-zinc-500">Rate limit</dt>
                  <dd className="text-right text-zinc-200">{api.rateLimit}</dd>
                </div>
                {checks[api.id]?.error && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-500">Check error</dt>
                    <dd className="text-right text-red-300">{checks[api.id].error}</dd>
                  </div>
                )}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={api.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-zinc-800 px-3 py-1.5 text-sm hover:bg-zinc-700"
                >
                  Docs ↗
                </a>
                <button
                  onClick={() => setExpanded(expanded === api.id ? null : api.id)}
                  className="rounded-lg bg-zinc-800 px-3 py-1.5 text-sm hover:bg-zinc-700"
                >
                  {expanded === api.id ? "Hide example" : "Show example"}
                </button>
                <button
                  onClick={() => toggleShortlist(api.id)}
                  disabled={!inShortlist && shortlist.length >= 4}
                  className="rounded-lg bg-emerald-500/15 px-3 py-1.5 text-sm text-emerald-300 hover:bg-emerald-500/25 disabled:opacity-40"
                >
                  {inShortlist ? "✓ In shortlist" : "＋ Compare"}
                </button>
              </div>
              {expanded === api.id && (
                <div className="mt-3 rounded-lg bg-zinc-950 p-3 text-xs">
                  <p className="font-mono text-zinc-300">{api.exampleRequest}</p>
                  <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-zinc-400">
                    {api.exampleResponse}
                  </pre>
                </div>
              )}
            </article>
          );
        })}
      </section>
      {filtered.length === 0 && (
        <p className="mt-8 text-center text-zinc-400">
          Nothing matches that search. Try “crypto”, “weather” or clear the filters.
        </p>
      )}

      <footer className="mt-10 border-t border-zinc-800 pt-6 text-sm text-zinc-500">
        <p>
          Free API Compass — built for the AWS Amplify Your Ideas hackathon, category{" "}
          <strong className="text-zinc-300">#workplace-efficiency</strong>. Health checks are live
          pings from the server; a green badge means the API answered just now, not that it will
          always answer. Free-tier limits are quoted from public docs (December 2026) and can
          change — verify in the docs before you depend on them.
        </p>
        <p className="mt-2">
          Cost to run this app: $0 on the Amplify free tier (see README). No API keys are used or
          stored anywhere in this app.
        </p>
      </footer>
    </main>
  );
}
