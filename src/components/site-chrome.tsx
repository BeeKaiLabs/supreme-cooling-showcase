import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";
import mark from "@/assets/mark.png.asset.json";
import { ADDRESS, FACEBOOK_URL, PHONE, PHONE_HREF } from "./site-data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src={mark.url} alt="" className="h-10 w-10 object-contain" />
          <span className="font-display text-xl font-extrabold uppercase tracking-wide">
            Supreme <span className="text-brand-blue">Cooling</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <a
          href={PHONE_HREF}
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-primary px-3 py-2 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground hover:opacity-90"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">{PHONE}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>
      <nav className="flex justify-center gap-6 border-t border-border py-2 md:hidden">
        {nav.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: true }}
            className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <img src={logo.url} alt="Supreme Cooling logo" className="w-48" loading="lazy" />
        <div className="text-sm text-muted-foreground">
          <p className="font-display text-base font-bold uppercase text-foreground">Visit or call</p>
          <p className="mt-2">{ADDRESS}</p>
          <a href={PHONE_HREF} className="mt-1 block text-primary">{PHONE}</a>
          <p className="mt-1">Open 24 hours, 7 days a week</p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p className="font-display text-base font-bold uppercase text-foreground">Follow along</p>
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="mt-2 block hover:text-foreground">
            Facebook — @SupremeCooling
          </a>
          <p className="mt-1">Serving Franklin Square & Nassau County</p>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-[11px] text-muted-foreground">
        © {new Date().getFullYear()} Supreme Cooling. This is a concept website created for demonstration purposes and is not the official site of Supreme Cooling.
      </div>
    </footer>
  );
}
