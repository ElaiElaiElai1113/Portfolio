import pageMeta from "@/data/pageMeta.json";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Award,
  MapPin,
  Mail,
  Github,
  Linkedin,
  BookOpen,
  Code,
  Users,
  Target,
  Heart,
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export default function UniqueAboutPage() {
  return (
    <>
      <SEO {...pageMeta["/about"]} />

      <div className="max-w-5xl mx-auto px-6 space-y-16">
        {/* Header */}
        <section className="text-center py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">A bit about me</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold">
              The story so far
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A practical snapshot of how I work and what I care about.
            </p>
          </motion.div>
        </section>

        {/* Introduction - Personal & Authentic */}
        <section>
          <Card className="surface-paper p-8 lg:p-12">
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 space-y-6">
                <h2 className="text-3xl font-serif font-semibold">
                  Hi, I'm Elijah
                </h2>
                <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                  <p>
                    I'm an independent Full-Stack Developer based in Davao City,
                    Philippines. I began paid client development in March 2026
                    and graduated with a BS in Information Systems from Ateneo
                    de Davao University in June 2026 while working.
                  </p>
                  <p>
                    At EasyDrive Canada, I built inventory imports, appointment APIs and fleet quotes. On WarrantyHub, I worked on pricing and printable contracts. I also built <Link className="text-primary underline underline-offset-4" to="/projects/internal-operations">internal reporting tools</Link> for timesheets and subscriber records.
                    On <Link to="/experience" className="text-primary underline underline-offset-4">an education platform team</Link>,
                    I built tools for publishing courses and tracking lesson progress.
                    I moved repeated search work into PostgreSQL, helped release database changes and tested recovery after interrupted AI saves.
                  </p>
                  <p>
                    One bug I fixed at <Link to="/projects/stadiops" className="text-primary underline underline-offset-4">StadiOps</Link> involved
                    two people with the same numeric ID. I corrected the booking
                    logic and added a regression test to catch that case.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Davao City, Philippines</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <span>BS Information Systems · Cum Laude · June 2026</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Award className="h-5 w-5 text-primary" />
                    <span>Lean Six Sigma Yellow Belt</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Dean's Lister
                  </Badge>
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    President's Lister
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* What I Actually Do - Authentic descriptions */}
        <section>
          <h2 className="text-3xl font-serif font-semibold mb-8">
            What I actually do
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Code,
                title: "Build Full-Stack Applications",
                description:
                  "For a learning platform, I connected course publishing tools to the member classroom. Learners could open published lessons and track which ones they had finished.",
                color: "text-terracotta",
              },
              {
                icon: Target,
                title: "Automate Repetitive Work",
                description:
                  "For pvDOCS, I built a PostgreSQL queue and a TypeScript worker that creates and checks jobs in FormBay and GreenDeal. For ZazaSync, I kept partial scans from erasing known stock levels.",
                color: "text-sage",
              },
              {
                icon: Users,
                title: "Teamwork and documentation",
                description:
                  "I documented portal architecture and testing in two merged pull requests. On a separate education project, I helped release database migrations and checked record counts and access.",
                color: "text-indigo",
              },
              {
                icon: BookOpen,
                title: "Evaluate AI Workflows",
                description:
                  "I helped evaluate AI workflows offline. For a narration script, I counted only the words a presenter would read aloud to catch scripts that ran short.",
                color: "text-primary",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="surface-paper p-6 h-full hover-organic transition-all">
                  <item.icon className={`h-8 w-8 mb-4 ${item.color}`} />
                  <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section aria-labelledby="other-projects">
          <h2 id="other-projects" className="text-3xl font-serif font-semibold mb-6">More code to explore</h2>
          <ul className="divide-y divide-border">
            {[
              ["Vyntra", "A visual workflow builder with AI generation and usage limits in Supabase Edge Functions."],
              ["IssuePilot", "An issue tracker with workspace permissions, QA evidence and an activity timeline."],
              ["ApplyPilot", "An application workflow with regression checks for generated text and Playwright coverage."],
              ["WayfareAI", "A travel planner with itinerary diagnostics and cached place descriptions."],
              ["ShoeScraper", "A Playwright inventory monitor that saves product sightings in SQLite."],
              ["EventBooking", "An event booking demo with sample Davao venues. Data stays in the browser."],
            ].map(([name, detail]) => (
              <li key={name} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <a className="text-primary underline underline-offset-4 font-semibold" href={"https://github.com/ElaiElaiElai1113/" + name}>{name}</a>
                <span className="leading-relaxed">{detail}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills - The Honest Version */}
        <section>
          <Card className="surface-paper p-8 lg:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-semibold mb-4">
                Skills & Tools
              </h2>
              <p className="text-muted-foreground">
                A focused view of the technologies and delivery practices used
                across shipped client products and source-available builds.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-4">Frontend &amp; Mobile</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Flutter",
                    "Dart",
                    "PWA",
                    "Capacitor",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary/5 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Backend &amp; Data</h3>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Supabase", "PostgreSQL", "Django", "REST APIs", "Authentication", "Row-Level Security", "SQL", "API Integrations"].map(
                    (skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="hover:bg-primary/5 transition-colors"
                      >
                        {skill}
                      </Badge>
                    )
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Platforms &amp; Delivery</h3>
                <div className="flex flex-wrap gap-2">
                  {["Shopify", "Vercel", "GitHub", "Playwright", "Figma", "Postman", "n8n", "AI/LLM Integrations"].map(
                    (skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="hover:bg-primary/5 transition-colors"
                      >
                        {skill}
                      </Badge>
                    )
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Product &amp; Process</h3>
                <div className="flex flex-wrap gap-2">
                  {["Agile/Scrum", "Requirements Discovery", "Data Modeling", "Testing", "Technical Documentation", "Stakeholder Communication", "Workflow Automation", "Lean Six Sigma"].map(
                    (skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="hover:bg-primary/5 transition-colors"
                      >
                        {skill}
                      </Badge>
                    )
                  )}
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Beyond Code - Personal interests */}
        <section>
          <h2 className="text-3xl font-serif font-semibold mb-8">
            Beyond the code
          </h2>
          <Card className="surface-paper p-8 lg:p-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Heart className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-xl">What interests me</h3>
                <p className="text-muted-foreground leading-relaxed">
                  When I'm not coding, you'll find me exploring productivity
                  systems, learning about startup culture, or diving into the
                  latest AI/ML developments. I'm particularly interested in
                  how technology can solve problems specific to the Philippine
                  context.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I also believe in the importance of work-life balance. Quality
                  rest enables quality work — something I'm still learning to
                  practice consistently.
                </p>
              </div>

              <div className="space-y-4">
                <MapPin className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-xl">Where I'm headed</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Based in Davao City, I'm open to opportunities that let me
                  build meaningful products and work with thoughtful people.
                  Whether that's full-time, freelance, or startup collaboration
                  — I'm interested.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I'm particularly drawn to roles that combine technical work
                  with product thinking, team leadership, or automation
                  architecture.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* Connect - Authentic invitation */}
        <section className="text-center py-12">
          <Card className="surface-paper p-12">
            <h2 className="text-3xl font-serif font-semibold mb-4">
              Let's have a conversation
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Whether you want to discuss a project, share an opportunity, or
              just chat about tech and automation — I'd love to connect.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button size="lg" asChild className="rounded-full">
                <Link to="/contact">
                  <Mail className="mr-2 h-5 w-5" />
                  Send a Message
                </Link>
              </Button>
            </div>

            <div className="flex justify-center gap-4">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Elijah's GitHub profile"
                className="p-3 rounded-lg border border-border/50 hover:bg-primary/5 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Elijah's LinkedIn profile"
                className="p-3 rounded-lg border border-border/50 hover:bg-primary/5 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </Card>
        </section>
      </div>
    </>
  );
}
