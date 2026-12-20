import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { ModDirectory } from "@/components/ModDirectory";
import { CURATED_MODS } from "@/data/beamng-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/career-mods", {
  title: "Best BeamNG Career Mode, Traffic FPS & Graphics Mods Directory",
  description:
    "Browse curated, safe BeamNG.drive mods including RLS Career Overhaul, Agent's Simplified Traffic, CK Dynamic Skybox, Zeit's Graphics Settings Utils, and top lore-friendly packs.",
});

const MODS_FAQS: readonly FaqItem[] = [
  {
    q: "Where is the safest place to download BeamNG.drive mods?",
    a: "Always use the built-in in-game Repository (https://www.beamng.com/resources/) or the official BeamNG Forums (https://www.beamng.com/forums/). Avoid third-party 'modland' re-upload sites, which frequently distribute broken mesh-slaps with poor JBeam crash physics or outdated Lua scripts that break Career Mode.",
  },
  {
    q: "What does RLS Career Overhaul add to BeamNG.drive?",
    a: "RLS Career Overhaul massively expands the stock Career Mode on West Coast USA with playable police patrols, deeper delivery and logistics loops, additional dealerships, economy rebalances, and freeroam side activities.",
  },
  {
    q: "Will installing too many mods hurt my BeamNG FPS?",
    a: "Having 50–100+ active mods increases map load times, RAM consumption, and mod-conflict risk—especially if those mods override core UI or traffic Lua files. Keep unused packs disabled in the Mod Manager and check our Crash & Cache Fix guide after major updates.",
  },
];

export default function CareerModsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Curated Career Mode, Traffic &amp; Graphics Mod Directory
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Every mod listed here is vetted by the BeamNG.drive community and sourced strictly from the official BeamNG
          Repository or official Forums. Filter by category below, or jump to our{" "}
          <Link href="/best-vehicles" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Best Lore-Friendly Car Mods
          </Link>{" "}
          deep dive.
        </p>
      </header>

      <ModDirectory />

      {/* SSR Plain-HTML Mod Index Table */}
      <section
        aria-labelledby="mods-ssr-table"
        className="space-y-3 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 id="mods-ssr-table" className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Complete Curated Mod Reference Table
        </h2>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          If a mod update triggers orange &ldquo;NO TEXTURE&rdquo; materials or Career Mode load errors, run our{" "}
          <Link href="/crash-cache-fix" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Deep Clear Cache &amp; Mod Conflict Fix
          </Link>{" "}
          before removing your save. To size your AI traffic pool safely with Simplified Traffic packs, use the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            FPS &amp; Traffic Calculator
          </Link>
          .
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Mod Name</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 pr-3 font-semibold">FPS Impact</th>
                <th className="py-2 font-semibold">Official Source</th>
              </tr>
            </thead>
            <tbody>
              {CURATED_MODS.map((m) => (
                <tr key={m.id} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2.5 pr-3 font-semibold">{m.name}</td>
                  <td className="py-2.5 pr-3" style={{ color: "var(--ap-accent)" }}>
                    {m.category}
                  </td>
                  <td className="py-2.5 pr-3" style={{ color: "var(--ap-muted)" }}>
                    {m.fpsImpact}
                  </td>
                  <td className="py-2.5">
                    <a
                      href={m.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2"
                      style={{ color: "var(--ap-cyan)" }}
                    >
                      {m.sourceLabel}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/career-mods" />
      <GuideFaq items={MODS_FAQS} />
    </div>
  );
}
