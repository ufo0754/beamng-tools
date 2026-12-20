import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/privacy", {
  title: "Privacy Policy",
  description: "Privacy policy for BeamNG Tools — local browser storage, analytics, and data practices.",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
        Privacy Policy
      </h1>
      <div
        className="space-y-4 rounded-2xl border p-5 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <p>
          {SITE_CONFIG.name} ({SITE_CONFIG.url}) is designed to work without user accounts, logins, or personal
          profiles. All interactive calculators run locally in your browser.
        </p>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Local Storage
        </h2>
        <p>
          We store your light/dark theme preference under the browser key <code>{SITE_CONFIG.themeKey}</code>. This
          value stays strictly on your device and is never transmitted to our servers.
        </p>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Analytics &amp; Third-Party Links
        </h2>
        <p>
          We may use privacy-conscious aggregate analytics (such as Google Analytics or Microsoft Clarity) to understand
          which tools and guides are most helpful. External links to Steam, BeamNG.com, or partner sites are governed by
          their respective privacy policies.
        </p>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Contact
        </h2>
        <p>
          For privacy questions, email{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="underline underline-offset-2" style={{ color: "var(--ap-cyan)" }}>
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
