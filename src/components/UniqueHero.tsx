import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { ResumeActions } from "./ResumeActions";
import { WorkDialog } from "./WorkDialog";
import { easy } from "@/lib/featuredWork";
import { useWorkAnchor } from "@/hooks/useWorkAnchor";

export function UniqueHero() {
  const work = useWorkAnchor();
  return (
    <section className="hero" aria-label="Introduction and featured project">
      <div className="bio">
        <div className="profile">
          <img src="/assets/v3/elijah.webp" width="65" height="65" alt="" />
          <div>
            <div className="name">Elijah De Los Santos</div>
            <div className="availability">
              <i />
              Open to remote work <span>Philippines · UTC+8</span>
            </div>
          </div>
        </div>
        <h1>
          Full-stack <br />
          developer<span>.</span>
        </h1>
        <p>
          I build learning platforms, marketplaces and booking systems. I work on
          AI retrieval, data access and reliable saves when connections fail.
        </p>
        <div className="actions">
          <ResumeActions compact="view" />
          <Link id="explore" className="plain" to={work}>
            Explore work <ArrowDown aria-hidden="true" />
          </Link>
        </div>
        <div className="stack" aria-label="Core technologies">
          React <i /> TypeScript <i /> Next.js <i /> PostgreSQL
        </div>
      </div>
      <article id="work" tabIndex={-1} aria-labelledby="edc">
        <div className="stage">
          <svg
            className="ripple"
            viewBox="0 0 650 390"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <path
                id="wave"
                d="M-90 210C50 -90 210 410 410 140S705 -175 815 80"
              />
            </defs>
            {Array.from({ length: 34 }, (_, i) => (
              <use key={i} href="#wave" y={i * 9 - 46} />
            ))}
          </svg>
          <a
            className="browser"
            href={easy.live_url}
            target="_blank"
            rel="noopener"
            aria-label="Visit EasyDrive Canada in a new tab"
          >
            <div className="chrome">
              <i />
              <i />
              <i />
              <span>easydrivecanada.com</span>
              <ArrowUpRight aria-hidden="true" />
            </div>
            <img
              src={easy.cover_image_url}
              alt="EasyDrive Canada marketplace"
              width="1274"
              height="717"
              fetchPriority="high"
            />
          </a>
          <WorkDialog study="demo">
            <button className="launch">
              <span>
                <Play fill="currentColor" aria-hidden="true" />
              </span>
              Compare two listings
            </button>
          </WorkDialog>
        </div>
        <div className="case-title">
          <div>
            <div className="label">Featured client work</div>
            <h2 id="edc">
              <Link to={"/projects/" + easy.slug}>EasyDrive Canada</Link>
            </h2>
          </div>
          <WorkDialog study="easy">
            <button className="plain">
              Case study <ArrowRight aria-hidden="true" />
            </button>
          </WorkDialog>
        </div>
        <p>
          Two cars can share a stock number. I added checks to keep one listing
          from overwriting the other and wrote browser tests for dealer
          bookings.
        </p>
      </article>
    </section>
  );
}
