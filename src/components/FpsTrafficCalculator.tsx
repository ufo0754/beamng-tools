"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Cpu, Gauge, Layers, Monitor, Zap } from "lucide-react";
import { CPU_OPTIONS, GPU_VRAM_OPTIONS, MAP_PROFILES, RAM_OPTIONS, type RamOption } from "@/data/beamng-data";

export function FpsTrafficCalculator() {
  const [cpuId, setCpuId] = useState<string>("6c");
  const [ramGb, setRamGb] = useState<RamOption>(16);
  const [gpuId, setGpuId] = useState<string>("8gb");
  const [mapId, setMapId] = useState<string>("wcusa");
  const [trafficType, setTrafficType] = useState<"simplified" | "full">("simplified");

  const result = useMemo(() => {
    const cpu = CPU_OPTIONS.find((c) => c.id === cpuId) ?? CPU_OPTIONS[1];
    const gpu = GPU_VRAM_OPTIONS.find((g) => g.id === gpuId) ?? GPU_VRAM_OPTIONS[1];
    const map = MAP_PROFILES.find((m) => m.id === mapId) ?? MAP_PROFILES[0];

    // Safe AI Traffic Rule of Thumb:
    // Full vehicles = max(1, Physical Cores - 2)
    // Simplified vehicles = 1.5x to 2x full count
    const baseFullByCpu = Math.max(1, cpu.cores - 2);
    const mapPenalty = map.cpuWeight === "extreme" ? 1 : 0;
    const cpuLimit =
      trafficType === "full"
        ? Math.max(1, baseFullByCpu - mapPenalty)
        : Math.max(2, Math.round((baseFullByCpu - mapPenalty * 0.5) * 1.75));

    // RAM caps: 8GB = 2-3, 16GB = 6-8, 32GB = 14-16, 64GB = 20+
    const ramCapFull = ramGb <= 8 ? 2 : ramGb === 16 ? 6 : ramGb === 32 ? 12 : 18;
    const ramCapSimplified = ramGb <= 8 ? 4 : ramGb === 16 ? 8 : ramGb === 32 ? 16 : 24;
    const ramCap = trafficType === "full" ? ramCapFull : ramCapSimplified;

    const safeAiCars = Math.max(1, Math.min(cpuLimit, ramCap));
    const parkedCars = ramGb >= 32 ? Math.min(6, Math.round(safeAiCars * 0.4)) : ramGb === 16 ? 2 : 0;

    // Renderer recommendation: Vulkan for modern 8GB+ VRAM GPUs, DX11 fallback for <=6GB VRAM
    const useVulkan = gpu.modernVulkanReady && gpu.vramGb >= 8;
    const renderer = useVulkan ? "Vulkan (Recommended)" : "DirectX 11 (Safer Stability)";
    const rendererReason = useVulkan
      ? `Your ${gpu.vramGb}GB+ modern GPU benefits from Vulkan's lower CPU draw-call overhead on ${map.name}.`
      : "Under 8GB VRAM, Vulkan risks VRAM spillover stutters or crashes. Stick to DirectX 11.";

    // Graphics settings recommendations
    const shadows =
      map.cpuWeight === "extreme"
        ? cpu.tier === "enthusiast" || cpu.tier === "high"
          ? "Partial / Normal (2048px)"
          : "Partial (1024px)"
        : gpu.vramGb >= 12
          ? "All (2048px)"
          : "Partial";

    const dynamicReflections =
      gpu.vramGb <= 6
        ? "Off (Biggest FPS gain)"
        : map.cpuWeight === "extreme"
          ? "On — 256px, Update Rate 1–2, Distance 150m"
          : "On — 512px, Update Rate 2–3, Distance 250m";

    const meshQuality =
      map.cpuWeight === "extreme" && cpu.cores <= 6
        ? "Normal (Reduces CPU draw calls)"
        : gpu.vramGb >= 12
          ? "High"
          : "Normal";

    // Bottleneck warnings
    const warnings: string[] = [];
    if (ramGb <= 8) {
      warnings.push(
        "Severe RAM bottleneck: 8GB RAM triggers heavy Windows pagefile stutters on West Coast USA and Italy. Close all browser tabs and avoid full AI traffic.",
      );
    } else if (ramGb === 16 && cpu.cores >= 8) {
      warnings.push(
        `RAM-capped traffic: Your ${cpu.cores}-core CPU can simulate more vehicles, but 16GB RAM caps safe traffic around 6–8 cars before swap stutter begins.`,
      );
    }
    if (map.cpuWeight === "extreme") {
      warnings.push(
        `${map.name} is single-core draw-call limited: dropping Shadow Quality and Dynamic Reflections Update Rate gains more FPS than lowering resolution.`,
      );
    }
    if (trafficType === "full" && cpu.cores <= 6) {
      warnings.push(
        "Full-physics AI traffic uses ~1 physical core per car. Enable 'Use simplified vehicles for traffic' in Gameplay settings to nearly double your safe traffic count.",
      );
    }
    if (gpu.vramGb <= 6 && map.vramWeight === "high") {
      warnings.push(
        "VRAM ceiling warning: Keep Texture Quality at Normal and Dynamic Reflections Off to avoid sudden 15 FPS drops when textures spill into system RAM.",
      );
    }

    return {
      cpu,
      gpu,
      map,
      safeAiCars,
      cpuLimit,
      ramCap,
      parkedCars,
      renderer,
      rendererReason,
      shadows,
      dynamicReflections,
      meshQuality,
      warnings,
      limitingFactor:
        ramCap < cpuLimit
          ? "System RAM"
          : map.cpuWeight === "extreme"
            ? "Single-Core CPU & Draw Calls"
            : "CPU Physics Threads",
    };
  }, [cpuId, ramGb, gpuId, mapId, trafficType]);

  return (
    <section
      aria-label="BeamNG FPS and Safe AI Traffic Calculator"
      className="rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="readout" aria-live="polite">
        <div>
          AI estimate<b>{result.safeAiCars} cars</b>
        </div>
        <div>
          Parked<b>+{result.parkedCars} max</b>
        </div>
        <div>
          Limit
          <b>
            {result.ramCap === result.cpuLimit ? "Both" : result.ramCap < result.cpuLimit ? "RAM" : "CPU"}
          </b>
        </div>
      </div>
      <details className="bench">
        <summary>How the traffic limit works</summary>
        {(
          [
            ["CPU", result.cpuLimit],
            ["RAM", result.ramCap],
          ] as const
        ).map(([label, value]) => (
          <div key={label}>
            {label} · {value} AI cars{" "}
            <meter
              style={{ width: "100%" }}
              min={0}
              max={Math.max(result.cpuLimit, result.ramCap)}
              value={value}
            />
          </div>
        ))}
        <p>
          Start at the lower cap and try one fewer car if frame times spike. GPU settings affect rendering
          separately. These are estimates, not measured FPS.
        </p>
        <a className="underline" href="/gear-ratio-calculator">
          Compare gear ratios and shift points →
        </a>
      </details>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold sm:text-xl" style={{ color: "var(--ap-text)" }}>
            Interactive FPS &amp; Safe AI Traffic Calculator
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            Match your PC specs and map to get an estimated safe AI traffic range, estimated starting preset,
            renderer choice, and bottleneck fixes.
          </p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            borderColor: "var(--ap-accent)",
            color: "var(--ap-accent)",
            backgroundColor: "var(--ap-recessed)",
          }}
        >
          <Zap className="h-3.5 w-3.5" />1 Core ≈ 1 Full Car
        </span>
      </div>

      {/* Controls Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="bng-cpu"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--ap-muted)" }}
          >
            <Cpu className="h-3.5 w-3.5" style={{ color: "var(--ap-accent)" }} />
            CPU Physical Cores
          </label>
          <select
            id="bng-cpu"
            value={cpuId}
            data-track="cpu" onChange={(e) => setCpuId(e.target.value)}
            className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium focus:outline-none"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            {CPU_OPTIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="bng-gpu"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--ap-muted)" }}
          >
            <Monitor className="h-3.5 w-3.5" style={{ color: "var(--ap-cyan)" }} />
            GPU VRAM Tier
          </label>
          <select
            id="bng-gpu"
            value={gpuId}
            data-track="gpu" onChange={(e) => setGpuId(e.target.value)}
            className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium focus:outline-none"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            {GPU_VRAM_OPTIONS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <span
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--ap-muted)" }}
          >
            <Layers className="h-3.5 w-3.5" style={{ color: "var(--ap-accent)" }} />
            System RAM
          </span>
          <div className="flex flex-wrap gap-2">
            {RAM_OPTIONS.map((gb) => {
              const active = ramGb === gb;
              return (
                <button
                  key={gb}
                  type="button"
                  data-track="ram" onClick={() => setRamGb(gb)}
                  className="flex-1 min-w-[68px] rounded-xl border px-3 py-2 text-sm font-semibold transition"
                  style={{
                    backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                    borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                    color: active ? "#ffffff" : "var(--ap-text)",
                  }}
                >
                  {gb} GB
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="bng-map"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--ap-muted)" }}
          >
            <Gauge className="h-3.5 w-3.5" style={{ color: "var(--ap-cyan)" }} />
            Target Map
          </label>
          <select
            id="bng-map"
            value={mapId}
            data-track="map" onChange={(e) => setMapId(e.target.value)}
            className="w-full rounded-xl border px-3 py-2.5 text-sm font-medium focus:outline-none"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            {MAP_PROFILES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.cpuWeight.toUpperCase()} CPU load)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Traffic Type Segmented Toggle */}
      <div className="mt-4 space-y-1.5">
        <span
          className="block text-xs font-semibold uppercase tracking-wide"
          style={{ color: "var(--ap-muted)" }}
        >
          AI Traffic Vehicle Mode (Settings → Gameplay)
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-track="simplified_traffic" onClick={() => setTrafficType("simplified")}
            className="flex-1 min-w-[200px] rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition"
            style={{
              backgroundColor: trafficType === "simplified" ? "var(--ap-seg-active)" : "var(--ap-recessed)",
              borderColor: trafficType === "simplified" ? "var(--ap-accent)" : "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            <div className="font-semibold">Simplified Traffic (Recommended)</div>
            <div className="text-xs" style={{ color: "var(--ap-muted)" }}>
              1.5x–2x more AI cars with lightweight JBeam &amp; textures
            </div>
          </button>
          <button
            type="button"
            data-track="full_traffic" onClick={() => setTrafficType("full")}
            className="flex-1 min-w-[200px] rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition"
            style={{
              backgroundColor: trafficType === "full" ? "var(--ap-seg-active)" : "var(--ap-recessed)",
              borderColor: trafficType === "full" ? "var(--ap-cyan)" : "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          >
            <div className="font-semibold">Full Detailed Vehicles</div>
            <div className="text-xs" style={{ color: "var(--ap-muted)" }}>
              Full soft-body physics (~1 core per AI car) for high-speed crash realism
            </div>
          </button>
        </div>
      </div>

      {/* Output Summary Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-accent)" }}
        >
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
            Estimated Safe AI Traffic
          </div>
          <div className="mt-1 text-3xl font-bold" style={{ color: "var(--ap-accent)" }}>
            {result.safeAiCars} Cars
          </div>
          <div className="mt-1 text-xs" style={{ color: "var(--ap-muted)" }}>
            + up to {result.parkedCars} parked cars ({trafficType === "simplified" ? "Simplified" : "Full"})
          </div>
        </div>

        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
            Renderer Choice
          </div>
          <div className="mt-1 text-base font-bold" style={{ color: "var(--ap-cyan)" }}>
            {result.renderer}
          </div>
          <div className="mt-1 text-xs leading-snug" style={{ color: "var(--ap-muted)" }}>
            {result.rendererReason}
          </div>
        </div>

        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
            Primary Bottleneck
          </div>
          <div className="mt-1 text-base font-bold" style={{ color: "var(--ap-text)" }}>
            {result.limitingFactor}
          </div>
          <div className="mt-1 text-xs leading-snug" style={{ color: "var(--ap-muted)" }}>
            {result.cpu.singleCoreNote}
          </div>
        </div>

        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
            Estimated Starting Preset
          </div>
          <ul className="mt-1 space-y-1 text-xs" style={{ color: "var(--ap-text)" }}>
            <li>
              <strong>Shadows:</strong> {result.shadows}
            </li>
            <li>
              <strong>Mesh:</strong> {result.meshQuality}
            </li>
            <li>
              <strong>Reflections:</strong> {result.dynamicReflections}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottleneck Warnings */}
      {result.warnings.length > 0 && (
        <div
          className="mt-4 space-y-2 rounded-xl border p-4"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-accent)",
          }}
        >
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--ap-accent)" }}
          >
            <AlertTriangle className="h-4 w-4 shrink-0" />
            Bottleneck &amp; Stability Advisory
          </div>
          <ul
            className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm"
            style={{ color: "var(--ap-text)" }}
          >
            {result.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-1 text-xs">
            <Link
              href="/fps-settings"
              className="font-semibold underline underline-offset-2"
              style={{ color: "var(--ap-cyan)" }}
            >
              Full Graphics Settings Guide →
            </Link>
            <Link
              href="/vulkan-vs-dx11"
              className="font-semibold underline underline-offset-2"
              style={{ color: "var(--ap-cyan)" }}
            >
              Vulkan vs DX11 Troubleshooting →
            </Link>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Note: These outputs are an estimated starting preset rather than a fixed guarantee—real-world FPS
        varies by map, vehicle mod complexity, and background CPU load.
      </p>
    </section>
  );
}
