import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bell, Clock, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const checks = [
  { label: "Still out", units: 0 },
  { label: "Restocked", units: 8 },
  { label: "Check failed", units: null },
];

export default function AutomationPage() {
  const [check, setCheck] = useState(checks[0]);
  const previous = 0;
  const restocked = previous === 0 && check.units !== null && check.units > 0;

  return (
    <>
      <SEO
        title="ZazaSync inventory automation"
        description="See how a TypeScript Cloudflare Worker checks inventory every two hours, stores snapshots in D1 and queues restock alerts."
      />
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        <header className="space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-primary">Automation / Inventory monitoring</p>
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-7xl font-semibold">ZazaSync</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I built a TypeScript worker that checks inventory every two hours. A single
            reading tells you what’s in stock. Two readings tell you what came back.
          </p>
        </header>
        <section className="surface-paper space-y-6 p-5 sm:p-9" aria-labelledby="compare">
          <h2 id="compare" className="text-2xl font-semibold">When should an alert go out?</h2>
          <p className="text-muted-foreground">
            A sample item, the Linen tote, sold out before the 08:00 check.
            Choose the 10:00 result to compare the snapshots. This local example uses
            fictional data and sends no notifications.
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="10:00 inventory check">
            {checks.map(option => (
              <Button key={option.label} aria-pressed={option === check}
                variant={option === check ? "default" : "outline"}
                className="rounded-full" onClick={() => setCheck(option)}>
                {option.label}
              </Button>
            ))}
          </div>
          <p role="status" className="text-primary font-medium">
            {check.units === null
              ? "Stock unknown. A failed check cannot confirm a restock."
              : restocked
                ? "Alert queued. The item went from sold out to available."
                : "No alert. Both checks found an empty shelf."}
          </p>
          <dl className="grid gap-5 border-y border-border py-6 sm:grid-cols-3">
            {[
              ["08:00 · D1 snapshot", previous + " units"],
              ["10:00 · Worker", check.units === null ? "No reading" : check.units + " units"],
              ["Restock queue", restocked ? "1 new alert" : "No change"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-2xl font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <ol className="grid gap-8 sm:grid-cols-3">
          {[
            { Icon: Clock, title: "01 / Check", text: "A scheduled Cloudflare Worker reads the catalog. A short restock between runs can go undetected." },
            { Icon: Database, title: "02 / Record", text: "D1 stores the inventory snapshots. Crawl status helps distinguish a failed read from zero stock." },
            { Icon: Bell, title: "03 / Notify", text: "The worker queues a restock alert so notification delivery can happen separately from collection." },
          ].map(({ Icon, title, text }) => (
            <li key={title} className="space-y-3">
              <Icon aria-hidden="true" className="text-primary" />
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-4">
          <Button asChild className="rounded-full"><Link to="/projects/zazasync">ZazaSync case study <ArrowRight /></Link></Button>
          <Button asChild variant="outline" className="rounded-full"><Link to="/projects/pvdocs">Explore Playwright automation</Link></Button>
        </div>
      </div>
    </>
  );
}
