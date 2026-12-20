import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/contact", {
  title: "Contact BeamNG Tools",
  description: "Report data corrections, suggest BeamNG.drive mods or wheel FFB presets, or get in touch with BeamNG Tools.",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
        Contact {SITE_CONFIG.name}
      </h1>
      <div
        className="space-y-4 rounded-2xl border p-5 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <p>
          Found a bug in our gear ratio math, noticed a change in a new BeamNG.drive update, or want to recommend a
          verified lore-friendly mod from the official Repository?
        </p>
        <p style={{ color: "var(--ap-text)" }}>
          Email us directly at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            {SITE_CONFIG.email}
          </a>
        </p>
        <p className="text-xs">
          Please note that {SITE_CONFIG.name} is an independent community companion site and cannot provide official
          BeamNG GmbH technical support or Steam account assistance. For official game support, visit{" "}
          <a
            href="https://documentation.beamng.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-cyan)" }}
          >
            documentation.beamng.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
