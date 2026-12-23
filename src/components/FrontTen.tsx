import { rememberWork, useWorkReturn } from "@/lib/workReturn";
import { useState, useEffect, useLayoutEffect, lazy, Suspense, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Code2,
  Github,
  ChartColumn,
  AudioLines,
  Gauge,
  Layers,
  Leaf,
  CalendarDays,
  GitPullRequest,
  LayoutGrid,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { StackArt } from "./StackArt";
import { testURL } from "@/lib/canopy";
import { ResumeActions } from "./ResumeActions";
import { ContactDialog } from "./ContactDialog";
import { regressionTestUrl } from "@/lib/featuredWork";
import { ArchiveDialog } from "./WorkDialog";
const DemoTen = lazy(async () => ({default:(await import("./DemoTen")).DemoTen}));
const work = [
  {
    art: 1,
    slug: "synergize-business-group",
    name: "Synergize",
    label: "B2B marketplace",
    scope: "Client work · Full-stack developer",
    desc: "What if two orders compete for one balance? I built a ledger that checks the buyer’s balance as each purchase posts.",
    action: "Race two purchases",
    anchor: "experiment",
    tool: Layers,
  },
  {
    art: 0,
    slug: "canopy",
    name: "Canopy",
    label: "AI learning platform",
    scope: "Independent demo · Public code",
    desc: "I built an AI tutor that checks lesson access. In a retry test, 16 requests from two learners saved exactly two notes.",
    action: "Switch learners",
    anchor: "knowledge",
    tool: Leaf,
  },
  {
    art: 4,
    slug: "easydrive-ecosystem",
    name: "EasyDrive",
    label: "Dealership software",
    scope: "Client work · Full-stack developer",
    desc: "I fixed an import that could merge two cars and added a database rule to prevent double bookings.",
    action: "Interrupt an import",
    anchor: "experiment",
    tool: Gauge,
  },
  {
    art: 3,
    slug: "internal-operations",
    name: "Operations",
    label: "Timesheets",
    scope: "Private client · Anonymized",
    desc: "I built approval and reporting tools. In a live check, every eligible Shopify signup matched the internal report, with no missing or extra IDs.",
    action: "Review a timesheet",
    anchor: "experiment",
    tool: ChartColumn,
  },
  {
    art: 2,
    slug: "stadiops",
    name: "Stadiops",
    label: "Sports booking",
    scope: "Team contribution · Frontend",
    desc: "I built group booking and coach scheduling features. I fixed a checkout bug where two people shared the same numeric ID.",
    action: "Choose a participant",
    anchor: "experiment",
    tool: CalendarDays,
  },
  {
    art: 5,
    slug: "ai-call-review",
    name: "Call review",
    label: "Applied AI",
    scope: "Assessment prototype",
    desc: "I separated transcript evidence from scoring. Correct an AI speaker label to see which assessment needs another look.",
    action: "Correct a speaker",
    anchor: "experiment",
    tool: AudioLines,
  },
];
function Scene({ id }: { id: number }) {
  if (id >= 3)
    return (
      <img
        className="scene10"
        alt=""
        src={
          "/assets/projects/" +
          ["internal-operations", "fleet-audit", "ai-call-review"][id - 3] +
          ".svg"
        }
      />
    );
  return (
    <svg
      className="scene10"
      viewBox="0 0 560 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      {id === 0 ? (
        <g transform="translate(418 116) rotate(-29)" fill="none">
          {Array.from({ length: 48 }, (_, i) => (
            <path
              key={i}
              transform={
                "rotate(" + i * 2 + ") scale(" + (0.13 + i * 0.029) + ")"
              }
              d="M0 -122C95 -126 81 -71 147 -36S181 65 96 74S67 155 -36 148S-88 89 -147 65S-178 -46 -111 -58S-74 -120 0 -122Z"
              stroke="#a6ffd1"
              strokeWidth="1.2"
              opacity={0.82 - i * 0.012}
            />
          ))}
          <circle r="9" fill="#e3faad" />
          <circle r="18" stroke="#deff9e" fill="none" />
        </g>
      ) : id === 1 ? (
        <g transform="translate(405 99) rotate(-18)">
          <defs>
            <linearGradient id="tkn" x2="1" y2=".3">
              <stop stopColor="#f2b65a" />
              <stop offset=".25" stopColor="#fff2bf" />
              <stop offset=".53" stopColor="#ec9e32" />
              <stop offset=".76" stopColor="#ffc454" />
              <stop offset="1" stopColor="#ffe5a4" />
            </linearGradient>
          </defs>
          {[4, 3, 2, 1, 0].map((a) => (
            <g
              key={a}
              transform={"translate(" + a * -10 + " " + (a * 29 - 50) + ")"}
            >
              <path d="M-94 0v10a94 46 0 0 0 188 0v-10" fill="url(#tkn)" />
              <ellipse
                rx="94"
                ry="46"
                fill="#fbbe50"
                stroke="#ffe9ad"
                strokeWidth="2"
              />
              <ellipse
                rx="79"
                ry="36"
                fill="url(#tkn)"
                stroke="#da8c25"
                strokeWidth="1.5"
              />
              <path
                d="M-32 7H16L6 15M32 -7H-16L-6 -15"
                fill="none"
                stroke="#bc7029"
                strokeWidth="6"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      ) : id === 2 ? (
        <g transform="translate(396 92) rotate(-28)">
          <rect
            x="-100"
            y="-171"
            width="205"
            height="360"
            fill="#c8ee51"
            stroke="white"
            strokeWidth="3"
          />
          <path
            d="M-85 -171V189M90 -171V189M-85 -95H90M-85 110H90M2 -95V110M-110 7H115"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
          <circle cx="40" cy="7" r="23" fill="#224728" />
          <path
            d="M21 -5q25 15 12 33M47 -15q-13 21 11 32"
            fill="none"
            stroke="#c9f979"
            strokeWidth="2.8"
          />
        </g>
      ) : (
        <g transform="translate(391 103)">
          {Array.from({ length: 30 }, (_, i) => (
            <path
              key={i}
              d="M-173 169C-111 -33 113 110 180 -176"
              transform={"translate(" + (i * 3 - 41) + " " + (i * 3 - 42) + ")"}
              stroke="#eee3ff"
              strokeWidth="1"
              fill="none"
              opacity=".65"
            />
          ))}
          {[-68, 60].map((x, i) => (
            <g key={x} transform={"translate(" + x + " " + (i ? -9 : 39) + ")"}>
              <rect
                x="-26"
                y="-26"
                width="52"
                height="52"
                rx="15"
                fill="#fefaff"
              />
              <path
                stroke="#6242b2"
                strokeWidth="4"
                d="M-10 0L-3 8L12 -9"
                fill="none"
              />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
export function HeroTen() {
  return (
    <section className="hello10">
      <div className="intro10">
        <div className="by10">
          <img src="/assets/v3/elijah.webp" alt="" width="58" height="58" />
          <div>
            <strong>
              <Link to="/about">Elijah De Los Santos</Link>
              <ResumeActions compact="view" viewClassName="quickResume" label="Résumé" />
            </strong>
            <span>
              <i />
              Open to remote work <em>·</em> <span>Philippines, UTC+8</span>
            </span>
          </div>
        </div>
        <h1>
          Full-stack
          <br />
          <span>developer.</span>
        </h1>
        <p>
          I build booking systems, marketplaces and AI tools that keep records consistent when requests overlap.
        </p>
        <Link className="teamLink" to="/#experience">
          Experience <span>Freelance &amp; team contracts</span> <ArrowDown aria-hidden="true" />
        </Link>
        <div className="paths10">
          <Link className="btn blue" to="/#clients">
            Client work <ArrowDown />
          </Link>
          <Link className="btn outline10" to="/#proof">
            <Code2 /> Code &amp; tests
          </Link>
        </div>
        <div className="tools10">
          <span>
            <svg className="reactIcon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
              {[0, 60, 120].map((angle) => (
                <ellipse key={angle} cx="12" cy="12" rx="11" ry="4.2" transform={"rotate(" + angle + " 12 12)"} />
              ))}
            </svg>
            React
          </span>
          <span>
            <i aria-hidden="true">TS</i>TypeScript
          </span>
          <span>
            <i aria-hidden="true">N</i>Next.js
          </span>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
            </svg>
            PostgreSQL
          </span>
        </div>
      </div>
      <StackArt />
    </section>
  );
}
export function SelectedTen() {
  const { hash, key } = useLocation();
  const origin = useWorkReturn();
  const [mode, filter] = useState(origin?.mode ?? (hash === "#clients" ? 1 : 0));
  const [expanded, expand] = useState(Boolean(origin));
  const workSection = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!origin) {
      if (hash === "#clients" || hash === "#selected-work")
        filter(hash === "#clients" ? 1 : 0);
      return;
    }
    filter(origin.mode);
    expand(true);
    const frame = requestAnimationFrame(() => {
      const link = Array.from(workSection.current?.querySelectorAll("a") ?? [])
        .find(a => a.getAttribute("href") === origin.href);
      if (!link) return;
      link.focus({ preventScroll: true });
      const rect = link.getBoundingClientRect();
      const top = Math.max(82, Math.min(origin.top, window.innerHeight - rect.height - 60));
      window.scrollBy({ top: rect.top - top, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [key, hash, origin]);
  const [example, choose] = useState("internal-operations");
  const examples = useRef<HTMLElement>(null);
  const [ready, load] = useState(false);
  useEffect(()=>{
    if(ready) return;
    if(!window.IntersectionObserver || hash==="#stories") { load(true); return; }
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)) load(true);
    },{rootMargin:"400px"});
    if(examples.current) observer.observe(examples.current);
    return ()=>observer.disconnect();
  },[hash,ready]);
  return (
    <>
      <section
        className="selected10"
        ref={workSection}
        onClickCapture={event => {
          if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="/projects/"]');
          // Dialog portals bubble through this section, but their links are outside the list.
          if (link && !link.target && event.currentTarget.contains(link))
            rememberWork(key, link, mode);
        }}
        id="selected-work"
        aria-labelledby="work-title"
        tabIndex={-1}
      >
        <div className="row">
          <h2 id="work-title">Selected work</h2>
          <ArchiveDialog />
        </div>
        <div className="workActions">
          <div className="filters10" role="group" aria-label="Filter highlights">
            {["All highlights", "Client work", "AI & demos"].map((label, i) => (
              <button
                key={label}
                aria-pressed={mode === i}
                onClick={() => filter(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="workInquiries">
            <ContactDialog topic="Web application">
              <button className="text">
                Planning a new app? <ArrowRight aria-hidden="true" />
              </button>
            </ContactDialog>
            <ContactDialog topic="Existing system">
              <button className="text">
                Need a fix? <ArrowRight aria-hidden="true" />
              </button>
            </ContactDialog>
          </div>
        </div>
        <div className={"tiles10" + (expanded || mode ? "" : " compact16")} id="featured-grid">
          {work.map(
            ({
              art,
              slug,
              name,
              label,
              scope,
              desc,
              action,
              anchor,
              tool: Icon,
            }) =>
              (mode === 1 && [0, 5].includes(art)) ||
              (mode === 2 && ![0, 5].includes(art)) ? null : (
                <article key={slug}>
                  <Link state={{ workOrigin: key }}
                    className={"cover10 cover" + art}
                    to={"/projects/" + slug}
                    aria-label={"Read about " + name}
                  >
                    <Scene id={art} />
                    <small>
                      <Icon />
                      {label}
                    </small>
                    <h3>{name}</h3>
                  </Link>
                  <div className="descr10">
                    <small>{scope}</small>
                    <p>{desc}</p>
                    <div>
                      <Link state={{ workOrigin: key }} to={"/projects/" + slug + "#" + anchor}>
                        {action} <ArrowRight />
                      </Link>
                      {art === 0 ? (
                        <a href={testURL} target="_blank" rel="noreferrer">
                          Retry test <ArrowUpRight />
                        </a>
                      ) : slug === "internal-operations" ? (
                        <Link state={{ workOrigin: key }} to="/projects/internal-operations#checking-the-live-signup-report">
                          Report check <ArrowUpRight />
                        </Link>
                      ) : (
                        <Link state={{ workOrigin: key }} to={"/projects/" + slug + "#case-study"}>
                          Case study <ArrowUpRight />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ),
          )}
        </div>
        {mode !== 2 ? (
          <article className={"mobileFeature" + (expanded || mode ? "" : " compact16")} id="mobile-work">
            <Link state={{ workOrigin: key }}
              className="phoneArt"
              aria-label="Read about Yaya and Driver"
              to="/projects/yaya-driver"
            >
              <img alt="" src="/assets/projects/yaya-driver.svg" />
            </Link>
            <div>
              <small className="kicker10">
                Mobile &amp; web · Staging project
              </small>
              <h3>Yaya &amp; Driver</h3>
              <p>
                I extended an existing hiring app with worker profiles, employer
                approvals and private offers. See what happens when an offer
                changes mid-reply.
              </p>
              <Link state={{ workOrigin: key }} to="/projects/yaya-driver#experiment">
                Review an offer <ArrowRight />
              </Link>
            </div>
          </article>
        ) : (
          <div className="client10 extra10">
            <Link state={{ workOrigin: key }} to="/projects/leadflow-onboardnow#experiment">
              LeadFlow + OnboardNow <ArrowUpRight />
            </Link>
            <Link state={{ workOrigin: key }} to="/projects/company-watch">
              Company Watch <ArrowUpRight />
            </Link>
          </div>
        )}
        {mode === 0 && <button className="reveal16 btn" aria-expanded={expanded} aria-controls="featured-grid mobile-work" onClick={() => {
          if (!expanded) requestAnimationFrame(() => workSection.current?.querySelector<HTMLAnchorElement>(".tiles10 article:nth-child(4) a")?.focus());
          else workSection.current?.scrollIntoView({block:"start"});
          expand(!expanded);
        }}>{expanded ? "Show three highlights" : "Show four more projects"} <ArrowDown /></button>}
        {mode === 1 && (
          <div className="client10 extra10">
            <Link state={{ workOrigin: key }} to="/projects/pvdocs#experiment">
              pvDOCS · Automation <ArrowUpRight />
            </Link>
            <Link state={{ workOrigin: key }} to="/projects/medellin-rewards#experiment">
              Medellín · Rewards <ArrowUpRight />
            </Link>
            <Link state={{ workOrigin: key }} to="/projects/innerfire-co#experiment">
              Innerfire · Shopify <ArrowUpRight />
            </Link>
          </div>
        )}
      </section>
      <section id="proof" className="proof10" tabIndex={-1}>
        <div className="row">
          <h2>Code &amp; tests</h2>
          <a
            href="https://github.com/ElaiElaiElai1113"
            target="_blank"
            rel="noreferrer"
          >
            <Github /> GitHub <ArrowUpRight />
          </a>
        </div>
        {[
          [
            "Canopy",
            "Two learners used the same request ID. 16 simultaneous requests saved two notes and returned 14 replays.",
            testURL,
          ],
          [
            "Company Watch",
            "A failed refresh kept the last successful sync time. The saved item survived a retry and restart.",
            regressionTestUrl,
          ],
          [
            "OnboardNow",
            "Five simultaneous requests for the same move-in created one project and queued one invitation.",
            "https://github.com/ElaiElaiElai1113/onboardnow/blob/66a298ed63391e2af9423f14607dddcfbf3717e6/tests/test_workflow.py#L488-L550",
          ],
        ].map(([name, description, url]) => (
          <a
            className="git10"
            aria-label={name + " — " + description + " Read test on GitHub"}
            key={name}
            href={url}
            rel="noreferrer"
            target="_blank"
          >
            <strong>
              <GitPullRequest />
              {name}
            </strong>
            <span>{description}</span>
            <b>
              Read test <ArrowUpRight />
            </b>
          </a>
        ))}
        <Link className="git10" to="/projects/synergize-business-group#transaction-lab">
          <strong><GitPullRequest/>Credit race</strong>
          <span>Two orders, one balance. Run two simultaneous SQLite transactions and inspect the debits.</span>
          <b>Run the lab <ArrowRight /></b>
        </Link>
        <Link className="git10 report16" to="/projects/internal-operations#checking-the-live-signup-report">
          <strong><ChartColumn />Signup report</strong>
          <span>Every eligible Shopify signup matched the internal report in a December 2026 check.</span>
          <b>See the check <ArrowUpRight /></b>
        </Link>
        <div className="browse10">
          <Link
            to="/projects"
            aria-label="Browse the archive · open project archive"
          >
            <LayoutGrid />
            Browse the archive <ArrowRight />
          </Link>
          <ResumeActions compact="view" viewClassName="resume10" />
        </div>
      </section>
      <section
        className="deep10"
        id="stories"
        ref={examples}
        onFocus={()=>load(true)}
        aria-labelledby="examples-title"
        tabIndex={-1}
      >
        <span className="kicker10">Interactive examples</span>
        <h2 id="examples-title">What happens when things go wrong?</h2>
        <p>
          Try a failure, then see how the system responds. These examples run in
          your browser with sample data.
        </p>
        <div className="examples10" role="group" aria-label="Choose a sample">
          {[
            ["internal-operations", "Approvals"],
            ["medellin-rewards", "Rewards"],
            ["report", "Reporting"],
            ["easydrive-ecosystem", "Inventory"],
            ["pvdocs", "Form recovery"],
            ["mobile", "Mobile checkout"],
            ["ai-call-review", "AI review"],
          ].map(([key, label]) => (
            <button
              key={key}
              aria-pressed={key === example}
              onClick={() => {load(true); choose(key);}}
            >
              {label}
            </button>
          ))}
        </div>
        <Suspense fallback={<p role="status">Loading example…</p>}>
          {ready ? <DemoTen key={example} slug={example} home /> : <div className="min-h-96" aria-hidden="true" />}
        </Suspense>
      </section>
    </>
  );
}
