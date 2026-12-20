import Link from "next/link";
import { ArrowRight, Car, Cpu, Gauge, Layers, ShieldAlert, Sliders, Sparkles, Wrench } from "lucide-react";
import { FpsTrafficCalculator } from "@/components/FpsTrafficCalculator";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { SITE_CONFIG } from "@/lib/site";

const HOME_FAQS: readonly FaqItem[] = [
  {
    q: "How many AI traffic cars can my CPU handle in BeamNG.drive?",
    a: "As a rule of thumb, BeamNG.drive allocates roughly one physical CPU core per full soft-body vehicle. Reserve two cores for Windows and the render thread, giving (Physical Cores - 2) full AI cars. Turning on Simplified Traffic in Settings -> Gameplay lets you safely spawn 1.5x to 2x as many vehicles, provided your system RAM is not saturated.",
  },
  {
    q: "Why does West Coast USA drop my FPS even on a strong GPU?",
    a: "West Coast USA and Italy are heavily limited by single-core CPU draw calls from dense buildings, shadows, and dynamic mirrors. Lowering Shadow Quality to Partial, turning down Dynamic Reflections update rate, or switching to the Vulkan renderer typically yields far bigger gains than dropping screen resolution.",
  },
  {
    q: "Is 16GB of RAM enough for BeamNG.drive AI traffic?",
    a: "Yes for solo driving and light traffic, but 16GB RAM caps safe AI traffic around 6 to 8 vehicles on large maps like West Coast USA and Italy before Windows pagefile swapping causes severe hitches. Upgrading to 32GB RAM unlocks 12 to 16+ cars comfortably.",
  },
  {
    q: "Should I launch BeamNG.drive with Vulkan or DirectX 11?",
    a: "Use Vulkan if you have a modern 8GB+ VRAM GPU (RTX 30/40/50 or RX 6000/7000/9000) and want smoother CPU-limited frame pacing. Stay on DirectX 11 if you have a 4GB-6GB GPU, run older modded maps that crash on Vulkan, or experience sudden VRAM exhaustion.",
  },
];

const QUICK_HUB = [
  {
    href: "/gear-ratio-calculator",
    title: "Gear Ratio Calculator",
    desc: "Exact mph & km/h redline speeds per gear with Drift, Drag, Rally & Highway presets.",
    icon: Sliders,
  },
  {
    href: "/fps-settings",
    title: "FPS & Graphics Guide",
    desc: "Fix West Coast USA draw-call stutters via Shadows, Dynamic Reflections & Mesh Quality.",
    icon: Gauge,
  },
  {
    href: "/vulkan-vs-dx11",
    title: "Vulkan vs DirectX 11",
    desc: "When Vulkan boosts FPS, VRAM crash prevention, and Safe Mode fallback steps.",
    icon: Cpu,
  },
  {
    href: "/career-mods",
    title: "Career & Graphics Mods",
    desc: "Searchable directory featuring RLS Career Overhaul, Simplified Traffic & CK Skybox.",
    icon: Layers,
  },
  {
    href: "/best-vehicles",
    title: "Best Lore-Friendly Cars",
    desc: "Vanilla-grade JBeam packs: Gavril Vertex NA2, Procyon Centauri, Hirochi CCF & KLJP.",
    icon: Car,
  },
  {
    href: "/ffb-wheel-settings",
    title: "FFB Wheel Settings",
    desc: "Force Feedback tuning for Logitech G29/G923, Thrustmaster T300, Moza R5/R9 & Fanatec.",
    icon: Wrench,
  },
  {
    href: "/crash-cache-fix",
    title: "Crash & Cache Fix",
    desc: "Resolve orange no-texture bugs, Deep Clear Cache, and corrupt user folders.",
    icon: ShieldAlert,
  },
  {
    href: "/updates-041-guide",
    title: "v0.41, v0.40 & v0.39 Updates",
    desc: "North Cascades, Hirochi Starlander, WL-40, Split-Screen FPS tips & v0.39 clouds.",
    icon: Sparkles,
  },
];

const TRAFFIC_REFERENCE_ROWS = [
  { cpu: "4 Physical Cores", ram: "8–16 GB", fullCars: "1–2", simplifiedCars: "3–4", notes: "Keep Dynamic Reflections Off; use DX11 on 4–6GB GPUs." },
  { cpu: "6 Physical Cores", ram: "16 GB", fullCars: "3–4", simplifiedCars: "6–8", notes: "RAM cap hits around 8 cars on West Coast USA." },
  { cpu: "8 Physical Cores", ram: "16 GB", fullCars: "5–6", simplifiedCars: "7–8", notes: "CPU has headroom, but 16GB RAM limits pool size." },
  { cpu: "8 Physical Cores (X3D)", ram: "32 GB", fullCars: "6–7", simplifiedCars: "12–14", notes: "Best 1% low frame pacing on West Coast USA & Italy." },
  { cpu: "12–16 Physical Cores", ram: "32–64 GB", fullCars: "10–14", simplifiedCars: "16–20+", notes: "Use Vulkan renderer to keep draw calls fed smoothly." },
];

export default function HomePage() {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_CONFIG.url}/#tool`,
    name: "BeamNG FPS & Safe AI Traffic Calculator",
    applicationCategory: "GameApplication",
    operatingSystem: "Any (Web Browser)",
    url: `${SITE_CONFIG.url}/`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Calculate safe BeamNG.drive AI traffic vehicle counts, Vulkan vs DirectX 11 renderer choice, and shadow/reflection graphics presets based on CPU cores, RAM, GPU VRAM, and map.",
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(toolSchema).replace(/</g, "\\u003c"),
        }}
      />

      <header className="space-y-3">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: "var(--ap-border)",
            backgroundColor: "var(--ap-surface)",
            color: "var(--ap-cyan)",
          }}
        >
          BeamNG.drive Performance &amp; Tuning Companion · Steam App {SITE_CONFIG.steamAppId}
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          BeamNG FPS Optimizer &amp; Safe AI Traffic Calculator
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Dial in smooth frame rates on West Coast USA and Italy without guessing. Enter your physical CPU cores, RAM,
          and GPU VRAM below to estimate your safe AI traffic range, starting graphics preset, renderer (Vulkan vs
          DirectX 11), and key bottleneck settings.
        </p>
      </header>

      <FpsTrafficCalculator />

      {/* Quick Jump Hub */}
      <section aria-labelledby="quick-hub" className="space-y-3">
        <h2 id="quick-hub" className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          BeamNG Tools &amp; Guides Hub
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_HUB.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border p-4 transition hover:opacity-95"
                style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5" style={{ color: "var(--ap-accent)" }} />
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      style={{ color: "var(--ap-muted)" }}
                    />
                  </div>
                  <h3 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}>
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SSR Plain-HTML Reference Table */}
      <section
        aria-labelledby="traffic-ref-table"
        className="space-y-3 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 id="traffic-ref-table" className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Safe AI Traffic Baseline by Hardware Tier
        </h2>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          BeamNG.drive runs real-time node-beam soft-body physics on CPU threads. Use this quick reference table to size
          your traffic pool before launching freeroam or{" "}
          <Link href="/career-mods" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Career Mode mods
          </Link>
          . For deeper frame-time tuning, check our{" "}
          <Link href="/fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            FPS &amp; Graphics Settings Guide
          </Link>
          .
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">CPU Tier</th>
                <th className="py-2 pr-3 font-semibold">System RAM</th>
                <th className="py-2 pr-3 font-semibold">Full AI Cars</th>
                <th className="py-2 pr-3 font-semibold">Simplified AI</th>
                <th className="py-2 font-semibold">Tuning Note</th>
              </tr>
            </thead>
            <tbody>
              {TRAFFIC_REFERENCE_ROWS.map((row) => (
                <tr key={`${row.cpu}-${row.ram}`} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2.5 pr-3 font-semibold">{row.cpu}</td>
                  <td className="py-2.5 pr-3 font-mono">{row.ram}</td>
                  <td className="py-2.5 pr-3 font-mono" style={{ color: "var(--ap-cyan)" }}>
                    {row.fullCars}
                  </td>
                  <td className="py-2.5 pr-3 font-mono font-semibold" style={{ color: "var(--ap-accent)" }}>
                    {row.simplifiedCars}
                  </td>
                  <td className="py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/" />
      <GuideFaq items={HOME_FAQS} />
    </div>
  );
}
