import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import projects from "../data/projects.json";
import { parseCaseStudy } from "./caseStudy";

export const published = projects.filter((p) => p.status === "published");

// Compile only checked-in Markdown. Raw HTML stays disabled. Both screen and
// print use the same output without shipping the Markdown parser to the client.
export const studies = Object.fromEntries(
  published.map((p) => {
    const { sections, toc } = parseCaseStudy(p.case_study_md);
    const subheadings = toc.filter((item) => item.level === 3);
    let index = 0;
    const html = Object.fromEntries(
      sections.map((s) => [
        s.id,
        renderToStaticMarkup(
          <Markdown
            skipHtml
            components={{
              h3: ({ children }) => (
                <h3 id={subheadings[index++]?.id}>{children}</h3>
              ),
            }}
          >
            {s.content}
          </Markdown>,
        ),
      ]),
    );
    return [p.slug, html];
  }),
);
