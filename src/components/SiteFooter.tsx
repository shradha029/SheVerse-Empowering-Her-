import { Link } from "@tanstack/react-router";

const moduleLinks = [
  { slug: "emergency-sos", label: "Emergency SOS" },
  { slug: "gov-data-assistant", label: "Government Data Assistant" },
  { slug: "legal-rights", label: "Legal Rights Framework" },
  { slug: "incident-reporting", label: "Community Incident Reports" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card pb-12 pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="mb-6 block font-display text-3xl font-bold italic">
              She<span className="text-iris">Verse</span>
            </span>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Built with the philosophy that technology should be a shield. Providing autonomy,
              official legal clarity, and a way to be heard, to every woman, everywhere.
            </p>
          </div>
          <div>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-widest">Modules</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {moduleLinks.map((link) => (
                <li key={link.slug}>
                  <Link
                    to="/modules/$slug"
                    params={{ slug: link.slug }}
                    className="transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/modules" className="font-semibold text-primary hover:opacity-70">
                  All twelve modules →
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-widest">Emergency</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="font-semibold text-destructive">
                <a href="tel:1091" className="hover:opacity-70">
                  1091 — Women&apos;s Helpline
                </a>
              </li>
              <li>
                <a href="tel:112" className="hover:text-primary">
                  112 — Emergency Response
                </a>
              </li>
              <li>
                <a href="tel:181" className="hover:text-primary">
                  181 — Domestic Abuse
                </a>
              </li>
              <li>
                <a href="tel:1098" className="hover:text-primary">
                  1098 — Child Helpline
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-6 border-t border-border pt-12 md:flex-row">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
            &copy; 2026 SheVerse — Empowering Her. Designed for protection.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Privacy Policy</span>
            <span>Rights Disclaimer</span>
            <span>Security Audit</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
