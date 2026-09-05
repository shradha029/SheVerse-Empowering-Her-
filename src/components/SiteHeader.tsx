import { Link } from "@tanstack/react-router";

import logo from "@/assets/sheverse-logo.png";
import { LanguageSelect } from "@/components/LanguageSelect";
import { useLanguage } from "@/lib/use-language";
import { useSession } from "@/lib/use-session";

const links = [
  { to: "/modules", label: "Modules" },
  { to: "/safety", label: "Safety" },
  { to: "/assistant", label: "Assistant" },
  { to: "/report", label: "Report" },
  { to: "/nearby", label: "Nearby" },
  { to: "/rights", label: "Rights" },
] as const;

export function SiteHeader() {
  const { session } = useSession();
  const [language, setLanguage] = useLanguage();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="SheVerse logo — the letter S drawn as the silhouette of a woman"
            width={1024}
            height={1024}
            loading="eager"
            className="h-10 w-10 object-contain"
          />
          <span className="font-display text-2xl font-bold italic tracking-tight">
            She<span className="text-iris">Verse</span>
          </span>
        </Link>

        <div className="hidden gap-7 text-sm font-medium uppercase tracking-wide lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSelect
            value={language}
            onChange={setLanguage}
            className="hidden w-40 md:block"
          />
          {session ? (
            <Link
              to="/dashboard"
              className="rounded-full gradient-iris px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/auth"
              className="rounded-full gradient-iris px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
