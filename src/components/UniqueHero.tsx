import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, CirclePlay } from "lucide-react";
import { ResumeActions } from "./ResumeActions";
import type { Study } from "./WorkDialog";
import projects from "@/data/projects.json";
const easyDrive = projects.find(
  (project) =>
    project.slug === "easydrive-ecosystem" && project.status === "published",
)!;

export function UniqueHero({
  onOpen,
}: {
  onOpen: (study: Study, button: HTMLButtonElement) => void;
}) {
  return (
    <section className="intro">
      <div className="bio">
        <div className="open">Open to remote roles and freelance work</div>
        <h1>
          Full-stack{" "}
          <br />
          developer<span>.</span>
        </h1>
        <p>
          I build web apps and automate workflows for inventory, bookings and
          forms.
        </p>
        <div className="actions">
          <ResumeActions compact="view" />
          <Link className="plain" to="/#work">
            Explore work <ArrowDown aria-hidden="true" />
          </Link>
        </div>
        <div className="stack" aria-label="Core technologies">
          React <i></i> TypeScript <i></i> Next.js <i></i> PostgreSQL
        </div>
      </div>
      <article className="featured" aria-labelledby="edc">
        <div className="screen">
          <div className="browser">
            <div className="bar">
              <b></b>
              <b></b>
              <b></b>
              <span>easydrivecanada.com</span>
            </div>
            <img
              src={easyDrive.cover_image_url}
              fetchPriority="high"
              width="1274"
              height="717"
              alt="EasyDrive Canada's public car marketplace"
            />
          </div>
        </div>
        <div className="feature-info">
          <div className="tag">Featured client work</div>
          <h2 id="edc">
            <Link to="/projects/easydrive-ecosystem">EasyDrive Canada</Link>
          </h2>
          <p>
            I added checks for duplicate vehicle listings and wrote automated
            tests for dealer appointments.
          </p>
          <div className="feature-links">
            <button
              className="try"
              onClick={(e) => onOpen("demo", e.currentTarget)}
            >
              <CirclePlay aria-hidden="true" />
              Try inventory check
            </button>
            <button
              className="plain"
              onClick={(e) => onOpen("inventory", e.currentTarget)}
            >
              Case study <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
