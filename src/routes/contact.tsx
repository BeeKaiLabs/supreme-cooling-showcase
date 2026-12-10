import { createFileRoute } from "@tanstack/react-router";
import { Clock, Facebook, MapPin, Phone } from "lucide-react";
import { Reviews } from "@/components/reviews";
import { ADDRESS, FACEBOOK_URL, MAPS_URL, PHONE, PHONE_HREF } from "@/components/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Supreme Cooling | (516) 815-6250" },
      { name: "description", content: "Call Supreme Cooling 24/7 at (516) 815-6250. 151 New Hyde Park Rd, Franklin Square, NY 11010." },
      { property: "og:title", content: "Contact Supreme Cooling" },
      { property: "og:description", content: "24/7 HVAC service in Franklin Square, NY. Call (516) 815-6250." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: Phone, label: "Call or text", value: PHONE, href: PHONE_HREF },
    { icon: MapPin, label: "Address", value: ADDRESS, href: MAPS_URL },
    { icon: Clock, label: "Hours", value: "Open 24 hours, 7 days a week" },
    { icon: Facebook, label: "Facebook", value: "@SupremeCooling", href: FACEBOOK_URL },
  ];
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-primary">Contact</p>
        <h1 className="mt-3 text-5xl font-extrabold leading-none md:text-6xl">Let's get you cool again.</h1>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <ul className="grid gap-4">
            {items.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 rounded-sm border border-border bg-card p-5">
                <Icon className="h-6 w-6 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} target={href.startsWith("tel") ? undefined : "_blank"} rel="noreferrer" className="text-lg font-semibold hover:text-primary">{value}</a>
                  ) : (
                    <p className="text-lg font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <iframe
            title="Map to Supreme Cooling"
            src="https://www.google.com/maps?q=151+New+Hyde+Park+Rd,+Franklin+Square,+NY+11010&output=embed"
            className="h-full min-h-80 w-full rounded-sm border border-border"
            loading="lazy"
          />
        </div>
      </section>
      <section className="bg-card py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-4xl font-extrabold">Rated 4.9 by neighbors</h2>
          <Reviews />
        </div>
      </section>
    </>
  );
}
