import type { ProjectCapability, ProjectMedia } from "@/types/portfolio";
import { Button } from "@/components/ui/button";

export function ProjectCapabilities({ capabilities, media, onViewScreenshots }: { capabilities: ProjectCapability[]; media: ProjectMedia[]; onViewScreenshots: (ids: string[], name: string) => void }) {
  return <section aria-labelledby="capabilities-heading" className="space-y-5">
    <h2 id="capabilities-heading" className="text-2xl font-bold">Product capabilities</h2>
    <div className="grid gap-4 md:grid-cols-2">
      {capabilities.map(capability => <article key={capability.name} className="glass rounded-xl border border-border/60 p-5">
        <h3 className="text-lg font-semibold">{capability.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{capability.purpose}</p>
        <p className="mt-4 text-sm leading-relaxed"><span className="font-medium">Workflow: </span>{capability.workflow}</p>
        {capability.media_ids?.some(id => media.some(item => item.id === id && item.type === "image")) && <Button variant="outline" size="sm" className="mt-4" aria-label={`View ${capability.name} screenshots`} onClick={() => onViewScreenshots(capability.media_ids!, capability.name)}>View screenshots</Button>}
        {capability.catalog?.map(group => <details key={group.name} className="mt-4 border-t border-border/60 pt-3">
          <summary className="cursor-pointer text-sm font-medium focus-visible:outline-primary">{group.name} ({group.items.length})</summary>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
        </details>)}
      </article>)}
    </div>
  </section>;
}
