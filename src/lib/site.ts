export const SITE_CONFIG = {
  name: "BeamNG Tools",
  gameName: "BeamNG.drive",
  fullName: "BeamNG Tools — FPS Optimizer, Safe Traffic Calculator, Career Mods & Gear Ratio",
  url: "https://www.beamngtools.com",
  description:
    "Optimize BeamNG.drive FPS and safe AI traffic counts for your CPU and RAM, calculate exact transmission gear ratio speeds, compare Vulkan vs DX11, and browse curated Career Mode and lore-friendly mods.",
  email: "hello@beamngtools.com",
  themeKey: "bng_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "284160",
  indexNowKey: "e2b7d4c91f5a8306d9e2c1b47a6f8503",
  sisterSites: [
    { name: "Ready or Not DB", url: "https://www.readyornotdb.com" },
    { name: "Dirt Town DB", url: "https://www.dirttowndb.com" },
    { name: "Defilade DB", url: "https://www.defiladedb.com" },
    { name: "DataCenter Tycoon DB", url: "https://www.datacentertycoondb.com" },
    { name: "Abyssal Lapidary DB", url: "https://www.abyssallapidarydb.com" },
    { name: "Galaxy Unwritten DB", url: "https://www.galaxyunwrittendb.com" },
  ],
} as const;
