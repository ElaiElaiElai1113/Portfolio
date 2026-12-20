import { ArrowDown } from "lucide-react";
import { Lab } from "./Lab";
import { Link } from "react-router-dom";
import { ResumeActions } from "./ResumeActions";
import { useWorkAnchor } from "@/hooks/useWorkAnchor";

export function UniqueHero() {
  const work = useWorkAnchor();
  return (
    <section
      className="hero hero9"
      aria-label="Introduction and featured project"
    >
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
          Full-stack
          <br />
          <span>developer.</span>
        </h1>
        <p>
          I build web apps and AI tools that catch reporting errors, prevent
          duplicate credits and recover lost work.
        </p>
        <div className="actions">
          <Link id="explore" className="btn blue" to={work}>
            Explore work <ArrowDown aria-hidden />
          </Link>
          <ResumeActions compact="view" viewClassName="plain" />
        </div>
        <div className="stack" aria-label="Core technologies">
          React <i /> TypeScript <i /> Next.js <i /> PostgreSQL
        </div>
      </div>
      <Lab />
    </section>
  );
}
