import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Download, Play, X } from "lucide-react";
import { ContactDialog } from "@/components/ContactDialog";
import { SEO } from "@/components/SEO";
import pageMeta from "@/data/pageMeta.json";
import audio from "@/data/creativeAudio.json";
import { creativeResume, films, type Film } from "@/lib/creative";
import "./creative.css";

function time(seconds: number) {
  return "0:" + String(seconds).padStart(2, "0");
}

type Clip = { film: Film; start: number };

function Player({ film, start }: Clip) {
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  return (
    <>
      <div className="film-heading">
        <Dialog.Title>{film.title}</Dialog.Title>
        <Dialog.Close aria-label="Close video"><X /></Dialog.Close>
      </div>
      <div className="film-body">
        {failed ? (
          <div className="film-recovery" role="alert">
            <p>Video unavailable. Try again or read the transcript below.</p>
            <button onClick={() => { retry(attempt + 1); setFailed(false); }}>Retry video</button>
          </div>
        ) : (
          <video
            key={attempt}
            src={film.src}
            poster={film.poster}
            controls
            playsInline
            autoPlay
            aria-label={film.title + " with on-screen captions"}
            onLoadedMetadata={event => { if (start) event.currentTarget.currentTime = start; }}
            onError={() => setFailed(true)}
          />
        )}
        <Dialog.Description>{film.kind} · {time(film.duration)}</Dialog.Description>
        <details open={failed || undefined}>
          <summary>Transcript</summary>
          <p>{film.transcript}</p>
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
  const [selected, select] = useState<Film>(films[0]);
  const [clip, setClip] = useState<Clip | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const { hash, key } = useLocation();
  const play = (film: Film, start: number, trigger: HTMLButtonElement) => {
    opener.current = trigger;
    setClip({ film, start });
  };
  useLayoutEffect(() => {
    if (hash !== "#videos" && hash !== "#process") return;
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
              <div><strong>Elijah De Los Santos</strong><span>Davao, Philippines · Remote</span></div>
            </div>
            <h1>AI video<br /><em>creator.</em></h1>
            <p>I make short-form ads and faceless stories using AI voiceovers, timed captions and editing automation.</p>
            <div className="studio-links">
              <ContactDialog topic="Video production">
                <button className="btn blue">Discuss a video <ArrowUpRight aria-hidden /></button>
              </ContactDialog>
              <a href={creativeResume} download="Elijah-De-Los-Santos-Creative-Resume.pdf">
                <Download aria-hidden /> Résumé
              </a>
            </div>
          </div>
          <div className="reels">
            {films.map(film => (
              <button
                key={film.id}
                className={"reel " + film.id}
                aria-label={`Play ${film.title}, ${film.kind}, ${film.duration} seconds`}
                aria-haspopup="dialog"
                onClick={e => play(film, 0, e.currentTarget)}
              >
                <img src={film.poster} alt="" width="810" height="1440" />
                <span className="reel-time">{time(film.duration)}</span>
                <span className="reel-info">
                  <span className="reel-play"><Play aria-hidden /></span>
                  <strong>{film.title}</strong>
                  <span>{film.kind}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="process" className="breakdown" tabIndex={-1} aria-labelledby="breakdown-heading">
          <div className="breakdown-head">
            <h2 id="breakdown-heading">Inside the edit</h2>
            <div className="film-switch" role="group" aria-label="Choose a video breakdown">
              {films.map(film => (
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
                onClick={e => play(selected, at, e.currentTarget)}
              >
                <span className="cue"><Play aria-hidden /> {time(at)}</span>
                <Waveform bars={audio[selected.id].slice(at * 5, (selected.chapters[i + 1]?.at ?? selected.duration) * 5)} />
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
            <p>I start with the audience and the action I want them to take. I use ChatGPT to explore hooks and Kokoro to hear how the script fits the cut.</p>
            <h3>Editing and automation</h3>
            <p>My software background helps me automate repeatable edits like caption styling and timing. I review the footage, sound and mobile framing before delivery.</p>
            <a href={creativeResume} target="_blank" rel="noreferrer">View creative résumé <ArrowUpRight aria-hidden /></a>
          </div>
        </section>
      </div>

      <Dialog.Root open={!!clip} onOpenChange={open => { if (!open) setClip(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="film-shade" />
          <Dialog.Content className="film-viewer" onCloseAutoFocus={e => {
            e.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}>
            {clip && <Player {...clip} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
