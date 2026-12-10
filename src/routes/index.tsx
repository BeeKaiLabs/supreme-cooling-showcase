import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Phone, ShieldCheck, Wrench } from "lucide-react";
import hero from "@/assets/technician-outdoor.jpg.asset.json";
import outdoor from "@/assets/minisplit-outdoor.png.asset.json";
import indoor from "@/assets/indoor-unit.png.asset.json";
import condenser from "@/assets/condenser.png.asset.json";
import { Reviews } from "@/components/reviews";
import { PHONE, PHONE_HREF } from "@/components/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Supreme Cooling | 24/7 AC Repair & Installation, Franklin Square NY" },
      { name: "description", content: "Trusted HVAC contractor in Franklin Square, NY. 24/7 AC repair, central air and ductless mini-split installs. Rated 4.9 stars. Call (516) 815-6250." },
      { property: "og:title", content: "Supreme Cooling | HVAC in Franklin Square, NY" },
      { property: "og:description", content: "24/7 AC repair, central air and ductless mini-split installs across Nassau County." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const perks = [
  { icon: Clock, title: "Open 24/7", text: "Late-night breakdowns and holiday heat waves — we answer." },
  { icon: Wrench, title: "Repair & install", text: "Central air, condensers, thermostats and ductless mini-splits." },
  { icon: ShieldCheck, title: "Fair, honest pricing", text: "Clear diagnosis, no upselling, work done right the first time." },
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={hero.url} alt="Supreme Cooling technician servicing an outdoor AC unit" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/20" />
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-36">
          <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-primary">Franklin Square · Nassau County</p>
          <h1 className="mt-4 max-w-2xl text-5xl font-extrabold leading-[0.95] md:text-7xl">
            Stay cool.<br /><span className="text-brand-blue">Stay</span> <span className="text-primary">supreme.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Local, 24/7 air conditioning repair and installation from a technician Long Island homeowners call their go-to.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-display font-bold uppercase tracking-wide text-primary-foreground hover:opacity-90">
              <Phone className="h-5 w-5" /> Call {PHONE}
            </a>
            <Link to="/services" className="inline-flex items-center rounded-sm border border-border bg-background/60 px-6 py-3 font-display font-bold uppercase tracking-wide hover:border-primary">
              Our services
            </Link>
          </div>
          <p className="mt-8 font-display text-sm uppercase tracking-widest text-muted-foreground">★★★★★ 4.9 rating on Google</p>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-px md:grid-cols-3">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 p-8">
              <Icon className="h-8 w-8 shrink-0 text-primary" />
              <div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-brand-blue">Recent work</p>
            <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Real installs. Real homes.</h2>
          </div>
          <Link to="/services" className="font-display font-bold uppercase tracking-wide text-primary hover:underline">See all services →</Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { src: outdoor.url, cap: "Fujitsu multi-zone mini-split" },
            { src: indoor.url, cap: "Mitsubishi ductless indoor unit" },
            { src: condenser.url, cap: "New Rheem central air condenser" },
          ].map((p) => (
            <figure key={p.cap} className="group overflow-hidden rounded-sm border border-border">
              <img src={p.src} alt={p.cap} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <figcaption className="bg-card px-4 py-3 font-display text-sm font-bold uppercase tracking-wide">{p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-primary">What neighbors say</p>
          <h2 className="mt-2 mb-10 text-4xl font-extrabold md:text-5xl">Head and shoulders above.</h2>
          <Reviews />
        </div>
      </section>

      <section className="bg-linear-to-r from-brand-orange to-brand-blue">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 md:flex-row md:items-center">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">AC down? We're up — day or night.</h2>
          <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-sm bg-background px-6 py-3 font-display font-bold uppercase tracking-wide text-foreground hover:opacity-90">
            <Phone className="h-5 w-5" /> {PHONE}
          </a>
        </div>
      </section>
    </>
  );
}
