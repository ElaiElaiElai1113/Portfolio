import pageMeta from "@/data/pageMeta.json";
import { useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Code, Workflow, Layers } from "lucide-react";
import { testURL } from "@/lib/canopy";
import { ProjectStories } from "@/components/ProjectStories";
import { UniqueHero } from "@/components/UniqueHero";
import { ArchiveDialog, WorkDialog } from "@/components/WorkDialog";
import { ContactDialog } from "@/components/ContactDialog";
import { ResumeActions } from "@/components/ResumeActions";
import { SEO } from "@/components/SEO";
import { canopy, synergy, studies, leadFlow, easy } from "@/lib/featuredWork";

export default function UniqueHomePage() {
  const { hash, key } = useLocation();
  useLayoutEffect(() => {
    if (!hash) return;
    const target = document.getElementById(
      hash === "#work" ? "selected-work" : hash.slice(1),
    );
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.();
  }, [hash, key]);
  return (
    <div className="portfolio">
      <SEO {...pageMeta["/"]} />
      <div className="wrap">
        <UniqueHero />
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
          <article className="flagship">
            <div className="flag-main">
              <div className="label">{canopy.delivery_label}</div>
              <h3>
                <Link to="/projects/canopy">
                  Canopy
                  <ArrowUpRight aria-hidden />
                </Link>
              </h3>
              <p>
                I built course publishing and progress tracking on a learning
                platform team. I created Canopy independently to show how I
                protect learner data and recover interrupted work.
              </p>
              <Link className="flag-tech" to="/projects/canopy#architecture">
                React · Node.js · PostgreSQL · WebRTC{" "}
                <ArrowUpRight aria-hidden />
              </Link>
              <div className="flag-links">
                <Link to="/projects/canopy#knowledge">
                  Explore the learning platform <ArrowRight aria-hidden />
                </Link>
                <a href={testURL} target="_blank" rel="noreferrer">
                  Read the retry test <ArrowUpRight aria-hidden />
                </a>
              </div>
            </div>
            <div className="flag-menu">
              <Link
                className="flag-art"
                to="/projects/canopy"
                aria-label="Open the Canopy case study"
              >
                <img
                  src={canopy.cover_image_url}
                  alt={canopy.cover_alt}
                  width="1280"
                  height="720"
                />
              </Link>
            </div>
          </article>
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
              <Link
                className="text"
                to="/projects/synergize-business-group#ledger"
              >
                Try a credit adjustment <ArrowRight aria-hidden />
              </Link>
              <Link
                className="text"
                to="/projects/synergize-business-group#reliability-and-security"
              >
                Read the case study <ArrowRight aria-hidden />
              </Link>
            </article>
            <article>
              <Link
                className="visual violet"
                to="/projects/leadflow-ai"
                aria-label="Open the LeadFlow walkthrough"
              >
                <img
                  src={leadFlow.cover_image_url}
                  alt={leadFlow.cover_alt}
                  width="1280"
                  height="720"
                />
              </Link>
              <div className="label">Independent demo · AI automation</div>
              <h3>
                <Link to="/projects/leadflow-ai">LeadFlow / RentalOps</Link>
              </h3>
              <p>
                If the CRM goes offline, the dashboard saves each rental inquiry
                for retry. I built nine n8n workflows, from lead intake to
                tenant onboarding.
              </p>
              <Link className="text" to="/projects/leadflow-onboardnow">
                See the move-in handoff <ArrowRight aria-hidden />
              </Link>
              <div className="linkrow">
                <Link className="text" to="/projects/leadflow-ai">
                  See the workflow <ArrowRight aria-hidden="true" />
                </Link>
                <a
                  href={leadFlow.repo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
            <article>
              <Link
                className="visual mint"
                to="/projects/easydrive-ecosystem"
                aria-label="Open EasyDrive Canada"
              >
                <img
                  src={easy.cover_image_url}
                  alt="EasyDrive Canada marketplace"
                  width="1274"
                  height="717"
                />
              </Link>
              <div className="label">Client work · Inventory sync</div>
              <h3>
                <Link to="/projects/easydrive-ecosystem">EasyDrive Canada</Link>
              </h3>
              <p>
                Two cars can share a stock number. I added checks to keep one
                listing from overwriting another and wrote browser tests for
                dealer bookings.
              </p>
              <Link className="text" to="/projects/easydrive-ecosystem#compare">
                Compare two listings <ArrowRight aria-hidden />
              </Link>
              <Link
                className="text"
                to="/projects/easydrive-ecosystem#inventory-matching"
              >
                Inventory matching <ArrowRight aria-hidden />
              </Link>
            </article>
          </div>
        </section>
        <ProjectStories />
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
                <Link to="/experience#learning-platform">
                  Learning platform · Team contract
                </Link>
              </h3>
              <small>Full-stack developer · Contract</small>
            </div>
            <p>
              I built course publishing and lesson progress tools, helped ship
              database migrations and checked that content counts stayed intact.
            </p>
          </div>
          <div className="job">
            <div>Apr – Sep 2026</div>
            <div>
              <h3>
                <Link to="/projects/stadiops">
                  Stadiops <ArrowUpRight aria-hidden />
                </Link>
              </h3>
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
                  "Reproduce the issue",
                  "Tell me what went wrong and what you expected. I’ll trace where the workflow breaks.",
                ],
                [
                  "Agree on the scope",
                  "I’ll share a proposed fix and an estimate so you can decide what to approve.",
                ],
                [
                  "Try it before release",
                  "You’ll get a preview, the test steps and a chance to approve the fix before it goes live.",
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
