export const reviewedOn = "2026-12-21";

const OFFICIAL_SOURCES = [
  ["Steam Store (App 284160)", "https://store.steampowered.com/app/284160/"],
  ["Official BeamNG Repository", "https://www.beamng.com/resources/"],
  ["BeamNG Documentation", "https://documentation.beamng.com/"],
] as const;

export const guides = {
  "/": {
    label: "FPS & Safe AI Traffic Calculator",
    answer:
      "BeamNG.drive soft-body physics assigns roughly one physical CPU core per full active vehicle. Use the Safe AI Traffic formula (Physical Cores minus 2 for full vehicles, or up to 1.5x-2x with Simplified Traffic enabled) while respecting RAM caps (6-8 cars on 16GB RAM; 12-16+ cars on 32GB+ RAM).",
    sources: OFFICIAL_SOURCES,
  },
  "/gear-ratio-calculator": {
    label: "Gear Ratio Speed Calculator",
    answer:
      "Calculate theoretical redline speed per gear in BeamNG.drive using exact rotational physics: Speed (km/h) = (RPM * Tire Circumference in meters * 60) / (Gear Ratio * Final Drive * 1000), then multiply by 0.621371 for mph. Tune final drive and gear spacing for Drag, Drift, Rally, or Highway builds.",
    sources: OFFICIAL_SOURCES,
  },
  "/fps-settings": {
    label: "FPS Boost & Graphics Settings",
    answer:
      "Dense maps like West Coast USA and Italy are heavily limited by single-core CPU shadow draw calls. Lowering Shadow Quality, reducing Dynamic Reflections update rate and resolution, and dialing Mesh Quality to Normal deliver the largest frame-rate gains without ruining vehicle visuals. On Steam Deck, install on the internal SSD (not an SD card), drop settings below Medium, and uncap framerate in SteamOS to prevent prolonged loading screens or startup freezes.",
    sources: OFFICIAL_SOURCES,
  },
  "/vulkan-vs-dx11": {
    label: "Vulkan vs DirectX 11 Guide",
    answer:
      "BeamNG.drive's Vulkan renderer lowers CPU draw-call overhead and improves frame pacing on modern 8GB+ VRAM GPUs (RTX 30/40/50 and RX 6000/7000/9000), while DirectX 11 remains the safer fallback for older 4GB-6GB GPUs, laptops with hybrid graphics, or heavily modded maps.",
    sources: OFFICIAL_SOURCES,
  },
  "/career-mods": {
    label: "Career Mode & Graphics Mod Directory",
    answer:
      "Expand BeamNG.drive safely using community-vetted mods from the official BeamNG Repository and Forums, led by RLS Career Overhaul for economy and police progression, Agent's Simplified Traffic for FPS-friendly AI crowds, and CK Dynamic Skybox plus Zeit's Graphics Settings Utils for lighting. Includes a Career Mode fast money guide covering upgraded T-Series trucking loops between Hot Rolled Inc., the Quarry, and Marine Logistics alongside drag racing and specialized deliveries.",
    sources: OFFICIAL_SOURCES,
  },
  "/best-vehicles": {
    label: "Best Lore-Friendly Car Mods",
    answer:
      "Lore-friendly mods match BeamNG.drive's vanilla JBeam crash physics and official brands. Top picks include the Gavril Vertex NA2 compact pack, Procyon Centauri luxury SUV, Hirochi CCF modern roadster, and the KLJP Expansion Pack for vanilla chassis.",
    sources: OFFICIAL_SOURCES,
  },
  "/ffb-wheel-settings": {
    label: "Steering Wheel FFB Settings",
    answer:
      "Proper Force Feedback in BeamNG.drive requires matching wheel rotation angle (900-1080 degrees), avoiding FFB clipping via the on-screen FFB Graph UI app, keeping Smoothing around 100-150 for gear/belt wheels (G29/T300), and running lower Smoothing (20-60) on Direct Drive bases like Moza R5/R9 and Fanatec CSL DD.",
    sources: OFFICIAL_SOURCES,
  },
  "/crash-cache-fix": {
    label: "Crash, Cache & Mod Conflict Fix",
    answer:
      "Most BeamNG.drive crashes, no-texture orange surfaces, and infinite loading screens trace back to outdated mods or stale user-folder shaders. Always isolate issues in Safe Mode first, then run Deep Clear Cache from the BeamNG Support Tools launcher.",
    sources: OFFICIAL_SOURCES,
  },
  "/updates-041-guide": {
    label: "v0.41, v0.40 & v0.39 Updates Guide",
    answer:
      "BeamNG.drive late-2026 releases introduced v0.41 'Scandi Flick & Chill' (North Cascades snow map, Hirochi Starlander, 80-ton WL-40 loader, Mobile Car Crusher), v0.40 native Split-Screen multiplayer, and v0.39 volumetric clouds, Direct3D 12 rendering progress, slipstreaming aerodynamics, Cherrier Sports Coupe, and Career container twist-locks.",
    sources: [
      [
        "Steam News: v0.41 Scandi Flick & Chill (Dec 15, 2026)",
        "https://store.steampowered.com/news/app/284160/view/739316257306707903",
      ],
      [
        "Official BeamNG Patch Blog: v0.41",
        "https://beamng.com/game/news/patch/beamng-drive-v0-41/",
      ],
      [
        "Steam News: v0.40 Split-Screen (Oct 19, 2026)",
        "https://store.steampowered.com/news/app/284160/view/719044892364375400",
      ],
      [
        "Steam News: v0.39 Update (Jul 29, 2026)",
        "https://store.steampowered.com/news/app/284160/view/695394018676179396",
      ],
      ["Steam Store (App 284160)", "https://store.steampowered.com/app/284160/"],
    ],
  },
} as const;
