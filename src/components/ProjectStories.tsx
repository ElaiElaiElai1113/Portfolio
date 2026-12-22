import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CodeXml } from "lucide-react";
import { WorkDialog } from "./WorkDialog";

const stories = [
  {
    project: "Synergize Business Group",
    context: "Credit marketplace",
    text: "A member retries a credit request after a timeout. Did it go through twice? I added a server-side check to prevent duplicate adjustments and a ledger so admins can trace each credit.",
    action: "Explore the ledger",
    study: "synergy",
  },
  {
    project: "EasyDrive Canada",
    context: "Vehicle inventory",
    text: "A Honda and a Toyota can have the same stock number. I added checks to the inventory sync so an update to one car won’t overwrite the other listing.",
    action: "Compare two listings",
    study: "demo",
  },
  {
    project: "Canopy · Independent demo",
    context: "Retrying saves",
    text: "I sent 16 save requests with the same request ID across two learners. Each learner got one note. The other 14 requests returned the existing receipts.",
    action: "Try the database demo",
    study: "canopy",
  },
] as const;

export function ProjectStories() {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const previous = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  function rotate(by: number) {
    setIndex((i) => (i + by + stories.length) % stories.length);
  }
  return (
    <section
      id="stories"
      tabIndex={-1}
      aria-label="Project stories"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        // WorkDialog portals bubble through React, outside the carousel DOM.
        if (!event.currentTarget.contains(event.target as Node)) return;
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const forward = event.key === "ArrowRight";
        (forward ? next : previous).current?.focus({ preventScroll: true });
        rotate(forward ? 1 : -1);
      }}
      onTouchStart={(event) => {
        if (!event.currentTarget.contains(event.target as Node)) return;
        const touch = event.touches[0];
        start.current =
          event.touches.length === 1
            ? { x: touch.clientX, y: touch.clientY }
            : null;
      }}
      onTouchCancel={() => {
        start.current = null;
      }}
      onTouchEnd={(event) => {
        if (
          !start.current ||
          !event.currentTarget.contains(event.target as Node)
        )
          return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x,
          dy = touch.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy))
          rotate(dx < 0 ? 1 : -1);
      }}
    >
      <CodeXml className="story-icon" aria-hidden="true" />
      <div className="story-nav">
        <span aria-hidden="true">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(stories.length).padStart(2, "0")}
        </span>
        <button
          ref={previous}
          aria-label="Previous story"
          onClick={() => rotate(-1)}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button ref={next} aria-label="Next story" onClick={() => rotate(1)}>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="stories" aria-live="polite" aria-atomic="true">
        {stories.map((story, i) => (
          <article
            key={story.project}
            aria-roledescription="slide"
            aria-label={i + 1 + " of " + stories.length}
            inert={index !== i}
            aria-hidden={index !== i}
          >
            <h2>
              {story.project}
              <span>{story.context}</span>
            </h2>
            <p>{story.text}</p>
            {story.study === "canopy" ? (
              <a className="text" href="/projects/canopy#database">
                {story.action} <ArrowRight aria-hidden="true" />
              </a>
            ) : (
              <WorkDialog study={story.study}>
                <button className="text">
                  {story.action} <ArrowRight aria-hidden="true" />
                </button>
              </WorkDialog>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
