import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/vulkan-vs-dx11", {
  title: "BeamNG Vulkan vs DirectX 11 Guide (FPS, VRAM & Crash Fixes)",
  description:
    "Should you run BeamNG.drive in Vulkan or DirectX 11? Compare FPS gains, GPU VRAM requirements, modded map stability, and how to fix Vulkan crashes.",
});

const COMPARISON_ROWS = [
  {
    factor: "CPU Draw-Call Overhead",
    vulkan: "Much lower — smoother FPS in West Coast USA & Italy",
    dx11: "Higher single-thread bottleneck in dense cities",
  },
  {
    factor: "Minimum Recommended VRAM",
    vulkan: "8GB+ VRAM (RTX 30/40/50, RX 6000/7000/9000)",
    dx11: "4GB–6GB+ VRAM (graceful fallback on older cards)",
  },
  {
    factor: "Modded Map Stability",
    vulkan: "Good on modern mods; occasional crashes on legacy maps",
    dx11: "Highest compatibility across older third-party mods",
  },
  {
    factor: "VR & Multi-Monitor",
    vulkan: "Required for native BeamNG.drive OpenXR VR mode",
    dx11: "Standard flat-screen fallback",
  },
  {
    factor: "Shader Compilation",
    vulkan: "Brief initial warmup stutter after driver or game updates",
    dx11: "Mature cache behavior with minimal first-load hitches",
  },
];

const VULKAN_FAQS: readonly FaqItem[] = [
  {
    q: "How do I launch BeamNG.drive in Vulkan mode?",
    a: "Click Play in Steam, wait for the official BeamNG.drive Launcher window to appear, and select 'Launch (Vulkan)' instead of the default DirectX 11 button. You can switch back to DirectX 11 at any time without affecting your saves.",
  },
  {
    q: "Why does BeamNG.drive crash on Vulkan with a GPU or VRAM error?",
    a: "Vulkan manages GPU memory more strictly than DirectX 11. If you have a 6GB or 8GB card and max out Texture Quality, Dynamic Reflections, and AI traffic on West Coast USA, Vulkan can hit a hard VRAM out-of-memory crash. Lower Texture Quality to Normal, update GPU drivers, or switch back to DirectX 11.",
  },
  {
    q: "Does Vulkan help with AI traffic FPS?",
    a: "Vulkan reduces the CPU time spent submitting graphics draw calls, which frees up a little extra CPU headroom and noticeably improves 1% low frame times on heavy maps—but soft-body physics per vehicle still scales primarily with physical CPU cores.",
  },
];

export default function VulkanVsDx11Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          BeamNG.drive Vulkan vs DirectX 11 Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          BeamNG.drive&apos;s Vulkan API renderer can unlock huge frame-pacing improvements on modern GPUs, especially
          when CPU-limited on West Coast USA—but it isn&apos;t automatically better for every PC. Here is when to use
          each renderer and how to troubleshoot crashes.
        </p>
      </header>

      <section
        className="space-y-4 rounded-2xl border p-4 sm:p-6"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
          Vulkan vs DirectX 11 Head-to-Head
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 pr-3 font-semibold" style={{ color: "var(--ap-accent)" }}>
                  Vulkan Renderer
                </th>
                <th className="py-2 font-semibold" style={{ color: "var(--ap-cyan)" }}>
                  DirectX 11 Renderer
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((r) => (
                <tr key={r.factor} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2.5 pr-3 font-semibold">{r.factor}</td>
                  <td className="py-2.5 pr-3" style={{ color: "var(--ap-text)" }}>
                    {r.vulkan}
                  </td>
                  <td className="py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {r.dx11}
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
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-accent)" }}>
            When to Choose Vulkan
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            <li>You run an RTX 30/40/50 series or Radeon RX 6000/7000/9000 GPU with 8GB+ VRAM.</li>
            <li>You frequently drive on West Coast USA, Italy, or Career Mode and notice CPU-limited dips.</li>
            <li>You are launching BeamNG.drive in VR (OpenXR requires Vulkan).</li>
            <li>You have updated to the latest NVIDIA/AMD graphics drivers.</li>
          </ul>
        </div>

        <div
          className="space-y-2 rounded-2xl border p-5"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-cyan)" }}>
            When to Stick with DirectX 11
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            <li>Your GPU has 4GB–6GB VRAM or you play on an older laptop with hybrid iGPU/dGPU switching.</li>
            <li>You load older third-party maps or heavily modded vehicle packs that trigger Vulkan device-lost errors.</li>
            <li>You use third-party overlays (RivaTuner, ReShade, capture hooks) that conflict with Vulkan layers.</li>
          </ul>
          <p className="pt-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            Still crashing on both APIs? Follow our{" "}
            <Link href="/crash-cache-fix" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Safe Mode &amp; Deep Clear Cache Guide
            </Link>{" "}
            or optimize VRAM load in the{" "}
            <Link href="/fps-settings" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
              Graphics Settings Guide
            </Link>
            .
          </p>
        </div>
      </section>

      <GuideContext path="/vulkan-vs-dx11" />
      <GuideFaq items={VULKAN_FAQS} />
    </div>
  );
}
