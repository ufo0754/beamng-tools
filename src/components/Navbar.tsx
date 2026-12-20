import Link from "next/link";
import { Gauge } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "FPS & Traffic" },
  { href: "/gear-ratio-calculator", label: "Gear Ratio" },
  { href: "/fps-settings", label: "Graphics" },
  { href: "/vulkan-vs-dx11", label: "Vulkan vs DX11" },
  { href: "/career-mods", label: "Career Mods" },
  { href: "/best-vehicles", label: "Vehicles" },
  { href: "/ffb-wheel-settings", label: "FFB Wheel" },
  { href: "/crash-cache-fix", label: "Crash Fix" },
];

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{ backgroundColor: "var(--ap-nav-bg)", borderColor: "var(--ap-border)" }}
    >
      <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 font-semibold tracking-tight"
            style={{ color: "var(--ap-text)" }}
          >
            <Gauge className="h-5 w-5 shrink-0" style={{ color: "var(--ap-accent)" }} />
            <span className="truncate text-sm sm:text-base">BeamNG Tools</span>
          </Link>
          <nav aria-label="Primary" className="hidden flex-wrap items-center gap-4 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs font-medium transition hover:opacity-80"
                style={{ color: "var(--ap-muted)" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        <nav aria-label="Mobile quick links" className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1.5 lg:hidden">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md border px-2 py-0.5 text-[11px] font-medium transition hover:opacity-80"
              style={{
                borderColor: "var(--ap-border)",
                backgroundColor: "var(--ap-surface)",
                color: "var(--ap-muted)",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
