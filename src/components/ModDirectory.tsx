"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { CURATED_MODS, type CuratedMod } from "@/data/beamng-data";

const CATEGORIES: readonly ("All" | CuratedMod["category"])[] = [
  "All",
  "Career Overhaul",
  "Vehicles",
  "Traffic FPS",
  "Graphics & UI",
];

export function ModDirectory() {
  const [category, setCategory] = useState<"All" | CuratedMod["category"]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURATED_MODS.filter((m) => {
      const catOk = category === "All" || m.category === category;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <section
      aria-label="Interactive BeamNG Mod Directory"
      className="space-y-4 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="rounded-xl border px-3 py-1.5 text-xs font-semibold transition"
                style={{
                  backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                  borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                  color: active ? "#ffffff" : "var(--ap-text)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--ap-muted)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter mods (e.g. RLS, Skybox)..."
            aria-label="Filter BeamNG mods"
            className="w-full rounded-xl border py-2 pl-9 pr-3 text-xs sm:text-sm focus:outline-none"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((mod) => (
          <article
            key={mod.id}
            className="flex flex-col justify-between rounded-xl border p-4"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: "var(--ap-surface)",
                    color: "var(--ap-accent)",
                  }}
                >
                  {mod.category}
                </span>
                <span className="text-[11px] font-medium" style={{ color: "var(--ap-cyan)" }}>
                  FPS Impact: {mod.fpsImpact}
                </span>
              </div>
              <h3 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
                {mod.name}
              </h3>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                {mod.summary}
              </p>
              <p className="text-xs leading-snug" style={{ color: "var(--ap-text)" }}>
                <strong>Note:</strong> {mod.compatibilityNote}
              </p>
            </div>
            <div className="mt-3 pt-2">
              <a
                href={mod.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-2 hover:opacity-80"
                style={{ color: "var(--ap-cyan)" }}
              >
                Find on {mod.sourceLabel}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-6 text-center text-sm" style={{ color: "var(--ap-muted)" }}>
          No mods matched &ldquo;{query}&rdquo;. Try clearing the search box or switching to All categories.
        </p>
      )}
    </section>
  );
}
