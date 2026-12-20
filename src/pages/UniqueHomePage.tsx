import { useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code,
  Workflow,
  Layers,
} from "lucide-react";
import { ProjectStories } from "@/components/ProjectStories";
import { UniqueHero } from "@/components/UniqueHero";
import { ArchiveDialog, WorkDialog } from "@/components/WorkDialog";
import { ContactDialog } from "@/components/ContactDialog";
import { ResumeActions } from "@/components/ResumeActions";
import { SEO } from "@/components/SEO";
import { synergy, watch, studies, regressionTestUrl } from "@/lib/featuredWork";

export default function UniqueHomePage() {
  const { hash, key } = useLocation();
  useLayoutEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.();
  }, [hash, key]);
  return (
    <div className="portfolio">
      <SEO description="Full-stack developer building web apps and automating inventory, booking and form workflows with React, TypeScript, Next.js and PostgreSQL." />
      <div className="wrap">
        <UniqueHero />
        <ProjectStories />
        <section
          id="selected-work"
          tabIndex={-1}
          className="section projects"
          aria-labelledby="selected"
        >
          <div className="row">
            <h2 id="selected">
              <Link
                to="/projects"
                aria-label="Selected work, open project archive"
              >
                Selected work
              </Link>
            </h2>
            <ArchiveDialog />
          </div>
          <div className="cards">
            <article>
              <WorkDialog study="synergy">
                <button
                  className="visual gold"
                  aria-label="Open the Synergize Business Group case study"
                >
                  <img
                    src={synergy.cover_image_url}
                    width="1265"
                    height="712"
                    alt="Synergize business credit marketplace"
                  />
                </button>
              </WorkDialog>
              <div className="label">Sole full-stack developer</div>
              <h3>
                <Link to={"/projects/" + studies.synergy.slug}>
                  Synergize Business Group
                </Link>
              </h3>
              <p>
                Admins can trace every balance change in the marketplace I
                built. Retrying the same adjustment leaves the balance
                unchanged.
              </p>
              <WorkDialog study="synergy">
                <button className="text">
                  Explore the ledger <ArrowRight aria-hidden="true" />
                </button>
              </WorkDialog>
            </article>
            <article>
              <WorkDialog study="draft">
                <button
                  className="visual violet"
                  aria-label="Explore the Setterlun University case study"
                >
                  <span className="sheet">
                    <span className="testhead">
                      Draft recovery <small>6 passed</small>
                    </span>
                    <span>
                      <Check aria-hidden="true" /> Overlapping saves
                    </span>
                    <span>
                      <Check aria-hidden="true" /> Interrupted confirmation
                    </span>
                    <span>
                      <Check aria-hidden="true" /> Account switch during save
                    </span>
                  </span>
                </button>
              </WorkDialog>
              <div className="label">Team project · Contract</div>
              <h3>
                <Link to={"/projects/" + studies.draft.slug}>
                  Setterlun University
                </Link>
              </h3>
              <p>
                I helped recover unsaved edits after a lost connection. Six
                local database checks passed, including a switch between
                accounts.
              </p>
              <WorkDialog study="draft">
                <button className="text">
                  See the recovery flow <ArrowRight aria-hidden="true" />
                </button>
              </WorkDialog>
            </article>
            <article>
              <WorkDialog study="watch">
                <button
                  className="visual mint"
                  aria-label="Open Company Watch engineering notes"
                >
                  <img
                    src={watch.cover_image_url}
                    width="1180"
                    height="648"
                    alt="Comparing two versions of an announcement"
                  />
                </button>
              </WorkDialog>
              <div className="label">Open source · Independent</div>
              <h3>
                <Link to={"/projects/" + studies.watch.slug}>
                  Company Watch
                </Link>
              </h3>
              <p>
                I built a feed reader that tracks revisions. If a publisher
                restores an earlier version, the change still appears in the
                history.
              </p>
              <div className="linkrow">
                <WorkDialog study="watch">
                  <button className="text">
                    How it works <ArrowRight aria-hidden="true" />
                  </button>
                </WorkDialog>
                <a href={regressionTestUrl} target="_blank" rel="noopener">
                  Regression test <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>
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
              I’ve been the sole full-stack developer on most of my client
              projects, from designing the database to deploying and maintaining
              the app.
            </p>
          </div>
          <div className="job">
            <div>Jun – Dec 2026</div>
            <div>
              <h3>
                <Link to={"/projects/" + studies.draft.slug}>
                  Setterlun University
                </Link>
              </h3>
              <small>Full-stack developer · Contract</small>
            </div>
            <p>
              I built course publishing and lesson progress tools, helped ship
              18 database migrations and checked that content counts stayed
              intact.
            </p>
          </div>
          <div className="job">
            <div>Apr – Sep 2026</div>
            <div>
              <h3>Stadiops</h3>
              <small>Software developer · Contract</small>
            </div>
            <p>
              On a three-developer team, I built booking and checkout features
              and fixed a bug that selected the wrong participant when two IDs
              matched.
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
                Give customers a portal to manage bookings, or build a private
                workspace for your operations team.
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
                Watch LeadFlow + OnboardNow <ArrowRight aria-hidden="true" />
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
              <ContactDialog topic="Existing system">
                <button className="text">
                  Discuss a fix <ArrowRight aria-hidden="true" />
                </button>
              </ContactDialog>
            </article>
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
                <span className="label">Stadiops</span>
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
                  Stadiops case study ↗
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
                  In one offline evaluation, the original script had 503 spoken
                  words. Adding timing instructions brought it down to 468. I
                  added a check that counted just the words the presenter would
                  say. A reviewer accepted the next version at 524 words.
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
