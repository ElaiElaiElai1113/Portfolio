import { useCallback, useImperativeHandle, useRef, useState, type Ref } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/portfolio";

type Chapters = NonNullable<Project["demo_chapters"]>;

function timestamp(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export type WalkthroughHandle = { play: (seconds?: number) => void };

export function Walkthrough({
  src, poster, title, chapters, ref, showReader = false,
}: {
  src: string;
  poster?: string;
  title: string;
  chapters?: Chapters;
  ref?: Ref<WalkthroughHandle>;
  showReader?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  // An immediate media error can precede mount while a sibling is suspended.
  const attachPlayer = useCallback((player: HTMLVideoElement | null) => {
    video.current = player;
    if (player?.error) setFailed(true);
  }, []);
  const current = chapters?.[index];
  const reader = showReader && chapters && current;

  // WebKit can discard a seek made before metadata arrives. Keep only the
  // latest choice, including when a reader moves several chapters quickly.
  const pending = useRef<number | null>(null);
  const initialSeek = useRef<number | null>(null);
  function seek(seconds: number) {
    const player = video.current;
    initialSeek.current = null;
    if (!player || player.readyState === 0) {
      pending.current = seconds;
      return;
    }
    pending.current = null;
    player.currentTime = seconds;
  }

  function play(seconds?: number) {
    const player = video.current;
    if (!player) return;
    if (seconds !== undefined) seek(seconds);
    player.scrollIntoView?.({ block: showReader ? "start" : "center" });
    player.focus({ preventScroll: true });
    void player.play().catch(() => player.focus({ preventScroll: true }));
  }
  useImperativeHandle(ref, () => ({ play }));

  // Stepping pauses the film so readers have as much time as they need.
  function step(to: number) {
    const chapter = chapters?.[to];
    if (!chapter) return;
    setIndex(to);
    if (video.current && !failed) {
      video.current.pause();
      seek(chapter.seconds);
    }
  }

  return (
    <>
      <div className={reader ? "grid items-start gap-5 lg:grid-cols-[1.8fr_1fr]" : ""}>
        <div>
          <video
            ref={attachPlayer}
            id="project-walkthrough"
            controls
            playsInline
            preload="metadata"
            aria-label={title + " walkthrough with on-screen captions"}
            className="block aspect-video w-full rounded-2xl bg-black"
            poster={poster}
            src={src}
            onError={() => setFailed(true)}
            onLoadedMetadata={() => {
              setFailed(false);
              if (pending.current !== null) {
                const target = pending.current;
                seek(target);
                if (target > 0) initialSeek.current = target;
              }
            }}
            onSeeked={(event) => {
              // Some media backends acknowledge the first seek at zero.
              // Retry that initial request once, after the decoder is ready.
              const target = initialSeek.current;
              initialSeek.current = null;
              if (target !== null && event.currentTarget.currentTime < target - 0.1) {
                seek(target);
              }
            }}
            onTimeUpdate={reader ? (event) => {
              if (failed || pending.current !== null) return;
              const time = event.currentTarget.currentTime;
              if (initialSeek.current !== null && time < initialSeek.current - 0.1) return;
              const next = chapters.findIndex(chapter => chapter.seconds > time);
              setIndex(next === -1 ? chapters.length - 1 : Math.max(0, next - 1));
            } : undefined}
          >
            <a href={src}>Open walkthrough</a>
          </video>
          <p className="mt-3 text-sm text-muted-foreground">
            {failed ? <span role="alert">Video unavailable. Read the transcript below. </span>
              : "Silent walkthrough with on-screen captions. "}
            <a className="underline" href={src}>Open video separately</a>
          </p>
        </div>
        {reader && (
          <section aria-label="Chapter reader" className="flex flex-col self-stretch rounded-2xl border bg-muted/50 p-5">
            <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              <span>Chapter {index + 1} of {chapters.length}</span>
              <span className="tabular-nums">{timestamp(current.seconds)}</span>
            </div>
            <h3 className="mb-2 mt-4 text-xl">{current.label}</h3>
            <p className="flex-1 text-base leading-relaxed">{current.text}</p>
            <div className="mt-5 flex flex-wrap justify-between gap-2">
              <Button variant="outline" className="h-11 px-3" disabled={!index} aria-label="Previous chapter" onClick={() => step(index - 1)}>
                <ChevronLeft aria-hidden /> Previous
              </Button>
              <Button variant="outline" className="h-11 px-3" disabled={index === chapters.length - 1} aria-label="Next chapter" onClick={() => step(index + 1)}>
                Next <ChevronRight aria-hidden />
              </Button>
            </div>
          </section>
        )}
      </div>
      {chapters && (
        <details className="rounded-xl border p-4">
          <summary className="cursor-pointer font-semibold">Transcript and chapters</summary>
          <ol className="mt-4 space-y-4">
            {chapters.map(({ seconds, label, text }) => (
              <li key={seconds}>
                <button className="text-left font-semibold text-primary underline" onClick={() => play(seconds)}>
                  {timestamp(seconds)} · {label}
                </button>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </details>
      )}
    </>
  );
}
