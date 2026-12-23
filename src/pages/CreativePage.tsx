import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Download, Play, X } from "lucide-react";
import { ContactDialog } from "@/components/ContactDialog";
import { SEO } from "@/components/SEO";
import pageMeta from "@/data/pageMeta.json";
import audio from "@/data/creativeAudio.json";
import { creativeResume, films, type Film } from "@/lib/creative";
import { FilmCredits } from "@/components/FilmCredits";
import { track } from "@/lib/measurement";
import "./creative.css";

function time(seconds: number) {
  return "0:" + String(seconds).padStart(2, "0");
}

type Clip = { film: Film; start: number; version: number };
const hooks = ["Small desk. Big sound.", "Less room? Turn it up.", "This is PULSE."];

function captions(hook: string) {
  const lines = [hook, "One dial. All yours.", "On repeat.", "Pulse. Explore the speaker."];
  const stamp = (i: number) => "00:00:" + String(i * 3).padStart(2, "0") + ",000";
  const file = lines
    .map((line, i) => [i + 1, stamp(i) + " --> " + stamp(i + 1), line, ""].join("\r\n"))
    .join("\r\n");
  return "data:text/plain;charset=utf-8," + encodeURIComponent(file);
}

function Player({ film, start, version }: Clip) {
  const [index, choose] = useState(version);
  const media = useRef<HTMLVideoElement>(null);
  const position = useRef(start);
  const resume = useRef(true);
  const logged = useRef(false);
  const pendingSeek = useRef(0);
  const source = film.id === "webb" && index === 1;
  const options =
    film.id === "webb"
      ? ["Edited", "Source crop"]
      : film.id === "pulse"
        ? ["Scale", "Question", "Brand"]
        : [];
  const src = source
    ? "/assets/creative/source.mp4"
    : index
      ? "/assets/creative/pulse-" + (index === 1 ? "b" : "c") + ".mp4"
      : film.src;
  const transcript = film.id === "pulse" ? film.transcript.replace(hooks[0], hooks[index]) : film.transcript;
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  return (
    <>
      <div className="film-heading">
        <Dialog.Title>{film.title}</Dialog.Title>
        <Dialog.Close aria-label="Close video">
          <X />
        </Dialog.Close>
      </div>
      {options.length > 0 && (
        <div className="versions16" role="group" aria-label="Video version">
          {options.map((label, i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => {
                if (index === i) return;
                const video = media.current;
                position.current = film.id === "webb" && video && !video.ended ? video.currentTime : 0;
                resume.current = film.id === "pulse" || !video?.paused || video.ended;
                pendingSeek.current = 0;
                logged.current = false;
                setFailed(false);
                choose(i);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="film-body">
        {failed ? (
          <div className="film-recovery" role="alert">
            <p>Video unavailable. Try again or read the transcript below.</p>
            <button
              onClick={() => {
                retry(attempt + 1);
                setFailed(false);
              }}
            >
              Retry video
            </button>
          </div>
        ) : (
          <video
            ref={media}
            key={src + attempt}
            src={src}
            poster={film.id === "webb" ? undefined : film.poster}
            preload="auto"
            controls
            playsInline
            autoPlay={resume.current}
            aria-label={film.title + (source ? " source crop" : " with on-screen captions")}
            onPlaying={() => {
              if (!logged.current) {
                track("play");
                logged.current = true;
              }
            }}
            onEnded={() => track("completed")}
            onLoadedMetadata={(event) => {
              if (position.current && resume.current) event.currentTarget.currentTime = position.current;
            }}
            onCanPlay={(event) => {
              // A paused WebKit video can reset an early metadata seek to frame zero.
              const target = position.current;
              position.current = 0;
              if (target && !resume.current) pendingSeek.current = target;
              if (target && Math.abs(event.currentTarget.currentTime - target) > 0.1)
                event.currentTarget.currentTime = target;
            }}
            onSeeked={(event) => {
              const video = event.currentTarget;
              const target = pendingSeek.current;
              pendingSeek.current = 0;
              if (target && video.paused && video.currentTime === 0) {
                requestAnimationFrame(() => {
                  if (video === media.current && video.paused && !video.seeking && video.currentTime === 0)
                    video.currentTime = target;
                });
              }
            }}
            onError={() => setFailed(true)}
          />
        )}
        <Dialog.Description>
          {film.kind} · {time(film.duration)}
        </Dialog.Description>
        <details open={failed || undefined}>
          <summary>Transcript</summary>
          <p>{transcript}</p>
        </details>
      </div>
    </>
  );
}

// Each column represents 200 ms of the recorded soundtrack.
function Waveform({ bars }: { bars: number[] }) {
  return (
    <svg className="soundwave" viewBox={`0 0 ${bars.length * 4} 100`} preserveAspectRatio="none" aria-hidden>
      {bars.map((level, i) => (
        <rect key={i} x={i * 4} y={50 - level / 2} width={2.7} height={Math.max(3, level)} rx={1} />
      ))}
    </svg>
  );
}

export default function CreativePage() {
  const [selected, select] = useState<Film>(films[2]);
  const [clip, setClip] = useState<Clip | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const { hash, key } = useLocation();
  const play = (film: Film, start: number, trigger: HTMLButtonElement, version = 0) => {
    opener.current = trigger;
    select(film);
    setClip({ film, start, version });
  };
  const [hook, setHook] = useState(0);
  const card = (film: Film) => (
    <button
      key={film.id}
      className={"reel " + film.id}
      aria-label={`Play ${film.title}, ${film.kind}, ${film.duration} seconds`}
      aria-haspopup="dialog"
      onClick={(e) => play(film, 0, e.currentTarget)}
    >
      <img
        loading={film.id === "pulse" || film.id === "umbra" ? "eager" : "lazy"}
        src={film.poster}
        alt=""
        width="810"
        height="1440"
      />
      <span className="reel-time">{time(film.duration)}</span>
      <span className="reel-info">
        <span className="reel-play">
          <Play aria-hidden />
        </span>
        <strong>{film.title}</strong>
        <span>{film.kind}</span>
      </span>
    </button>
  );
  useLayoutEffect(() => {
    if (hash !== "#videos" && hash !== "#process" && hash !== "#edit-lab") return;
    const section = document.getElementById(hash.slice(1));
    section?.focus({ preventScroll: true });
    section?.scrollIntoView?.({ block: "start" });
  }, [hash, key]);

  return (
    <div className="portfolio creative15">
      <SEO {...pageMeta["/creative"]} />
      <div className="wrap">
        <section id="videos" tabIndex={-1} aria-label="Video portfolio" className="studio">
          <div className="studio-copy">
            <div className="creator-id">
              <img src="/assets/v3/elijah.webp" alt="" width="50" height="50" />
              <div>
                <strong>Elijah De Los Santos</strong>
                <span>Davao, Philippines · Remote</span>
              </div>
            </div>
            <h1>
              AI video
              <br />
              <em>creator.</em>
            </h1>
            <p>
              I make short-form ads and faceless stories using AI voiceovers, timed captions and editing
              automation.
            </p>
            <div className="studio-links">
              <ContactDialog topic="Video production">
                <button className="btn blue">
                  Discuss a video <ArrowUpRight aria-hidden />
                </button>
              </ContactDialog>
              <a href={creativeResume} download="Elijah-De-Los-Santos-Creative-Resume.pdf">
                <Download aria-hidden /> Résumé
              </a>
            </div>
          </div>
          <div className="reels">{films.slice(2, 4).map(card)}</div>
        </section>

        <section className="more16" aria-labelledby="library16">
          <h2 id="library16">More cuts</h2>
          <div className="reels">{[films[4], films[0], films[1], films[5]].map(card)}</div>
        </section>

        <section id="edit-lab" className="lab16" tabIndex={-1} aria-label="Editing comparisons">
          <div>
            <h2>Source to short</h2>
            <p>
              Switch between the interview and my vertical edit at the same moment. Listen for the voice and
              watch the captions.
            </p>
            <button
              className="compare16"
              aria-haspopup="dialog"
              onClick={(e) => play(films[5], 0, e.currentTarget, 1)}
            >
              <img loading="lazy" src="/assets/creative/source.webp" alt="" />
              <img loading="lazy" src="/assets/creative/webb.webp" alt="" />
              <span>
                <Play aria-hidden /> Compare both cuts
              </span>
            </button>
          </div>
          <div className="hook16">
            <h2>One ad, three hooks</h2>
            <p>
              Pick an opening for Pulse. My render script swaps the first three seconds and keeps the product
              shots, soundtrack and call to action in sync.
            </p>
            <div role="group" aria-label="Choose an opening">
              {hooks.map((line, i) => (
                <button key={line} aria-pressed={hook === i} onClick={() => setHook(i)}>
                  {line}
                </button>
              ))}
            </div>
            <button
              className="btn blue"
              aria-haspopup="dialog"
              onClick={(e) => {
                track("hook");
                play(films[2], 0, e.currentTarget, hook);
              }}
            >
              <Play aria-hidden /> Play this version
            </button>
            <a className="timing16" download={"pulse-" + (hook + 1) + ".srt"} href={captions(hooks[hook])}>
              <Download aria-hidden /> Get timed captions (.srt)
            </a>
          </div>
        </section>

        <section id="process" className="breakdown" tabIndex={-1} aria-labelledby="breakdown-heading">
          <div className="breakdown-head">
            <h2 id="breakdown-heading">Inside the edit</h2>
            <div className="film-switch" role="group" aria-label="Choose a video breakdown">
              {[films[2], films[3], films[4], films[0], films[1], films[5]].map((film) => (
                <button key={film.id} aria-pressed={selected.id === film.id} onClick={() => select(film)}>
                  {film.title}
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite">{selected.pitch}</p>
          <div className="cuts">
            {selected.chapters.map(({ at, title, note }, i) => (
              <button
                key={at}
                aria-label={`Play ${selected.title} at ${time(at)}. ${title}. ${note}`}
                aria-haspopup="dialog"
                onClick={(e) => play(selected, at, e.currentTarget)}
              >
                <span className="cue">
                  <Play aria-hidden /> {time(at)}
                </span>
                <Waveform
                  bars={audio[selected.id].slice(
                    at * 5,
                    (selected.chapters[i + 1]?.at ?? selected.duration) * 5,
                  )}
                />
                <strong>{title}</strong>
                <span>{note}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="workflow" aria-label="Production workflow">
          <h2>How I work</h2>
          <div>
            <h3>Script and voice</h3>
            <p>
              I start with the audience and the action I want them to take. I use ChatGPT to explore hooks and
              Kokoro to hear how the script fits the cut.
            </p>
            <h3>Editing and automation</h3>
            <p>
              My software background helps me automate repeatable edits like caption styling and timing. I
              review the footage, sound and mobile framing before delivery.
            </p>
            <a href={creativeResume} target="_blank" rel="noreferrer">
              View creative résumé <ArrowUpRight aria-hidden />
            </a>
          </div>
        </section>
        <FilmCredits />
      </div>

      <Dialog.Root
        open={!!clip}
        onOpenChange={(open) => {
          if (!open) setClip(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="film-shade" />
          <Dialog.Content
            className="film-viewer"
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              opener.current?.focus({ preventScroll: true });
            }}
          >
            {clip && <Player {...clip} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
