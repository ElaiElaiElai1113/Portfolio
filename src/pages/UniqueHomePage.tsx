import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { UniqueHero } from "@/components/UniqueHero";
import { WorkDialog, type Study } from "@/components/WorkDialog";
import { ResumeActions } from "@/components/ResumeActions";
import { SEO } from "@/components/SEO";
import projects from "@/data/projects.json";

const company = projects.find(
  (project) =>
    project.status === "published" && project.slug === "company-watch",
)!;

export default function UniqueHomePage() {
  const { hash, key } = useLocation();
  const opener = useRef<HTMLElement | null>(null);
  const [study, setStudy] = useState<Study | null>(null);
  function openStudy(study: Study, button: HTMLButtonElement) {
    opener.current = button;
    setStudy(study);
  }
  useLayoutEffect(() => {
    setStudy(null);
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.();
  }, [hash, key]);
  return (
    <div className="portfolio">
      <SEO description="Full-stack developer building web apps and automating inventory, booking and form workflows with React, TypeScript, Next.js and PostgreSQL." />
      <div className="wrap">
        <UniqueHero onOpen={openStudy} />
        <section
          className="lower"
          tabIndex={-1}
          id="work"
          aria-labelledby="selected"
        >
          <div className="row">
            <h2 id="selected">Selected work</h2>
            <Link className="plain" to="/projects">
              Project archive <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="work-grid">
            <article>
              <div
                className="art draft"
                aria-label="Illustration of the draft recovery checks"
              >
                <div className="sheet">
                  <div className="test-title">
                    <strong>Draft recovery</strong>
                    <small>6 checks passed</small>
                  </div>
                  <div>
                    <Check aria-hidden="true" />
                    Overlapping saves
                  </div>
                  <div>
                    <Check aria-hidden="true" />
                    Interrupted confirmation
                  </div>
                  <div>
                    <Check aria-hidden="true" />
                    Account switch during save
                  </div>
                </div>
              </div>
              <div className="tag">Team project &nbsp; / &nbsp; PostgreSQL</div>
              <h3>
                <Link to="/projects/draft-recovery">Setterlun University</Link>
              </h3>
              <p>
                I helped build draft recovery for interrupted saves and tested
                what happens when a member switches accounts.
              </p>
              <button
                className="text-action"
                onClick={(e) => openStudy("drafts", e.currentTarget)}
              >
                Read case study <ArrowRight aria-hidden="true" />
              </button>
            </article>
            <article>
              <div className="art watch">
                <img
                  src={company.cover_image_url}
                  loading="lazy"
                  width="1180"
                  height="648"
                  alt="Comparing two versions of a company announcement in Company Watch"
                />
              </div>
              <div className="tag">
                Open source &nbsp; / &nbsp; React, TypeScript
              </div>
              <h3>
                <Link to="/projects/company-watch">Company Watch</Link>
              </h3>
              <p>
                I built a research inbox that keeps previous announcements so
                you can compare what changed between revisions.
              </p>
              <a className="text-action" href={company.live_url}>
                Try the demo <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="plain repo" href={company.repo_url}>
                View source <ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>
        <section className="lower" tabIndex={-1} id="experience">
          <div className="row">
            <h2>
              <Link to="/experience">Experience</Link>
            </h2>
            <ResumeActions compact="download" />
          </div>
          <div className="job">
            <span>Mar 2026 – Present</span>
            <div>
              <h3>Independent client work</h3>Full-stack developer
            </div>
            <p>
              Built inventory checks for EasyDrive and automated form
              submissions with session recovery for pvDOCS.
            </p>
          </div>
          <div className="job">
            <span>Jun – Dec 2026</span>
            <div>
              <h3>Setterlun University</h3>Full-stack developer
            </div>
            <p>
              Built course publishing and lesson progress tools. Helped release
              18 database migrations and checked content counts.
            </p>
          </div>
          <div className="job">
            <span>Apr – Sep 2026</span>
            <div>
              <h3>Stadiops</h3>Software developer
            </div>
            <p>
              Built participant selection and checkout features. Added a
              regression test for people with matching numeric IDs.
            </p>
          </div>
        </section>
        {hash === "#notes" && (
          <section
            id="notes"
            tabIndex={-1}
            className="lower"
            aria-labelledby="writing"
          >
            <div className="row">
              <h2 id="writing">Engineering notes</h2>
            </div>
            <details>
              <summary>
                <span className="tag">Stadiops</span>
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
                <Link className="text-action" to="/projects/stadiops">
                  Stadiops case study ↗
                </Link>
              </div>
            </details>
            <details>
              <summary>
                <span className="tag">AI evaluation</span>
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
                <Link className="text-action" to="/projects/ai-evaluation">
                  AI evaluation case study ↗
                </Link>
              </div>
            </details>
          </section>
        )}
      </div>
      <WorkDialog
        study={study}
        onChange={setStudy}
        restoreFocus={() => opener.current?.focus({ preventScroll: true })}
      />
    </div>
  );
}
