import * as Dialog from "@radix-ui/react-dialog";
import { Fragment, useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Search,
  LayoutGrid,
} from "lucide-react";
import { published, studies, type Study } from "@/lib/featuredWork";
import { PortfolioDialog } from "./PortfolioDialog";
import { InventoryExample } from "./InventoryExample";

type View = Study | "demo";

function CaseStudy({ study, back }: { study: Study; back: boolean }) {
  const [step, setStep] = useState(0);
  const data = studies[study];
  const demo = (
    <button className="text">
      <Play aria-hidden="true" />
      Try inventory check
    </button>
  );
  return (
    <>
      <div className="label">{data.label}</div>
      <Dialog.Title>{data.title}</Dialog.Title>
      <p>{data.intro}</p>
      <div className="diagram">
        <div className="row">
          <strong>{data.name}</strong>
          <span id="progress">
            {step + 1} / {data.steps.length}
          </span>
        </div>
        <div className="steps" role="group" aria-label="Workflow steps">
          {data.steps.map(([Icon, title], i) => (
            <Fragment key={title}>
              {i > 0 && <ArrowRight aria-hidden="true" />}
              <button
                data-index={i + 1}
                aria-pressed={i === step}
                aria-controls="explain"
                onClick={() => setStep(i)}
              >
                <Icon aria-hidden="true" />
                {title}
              </button>
            </Fragment>
          ))}
        </div>
        <p id="explain" role="status">
          {data.steps[step][2]}
        </p>
      </div>
      <div className="evidence">
        <strong>{data.takeaway}</strong>
        <p>{data.proof}</p>
      </div>
      <div className="linkrow">
        {study === "easy" &&
          (back ? (
            <Dialog.Close asChild>{demo}</Dialog.Close>
          ) : (
            <WorkDialog study="demo" back>
              {demo}
            </WorkDialog>
          ))}
        {data.links.map(([label, url]) =>
          url.startsWith("/") ? (
            <Link key={label} className="text" to={url}>
              {label}
              <ArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <a
              key={label}
              className="text"
              href={url}
              target="_blank"
              rel="noopener"
            >
              {label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ),
        )}
        <Link className="text" to={"/projects/" + data.slug}>
          Full project <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

// Opening the related panel preserves the caller's inputs, step and keyboard focus.
export function WorkDialog({
  study,
  children,
  back = false,
}: {
  study: View;
  children: ReactElement;
  back?: boolean;
}) {
  const read = (
    <button type="button" className="plain">
      Case study <ArrowRight aria-hidden="true" />
    </button>
  );
  return (
    <PortfolioDialog
      type={study === "demo" ? "demo" : "study"}
      trigger={children}
    >
      {study === "demo" ? (
        <InventoryExample>
          {back ? (
            <Dialog.Close asChild>{read}</Dialog.Close>
          ) : (
            <WorkDialog study="easy" back>
              {read}
            </WorkDialog>
          )}
        </InventoryExample>
      ) : (
        <CaseStudy study={study} back={back} />
      )}
    </PortfolioDialog>
  );
}

function ProjectSearch() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = published.filter((p) =>
    [p.title, p.slug, p.role, p.category, ...(p.additional_categories ?? []), ...p.stack, ...p.tags]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
  return (
    <>
      <div className="label">Portfolio · {published.length} projects</div>
      <Dialog.Title>Project archive</Dialog.Title>
      <label className="search">
        <Search aria-hidden="true" />
        <input
          id="filter"
          type="search"
          aria-label="Search projects"
          placeholder="Search projects, roles or tools"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="row count">
        <span role="status">
          {matches.length} of {published.length} projects
        </span>
        <button
          className="text"
          id="clear"
          onClick={() => {
            setQuery("");
            document.getElementById("filter")?.focus();
          }}
        >
          Clear search
        </button>
      </div>
      <div id="entries">
        {matches.length === 0 &&
          "No matching projects. Try a different name or tool."}
        {matches.map((p) => {
          const study = (Object.keys(studies) as Study[]).find(
            (key) => studies[key].slug === p.slug,
          );
          const summary = (
            <>
              <span>
                {p.title}
                <small>
                  {[p.category, ...(p.additional_categories ?? [])].join(" · ")} · {p.delivery_label ?? p.role}
                </small>
              </span>
              <ArrowRight aria-hidden="true" />
            </>
          );
          return study && study !== "draft" ? (
            <WorkDialog key={p.slug} study={study}>
              <button>{summary}</button>
            </WorkDialog>
          ) : (
            <Link key={p.slug} to={"/projects/" + p.slug}>
              {summary}
            </Link>
          );
        })}
      </div>
      <Link className="text" to="/projects">
        Browse all project pages <ArrowRight aria-hidden="true" />
      </Link>
    </>
  );
}

export function ArchiveDialog() {
  return (
    <PortfolioDialog
      type="archive"
      trigger={
        <button className="plain">
          <LayoutGrid aria-hidden="true" />
          All {published.length} projects <ArrowRight aria-hidden="true" />
        </button>
      }
    >
      <ProjectSearch />
    </PortfolioDialog>
  );
}
