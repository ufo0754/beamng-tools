import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { WHEEL_FFB_PRESETS } from "@/data/beamng-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/ffb-wheel-settings", {
  title: "BeamNG Steering Wheel Force Feedback (FFB) Settings Guide",
  description:
    "Best BeamNG.drive Force Feedback (FFB) settings for Logitech G29/G923, Thrustmaster T300, Moza R5/R9, and Fanatec CSL DD. Fix clipping, center deadzone, and wheel oscillation.",
});

const FFB_FAQS: readonly FaqItem[] = [
  {
    q: "Why does my steering wheel shake violently on straight roads in BeamNG.drive?",
    a: "Straight-line oscillation happens when FFB Strength is too high relative to Smoothing or your wheel base's internal damper. Increase in-game Smoothing slightly (e.g., +20 to +40), add 15–20% Mechanical Damper in Moza Pit House or Fanatec Control Panel, and enable 'Reduce strength while parked'.",
  },
  {
    q: "How do I check for Force Feedback clipping in BeamNG.drive?",
    a: "Open UI Apps -> Add App and add the 'FFB Graph' widget to your screen. Drive hard through a fast corner: if the force line hits the top red ceiling and turns flat, your FFB is clipping and losing tire-slip detail. Lower in-game FFB Strength until peaks stay just below the top limit.",
  },
  {
    q: "Should I set 1:1 steering angle in BeamNG.drive?",
    a: "Yes. Set your wheel driver (G HUB, Thrustmaster, Pit House, Fanatec) to 900 or 1080 degrees, then match the exact same number in BeamNG's Controls -> Force Feedback -> Steering Lock Angle and set Steering Lock Type to '1:1 (matches real car)'.",
  },
];

export default function FfbWheelSettingsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          BeamNG.drive Steering Wheel Force Feedback (FFB) Settings
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Because BeamNG.drive computes Force Feedback directly from live suspension geometry and soft-body tire forces
          rather than canned effects, small tweaks to Strength, Smoothing, and Update Rate transform how every car
          feels.
        </p>
      </header>

      <section
        className="space-y-4 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Recommended FFB Baselines by Wheel Base
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Wheel Base</th>
                <th className="py-2 pr-3 font-semibold">Rotation</th>
                <th className="py-2 pr-3 font-semibold">In-Game Strength</th>
                <th className="py-2 pr-3 font-semibold">Smoothing</th>
                <th className="py-2 pr-3 font-semibold">Update Rate</th>
                <th className="py-2 font-semibold">Key Tuning Note</th>
              </tr>
            </thead>
            <tbody>
              {WHEEL_FFB_PRESETS.map((w) => (
                <tr key={w.wheel} className="border-b align-top" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-3 pr-3">
                    <div className="font-semibold">{w.wheel}</div>
                    <div className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
                      {w.driveType}
                    </div>
                  </td>
                  <td className="py-3 pr-3 font-mono">{w.rotationDeg}</td>
                  <td className="py-3 pr-3 font-mono font-semibold" style={{ color: "var(--ap-accent)" }}>
                    {w.strength}
                  </td>
                  <td className="py-3 pr-3 font-mono" style={{ color: "var(--ap-cyan)" }}>
                    {w.smoothing}
                  </td>
                  <td className="py-3 pr-3 font-mono">{w.updateRate}</td>
                  <td className="py-3 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                    {w.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div
          className="space-y-2 rounded-2xl border p-5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            3 Essential In-Game Checks
          </h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            <li>
              <strong>Check Inverted Force:</strong> If the wheel pulls violently away from center when you let go,
              toggle <em>Inverted</em> in Controls → Force Feedback → Steering.
            </li>
            <li>
              <strong>Per-Car FFB Multiplier:</strong> Leave global Strength calibrated for average road cars, then use
              the Vehicle Config → Tuning menu to adjust individual race or drift cars.
            </li>
            <li>
              <strong>Maintain Stable FPS:</strong> Severe frame drops starve the FFB loop. Keep smooth frame pacing
              with our{" "}
              <Link href="/fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
                FPS &amp; Graphics Settings Guide
              </Link>
              .
            </li>
          </ol>
        </div>

        <div
          className="space-y-2 rounded-2xl border p-5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Pair Your Wheel with Balanced Builds
          </h2>
          <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            Testing Force Feedback on drift or rally setups? Calculate clean shift points on our{" "}
            <Link href="/gear-ratio-calculator" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Gear Ratio Speed Calculator
            </Link>{" "}
            and try chassis with standout steering feel like the Hirochi CCF from our{" "}
            <Link href="/best-vehicles" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Best Lore-Friendly Car Mods
            </Link>{" "}
            guide.
          </p>
        </div>
      </section>

      <section
        className="space-y-2.5 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          v0.41 Wheel Presets &amp; Linux / Proton FFB Notes (Dec 2026)
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          <li>
            <strong>New v0.41 Hardware Defaults:</strong> Version 0.41 (&ldquo;Scandi Flick &amp; Chill&rdquo;) added default configurations for the <strong>RevoSim Lite DD</strong> wheel base and updated default PC bindings for <strong>Moza R5 / R5S Pro</strong> bases.
          </li>
          <li>
            <strong>Linux / Proton G29 FFB Loss (Community Reports):</strong> Several r/BeamNG and r/linux_gaming users reported lost or broken Force Feedback on wheels such as the Logitech G29 after updating to v0.41 under Proton. Check Steam Input is disabled, confirm wheel permissions/udev rules, test reverting Proton version, or clear the user controls cache before re-binding.
          </li>
        </ul>
      </section>

      <GuideContext path="/ffb-wheel-settings" />
      <GuideFaq items={FFB_FAQS} />
    </div>
  );
}
