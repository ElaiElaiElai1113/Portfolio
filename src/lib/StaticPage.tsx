import { FilmCredits } from "../components/FilmCredits";
import { creativeResume, films } from "./creative";
import pages from "../data/pageMeta.json";
import credentials from "../data/certifications.json";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "./site";
import { parseCaseStudy } from "./caseStudy";
import { published, studies } from "./prebuild";
const titles: Record<keyof typeof pages, string> = {
  "/": "Full-stack developer.",
  "/projects": "Projects",
  "/creative": "AI video creator",
  "/about": "The story so far",
  "/automation": "ZazaSync",
  "/experience": "Experience",
  "/contact": "Get In Touch",
  "/certifications": "Certifications & Learning",
};

export function StaticPage({ pathname }: { pathname: string }) {
  const project = published.find((p) => pathname === "/projects/" + p.slug);
  const route = pathname as keyof typeof pages;
  const list =
    pathname === "/projects"
      ? published
      : pathname === "/"
        ? published.slice(0, 6)
        : [];
  return (
    <main className="static-page">
      <nav aria-label="Portfolio">
        <a href="/">Elijah De Los Santos</a>
        {Object.entries(pages)
          .filter(([url]) => url !== "/")
          .map(([url]) => (
            <a key={url} href={url}>
              {titles[url as keyof typeof pages]}
            </a>
          ))}
      </nav>
      <h1>{project?.title ?? titles[route]}</h1>
      <p>{project?.summary ?? pages[route].description}</p>
      {project && (
        <>
          <p>
            {project.role} · {project.stack.join(" · ")}
          </p>
          {parseCaseStudy(project.case_study_md).sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              <div
                dangerouslySetInnerHTML={{
                  __html: studies[project.slug][section.id],
                }}
              />
            </section>
          ))}
        </>
      )}
      {list.length > 0 && (
        <section id="selected-work">
          <h2>{pathname === "/" ? "Selected work" : "Case studies"}</h2>
          {list.map((p) => (
            <article key={p.slug}>
              <h3>
                <a href={"/projects/" + p.slug}>{p.title}</a>
              </h3>
              <p>{p.summary}</p>
            </article>
          ))}
        </section>
      )}
      {pathname === "/certifications" && (
        <ul>
          {credentials.map((c) => (
            <li key={c.id}>
              {c.title} · {c.issuer} · {c.issue_date}
            </li>
          ))}
        </ul>
      )}
      {pathname === "/automation" && (
        <a href="/projects/zazasync">Read the ZazaSync case study</a>
      )}
      {pathname === "/experience" && (
        <ul>
          <li>
            <a href="/projects/easydrive-ecosystem">EasyDrive Canada · WarrantyHub and dealership software</a>
          </li>
          <li>
            <a href="/projects/stadiops">
              Stadiops · Group bookings and scheduling
            </a>
          </li>
          <li>
            <a href="/projects/ai-evaluation">
              Evaluating AI writing workflows
            </a>
          </li>
        </ul>
      )}
      {pathname === "/creative" && films.map(film => (
        <section key={film.id}>
          <h2>{film.title}</h2>
          <p>{film.kind} · {film.duration} seconds</p>
          <a href={film.src}>Watch {film.title}</a>
          <details><summary>Transcript</summary><p>{film.transcript}</p></details>
        </section>
      ))}
      {pathname === "/creative" && <FilmCredits />}
      {pathname === "/about" && (
        <p>
          Based in Davao, Philippines · UTC+8. I work with React, TypeScript,
          Next.js and PostgreSQL.
        </p>
      )}
      <footer>
        <a href={"mailto:" + CONTACT_EMAIL}>Email Elijah</a>
        <a href={pathname === "/creative" ? creativeResume : "/elijah-de-los-santos-resume.pdf"}>Résumé</a>
        <a href={GITHUB_URL}>GitHub</a>
        <a href={LINKEDIN_URL}>LinkedIn</a>
      </footer>
    </main>
  );
}
