import { useWorkReturn } from "@/lib/workReturn";
import pageMeta from "@/data/pageMeta.json";
import { useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Code, Workflow, Layers } from "lucide-react";
import {HeroTen,SelectedTen} from "@/components/FrontTen";
import { ContactDialog } from "@/components/ContactDialog";
import { ResumeActions } from "@/components/ResumeActions";
import { SEO } from "@/components/SEO";
export default function UniqueHomePage() {
  const { hash, key } = useLocation();
  const origin = useWorkReturn();
  useLayoutEffect(() => {
    if (!hash || origin) return;
    const target = document.getElementById(
      hash === "#clients" || hash === "#work" ? "selected-work" : hash.slice(1),
    );
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.();
  }, [hash, key, origin]);
  return (
    <div className="portfolio">
      <SEO {...pageMeta["/"]} />
      <div className="wrap">
<HeroTen/><SelectedTen/>
        <section className="section career" id="experience" tabIndex={-1}>
          <div className="row">
            <h2>
              <Link to="/experience">Experience</Link>
            </h2>
            <ResumeActions compact="download" />
          </div>
          <div className="job">
            <div>Mar 2026 – Present</div>
            <div>
              <h3>Independent client work</h3>
              <small>Full-stack developer · Freelance</small>
            </div>
            <p>
              I built staff review screens and a job queue for two solar portals. I also connected Shopify checkout to a rewards app and built credit checks for a trading platform.
            </p>
          </div>
          <div className="job">
            <div>Jun – Dec 2026</div>
            <div>
              <h3>
                <Link to="/experience#learning-platform">
                  Confidential education platform
                </Link>
              </h3>
              <small>Full-stack developer · Contract</small>
            </div>
            <p>
              I built course publishing and progress tracking, improved lesson search and added recovery for interrupted saves.
            </p>
          </div>
          <div className="job">
            <div>May – Oct 2026</div>
            <div>
              <h3>
                <Link to="/projects/easydrive-ecosystem">
                  EasyDrive Canada <ArrowUpRight aria-hidden />
                </Link>
              </h3>
              <small>Full-stack developer · Client work</small>
            </div>
            <p>
              I fixed a vehicle import that could merge two cars, prevented double bookings and built pricing and printable contracts for WarrantyHub.
            </p>
          </div>
          <div className="job">
            <div>Apr – Sep 2026</div>
            <div>
              <h3>
                <Link to="/projects/stadiops">
                  StadiOps <ArrowUpRight aria-hidden />
                </Link>
              </h3>
              <small>Software developer · Contract</small>
            </div>
            <p>
              I fixed a checkout bug that mixed up parents and dependents with matching IDs. I added a regression test for that exact booking.
            </p>
          </div>
          <div className="endrow">
            <span>BS Information Systems · Cum Laude · 2026</span>
            <Link className="plain" to="/experience">
              Full experience <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="section" id="services" tabIndex={-1}>
          <div className="row">
            <h2>How I can help</h2>
          </div>
          <div className="cards">
            <article>
              <Layers aria-hidden="true" />
              <h3>Full-stack applications</h3>
              <p>
                Manage bookings, approve timesheets or reconcile signups in a workspace built for your team.
              </p>
              <ContactDialog topic="Web application">
                <button className="text">
                  Discuss an app <ArrowRight aria-hidden="true" />
                </button>
              </ContactDialog>
            </article>
            <article>
              <Workflow aria-hidden="true" />
              <h3>Workflow automation</h3>
              <p>
                Connect business tools, validate form submissions and resume
                interrupted work without submitting it twice.
              </p>
              <Link className="text" to="/projects/leadflow-onboardnow">
                Explore LeadFlow + OnboardNow <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text" to="/projects/onboardnow">
                Watch OnboardNow <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text" to="/projects/leadflow-ai">
                Watch LeadFlow <ArrowRight aria-hidden="true" />
              </Link>
              <ContactDialog topic="Automation">
                <button className="text">
                  Discuss a workflow <ArrowRight aria-hidden="true" />
                </button>
              </ContactDialog>
            </article>
            <article>
              <Code aria-hidden="true" />
              <h3>Existing systems</h3>
              <p>
                Trace a recurring bug, repair a data issue and add regression
                tests so the next release is easier to trust.
              </p>
              <Link className="text" to="/projects/easydrive-ecosystem#appointments">
                Try the EasyDrive booking fix <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text" to="/projects/company-watch">
                Explore Company Watch <ArrowRight aria-hidden="true" />
              </Link>
              <ContactDialog topic="Existing system">
                <button className="text">
                  Discuss a fix <ArrowRight aria-hidden="true" />
                </button>
              </ContactDialog>
            </article>
          </div>
          <div className="process9">
            <h3>What happens after you reach out?</h3>
            <ol>
              {[
                [
                  "Start with a free review",
                  "Send the goal or the steps that trigger the problem. I’ll reply within one business day with what I’d check first.",
                ],
                [
                  "Agree on the scope",
                  "We’ll agree on the cost and what success looks like before any paid diagnosis or development begins.",
                ],
                [
                  "Try it before release",
                  "You’ll get a working preview and steps to try it yourself before you approve release.",
                ],
              ].map(([title, copy], i) => (
                <li key={title}>
                  <strong>
                    0{i + 1} &nbsp; {title}
                  </strong>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        {hash === "#notes" && (
          <section
            id="notes"
            tabIndex={-1}
            className="section"
            aria-labelledby="writing"
          >
            <div className="row">
              <h2 id="writing">Engineering notes</h2>
            </div>
            <details>
              <summary>
                <span className="label">StadiOps</span>
                <span>When two people have the same ID</span>
              </summary>
              <div className="story">
                <p>
                  An account owner and a dependent can both have ID 42. If the
                  booking form remembers only the number, it loses the
                  customer’s choice.
                </p>
                <p>
                  The selection needs to keep both pieces of information. In
                  this example, compare <code>owner:42</code> with{" "}
                  <code>dependent:42</code>. Same number, different booking.
                </p>
                <p>
                  I fixed that collision in the Next.js booking flow and added a
                  regression test. The key to reproducing the bug was giving
                  both participants the same number in the test data.
                </p>
                <Link className="text" to="/projects/stadiops">
                  StadiOps case study ↗
                </Link>
              </div>
            </details>
            <details>
              <summary>
                <span className="label">AI evaluation</span>
                <span>Does the script actually fill the time?</span>
              </summary>
              <div className="story">
                <p>
                  A narration script can look long on screen and run short in
                  the studio. Camera directions and scene headings take up space
                  that the presenter never reads aloud.
                </p>
                <p>
                  I checked only the text the presenter would actually read. A draft with too little narration could then go back for revision before recording.
                </p>
                <p>
                  This gave us a quick way to flag short drafts. We still needed
                  a human review for accuracy, tone and pacing.
                </p>
                <Link className="text" to="/projects/ai-evaluation">
                  AI evaluation case study ↗
                </Link>
              </div>
            </details>
          </section>
        )}
      </div>
    </div>
  );
}
