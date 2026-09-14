import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProjectMedia } from "@/types/portfolio";

function MediaImage({ item, full = false, actualSize = false, title }: { item: ProjectMedia; full?: boolean; actualSize?: boolean; title: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div role="status" className="flex min-h-40 items-center justify-center p-6 text-sm text-muted-foreground">{full ? "Image unavailable. Try another screenshot." : "Preview unavailable"}</div> : (
    <img src={full ? item.url : item.thumbnail_url || item.url} alt={item.alt || item.caption || `${title} screenshot`}
      width={item.width} height={item.height} loading={full ? "eager" : "lazy"} decoding="async"
      onError={() => setFailed(true)} className={full ? actualSize ? "h-auto w-auto max-w-none" : "max-h-[65dvh] w-full object-contain" : "aspect-video w-full object-cover object-top"} />
  );
}

export function ProjectGallery({ media, projectTitle, preview = false }: { media: ProjectMedia[]; projectTitle: string; preview?: boolean }) {
  const [group, setGroup] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [actualSize, setActualSize] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const imageRegion = useRef<HTMLDivElement | null>(null);
  const ordered = useMemo(() => [...media].sort((a, b) => a.sort_order - b.sort_order), [media]);
  const filtered = ordered.filter(item => group === "All" || item.group === group);
  const images = filtered.filter(item => item.type === "image");
  const visible = preview ? images.slice(0, 4) : filtered.slice(0, visibleCount);
  const activeIndex = images.findIndex(item => item.id === activeId);
  const active = images[activeIndex];
  const groups = ["Platform", "AI", "Operations", "World", "Mobile"].filter(name => ordered.some(item => item.group === name));
  const navigate = (offset: number) => setActiveId(images[(activeIndex + offset + images.length) % images.length].id);

  return <div className="space-y-5">
    {!preview && groups.length > 0 && <div className="flex flex-wrap gap-2" role="group" aria-label="Filter screenshots">
      {["All", ...groups].map(name => <Button key={name} size="sm" variant={group === name ? "default" : "outline"} aria-pressed={group === name}
        onClick={() => { setGroup(name); setVisibleCount(6); }}>{name}</Button>)}
    </div>}
    <div className={preview ? "grid grid-cols-2 gap-3 lg:grid-cols-4" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
      {visible.map(item => <figure key={item.id} className="glass overflow-hidden rounded-xl border border-border/60">
        {item.type === "image" ? <button type="button" className="block w-full text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          aria-label={`Open ${item.caption || `${projectTitle} screenshot`}`} onClick={event => { opener.current = event.currentTarget; setActualSize(false); setActiveId(item.id); }}>
          <MediaImage item={item} title={projectTitle} />
        </button> : <video src={item.url} poster={item.thumbnail_url} controls preload="none" className="aspect-video w-full" aria-label={item.caption || `${projectTitle} video`} />}
        {item.caption && <figcaption className="p-3 text-sm text-muted-foreground">{item.caption}</figcaption>}
      </figure>)}
    </div>
    {!preview && visibleCount < filtered.length && <Button variant="outline" onClick={() => setVisibleCount(count => count + 6)}>Show more ({filtered.length - visibleCount} remaining)</Button>}
    <Dialog open={!!active} onOpenChange={open => { if (!open) setActiveId(null); }}>
      <DialogContent className="max-h-[95dvh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto p-4 sm:p-6"
        onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus(); }}
        onKeyDown={event => {
          if (actualSize && imageRegion.current?.contains(event.target as Node)) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); navigate(event.key === "ArrowLeft" ? -1 : 1); }
        }}>
        {active && <>
          <DialogTitle className="pr-8">{active.caption || `${projectTitle} screenshot`}</DialogTitle>
          <DialogDescription>{active.evidence_note || "Use the arrow keys or navigation buttons to browse screenshots."}</DialogDescription>
          <div key={active.id} ref={imageRegion} className="max-h-[65dvh] min-w-0 overflow-auto" tabIndex={actualSize ? 0 : undefined} role="region" aria-label="Screenshot image">
            <MediaImage item={active} title={projectTitle} full actualSize={actualSize} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <Button variant="outline" size="sm" aria-label="Previous screenshot" disabled={images.length < 2} onClick={() => navigate(-1)}><ChevronLeft className="h-4 w-4" /><span className="hidden sm:inline">Previous</span></Button>
            <p className="text-sm text-muted-foreground" aria-live="polite">{activeIndex + 1} of {images.length}</p>
            <Button variant="outline" size="sm" aria-label="Next screenshot" disabled={images.length < 2} onClick={() => navigate(1)}><span className="hidden sm:inline">Next</span><ChevronRight className="h-4 w-4" /></Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" variant="outline" aria-pressed={actualSize} onClick={() => setActualSize(value => !value)}>Actual size</Button>
            <span className="text-xs text-muted-foreground">{actualSize ? "Scroll or pan to read details. Focus the image and use arrow keys to scroll; use Previous or Next to change screenshots." : "Image fitted to your screen."}</span>
          </div>
        </>}
      </DialogContent>
    </Dialog>
  </div>;
}
