import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/crash-cache-fix", {
  title: "BeamNG Crash, Deep Clear Cache & Mod Conflict Fix Guide",
  description:
    "Fix BeamNG.drive crashes on startup, orange NO TEXTURE bugs, corrupt user folders, and broken mods using Safe Mode and Deep Clear Cache.",
});

const TROUBLESHOOT_STEPS = [
  {
    step: "Step 1: Isolate in Safe Mode",
    detail:
      "Open the BeamNG.drive Launcher -> Support Tools -> Safe Mode. Safe Mode temporarily ignores your user folder and disables all mods. If the game loads cleanly and textures look normal, your core Steam install is healthy and a mod or stale cache file is the culprit.",
  },
  {
    step: "Step 2: Run Deep Clear Cache",
    detail:
      "In the Launcher -> Support Tools -> Clear Cache, select 'Deep cache cleaning'. Unlike Standard Clear Cache, Deep Cleaning wipes compiled shaders, outdated material caches, and leftover temp folders that cause orange 'NO TEXTURE' roads and post-patch crashes.",
  },
  {
    step: "Step 3: Check Renderer (Vulkan vs DX11)",
    detail:
      "If crashes only occur after clicking Launch (Vulkan), test DirectX 11 first. Vulkan device-lost errors frequently stem from outdated GPU drivers, 4GB–6GB VRAM limits, or conflicting screen-recording overlays.",
  },
  {
    step: "Step 4: Binary-Search Broken Mods",
    detail:
      "If Safe Mode works but normal mode crashes, disable half of your active mods in the Repository Mod Manager and reload. Repeat on the failing half until you pinpoint the exact outdated Lua or vehicle pack.",
  },
  {
    step: "Step 5: Verify Integrity & Reset Corrupt User Folder",
    detail:
      "Run Steam -> Properties -> Installed Files -> Verify integrity of game files. If crashes persist, rename your BeamNG.drive user folder (in AppData/Local/BeamNG.drive) to back it up, let the game generate a fresh folder, and copy back only your Career saves and verified mods.",
  },
];

const CRASH_FAQS: readonly FaqItem[] = [
  {
    q: "Does Deep Clear Cache delete my mods or Career Mode saves?",
    a: "No. Deep Clear Cache moves cached shaders and temporary files into a backup folder and leaves your mods folder and Career Mode saves intact. Even so, backing up your user folder before major game updates is always smart.",
  },
  {
    q: "How do I fix orange 'NO TEXTURE' roads or cars in BeamNG.drive?",
    a: "Orange NO TEXTURE surfaces almost always mean either a stale material cache after a game update or an outdated mod overwriting vanilla terrain materials. Run Deep Clear Cache first; if the issue remains, test Safe Mode to identify the conflicting mod.",
  },
  {
    q: "Why does BeamNG.drive crash when spawning AI traffic on West Coast USA?",
    a: "Spawning too many vehicles on 8GB or 16GB of RAM can trigger an out-of-memory crash (status 0xC0000005 or pagefile exhaustion). Check your safe car limit in our FPS & Safe AI Traffic Calculator and enable Simplified Traffic.",
  },
];

export default function CrashCacheFixPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          BeamNG.drive Crash, Deep Clear Cache &amp; Mod Conflict Fix
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Before reinstalling 50+ GB of game files, run through this 5-step diagnostic checklist. Over 90% of BeamNG
          crashes, infinite loading screens, and orange &ldquo;NO TEXTURE&rdquo; bugs are resolved in minutes with Safe
          Mode and Deep Clear Cache.
        </p>
      </header>

      <section className="space-y-3" aria-label="Step-by-step recovery checklist">
        {TROUBLESHOOT_STEPS.map((item) => (
          <article
            key={item.step}
            className="rounded-2xl border p-4 sm:p-5"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-accent)" }}>
              {item.step}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-text)" }}>
              {item.detail}
            </p>
          </article>
        ))}
      </section>

      <section
        className="space-y-2 rounded-2xl border p-5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Prevent Future Crashes
        </h2>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Keep your mod list clean by sticking to our{" "}
          <Link href="/career-mods" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Curated Career &amp; Graphics Mod Directory
          </Link>
          , verify whether your GPU is better suited to{" "}
          <Link href="/vulkan-vs-dx11" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Vulkan or DirectX 11
          </Link>
          , and stay inside your RAM headroom with the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            Safe AI Traffic Calculator
          </Link>
          .
        </p>
      </section>

      <GuideContext path="/crash-cache-fix" />
      <GuideFaq items={CRASH_FAQS} />
    </div>
  );
}
