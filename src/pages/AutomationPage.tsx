import pageMeta from "@/data/pageMeta.json";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bell, Clock, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { checks, isRestock } from "@/lib/automation";

export default function AutomationPage() {
  const [check, setCheck] = useState(checks[0]);
  const previous = 0;
  const restocked = isRestock(previous, check.units);

  return (
    <>
      <SEO {...pageMeta["/automation"]} />
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        <header className="space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-primary">Automation / Inventory monitoring</p>
          <h1 className="font-serif text-5xl sm:text-7xl font-semibold">ZazaSync</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I built inventory checks in TypeScript and Playwright. If a catalog stops loading halfway through, a missing item could still be in stock. I kept the last complete scan and marked uncertain readings as unknown.
          </p>
        </header>
        <section className="surface-paper space-y-6 p-5 sm:p-9" aria-labelledby="compare">
          <h2 id="compare" className="text-2xl font-semibold">When should an alert go out?</h2>
          <p className="text-muted-foreground">
            A sample item, the Linen tote, sold out before the 08:00 check.
            Choose the 10:00 result to compare the snapshots. This local example uses
            sample inventory and sends no notifications.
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
              ["08:00 · Last scan", previous + " units"],
              ["10:00 · New scan", check.units === null ? "No reading" : check.units + " units"],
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
            { Icon: Clock, title: "01 / Check", text: "The scan records which pages loaded. A short restock between checks can go undetected." },
            { Icon: Database, title: "02 / Record", text: "A failed scan leaves availability unknown. An explicit zero confirms that the item sold out." },
            { Icon: Bell, title: "03 / Notify", text: "I used the alert rule, product, channel and day to identify repeat notifications." },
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
