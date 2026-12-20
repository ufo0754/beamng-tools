export interface CpuOption {
  id: string;
  label: string;
  cores: number;
  tier: "entry" | "mid" | "high" | "enthusiast";
  singleCoreNote: string;
}

export const CPU_OPTIONS: readonly CpuOption[] = [
  {
    id: "4c",
    label: "4 Physical Cores (e.g. i3-12100 / Ryzen 3 3100)",
    cores: 4,
    tier: "entry",
    singleCoreNote: "Tight physics headroom; stick to Simplified Traffic.",
  },
  {
    id: "6c",
    label: "6 Physical Cores (e.g. Ryzen 5 5600 / i5-12400F)",
    cores: 6,
    tier: "mid",
    singleCoreNote: "Solid 60 FPS sweet spot with 4 full or 6-8 simplified AI cars.",
  },
  {
    id: "8c",
    label: "8 Physical Cores (e.g. Ryzen 7 5800X3D / 7800X3D / 9800X3D)",
    cores: 8,
    tier: "high",
    singleCoreNote: "X3D V-Cache crushes West Coast USA shadow draw-call stalls.",
  },
  {
    id: "12c",
    label: "12 Physical Cores (e.g. Ryzen 9 7900X / i7-13700K)",
    cores: 12,
    tier: "enthusiast",
    singleCoreNote: "Plenty of physics threads; RAM capacity becomes the real cap.",
  },
  {
    id: "16c",
    label: "16+ Physical Cores (e.g. Ryzen 9 9950X / i9-14900K)",
    cores: 16,
    tier: "enthusiast",
    singleCoreNote: "Handles heavy AI traffic; watch VRAM & single-thread map limits.",
  },
];

export const RAM_OPTIONS = [8, 16, 32, 64] as const;
export type RamOption = (typeof RAM_OPTIONS)[number];

export interface GpuVramOption {
  id: string;
  label: string;
  vramGb: number;
  modernVulkanReady: boolean;
}

export const GPU_VRAM_OPTIONS: readonly GpuVramOption[] = [
  {
    id: "4gb",
    label: "4GB–6GB VRAM (GTX 1650 / 1660 / RTX 3050 Laptop)",
    vramGb: 6,
    modernVulkanReady: false,
  },
  {
    id: "8gb",
    label: "8GB VRAM (RTX 3060 Ti / 4060 / RX 6600 / 7600)",
    vramGb: 8,
    modernVulkanReady: true,
  },
  {
    id: "12gb",
    label: "12GB VRAM (RTX 3060 12G / 4070 / 5070 / RX 6700 XT)",
    vramGb: 12,
    modernVulkanReady: true,
  },
  {
    id: "16gb",
    label: "16GB+ VRAM (RTX 4080 / 5080 / 5090 / RX 7800 XT / 9070 XT)",
    vramGb: 16,
    modernVulkanReady: true,
  },
];

export interface MapProfile {
  id: string;
  name: string;
  cpuWeight: "extreme" | "high" | "medium" | "low";
  vramWeight: "high" | "medium" | "low";
  note: string;
}

export const MAP_PROFILES: readonly MapProfile[] = [
  {
    id: "wcusa",
    name: "West Coast, USA",
    cpuWeight: "extreme",
    vramWeight: "high",
    note: "Heaviest single-core shadow & building draw-call bottleneck in BeamNG.drive.",
  },
  {
    id: "italy",
    name: "Italy",
    cpuWeight: "extreme",
    vramWeight: "high",
    note: "Dense Mediterranean towns and long sightlines hammer CPU draw calls and RAM.",
  },
  {
    id: "ecusa",
    name: "East Coast, USA",
    cpuWeight: "high",
    vramWeight: "medium",
    note: "Heavy foliage and forest shadows; moderate VRAM footprint.",
  },
  {
    id: "utah",
    name: "Utah",
    cpuWeight: "medium",
    vramWeight: "medium",
    note: "Balanced open desert canyons; great baseline for testing AI traffic.",
  },
  {
    id: "gridmap",
    name: "Gridmap v2",
    cpuWeight: "low",
    vramWeight: "low",
    note: "Minimal geometry overhead; ideal for pure physics and high AI car counts.",
  },
];

export interface GearPreset {
  id: string;
  name: string;
  description: string;
  tireDiameterIn: number;
  finalDrive: number;
  redlineRpm: number;
  gears: [number, number, number, number, number, number];
}

export const GEAR_PRESETS: readonly GearPreset[] = [
  {
    id: "drift",
    name: "Drift (Close-Ratio)",
    description: "Tight 2nd–4th spacing keeps turbo spool alive through long transitions.",
    tireDiameterIn: 25.0,
    finalDrive: 4.11,
    redlineRpm: 7500,
    gears: [3.25, 2.05, 1.48, 1.15, 0.92, 0.76],
  },
  {
    id: "drag",
    name: "Drag (1/4 Mile)",
    description: "Tall 1st gear prevents wheelspin on slicks while crossing the traps near 4th/5th redline.",
    tireDiameterIn: 28.0,
    finalDrive: 3.42,
    redlineRpm: 7200,
    gears: [2.48, 1.68, 1.24, 1.0, 0.82, 0.68],
  },
  {
    id: "rally",
    name: "Rally (Gravel / Tight Stage)",
    description: "Aggressive final drive and short ratios for rapid hairpins and loose-surface punch.",
    tireDiameterIn: 25.4,
    finalDrive: 4.44,
    redlineRpm: 7800,
    gears: [3.45, 2.28, 1.65, 1.26, 0.99, 0.81],
  },
  {
    id: "highway",
    name: "Highway / Grand Touring",
    description: "Relaxed overdrive 6th gear for quiet 120+ mph West Coast highway pulls.",
    tireDiameterIn: 26.5,
    finalDrive: 3.15,
    redlineRpm: 6800,
    gears: [3.62, 2.19, 1.54, 1.17, 0.91, 0.7],
  },
];

export interface CuratedMod {
  id: string;
  name: string;
  category: "Career Overhaul" | "Vehicles" | "Traffic FPS" | "Graphics & UI";
  summary: string;
  fpsImpact: "Positive (FPS Gain)" | "Negligible" | "Low" | "Moderate";
  compatibilityNote: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const CURATED_MODS: readonly CuratedMod[] = [
  {
    id: "rls-career-overhaul",
    name: "RLS Career Overhaul",
    category: "Career Overhaul",
    summary:
      "Community flagship expansion for BeamNG.drive Career Mode: adds playable police chases, expanded delivery loops, freeroam events, deeper economy balancing, and custom dealerships.",
    fpsImpact: "Low",
    compatibilityNote: "Always back up your Career save folder before updating major game patches.",
    sourceLabel: "Official BeamNG Forums",
    sourceUrl: "https://www.beamng.com/forums/",
  },
  {
    id: "gavril-vertex-na2",
    name: "Gavril Vertex NA2",
    category: "Vehicles",
    summary:
      "One of the most downloaded lore-friendly compact car packs in BeamNG history, featuring dozens of trim levels, realistic JBeam crash structures, and tuning parts.",
    fpsImpact: "Negligible",
    compatibilityNote: "Safe for Career Mode and AI traffic pools; verified vanilla-grade JBeam.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "procyon-centauri",
    name: "Procyon Centauri",
    category: "Vehicles",
    summary:
      "Flagship lore-friendly luxury off-road SUV with working digital gauge screens, active air suspension, multi-mode traction control, and full deformation modeling.",
    fpsImpact: "Low",
    compatibilityNote: "Slightly heavier interior textures than base vehicles; avoid spawning 10+ simultaneously.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "hirochi-ccf",
    name: "Hirochi CCF",
    category: "Vehicles",
    summary:
      "Modern lightweight sports roadster featuring a working interactive infotainment display, folding soft-top/hard-top physics, and razor-sharp handling.",
    fpsImpact: "Low",
    compatibilityNote: "Requires keeping the companion shared screen/UI pack enabled if prompted.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "kljp-expansion",
    name: "KLJP (Kueso & LJ's Expansion Pack)",
    category: "Vehicles",
    summary:
      "Massive lore-friendly expansion adding facelifts, JDM trims, wagon variants, and period-correct engines across vanilla Ibishu and Hirochi chassis.",
    fpsImpact: "Negligible",
    compatibilityNote: "Install its required Core mod dependency from the Repository to prevent missing textures.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "agents-simplified-traffic",
    name: "Agent's Simplified Traffic / SimpleNG",
    category: "Traffic FPS",
    summary:
      "Lightweight AI traffic packs built specifically around BeamNG's Simplified Vehicle architecture so you can populate West Coast USA highways at high FPS.",
    fpsImpact: "Positive (FPS Gain)",
    compatibilityNote: "Pair with Settings -> Gameplay -> Use simplified vehicles for traffic.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "ck-dynamic-skybox",
    name: "CK Dynamic Skybox",
    category: "Graphics & UI",
    summary:
      "Replaces flat vanilla skies with volumetric-style cloud layers, realistic sunset color grading, and dynamic lighting presets without heavy ReShade overhead.",
    fpsImpact: "Low",
    compatibilityNote: "Works cleanly on both Vulkan and DirectX 11 renderers.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "zeits-graphics-utils",
    name: "Zeit's Graphics Settings Utils",
    category: "Graphics & UI",
    summary:
      "Granular graphics menu allowing per-map shadow distance, bloom, tonemapping, and performance presets beyond the stock BeamNG.drive video tab.",
    fpsImpact: "Positive (FPS Gain)",
    compatibilityNote: "Great for trimming shadow draw distance on West Coast USA and Italy.",
    sourceLabel: "Official BeamNG Forums",
    sourceUrl: "https://www.beamng.com/forums/",
  },
  {
    id: "enhanced-chase-camera",
    name: "Enhanced Chase Camera",
    category: "Graphics & UI",
    summary:
      "Adds smooth look-ahead steering, drift angle tracking, and speed-sensitive FOV tuning for controller and keyboard drivers.",
    fpsImpact: "Negligible",
    compatibilityNote: "Pure Lua camera script; zero impact on JBeam physics or vehicle saves.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
  {
    id: "traffic-tool-wheel-packs",
    name: "Traffic Tool & Vanilla-Style Wheel/Tire Packs",
    category: "Traffic FPS",
    summary:
      "Utility tools for spawning custom traffic groups, police ratios, and period-accurate street/drag tire compounds for tuning builds.",
    fpsImpact: "Negligible",
    compatibilityNote: "Stick to official Repository uploads to avoid outdated tire-thermals conflicts.",
    sourceLabel: "Official BeamNG Repository",
    sourceUrl: "https://www.beamng.com/resources/",
  },
];

export interface WheelFfbPreset {
  wheel: string;
  driveType: string;
  rotationDeg: string;
  strength: string;
  smoothing: string;
  updateRate: string;
  notes: string;
}

export const WHEEL_FFB_PRESETS: readonly WheelFfbPreset[] = [
  {
    wheel: "Logitech G29 / G920 / G923",
    driveType: "Gear-driven (~2.2 Nm)",
    rotationDeg: "900°",
    strength: "300–360",
    smoothing: "120–160",
    updateRate: "Automatic (or 500 Hz)",
    notes:
      "Enable a Response Correction Curve (LUT) to eliminate the classic Logitech center deadzone. Watch the FFB Graph UI app so corners don't flat-line (clip).",
  },
  {
    wheel: "Thrustmaster T300 RS / TX",
    driveType: "Dual-belt (~3.9 Nm)",
    rotationDeg: "900°–1080°",
    strength: "260–320",
    smoothing: "80–120",
    updateRate: "Automatic (500–1000 Hz)",
    notes:
      "Run Force Cooling mode on the T300 base during long West Coast drift sessions to prevent thermal FFB fade. Keep overall gain at 75–85% in the Thrustmaster control panel.",
  },
  {
    wheel: "Moza R5 / R9",
    driveType: "Direct Drive (5.5–9 Nm)",
    rotationDeg: "900°–1080°",
    strength: "180–240 (R5) / 130–180 (R9)",
    smoothing: "20–50",
    updateRate: "1000 Hz",
    notes:
      "Set Pit House Road Sensitivity to 6–8 and Mechanical Damper to 15–25% so BeamNG's raw soft-body tire physics don't oscillate on straightaways.",
  },
  {
    wheel: "Fanatec CSL DD (5 Nm / 8 Nm)",
    driveType: "Direct Drive (5–8 Nm)",
    rotationDeg: "900°–1080°",
    strength: "190–240 (5 Nm) / 140–180 (8 Nm)",
    smoothing: "25–60",
    updateRate: "1000 Hz",
    notes:
      "Use Peak FFB mode in Fanatec Control Panel with NDP (Natural Damper) at 15–20% and INT (Interpolation) at 2–4 for crisp curb and suspension feedback.",
  },
];
