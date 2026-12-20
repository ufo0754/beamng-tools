import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/best-vehicles", {
  title: "Best Lore-Friendly & Vanilla-Quality BeamNG.drive Car Mods",
  description:
    "Discover the highest-quality lore-friendly BeamNG.drive vehicle mods with authentic JBeam crash physics: Gavril Vertex NA2, Procyon Centauri, Hirochi CCF, and KLJP Expansion Pack.",
});

const VEHICLE_SPOTLIGHTS = [
  {
    name: "Gavril Vertex NA2",
    brand: "Gavril (Compact Sedan / Performance Pack)",
    whyItStandsOut:
      "Widely regarded as one of the most complete free vehicle mods on the official BeamNG Repository. Includes dozens of realistic trims—from economy commuters and rally builds to drag and track variants—backed by scratch-made JBeam deformation.",
    tuningTip:
      "Dial in the sport and turbo trims using our Gear Ratio Calculator to avoid spinning 1st and 2nd gear on street tires.",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    name: "Procyon Centauri",
    brand: "Procyon (Flagship Luxury Off-Road SUV)",
    whyItStandsOut:
      "Delivers developer-tier interior craftsmanship with interactive digital cluster readouts, selectable terrain traction modes, active height-adjustable air suspension, and realistic body-on-frame crash physics.",
    tuningTip:
      "Because of its high-resolution cabin materials and active Lua systems, keep AI spawns of the Centauri to 1–2 cars if you run an 8GB VRAM GPU.",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    name: "Hirochi CCF",
    brand: "Hirochi (Modern Lightweight Sports Roadster)",
    whyItStandsOut:
      "A benchmark modern roadster featuring a working touchscreen infotainment system, animated folding roof mechanics, safety assist sensors, and razor-sharp chassis balance ideal for steering wheel setups.",
    tuningTip:
      "Pairs extraordinarily well with Direct Drive or belt-driven wheels—check our FFB Wheel Settings guide for optimal smoothing values.",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    name: "KLJP (Kueso & LJ's Expansion Pack)",
    brand: "Ibishu / Hirochi / Vanilla Chassis Expansion",
    whyItStandsOut:
      "Expands BeamNG.drive's official 1980s–2000s roster with authentic JDM trims, wagon bodies, facelift fascias, and period-accurate engine swaps that blend seamlessly into Career Mode dealerships and AI traffic.",
    tuningTip:
      "Make sure the companion KLJP Core dependency from the official Repository is also enabled so all shared textures and wheels load cleanly.",
    sourceUrl: "https://www.beamng.com/resources/",
  },
];

const VEHICLE_FAQS: readonly FaqItem[] = [
  {
    q: "What makes a BeamNG.drive car mod 'lore-friendly'?",
    a: "Lore-friendly mods use BeamNG.drive's fictional in-universe brands (Gavril, Ibishu, Hirochi, Bruckell, ETK, Procyon) and match the game's vanilla art style, PBR materials, and realistic JBeam crash physics rather than porting unoptimized third-party real-brand meshes.",
  },
  {
    q: "Why should I avoid third-party 'mesh-slap' real car mods?",
    a: "Many unofficial real-brand car mods simply paste a visual 3D body onto a vanilla car's JBeam skeleton. This causes spiky, unrealistic crash deformation, broken suspension geometry, missing PBR textures after updates, and occasionally severe FPS drops.",
  },
  {
    q: "Can I use lore-friendly car mods in Career Mode?",
    a: "Yes. High-quality Repository packs like Gavril Vertex NA2, Hirochi CCF, and KLJP integrate cleanly into Career Mode vehicle markets—especially when paired with RLS Career Overhaul.",
  },
];

export default function BestVehiclesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Best Lore-Friendly &amp; Vanilla-Quality BeamNG Car Mods
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Skip broken mesh-slaps. These community-favorite vehicle packs feature scratch-built JBeam crash physics,
          clean PBR interiors, and direct availability on the official BeamNG Repository. See our full{" "}
          <Link href="/career-mods" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Career &amp; Graphics Mod Directory
          </Link>{" "}
          for economy and skybox companions.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2" aria-label="Featured Lore-Friendly Vehicle Packs">
        {VEHICLE_SPOTLIGHTS.map((v) => (
          <article
            key={v.name}
            className="flex flex-col justify-between space-y-3 rounded-2xl border p-5"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ap-accent)" }}>
                {v.brand}
              </div>
              <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
                {v.name}
              </h2>
              <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
                {v.whyItStandsOut}
              </p>
              <p
                className="rounded-xl border p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  borderColor: "var(--ap-border)",
                  color: "var(--ap-text)",
                }}
              >
                <strong>Setup Tip:</strong> {v.tuningTip}
              </p>
            </div>
            <div>
              <a
                href={v.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-2 hover:opacity-80"
                style={{ color: "var(--ap-cyan)" }}
              >
                Search on Official BeamNG Repository
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </section>

      <section
        className="space-y-2 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Tune Your New Garage
        </h2>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Once you install your favorite vehicles, calculate custom transmission ratios on our{" "}
          <Link href="/gear-ratio-calculator" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Gear Ratio Speed Calculator
          </Link>{" "}
          and dial in authentic road feel with our{" "}
          <Link href="/ffb-wheel-settings" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Steering Wheel FFB Guide
          </Link>
          .
        </p>
      </section>

      <GuideContext path="/best-vehicles" />
      <GuideFaq items={VEHICLE_FAQS} />
    </div>
  );
}
