import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", {
  title: "Terms of Use",
  description: "Terms of use and disclaimer for BeamNG Tools.",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
        Terms of Use
      </h1>
      <div
        className="space-y-4 rounded-2xl border p-5 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <p>
          By accessing {SITE_CONFIG.name}, you agree to use the calculators, mod listings, and troubleshooting guides
          for personal, informational purposes.
        </p>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          No Warranty
        </h2>
        <p>
          All FPS recommendations, safe AI traffic estimates, gear ratio calculations, FFB wheel baselines, and cache
          troubleshooting steps are provided &ldquo;as is&rdquo; without warranty. Hardware performance varies across
          driver versions, operating systems, and game updates. Always back up your BeamNG.drive user folder and Career
          Mode saves before modifying files or installing third-party mods.
        </p>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Unofficial Fan Project
        </h2>
        <p>
          Unofficial fan-made companion tool &amp; database for BeamNG.drive. Not affiliated with or endorsed by BeamNG
          GmbH.
        </p>
      </div>
    </div>
  );
}
