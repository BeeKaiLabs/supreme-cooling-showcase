import { createFileRoute, Link } from "@tanstack/react-router";
import { AirVent, Fan, Gauge, Snowflake, Thermometer, Wrench } from "lucide-react";
import indoorTech from "@/assets/technician-indoor.jpg.asset.json";
import condenser from "@/assets/condenser.png.asset.json";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "HVAC Services | Supreme Cooling, Franklin Square NY" },
      { name: "description", content: "AC repair, central air installation, ductless mini-splits, thermostats, refrigerant leaks and maintenance across Nassau County." },
      { property: "og:title", content: "HVAC Services | Supreme Cooling" },
      { property: "og:description", content: "AC repair, central air, ductless mini-splits and maintenance in Nassau County, NY." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Wrench, title: "AC Repair", text: "Fast diagnosis and repair for central air and split systems — including emergency calls, nights and weekends." },
  { icon: Snowflake, title: "Central Air Installation", text: "New condensers and air handlers sized right for your home, installed clean and to code." },
  { icon: AirVent, title: "Ductless Mini-Splits", text: "Single and multi-zone systems from top brands like Mitsubishi and Fujitsu — perfect for homes without ductwork." },
  { icon: Thermometer, title: "Thermostats", text: "Thermostat replacement and smart thermostat upgrades for better comfort and lower bills." },
  { icon: Gauge, title: "Refrigerant & Leak Repair", text: "Leak detection, repair and recharge so your system cools like new." },
  { icon: Fan, title: "Cleaning & Maintenance", text: "Coil cleaning, drain line installs and seasonal tune-ups that keep units running longer." },
];

function Services() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-primary">Services</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-none md:text-6xl">Everything your AC needs.</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            From a midnight breakdown to a whole-home upgrade, Supreme Cooling handles it with the same care — and the same honest pricing.
          </p>
        </div>
        <img src={indoorTech.url} alt="Technician installing a ductless mini-split" className="aspect-[4/3] w-full rounded-sm border border-border object-cover" fetchPriority="high" />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="bg-card p-8">
              <Icon className={`h-9 w-9 ${i % 2 ? "text-brand-blue" : "text-primary"}`} />
              <h2 className="mt-4 text-2xl font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
          <img src={condenser.url} alt="Rheem condenser installed by Supreme Cooling" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />
          <div>
            <h2 className="text-4xl font-extrabold">Proudly serving</h2>
            <p className="mt-4 text-muted-foreground">Franklin Square, Elmont, West Hempstead, Garden City, New Hyde Park, Floral Park, Valley Stream and communities across Nassau County.</p>
            <Link to="/contact" className="mt-8 inline-flex rounded-sm bg-primary px-6 py-3 font-display font-bold uppercase tracking-wide text-primary-foreground hover:opacity-90">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
