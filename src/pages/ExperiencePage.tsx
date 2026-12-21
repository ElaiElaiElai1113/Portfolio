import pageMeta from "@/data/pageMeta.json";
import { useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { getExperiences } from "@/services";
import { formatMonth } from "@/lib/calendarMonth";
import {
  MapPin,
  Calendar,
  Building2,
  TrendingUp,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/PageTransition";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";

export default function ExperiencePage() {
  const { hash, key } = useLocation();
  // Restore focus after this lazy route has mounted.
  useLayoutEffect(() => {
    if (hash !== "#learning-platform") return;
    const heading = document.getElementById("learning-platform");
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView?.({ block: "start", behavior: "instant" });
  }, [hash, key]);

  const { data: experiences, isLoading } = useQuery({
    queryKey: ["experiences"],
    queryFn: getExperiences,
  });

  const calculateDuration = (startDate: string, endDate: string | null) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    const months =
      (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
      (end.getUTCMonth() - start.getUTCMonth());

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years > 0 && remainingMonths > 0) {
      return `${years} yr${years > 1 ? "s" : ""} ${remainingMonths} mo`;
    } else if (years > 0) {
      return `${years} yr${years > 1 ? "s" : ""}`;
    } else {
      return `${remainingMonths} mo`;
    }
  };

  return (
    <>
      <SEO {...pageMeta["/experience"]} />

      <div className="max-w-4xl mx-auto px-6 space-y-12">
        {/* Header */}
        <ScrollReveal>
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Experience</h1>
            <p className="text-xl text-muted-foreground">
              I took on independent client projects alongside team contracts in sports booking and online learning.
            </p>
          </div>
        </ScrollReveal>

        <section aria-labelledby="learning-platform" className="border-y border-border py-8 sm:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium text-primary">
            <p>Full-Stack Developer</p>
            <p>June – December 2026</p>
          </div>
          <h2 id="learning-platform" tabIndex={-1} className="scroll-mt-20 mt-3 font-serif text-3xl font-semibold sm:text-5xl">
            Learning platform · Team contract
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">
            At Setterlun University, I built Supabase tools for administrators to organize courses, modules and
            lessons. I connected the published lessons to the member classroom and
            added progress tracking so learners could see what they had completed. In an earlier version, I implemented AI search over documents and transcripts and checked citations. I added server-side voice usage tracking, tested concurrent requests in PostgreSQL and worked on LiveKit playback recovery. I built <Link to="/projects/canopy" className="underline">Canopy</Link> separately to demonstrate related ideas with sample data.
          </p>
          <dl className="mt-8 grid gap-7">
            {[
              ["Move work out of lesson searches","I precomputed PostgreSQL search vectors when lessons changed. This costs storage and makes edits more expensive. I checked that search results matched and learner access rules still held.","faster-search-with-the-same-access-rules"],
              ["Keep interrupted saves recoverable","I helped members recover drafts after a lost reply or an account switch. Local PostgreSQL checks covered cases including concurrent writes and missing confirmations. I rebuilt the retry scenario separately in Canopy.","the-ambiguous-save"],
              ["Check reports against saved counts","I tied reports to recorded counts and added recovery for interrupted runs. I tested a real model with synthetic worksheets, including missing records and a target that disagreed with the result.","testing-a-model-against-evidence"],
            ].map(([title,copy,section])=><div key={section}>
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{copy} <Link className="text-primary underline underline-offset-4" to={"/projects/canopy#"+section}>Read the details</Link></dd>
            </div>)}
          </dl>
          <div className="releaseNote">
            <h3>How we checked a database release</h3>
            <p>I set up a shared Git workflow for three developers and helped the team release 18 database migrations. I compared content counts before and after release to check for missing records.</p>
            <p>Counts alone can’t tell us whether each learner sees the right lesson. I checked access rules separately when I changed lesson search.</p>
          </div>
          <nav aria-label="Learning platform case studies" className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
            {[
              ["canopy", "Canopy · Independent demo"],
              ["ai-onboarding", "Conversational onboarding"],
              ["ai-evaluation", "Testing AI scripts"],
            ].map(([slug, title]) => (
              <Link key={slug} to={`/projects/${slug}`} className="text-primary underline underline-offset-4">
                {title}
              </Link>
            ))}
          </nav>
        </section>

        <section aria-labelledby="easydrive-role" className="border-b border-border pb-8 sm:pb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium text-primary">
            <p>Full-Stack Developer · Client work</p>
            <p>May – October 2026</p>
          </div>
          <h2 id="easydrive-role" className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">EasyDrive Canada</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">
            I built vehicle imports and scheduling tools in Next.js and Supabase. I fixed a sync rule that could merge two vehicles with the same stock number and added a PostgreSQL constraint to prevent double bookings.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            I connected insurance inquiries to the dealer CRM, calculated fleet payments and built customer document packages. On WarrantyHub, I worked on pricing, printable contracts and provider onboarding.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/projects/easydrive-ecosystem" className="text-primary underline underline-offset-4">Dealership tools and WarrantyHub</Link>
            <Link to="/projects/zazasync" className="text-primary underline underline-offset-4">ZazaSync inventory alerts</Link>
          </div>
        </section>

        <ScrollReveal delay={0.05}>
          <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
            <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-primary/15 p-3 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    Team contract · April – September 2026
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">
                    Stadiops · Software Developer
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    On a three-developer team, I built participant selection and checkout
                    features with Next.js and a Laravel API, including coach availability overrides, package adjustments and tax calculations after discounts. I fixed a booking error
                    involving matching participant IDs and added a regression test.
                  </p>
                </div>
              </div>
              <Link to="/projects/stadiops" className="shrink-0 text-primary underline underline-offset-4">Read the case study</Link>
            </CardContent>
          </Card>
        </ScrollReveal>

        {/* Timeline */}
        {isLoading ? (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative pl-8 border-l-2 border-muted">
                <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-primary" />
                <Skeleton className="h-48 w-full" />
              </div>
            ))}
          </div>
        ) : experiences && experiences.length > 0 ? (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-pink-500" />

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <div key={experience.id}>
                  {index === 2 && (
                    <div className="mb-6 pl-16">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        Earlier experience
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Roles that developed the communication, documentation,
                        and coordination skills I bring to client work.
                      </p>
                    </div>
                  )}
                  <ScrollReveal delay={index * 0.1}>
                  <div className="relative pl-16">
                    {/* Animated timeline dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: "spring", delay: index * 0.1 }}
                      className={`absolute left-2 top-0 h-7 w-7 rounded-full bg-gradient-to-br from-primary to-purple-500 shadow-lg shadow-primary/20 ${
                        index === 0 ? "ring-4 ring-primary/30" : ""
                      }`}
                    />

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 4 }}
                    >
                      <Card className="overflow-hidden border-border/50 hover:border-border transition-all hover:shadow-lg">
                        <CardHeader>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Building2 className="h-5 w-5 text-primary" />
                                <CardTitle className="text-2xl">
                                  {experience.company}
                                </CardTitle>
                                {experience.current && (
                                  <Badge variant="default" className="ml-2">
                                    Current
                                  </Badge>
                                )}
                              </div>
                              <p className="text-lg font-semibold text-foreground">
                                {experience.role}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4">
                            {experience.location && (
                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4" />
                                <span>{experience.location}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {experience.date_label ?? (
                                  <>
                                    {formatMonth(experience.start_date)} -{" "}
                                    {formatMonth(experience.end_date)}
                                  </>
                                )}
                              </span>
                            </div>
                            {(experience.duration_label || !experience.date_label) && (
                              <div className="flex items-center gap-1.5">
                                <TrendingUp className="h-4 w-4" />
                                <span>
                                  {experience.duration_label ??
                                    calculateDuration(
                                      experience.start_date,
                                      experience.end_date,
                                    )}
                                </span>
                              </div>
                            )}
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-6">
                          {/* Skills used */}
                          {experience.skills &&
                            experience.skills.length > 0 && (
                              <div>
                                <p className="text-sm font-medium mb-3">
                                  Skills & Technologies
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {experience.skills.map((skill: string) => (
                                    <motion.span
                                      key={skill}
                                      whileHover={{ scale: 1.05 }}
                                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20 cursor-default"
                                    >
                                      {skill}
                                    </motion.span>
                                  ))}
                                </div>
                              </div>
                            )}

                          {/* Description */}
                          {experience.description && (
                            <p className="text-muted-foreground">
                              {experience.description}
                            </p>
                          )}

                          {/* Bullet points */}
                          {experience.bullets &&
                            experience.bullets.length > 0 && (
                              <div>
                                <p className="text-sm font-medium mb-3">
                                  Key Achievements
                                </p>
                                <ul className="space-y-3">
                                  {experience.bullets.map(
                                    (bullet: string, bulletIndex: number) => (
                                      <motion.li
                                        key={bulletIndex}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{
                                          delay:
                                            index * 0.1 + bulletIndex * 0.05,
                                        }}
                                        className="flex gap-3 text-muted-foreground"
                                      >
                                        <span className="text-primary mt-1">
                                          •
                                        </span>
                                        <span>{bullet}</span>
                                      </motion.li>
                                    ),
                                  )}
                                </ul>
                              </div>
                            )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Card>
            <CardContent className="py-20 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto"
              >
                <div className="text-6xl mb-4">💼</div>
                <h3 className="text-xl font-semibold mb-2">
                  No experience yet
                </h3>
                <p className="text-muted-foreground">
                  Experience entries will be displayed here.
                </p>
              </motion.div>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
