import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/updates-041-guide", {
  title: "BeamNG.drive v0.41, v0.40 & v0.39 Updates Guide (North Cascades & Split-Screen)",
  description:
    "Complete breakdown of BeamNG.drive v0.41 Scandi Flick & Chill (North Cascades, Hirochi Starlander, WL-40, Mobile Car Crusher), v0.40 Split-Screen FPS tuning, and v0.39 volumetric clouds & D3D12 progress.",
});

const VERSION_ROWS = [
  {
    version: "v0.41",
    date: "Dec 15, 2026",
    codename: "Scandi Flick & Chill",
    highlights:
      "Snowy Washington map North Cascades, modular off-roader Hirochi Starlander, 80-ton WL-40 loader with telescoping mast, Mobile Car Crusher.",
    perfFocus:
      "Dense evergreen foliage, snow spray particles, and heavy multi-part machinery raise GPU fill-rate and JBeam CPU physics load.",
    url: "https://store.steampowered.com/news/app/284160/view/739316257306707903",
  },
  {
    version: "v0.40",
    date: "Oct 19, 2026",
    codename: "Split-Screen",
    highlights:
      "Native local Split-Screen multiplayer allowing two players to drive simultaneously on one PC with independent viewports.",
    perfFocus:
      "Dual viewports effectively double scene render draw calls and add a second full soft-body vehicle on the CPU.",
    url: "https://store.steampowered.com/news/app/284160/view/719044892364375400",
  },
  {
    version: "v0.39",
    date: "Jul 29, 2026",
    codename: "Skies, Aero & Career QoL",
    highlights:
      "Volumetric clouds & sky visuals overhaul, Direct3D 12 / advanced rendering progress, slipstreaming aerodynamics, Cherrier Sports Coupe, container twist-lock Career QoL.",
    perfFocus:
      "Volumetric sky lighting adds modest GPU shader load; D3D12 / modern API work continues improving CPU-bound draw-call scaling.",
    url: "https://store.steampowered.com/news/app/284160/view/695394018676179396",
  },
];

const UPDATES_FAQS: readonly FaqItem[] = [
  {
    q: "Why does North Cascades in v0.41 drop FPS compared to desert maps?",
    a: "North Cascades combines dense alpine conifer forests, snow-covered terrain shaders, and dynamic snow spray particles during drifts. Dropping Shadow Quality to Partial, Mesh Quality to Normal, and toning down Dynamic Reflections keeps frame times smooth even in heavy winter foliage.",
  },
  {
    q: "How much extra CPU and GPU power does v0.40 Split-Screen require?",
    a: "Native Split-Screen renders two independent cameras every frame and simulates at least two full-detail player vehicles simultaneously. Expect roughly 35% to 50% lower FPS than solo driving unless you disable Dynamic Reflections, set Shadow Quality to Partial or Lowest, and cut AI traffic by half.",
  },
  {
    q: "Does the 80-ton WL-40 loader or Mobile Car Crusher impact CPU physics?",
    a: "Yes. Heavy industrial machinery like the WL-40 loader (with its telescoping mast) and the Mobile Car Crusher use high-node-count JBeam structures and active hydraulics. Avoid spawning multiple heavy crushers alongside full AI traffic on 6-core CPUs.",
  },
  {
    q: "Should I still use Vulkan after the v0.39 Direct3D 12 and volumetric cloud updates?",
    a: "For most modern 8GB+ VRAM GPUs, Vulkan remains the fastest option for reducing CPU draw-call overhead on dense maps like West Coast USA and North Cascades, while DirectX 11 stays the safest fallback on 4GB–6GB cards or older mods. Check our Vulkan vs DirectX 11 guide for hardware-specific picks.",
  },
];

export default function Updates041GuidePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          BeamNG.drive v0.41, v0.40 &amp; v0.39 Updates Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          A verified late-2026 changelog and performance tuning companion covering{" "}
          <strong>v0.41 Scandi Flick &amp; Chill</strong>, <strong>v0.40 Split-Screen</strong>, and{" "}
          <strong>v0.39</strong>—with direct Steam patch notes citations and practical FPS settings for North Cascades,
          heavy machinery, and two-player local sessions.
        </p>
      </header>

      {/* SSR Version Comparison Table */}
      <section
        className="space-y-4 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Late-2026 BeamNG.drive Version Comparison (v0.39 – v0.41)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Version</th>
                <th className="py-2 pr-3 font-semibold">Release Date</th>
                <th className="py-2 pr-3 font-semibold">Headline Additions</th>
                <th className="py-2 pr-3 font-semibold">Hardware &amp; FPS Impact</th>
                <th className="py-2 font-semibold">Official Source</th>
              </tr>
            </thead>
            <tbody>
              {VERSION_ROWS.map((row) => (
                <tr key={row.version} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2.5 pr-3 font-mono font-semibold" style={{ color: "var(--ap-accent)" }}>
                    {row.version}
                    <div className="font-sans text-[11px] font-normal" style={{ color: "var(--ap-muted)" }}>
                      {row.codename}
                    </div>
                  </td>
                  <td className="py-2.5 pr-3 font-mono whitespace-nowrap" style={{ color: "var(--ap-cyan)" }}>
                    {row.date}
                  </td>
                  <td className="py-2.5 pr-3" style={{ color: "var(--ap-text)" }}>
                    {row.highlights}
                  </td>
                  <td className="py-2.5 pr-3" style={{ color: "var(--ap-muted)" }}>
                    {row.perfFocus}
                  </td>
                  <td className="py-2.5 whitespace-nowrap">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:opacity-80"
                      style={{ color: "var(--ap-cyan)" }}
                    >
                      Steam Notes
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Version 0.41 */}
      <section
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
            Version 0.41 — Scandi Flick &amp; Chill (Dec 15, 2026)
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://store.steampowered.com/news/app/284160/view/739316257306707903"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--ap-cyan)" }}
            >
              Official Steam Announcement &rarr;
            </a>
            <a
              href="https://beamng.com/game/news/patch/beamng-drive-v0-41/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--ap-cyan)" }}
            >
              Official BeamNG Patch Blog &rarr;
            </a>
          </div>
        </div>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Released on December 15, 2026, update 0.41 brings winter driving physics and heavy-duty industrial sandbox
          play to BeamNG.drive. Key additions include the snowy Washington map <strong>North Cascades</strong> (4 km × 4 km WIP,
          rising from a temperate river valley through icy switchbacks and logging camps to Mt Miller&apos;s snowy summit), the
          modular off-roader <strong>Hirochi Starlander</strong> (turbodiesel V8), the 80-ton <strong>WL-40</strong> wheel loader with a
          telescoping mast (plus coil &amp; shipping-container handlers), and the <strong>Mobile Car Crusher Trailer</strong> (Belasco diesel / Randolph suspension).
        </p>
        <div className="overflow-x-auto rounded-xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="px-3 py-2 font-semibold">v0.41 Addition</th>
                <th className="px-3 py-2 font-semibold">Details / Missions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-3 py-2 font-semibold" style={{ color: "var(--ap-text)" }}>North Cascades (4×4 km WIP)</td>
                <td className="px-3 py-2" style={{ color: "var(--ap-muted)" }}>4 winter surface types: hard-packed snow, soft fluffy snow, slush, and black ice.</td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-3 py-2 font-semibold" style={{ color: "var(--ap-text)" }}>6 Official North Cascades Missions</td>
                <td className="px-3 py-2" style={{ color: "var(--ap-muted)" }}>Time trials (<em>Riverbed Sprint</em>, <em>Alpine Hillclimb</em>, <em>Lumberjack Loop</em>), rally stage (<em>SS Sawmill West</em>), and deliveries (<em>Snowbound Delivery</em>, <em>Log On</em>).</td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-3 py-2 font-semibold" style={{ color: "var(--ap-text)" }}>Hirochi Starlander &amp; WL-40</td>
                <td className="px-3 py-2" style={{ color: "var(--ap-muted)" }}>Turbodiesel V8 all-terrain utility vehicle; WL-40 telescoping mast with coil handler &amp; shipping-container handler upfits.</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold" style={{ color: "var(--ap-text)" }}>Mobile Car Crusher Trailer</td>
                <td className="px-3 py-2" style={{ color: "var(--ap-muted)" }}>Belasco diesel-powered ramp crusher on Randolph suspension—load junkers with the WL-40 and flatten them into scrap.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5 rounded-xl border p-4" style={{ borderColor: "var(--ap-border)" }}>
            <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              Snow &amp; Winter Foliage FPS Tips
            </h3>
            <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
              <li>
                Set <strong>Shadow Quality</strong> to <em>Partial</em> to stop dense North Cascades conifer forests
                from saturating single-core CPU draw calls.
              </li>
              <li>
                Keep <strong>Mesh Quality</strong> on <em>Normal</em> and cap <strong>Dynamic Reflections</strong>{" "}
                update rate to 1–2 (256px) so snow particle sprays do not spike GPU frame times.
              </li>
              <li>
                Test the{" "}
                <Link href="/vulkan-vs-dx11" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
                  Vulkan renderer
                </Link>{" "}
                on 8GB+ VRAM GPUs for steadier 1% lows on alpine switchbacks.
              </li>
            </ul>
          </div>
          <div className="space-y-1.5 rounded-xl border p-4" style={{ borderColor: "var(--ap-border)" }}>
            <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              Heavy Machinery Physics Budget
            </h3>
            <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
              <li>
                The <strong>WL-40</strong> 80-ton loader and <strong>Mobile Car Crusher</strong> carry denser JBeam
                node/beam meshes and active hydraulic joints than standard passenger cars.
              </li>
              <li>
                When crushing vehicles or hauling with the WL-40, count each heavy machine as roughly{" "}
                <strong>1.5–2 standard vehicles</strong> in your CPU core budget using our{" "}
                <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
                  FPS &amp; Safe AI Traffic Calculator
                </Link>
                .
              </li>
              <li>
                Switch traffic to <strong>Simplified Vehicles</strong> whenever testing the Hirochi Starlander or
                crusher setups in populated freeroam.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Version 0.40 */}
      <section
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
            Version 0.40 — Native Split-Screen (Oct 19, 2026)
          </h2>
          <a
            href="https://store.steampowered.com/news/app/284160/view/719044892364375400"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium underline underline-offset-2"
            style={{ color: "var(--ap-cyan)" }}
          >
            Official Steam Announcement &rarr;
          </a>
        </div>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Update 0.40 introduced native local <strong>Split-Screen</strong> multiplayer directly in BeamNG.drive. Because
          each player gets a separate live camera frustum and a full soft-body vehicle, Split-Screen roughly doubles
          scene draw-call overhead and adds a second high-priority physics thread on your CPU.
        </p>
        <div className="space-y-2 rounded-xl border p-4" style={{ borderColor: "var(--ap-border)" }}>
          <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Recommended Split-Screen Performance Reductions
          </h3>
          <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            <li>
              <strong>Disable Dynamic Reflections &amp; Detailed Mirrors</strong>: Rendering reflections twice per player
              multiplies GPU and CPU cost rapidly. Turning both off is the fastest way to lock 60 FPS.
            </li>
            <li>
              <strong>Drop Shadow Quality to Partial or Lowest</strong>: Cuts per-viewport shadow draw calls in half on
              West Coast USA, Italy, and North Cascades.
            </li>
            <li>
              <strong>Halve AI Traffic or Turn Traffic Off</strong>: Reserve at least two extra physical cores for the
              second player vehicle and dual-viewport rendering. See full presets in our{" "}
              <Link href="/fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
                FPS Boost &amp; Graphics Settings Guide
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>

      {/* Version 0.39 */}
      <section
        className="space-y-4 rounded-2xl border p-5 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
            Version 0.39 — Volumetric Clouds, D3D12 Progress &amp; Aero (Jul 29, 2026)
          </h2>
          <a
            href="https://store.steampowered.com/news/app/284160/view/695394018676179396"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium underline underline-offset-2"
            style={{ color: "var(--ap-cyan)" }}
          >
            Official Steam Announcement &rarr;
          </a>
        </div>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Update 0.39 laid major visual, aerodynamic, and Career foundations that carry straight into v0.40 and v0.41:
        </p>
        <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          <li>
            <strong>Volumetric Clouds &amp; Sky Overhaul</strong>: Overhauled dynamic atmospheric lighting and 3D cloud
            layers. If you previously ran older skybox mods, check our{" "}
            <Link href="/career-mods" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Career &amp; Graphics Mod Directory
            </Link>{" "}
            and verify mod compatibility after updating.
          </li>
          <li>
            <strong>Direct3D 12 &amp; Advanced Rendering Progress</strong>: Ongoing low-level rendering modernization
            alongside Vulkan to improve multi-threaded draw-call efficiency on modern GPUs.
          </li>
          <li>
            <strong>Slipstreaming Aerodynamics &amp; Cherrier Sports Coupe</strong>: Realistic drafting wakes behind
            lead cars make high-speed highway pulls and track races far more dynamic—especially paired with the new
            Cherrier Sports Coupe.
          </li>
          <li>
            <strong>Container Twist-Lock Career QoL</strong>: Faster, more reliable shipping-container locking for heavy
            cargo deliveries in Career Mode.
          </li>
        </ul>
      </section>

      <GuideContext path="/updates-041-guide" />
      <GuideFaq items={UPDATES_FAQS} />
    </div>
  );
}
