import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: "About BeamNG Tools",
  description:
    "About BeamNG Tools — an unofficial fan-made FPS optimizer, safe AI traffic calculator, gear ratio tool, and mod directory for BeamNG.drive.",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
        About {SITE_CONFIG.name}
      </h1>
      <div
        className="space-y-4 rounded-2xl border p-5 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <p style={{ color: "var(--ap-text)" }}>
          <strong>Disclaimer:</strong> Unofficial fan-made companion tool &amp; database for BeamNG.drive. Not
          affiliated with or endorsed by BeamNG GmbH.
        </p>
        <p>
          {SITE_CONFIG.name} was built to give BeamNG.drive players fast, practical engineering tools without digging
          through dozens of outdated forum threads. Whether you are sizing your safe AI traffic limit for West Coast
          USA, tuning transmission gear ratios for a drag or drift build, comparing Vulkan vs DirectX 11, or
          troubleshooting a broken mod after a patch, every guide is cross-checked against official BeamNG
          documentation and 2026 community consensus.
        </p>
        <p>
          All game trademarks, logos, and assets belong to BeamNG GmbH. We only link to official sources including{" "}
          <a
            href="https://store.steampowered.com/app/284160/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-cyan)" }}
          >
            Steam
          </a>
          , the{" "}
          <a
            href="https://www.beamng.com/resources/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-cyan)" }}
          >
            Official BeamNG Mod Repository
          </a>
          , and{" "}
          <a
            href="https://documentation.beamng.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-cyan)" }}
          >
            BeamNG Documentation
          </a>
          .
        </p>
        <p>
          Spot an outdated spec or want to suggest a tuning preset? Reach out via our{" "}
          <Link href="/contact" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
