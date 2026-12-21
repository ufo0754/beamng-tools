import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-21", changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/gear-ratio-calculator`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/fps-settings`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/vulkan-vs-dx11`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/career-mods`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/best-vehicles`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/ffb-wheel-settings`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/crash-cache-fix`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/updates-041-guide`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
  ];
}
