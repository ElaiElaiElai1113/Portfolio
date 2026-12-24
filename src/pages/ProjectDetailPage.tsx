import { CreditRace } from "@/components/CreditRace";
import { hasWorkOrigin } from "@/lib/workReturn";
import { VerificationNote } from "@/components/VerificationNote";
import {lazy, Suspense} from "react";
import { createPortal } from "react-dom";
import { Lab, Proof } from "@/components/Lab";
import { ContactDialog } from "@/components/ContactDialog";
import { InventoryExample } from "@/components/InventoryExample";
import { buildCanonicalUrl } from "@/lib/site";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { getProjectBySlug, getProjectMedia, getPublishedProjects } from "@/services";
import { ArrowLeft, Github, ExternalLink, Play, User, Lightbulb, Rocket, Award, Printer, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useEffect, useMemo, useRef, useState } from "react";
import { demoFor } from "@/lib/canopy";
import { Walkthrough, type WalkthroughHandle } from "@/components/Walkthrough";

import { ProjectVisual } from "@/components/ProjectVisual";
import {
  getProjectActions,
  getProjectBadges,
  getProjectStateLabel,
  projectCategoriesFor,
} from "@/lib/projectPresentation";
import { SEO } from "@/components/SEO";
import { parseCaseStudy } from "@/lib/caseStudy";

const DemoTen = lazy(async()=>({default:(await import("@/components/DemoTen")).DemoTen}));
const CanopyStudio = lazy(async()=>({default:(await import("@/components/CanopyStudio")).CanopyStudio}));
const ModelCheck = lazy(async()=>({default:(await import("@/components/ModelCheck")).ModelCheck}));
const studies = __STUDY_HTML__;

const topics = {
  "internal-operations":["Operations · Internal tools","Discuss internal tools"],
  "ai-call-review":["Call review · AI scoring","Discuss AI review"],
  "yaya-driver":["Yaya & Driver · Offers","Discuss a marketplace"],
  "leadflow-ai": ["LeadFlow · Failed handoff","Discuss a failed handoff"],
  "leadflow-onboardnow": ["LeadFlow · Failed handoff","Discuss a failed handoff"],
  canopy: ["Canopy · AI project","Discuss an AI project"],
  stadiops: ["Stadiops · Booking issue","Discuss a booking issue"],
  "easydrive-ecosystem": ["EasyDrive · Inventory sync","Discuss inventory sync"],
  "synergize-business-group": ["Synergize · Credit ledger","Discuss a credit system"]
} as const;

function SectionLink({id}:{id:string}){
  const [status,change]=useState("");
  return <div className="mt-1 text-sm text-primary">
    <button type="button" className="min-h-9 hover:underline" onClick={async()=>{
      const url = new URL("#"+id,window.location.href).href;
      try{await navigator.clipboard.writeText(url);change("Link copied")}catch{change(url)}
    }}>Copy section link</button>
    <span role="status" className="ml-2 text-muted-foreground break-all">{status}</span>
  </div>
}
export default function ProjectDetailPage() {
  const walkthrough = useRef<WalkthroughHandle>(null);
  const { slug } = useParams<{ slug: string }>();
  const [expanded, setExpanded] = useState(false);
  const {hash,key,state} = useLocation();
  const navigate = useNavigate();
  // Keep links to the original reporting section working after the title change.
  const anchor = slug === "internal-operations" && ["#follow-a-signup-into-a-report", "#checking-the-live-signup-report"].includes(hash)
    ? "reconciling-shopify-signups"
    : hash.slice(1);
  const topic = topics[slug as keyof typeof topics];
  const caseStudyCardRef = useRef<HTMLDivElement | null>(null);
  const [readingProgress, setReadingProgress] = useState(0);

  const { data: project, isLoading } = useQuery({
    queryKey: ["project", slug],
    queryFn: () => getProjectBySlug(slug!),
    enabled: !!slug,
  });

  const { data: media } = useQuery({
    queryKey: ["project-media", project?.id],
    queryFn: () => getProjectMedia(project!.id),
    enabled: !!project?.id,
  });
  const { data: allProjects } = useQuery({
    queryKey: ["projects"],
    queryFn: getPublishedProjects,
  });

  const caseStudyTakeaways = project?.case_study_takeaways ?? [];
  const caseStudyWhy = project?.case_study_why;
  const caseStudyContributions = project?.case_study_contributions ?? [];
  const caseStudyBody = project?.case_study_md ?? "";
  const { sections: caseStudySections, toc: caseStudyToc } = useMemo(
    () => parseCaseStudy(caseStudyBody),
    [caseStudyBody],
  );

  const atSection = caseStudyToc.some(item=>item.id===anchor);
  const caseStudyExpanded = expanded || atSection;
  const active = atSection || anchor === "case-study" ? "case-study" : anchor==="tab-gallery" ? "gallery":"overview";
  useEffect(()=>{
    if(!anchor || !project) return;
    const id = project.slug === "easydrive-ecosystem" && anchor === "appointments" ? "experiment"
      : project.slug==="canopy" && demoFor(anchor) ? "canopy-studio" : ["tab-overview","case-study","tab-gallery"].includes(anchor) ? "reader9" : anchor;
    // Wait for any deferred content above the anchor to acquire its real height.
    let handle = 0;
    const observer = new MutationObserver(align);
    function align(){
      if(document.querySelector("[data-demo-loading]")) return;
      observer.disconnect();
      handle = requestAnimationFrame(()=>{
      const target=document.getElementById(id);
      if(!target)return;
      target.tabIndex=-1;
      if(!target.contains(document.activeElement))target.focus({preventScroll:true});
      target.scrollIntoView({block:"start",behavior:"instant"});
      });
    }
    observer.observe(document.body,{childList:true,subtree:true});
    align();
    return ()=>{observer.disconnect();cancelAnimationFrame(handle);};
  },[anchor,project,key]);
  const navLinks = useMemo(() => {
    if (!allProjects || !project) return { prev: null, next: null };
    const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
    if (currentIndex === -1) return { prev: null, next: null };
    return {
      prev: allProjects[currentIndex - 1] ?? null,
      next: allProjects[currentIndex + 1] ?? null,
    };
  }, [allProjects, project]);

  useEffect(() => {
    const handleScroll = () => {
      const node = caseStudyCardRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const start = window.scrollY + rect.top - 120;
      const end = start + rect.height - window.innerHeight;
      const raw = (window.scrollY - start) / Math.max(end - start, 1);
      const clamped = Math.min(1, Math.max(0, raw));
      setReadingProgress(clamped);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [caseStudyBody]);


  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-6 space-y-8">
        <Link to="/projects">
          <Button variant="ghost">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Button>
        </Link>
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!project) {
    return (
      <>
        <SEO
          title="Project Not Found"
          description="This project is not part of the published portfolio."
          noIndex
        />
        <div className="max-w-5xl mx-auto px-6 text-center py-20">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <p className="mb-6 text-muted-foreground">
            This project is not part of the published portfolio.
          </p>
          <Link to="/projects">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
            </Button>
          </Link>
        </div>
      </>
    );
  }

  const isCanopy = project.slug === "canopy";
  const hasExample = !["canopy","zazasync","leadflow-ai"].includes(project.slug);
  const markup=studies[project.slug];
  const projectActions = getProjectActions(project);
  const inlineDemo = project.demo_video_url?.startsWith("/assets/") ? project.demo_video_url : undefined;
  const playDemo = (seconds?: number) => walkthrough.current?.play(seconds);
  const delivery = project.delivery_label ?? (project.client_work ? "Client work" : "Independent build");
  const caseStudyMeta = [
    { label: "Role", value: project.role ?? "Full-Stack Developer" },
    { label: "Product State", value: getProjectStateLabel(project.project_state) },
    { label: "Delivery", value: delivery },
    { label: "Stack", value: project.stack.slice(0, 4).join(" · ") },
  ];

  return (
    <>
      <SEO
        title={`${project.title} Case Study`}
        description={project.summary}
        image={project.cover_image_url}
        type="article"
      />
      <div className="max-w-5xl mx-auto px-6 space-y-8 pb-16">
      {caseStudyBody && createPortal(<article className="print9">
        <header>Elijah De Los Santos &nbsp; / &nbsp; Full-stack development</header>
        <h1>{project.title}</h1>
        <p><strong>{project.role} · {delivery}</strong></p><p>{project.summary}</p>
        <p>{buildCanonicalUrl("/projects/"+project.slug)}</p>
        {projectActions.map(a=><p key={a.url}>{a.label} · <a href={a.url}>{a.url}</a></p>)}
        {caseStudySections.map(s=><section key={s.id}><h2>{s.title}</h2><div dangerouslySetInnerHTML={{__html:markup[s.id].replace(/<h3 id="[^"]*">/g,"<h3>")}}/></section>)}
      </article>,document.body)}
      {/* Back button */}
      <ScrollReveal>
        {state?.workOrigin && hasWorkOrigin(state.workOrigin) ? (
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to selected work
          </Button>
        ) : <Button variant="ghost" className="group" asChild>
          <Link to="/projects">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Projects
          </Link>
        </Button>}
      </ScrollReveal>

      {/* Hero */}
      {isCanopy ? (
        <>
        <div className="grid items-center gap-3 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
          <div>
            <p className="text-sm font-semibold text-primary">{delivery}</p>
            <h1 className="mb-4 mt-2 text-5xl tracking-tight sm:text-7xl">{project.title}</h1>
            <p className="mb-4 text-base leading-relaxed sm:text-lg">{project.summary}</p>
            <p className="text-sm text-muted-foreground">
              {project.role} · {projectCategoriesFor(project).join(" · ")} · {project.year}
            </p>

            <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
              <Button asChild className="h-11 px-3 sm:px-4"><Link to="#knowledge">Try 5 demos <ArrowRight/></Link></Button>
              <Button variant="outline" onClick={() => playDemo()} className="h-11 px-3 sm:px-4">
                <Play aria-hidden /> Watch walkthrough
              </Button>
              {projectActions.map(action => (
                <Button key={action.kind} asChild variant="outline" className="h-11 px-3 sm:px-4">
                  <a href={action.url} target="_blank" rel="noopener noreferrer">
                    <Github aria-hidden /> {action.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
          <div><Proof/>{topic&&<ContactDialog topic={topic[0]}><Button className="mt-3" variant="outline">{topic[1]} <ArrowRight/></Button></ContactDialog>}</div>
        </div>
        <Suspense fallback={<div data-demo-loading role="status" aria-busy="true">Loading Canopy…</div>}>
          <CanopyStudio jump={playDemo} anchor={anchor}/>
          <ModelCheck jump={playDemo} />
        </Suspense>
        </>
      ) : (
      <ScrollReveal delay={0.1}>
        <div className="space-y-6">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
              {projectCategoriesFor(project).join(" · ")} <span aria-hidden="true">·</span> {project.date_label ?? project.year}
            </p>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {getProjectBadges(project).map((label, index) =>
                index === 0 ? (
                  <motion.div
                    key={label}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Badge variant="secondary">{label}</Badge>
                  </motion.div>
                ) : (
                  <Badge key={label} variant="outline">
                    {label}
                  </Badge>
                ),
              )}
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">{project.summary}</p>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <span>
                <span className="text-muted-foreground">Role</span>{" "}
                <strong className="ml-2 font-semibold text-foreground">
                  {project.role ?? "Full-Stack Developer"}
                </strong>
              </span>
              <span>
                <span className="text-muted-foreground">Delivery</span>{" "}
                <strong className="ml-2 font-semibold text-foreground">
                  {delivery}
                </strong>
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            {topic&&<ContactDialog topic={topic[0]}><Button>{topic[1]} <ArrowRight/></Button></ContactDialog>}
            {hasExample&&<Button asChild variant="outline"><Link to="#experiment">Try the example</Link></Button>}
            {slug==="easydrive-ecosystem"&&<Button asChild variant="outline"><Link to="#compare">Compare two listings</Link></Button>}
            {slug==="synergize-business-group"&&<Button asChild variant="outline"><Link to="#transaction-lab">Run database race</Link></Button>}
            {slug==="synergize-business-group"&&<Button asChild variant="outline"><Link to="#ledger">Try a credit adjustment</Link></Button>}
            {caseStudyBody&&<Button asChild variant="outline"><Link to="#case-study">Read case study</Link></Button>}
            {project.slug === "zazasync" && (
              <Button asChild><Link to="/automation">Try the inventory walkthrough <ArrowRight /></Link></Button>
            )}
            {projectActions.map((action, index) => (
              <Button
                key={`${action.kind}-${action.url}`}
                size="lg"
                variant={index === 0 ? "default" : "outline"}
                asChild
                className="group hover-lift"
              >
                <a href={action.url} target="_blank" rel="noopener noreferrer">
                  {action.kind === "live" ? (
                    <ExternalLink className="mr-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  ) : (
                    <Github className="mr-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                  )}
                  {action.label}
                </a>
              </Button>
            ))}
            {inlineDemo && (
              <Button size="lg" className="gap-2" onClick={() => playDemo()}>
                <Play className="h-4 w-4" /> Watch walkthrough
              </Button>
            )}
            {["leadflow-ai", "onboardnow"].includes(project.slug) && (
              <Button size="lg" variant="outline" asChild>
                <Link to="/projects/leadflow-onboardnow">See the move-in handoff <ArrowRight /></Link>
              </Button>
            )}
            {project.demo_video_url && !inlineDemo && (
              <Button size="lg" variant="outline" asChild className="group hover-lift">
                <a
                  href={project.demo_video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Play className="mr-2 h-5 w-5" /> Watch Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </ScrollReveal>

      )}

      {hasExample && <Suspense fallback={<div data-demo-loading role="status" aria-busy="true">Loading example…</div>}>
        <DemoTen slug={project.slug} key={project.slug + (anchor === "appointments" ? "-appointments" : "")}
          initialWorkflow={anchor === "appointments" ? "slot" : undefined} />
      </Suspense>}
      {slug==="synergize-business-group" && <CreditRace/>}
      <VerificationNote slug={project.slug} key={"checks-"+project.slug}/>
      {slug==="easydrive-ecosystem"&&<div className="portfolio" id="compare"><div className="study inline9" data-panel="demo"><InventoryExample inline><Link className="text" to="#inventory-matching">Read about inventory matching <ArrowRight/></Link></InventoryExample></div></div>}
      {slug==="leadflow-ai"&&<div className="portfolio"><Lab crm/></div>}
      {slug==="synergize-business-group"&&<div id="ledger" className="grid lg:grid-cols-2 gap-6 items-center"><div><h2 className="text-3xl font-bold mb-3">One adjustment, even after a retry</h2><p>I built the member marketplace and its private credit ledger. If a response goes missing, repeating the same adjustment must leave one traceable entry. Try it with an illustrative account.</p></div><Lab ledger/></div>}
      {inlineDemo ? (
        <Walkthrough
          key={inlineDemo}
          title={project.title}
          src={inlineDemo}
          poster={project.cover_image_url}
          chapters={project.demo_chapters}
          showReader={isCanopy}
          ref={walkthrough}
        />
      ) : ["internal-operations","ai-call-review","yaya-driver"].includes(project.slug) ? null : (
        <ScrollReveal delay={0.2}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="aspect-video w-full glass-strong rounded-2xl overflow-hidden shadow-glow"
          >
            <ProjectVisual
              src={project.cover_image_url}
              alt={project.cover_alt ?? project.title + " product preview"}
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
          </motion.div>
        </ScrollReveal>
      )}

      {/* Tech Stack */}
      <ScrollReveal delay={0.3}>
        <div className="glass rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Badge variant="outline" className="text-sm px-3 py-1 hover:shadow-glow transition-all">
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Tabs */}
      <div>
        <Tabs id="reader9" value={active} onValueChange={v=>{
          const next=v==="case-study"?"#case-study":"#tab-"+v;
          if(window.location.hash!==next)navigate(next);
        }} className="w-full">
          <div className="w-full overflow-x-auto pb-1">
          <TabsList className="min-w-max justify-start glass p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-background/50">Overview</TabsTrigger>
            {project.case_study_md && (
              <TabsTrigger value="case-study" className="data-[state=active]:bg-background/50">Case Study</TabsTrigger>
            )}
            {media && media.length > 0 && (
              <TabsTrigger value="gallery" className="data-[state=active]:bg-background/50">Media Gallery</TabsTrigger>
            )}
          </TabsList>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            {project.slug === "company-watch" && (
              <details className="rounded-xl border bg-card p-5">
                <summary className="cursor-pointer font-semibold">Compare revisions · Sample data</summary>
                <h3 className="mt-4 text-lg">What changed?</h3>
                <p className="my-2">Northline · Court bookings</p>
                <p><del>Each reservation supports one participant.</del></p>
                <p><ins>A member can add multiple participants to a single court reservation.</ins></p>
              </details>
            )}
            {project.role && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="glass hover:shadow-glow transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
                        <User className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">Role</h3>
                        <p className="text-muted-foreground">{project.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {project.problem && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass hover:shadow-glow transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-full bg-orange-500/10 text-orange-500 shrink-0">
                        <Lightbulb className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">The Problem</h3>
                        <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {project.solution && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="glass hover:shadow-glow transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-full bg-green-500/10 text-green-500 shrink-0">
                        <Rocket className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">The Solution</h3>
                        <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </TabsContent>

          {/* Case Study Tab */}
          {project.case_study_md && (
            <TabsContent value="case-study" className="mt-6">
              <div className="space-y-6">
                {caseStudyMeta.length > 0 && (
                  <Card className="glass-strong overflow-hidden">
                    <CardContent className="pt-6">
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {caseStudyMeta.map((item) => (
                          <div key={item.label} className="rounded-xl border border-border/60 bg-background/40 p-4">
                            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                              {item.label}
                            </p>
                            <p className="mt-2 text-sm font-semibold text-foreground">
                              {item.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-8">
                  <Card className="glass-strong overflow-hidden" ref={caseStudyCardRef}>
                    <div className="h-1 bg-muted">
                      <div
                        className="h-full bg-primary transition-all duration-200"
                        style={{ width: `${readingProgress * 100}%` }}
                      />
                    </div>
                    <CardContent className="pt-8 pb-8">
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                          Case Study
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.print()}
                          className="gap-2"
                        >
                          <Printer className="h-4 w-4" />
                          Print / Save PDF
                        </Button>
                      </div>

                      {(caseStudyTakeaways.length > 0 || caseStudyWhy || caseStudyContributions.length > 0) && (
                        <div className="grid gap-4 lg:grid-cols-2 mb-8">
                          {caseStudyTakeaways.length > 0 && (
                            <div className="rounded-xl border border-border/60 bg-background/40 p-5">
                              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
                                Key Takeaways
                              </p>
                              <ul className="space-y-2 text-sm text-muted-foreground">
                                {caseStudyTakeaways.map((item) => (
                                  <li key={item} className="flex gap-2">
                                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {(caseStudyWhy || caseStudyContributions.length > 0) && (
                            <div className="rounded-xl border border-border/60 bg-background/40 p-5 space-y-4">
                              {caseStudyWhy && (
                                <div>
                                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
                                    Why It Matters
                                  </p>
                                  <p className="text-sm text-muted-foreground">{caseStudyWhy}</p>
                                </div>
                              )}
                              {caseStudyContributions.length > 0 && (
                                <div>
                                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
                                    My Contributions
                                  </p>
                                  <ul className="space-y-2 text-sm text-muted-foreground">
                                    {caseStudyContributions.map((item) => (
                                      <li key={item} className="flex gap-2">
                                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {caseStudyToc.length > 0 && (
                        <details className="mb-6 rounded-lg border border-border/60 bg-background/40 p-4 lg:hidden">
                          <summary className="cursor-pointer text-sm font-semibold text-foreground">
                            Contents
                          </summary>
                          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                            {caseStudyToc.map((item) => (
                              <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                                <Link className="hover:text-primary transition-colors" to={"#"+item.id}>
                                  {item.text}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}

                      <div>
                        <div className="space-y-6 max-w-3xl mx-auto">
                          {(caseStudyExpanded ? caseStudySections : caseStudySections.slice(0, 1)).map((section) => {
                            return (
                              <section id={section.id} key={section.id} className="rounded-xl border border-border/60 bg-background/40 p-5">
                                <h2 className="text-lg font-semibold text-foreground">
                                  {section.title}
                                </h2>
                                <SectionLink id={section.id}/>
                                <div className="mt-4 prose prose-slate dark:prose-invert md:prose-lg max-w-none
                                  prose-h3:text-lg prose-h3:mb-3 prose-h3:mt-6 prose-h3:font-medium
                                  prose-p:leading-7 prose-p:text-muted-foreground prose-p:text-base prose-p:mb-5
                                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-a:font-medium prose-a:underline-offset-2
                                  prose-strong:text-foreground prose-strong:font-semibold
                                  prose-code:bg-muted prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:text-primary
                                  prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-lg prose-pre:p-4 prose-pre:shadow-sm
                                  prose-ul:my-5 prose-ol:my-5 prose-ul:space-y-3 prose-ol:space-y-3
                                  prose-li:text-muted-foreground prose-li:leading-7 prose-li:marker:text-primary
                                  prose-ol:marker:text-primary prose-ol:marker:font-semibold
                                ">
                                  <div dangerouslySetInnerHTML={{__html:markup[section.id]}}/>
                                </div>
                              </section>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3 justify-center">
                        <Button
                          aria-expanded={caseStudyExpanded} variant={caseStudyExpanded ? "outline" : "default"}
                          onClick={() => {setExpanded(!caseStudyExpanded);if(caseStudyExpanded)navigate("#case-study")}}
                        >
                          {caseStudyExpanded ? "Collapse document" : "View full document"}
                        </Button>
                        <Button variant="ghost" asChild>
                          <Link to={"/projects/"+project.slug}>Back to top</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {caseStudyToc.length > 0 && (
                    <aside className="hidden lg:block">
                      <div className="sticky top-24 rounded-xl border border-border/60 bg-background/50 p-4">
                        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
                          Contents
                        </p>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {caseStudyToc.map((item) => (
                            <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                              <Link className="hover:text-primary transition-colors" to={"#"+item.id}>
                                {item.text}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </aside>
                  )}
                </div>
              </div>
            </TabsContent>
          )}

          {/* Media Gallery Tab */}
          {media && media.length > 0 && (
            <TabsContent value="gallery" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                {media.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="glass hover:shadow-glow transition-all overflow-hidden group">
                      {item.type === "image" ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative block aspect-[4/3] overflow-hidden"
                          aria-label={`Open ${item.caption ?? project.title} screenshot`}
                        >
                          <motion.div
                            className="h-full w-full"
                            whileHover={{ scale: 1.035 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ProjectVisual
                              src={item.url}
                              alt={item.caption || `${project.title} project screenshot`}
                              className="h-full w-full object-cover object-top"
                            />
                          </motion.div>
                        </a>
                      ) : (
                        <video
                          src={item.url}
                          controls
                          className="w-full aspect-video"
                        />
                      )}
                      {item.caption && (
                        <CardContent className="pt-4">
                          <p className="text-sm text-muted-foreground">
                            {item.caption}
                          </p>
                        </CardContent>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>

      {(navLinks.prev || navLinks.next) && (
        <ScrollReveal delay={0.2}>
          <div className="grid gap-4 md:grid-cols-2">
            {navLinks.prev && (
              <Card className="glass hover:shadow-glow transition-all">
                <CardContent className="pt-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
                      Previous
                    </p>
                    <p className="text-lg font-semibold text-foreground">{navLinks.prev.title}</p>
                  </div>
                  <Button variant="outline" asChild>
                    <Link to={`/projects/${navLinks.prev.slug}`}>View</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
            {navLinks.next && (
              <Card className="glass hover:shadow-glow transition-all">
                <CardContent className="pt-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
                      Next
                    </p>
                    <p className="text-lg font-semibold text-foreground">{navLinks.next.title}</p>
                  </div>
                  <Button asChild>
                    <Link to={`/projects/${navLinks.next.slug}`}>
                      View <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollReveal>
      )}

      <ScrollReveal delay={0.3}>
        <Card className="glass-strong overflow-hidden">
          <CardContent className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
                Explore more
              </p>
              <p className="text-lg font-semibold text-foreground">Browse the full project archive</p>
            </div>
            <Button asChild>
              <Link to="/projects">
                Back to Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </ScrollReveal>
      </div>
    </>
  );
}
