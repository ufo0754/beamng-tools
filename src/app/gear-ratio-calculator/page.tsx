import Link from "next/link";
import { GearRatioCalculator } from "@/components/GearRatioCalculator";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { GEAR_PRESETS } from "@/data/beamng-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/gear-ratio-calculator", {
  title: "BeamNG Gear Ratio & Transmission Speed Calculator",
  description:
    "Calculate exact BeamNG.drive top speed per gear in mph and km/h from tire diameter, final drive, 1st-6th gear ratios, and redline RPM with Drift, Drag, Rally, and Highway presets.",
});

const GEAR_FAQS: readonly FaqItem[] = [
  {
    q: "What formula does BeamNG.drive use for theoretical speed per gear?",
    a: "Wheel speed at a given RPM follows exact rotational physics: Speed (km/h) = (RPM * Tire Circumference in meters * 60) / (Gear Ratio * Final Drive * 1000). Multiply km/h by 0.621371 to get mph. Real-world in-game top speed may be slightly lower if aerodynamic drag or tire growth limits the engine before redline.",
  },
  {
    q: "Should I change Final Drive or individual gear ratios first?",
    a: "Start by adjusting Final Drive until your top gear hits your target speed on the longest straight (for example, the West Coast highway or drag strip). Once top gear is dialed in, adjust 1st through 5th so upshifts keep your engine inside its peak torque and turbo spool band.",
  },
  {
    q: "How do I find my tire diameter in BeamNG.drive?",
    a: "Check your wheel and tire size in the Vehicle Config -> Parts menu (e.g., 245/40R18 is roughly 25.7 inches tall). Drag slicks typically run 26 to 29 inches, while compact street tires sit around 23.5 to 25.5 inches.",
  },
];

export default function GearRatioCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          BeamNG Transmission &amp; Gear Ratio Speed Calculator
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Dial in your Vehicle Config → Tuning ratios before hitting the strip or touge. Adjust tire diameter, final
          drive, redline RPM, and 1st–6th gear ratios to see exact redline speeds and upshift RPM drops.
        </p>
      </header>

      <GearRatioCalculator />

      {/* Formula & Tuning Tips */}
      <section
        className="space-y-4 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Exact Gear Ratio Physics Formula
        </h2>
        <div
          className="overflow-x-auto rounded-xl border p-4 font-mono text-xs sm:text-sm"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-cyan)" }}
        >
          <div>Speed (km/h) = (RPM × Tire_Circumference_m × 60) / (Gear_Ratio × Final_Drive × 1000)</div>
          <div className="mt-1" style={{ color: "var(--ap-accent)" }}>
            Speed (mph) = Speed_kmh × 0.621371
          </div>
        </div>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Every preset below uses unrounded floating-point calculations for redline velocity and only rounds values for
          clean display. Pair your custom drivetrain with well-calibrated{" "}
          <Link href="/ffb-wheel-settings" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            steering wheel FFB settings
          </Link>{" "}
          or test it on community favorites from our{" "}
          <Link href="/best-vehicles" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            best lore-friendly car mods
          </Link>{" "}
          list.
        </p>

        {/* SSR Reference Table of Presets */}
        <div className="overflow-x-auto pt-2">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Preset</th>
                <th className="py-2 pr-3 font-semibold">Tire Dia.</th>
                <th className="py-2 pr-3 font-semibold">Final Drive</th>
                <th className="py-2 pr-3 font-semibold">Redline</th>
                <th className="py-2 font-semibold">Best Use Case</th>
              </tr>
            </thead>
            <tbody>
              {GEAR_PRESETS.map((p) => (
                <tr key={p.id} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2.5 pr-3 font-semibold">{p.name}</td>
                  <td className="py-2.5 pr-3 font-mono">{p.tireDiameterIn.toFixed(1)}&quot;</td>
                  <td className="py-2.5 pr-3 font-mono" style={{ color: "var(--ap-cyan)" }}>
                    {p.finalDrive.toFixed(2)}:1
                  </td>
                  <td className="py-2.5 pr-3 font-mono" style={{ color: "var(--ap-accent)" }}>
                    {p.redlineRpm.toLocaleString()} RPM
                  </td>
                  <td className="py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {p.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/gear-ratio-calculator" />
      <GuideFaq items={GEAR_FAQS} />
    </div>
  );
}
