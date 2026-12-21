import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/fps-settings", {
  title: "BeamNG FPS Boost & Graphics Settings Guide (West Coast USA Fix)",
  description:
    "Fix low FPS and CPU bottlenecks on West Coast USA and Italy in BeamNG.drive. Complete settings breakdown for Dynamic Reflections, Shadows, Mesh Quality, and Anti-Aliasing.",
});

const SETTINGS_ROWS = [
  {
    setting: "Shadow Quality",
    recommended: "Partial (or Normal)",
    impact: "Very High (CPU & GPU)",
    why: "Full dynamic shadows on West Coast USA and Italy multiply single-core draw calls. Dropping from All to Partial often recovers 15–30% FPS instantly.",
  },
  {
    setting: "Dynamic Reflections",
    recommended: "On (256px, Update Rate 1–2, Distance 150m) or Off",
    impact: "Very High (GPU & CPU)",
    why: "Renders the scene a second time for car paint and mirrors. Lowering Update Rate and Detail gives glossy paint at a fraction of the cost.",
  },
  {
    setting: "Mesh Quality",
    recommended: "Normal",
    impact: "High (CPU Draw Calls)",
    why: "Controls LOD transition distances for trees, buildings, and distant props. Normal cuts pop-in penalties without making your car look blocky.",
  },
  {
    setting: "Texture Quality",
    recommended: "High (8GB+ VRAM) / Normal (4–6GB VRAM)",
    impact: "Low (until VRAM overflows)",
    why: "Virtually free FPS-wise as long as it fits in VRAM, but causes massive stutters if VRAM spills into system RAM.",
  },
  {
    setting: "Shader & Lighting Quality",
    recommended: "Normal–High",
    impact: "Medium (GPU)",
    why: "Keep at least Normal so headlights, brake lights, and wet asphalt look realistic.",
  },
  {
    setting: "Anti-Aliasing",
    recommended: "SMAA (or FXAA on low-end GPUs)",
    impact: "Low–Medium (GPU)",
    why: "SMAA cleans jagged fender lines with minimal blur and modest GPU cost.",
  },
  {
    setting: "Detailed Mirrors",
    recommended: "Off (unless driving cockpit view)",
    impact: "High (CPU & GPU)",
    why: "Cockpit mirrors re-render geometry behind your car every frame. Disable when driving in Chase or Hood camera.",
  },
];

const FPS_FAQS: readonly FaqItem[] = [
  {
    q: "Why does lowering resolution not boost my FPS in BeamNG.drive?",
    a: "When your GPU usage sits below 80% on West Coast USA or with AI traffic spawned, you are CPU-bottlenecked by physics threads or single-core shadow draw calls. Lowering Shadow Quality, Mesh Quality, Detailed Mirrors, and AI car count fixes CPU bottlenecks; lowering resolution only helps when GPU-bound.",
  },
  {
    q: "What is the single biggest FPS booster in BeamNG.drive?",
    a: "Disabling or dialing back Dynamic Reflections (Update Rate 1–2, Texture Resolution 256px) and switching Shadows from All to Partial deliver the largest immediate frame-rate jump across every map.",
  },
  {
    q: "How do I enable Simplified Traffic for higher FPS?",
    a: "Open Options -> Gameplay and check 'Use simplified vehicles for traffic'. Simplified models use streamlined JBeam collision meshes and lower-weight materials, letting your CPU handle 1.5x to 2x more traffic cars smoothly.",
  },
];

export default function FpsSettingsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          BeamNG.drive FPS Boost &amp; Graphics Settings Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          BeamNG.drive stresses hardware differently than standard racing games. Soft-body physics and heavy map draw
          calls mean your best FPS gains come from targeting shadows, dynamic reflections, and traffic settings—not
          blindly setting everything to Lowest.
        </p>
      </header>

      <section
        className="space-y-4 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Optimal Graphics Settings Table (High Visuals, Max FPS)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Setting</th>
                <th className="py-2 pr-3 font-semibold">Recommended Value</th>
                <th className="py-2 pr-3 font-semibold">Impact</th>
                <th className="py-2 font-semibold">Why It Matters</th>
              </tr>
            </thead>
            <tbody>
              {SETTINGS_ROWS.map((r) => (
                <tr key={r.setting} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2.5 pr-3 font-semibold">{r.setting}</td>
                  <td className="py-2.5 pr-3 font-mono" style={{ color: "var(--ap-accent)" }}>
                    {r.recommended}
                  </td>
                  <td className="py-2.5 pr-3 font-medium" style={{ color: "var(--ap-cyan)" }}>
                    {r.impact}
                  </td>
                  <td className="py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {r.why}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        className="grid gap-4 md:grid-cols-2"
        aria-label="West Coast USA and Traffic Optimization"
      >
        <div
          className="space-y-2 rounded-2xl border p-5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Fixing West Coast USA &amp; Italy Stutters
          </h2>
          <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            Downtown Belasco City (West Coast USA) and Italy&apos;s hillside towns pack thousands of static meshes and
            shadow casters into a single view. If your framerate tanks when looking toward the city skyline, drop{" "}
            <strong>Shadow Quality</strong> to Partial, set <strong>Mesh Quality</strong> to Normal, and test the{" "}
            <Link href="/vulkan-vs-dx11" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Vulkan renderer
            </Link>{" "}
            to relieve single-thread CPU draw-call overhead.
          </p>
        </div>

        <div
          className="space-y-2 rounded-2xl border p-5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Pair Graphics Tuning with Safe Traffic Limits
          </h2>
          <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            Even perfectly tuned graphics cannot save a saturated CPU when 12 full-physics AI cars are active on a
            6-core processor. Use our{" "}
            <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              FPS &amp; Safe AI Traffic Calculator
            </Link>{" "}
            to find your estimated safe AI traffic range, and consider installing{" "}
            <Link href="/career-mods" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Zeit&apos;s Graphics Settings Utils
            </Link>{" "}
            for per-map shadow distance control.
          </p>
        </div>
      </section>

      <section
        className="space-y-3 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        aria-label="v0.41 North Cascades and v0.40 Split-Screen Performance Tips"
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          North Cascades (v0.41) &amp; Split-Screen (v0.40) FPS Tips
        </h2>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          On the snowy <strong>North Cascades (v0.41)</strong> map, dense alpine pine foliage and snow spray particles
          increase both draw calls and GPU fill-rate—keep <strong>Shadow Quality</strong> at <em>Partial</em>,{" "}
          <strong>Mesh Quality</strong> at <em>Normal</em>, and cap <strong>Dynamic Reflections</strong> update rate to
          1–2. When playing native <strong>Split-Screen (v0.40)</strong>, dual camera viewports roughly double render
          load: turn off Dynamic Reflections and Detailed Mirrors, drop Shadows to Partial/Lowest, and cut AI traffic by
          at least half. Read the full breakdown in our{" "}
          <Link href="/updates-041-guide" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            v0.41, v0.40 &amp; v0.39 Updates Guide
          </Link>
          .
        </p>
      </section>

      <section
        className="space-y-3 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        aria-labelledby="steam-deck-fix"
      >
        <h2 id="steam-deck-fix" className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Steam Deck Performance &amp; Startup Freeze Fix
        </h2>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Running BeamNG.drive on Steam Deck requires a few specific tweaks to avoid long loading screens, texture
          hitching, and startup freezes:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          <li>
            <strong>Install on the internal SSD (not an SD card):</strong> Heavy map assets and soft-body vehicle files
            stream constantly during map loads and vehicle spawns; moving BeamNG.drive from a microSD card to the
            internal NVMe SSD cuts load times and prevents I/O stalls.
          </li>
          <li>
            <strong>Drop graphics and physics load below Medium:</strong> Use Low or Lowest presets for{" "}
            <strong>Shadow Quality</strong> and <strong>Mesh Quality</strong>, keep <strong>Dynamic Reflections</strong>{" "}
            and <strong>Detailed Mirrors</strong> turned <strong>Off</strong>, and limit or disable AI traffic so the
            Deck&apos;s APU stays within thermal and memory budgets.
          </li>
          <li>
            <strong>Uncap framerate in SteamOS:</strong> Open the Quick Access (<code>...</code>) Performance menu and
            set the SteamOS frame limit to <strong>Off / Uncapped</strong>. Capping FPS at the SteamOS compositor level
            can cause prolonged loading screens or startup freezes in BeamNG.drive.
          </li>
        </ul>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          If the game still hangs on launch after a BeamNG update, clear stale shaders with our{" "}
          <Link href="/crash-cache-fix" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Deep Clear Cache &amp; Crash Fix
          </Link>{" "}
          guide.
        </p>
      </section>

      <GuideContext path="/fps-settings" />
      <GuideFaq items={FPS_FAQS} />
    </div>
  );
}
