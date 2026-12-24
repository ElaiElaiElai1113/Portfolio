import pageMeta from "./pageMeta.json";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getProjectActions,
  getProjectBadges,
  matchesProject,
} from "@/lib/projectPresentation";
import projectsData from "@/data/projects.json";
import {
  getFeaturedProjects,
  getProjectBySlug,
  getPublishedProjects,
} from "@/services/projects";
import { projectCategories, type Project } from "@/types/portfolio";

const projects = projectsData as Project[];
const states = [
  "live-product",
  "demo",
  "source-available",
  "client-work",
  "independent-build",
  "archived-build",
];

describe("project content", () => {
  it("credits the thesis team and keeps the unavailable rewards site off public actions", async () => {
    const thesis = await getProjectBySlug("godavao-rideshare");
    expect(thesis?.delivery_label).toBe("Team thesis");
    expect(thesis?.summary).toMatch(/team thesis/i);
    const rewards = await getProjectBySlug("medellin-rewards");
    expect(rewards?.project_state).toBe("client-work");
    expect(getProjectActions(rewards!)).toEqual([]);
  });

  it("keeps unique IDs and slugs for published and archived projects", () => {
    expect(projects).toHaveLength(24);
    expect(projects.map((project) => project.slug)).not.toContain("issuepilot");
    expect(new Set(projects.map((project) => project.id)).size).toBe(
      projects.length,
    );
    expect(new Set(projects.map((project) => project.slug)).size).toBe(
      projects.length,
    );
  });

  it("separates client work from the original lab", async () => {
    const study = await getProjectBySlug("canopy");
    expect(getProjectBadges(study!)).toEqual([
      "Independent demo · Public code",
    ]);
    expect(getProjectActions(study!)[0].label).toBe("View demo code");
    expect(study?.title).toContain("Canopy");
    expect(study?.client_work).toBe(false);
    expect(study?.delivery_label).toMatch(/independent demo/i);
    expect(study?.repo_url).toBe(
      "https://github.com/ElaiElaiElai1113/canopy-learning-lab",
    );
    expect(study?.case_study_md).toMatch(/retrieval/i);
    expect(study?.demo_chapters?.[0].seconds).toBe(0);
    const chapters = study?.demo_chapters ?? [];
    expect(chapters[chapters.length - 1]?.seconds).toBe(225);
    expect(chapters.find((item) => item.seconds === 30)?.label).toMatch(
      /traceable answer/i,
    );
    expect(chapters).toHaveLength(46);
    expect(chapters.find((item) => item.seconds === 70)?.label).toMatch(
      /wrong answer/i,
    );
    expect(chapters.find((item) => item.seconds === 200)?.label).toMatch(
      /hold wins/i,
    );
    expect(chapters.map((item) => item.seconds)).toEqual(
      [...new Set(chapters.map((item) => item.seconds))].sort((a, b) => a - b),
    );
    for (const asset of [study?.demo_video_url, study?.cover_image_url]) {
      expect(asset && existsSync(path.join("public", asset))).toBe(true);
    }
  });

  it("keeps multi-category projects searchable in each relevant filter", async () => {
    const published = await getPublishedProjects();
    for (const [query, category, expected] of [
      ["Canopy", "AI", "canopy"],
      ["Canopy", "SaaS", "canopy"],
      ["RentalOps", "AI", "leadflow-ai"],
      ["RentalOps", "Automation", "leadflow-ai"],
    ] as const) {
      expect(
        published
          .filter((p) => matchesProject(p, query, category))
          .map((p) => p.slug),
      ).toContain(expected);
    }
    expect(
      published.filter((p) => matchesProject(p, "Canopy", "Commerce")),
    ).toHaveLength(0);
  });

  it("links the captioned LeadFlow video and its ordered chapters", async () => {
    const demo = await getProjectBySlug("leadflow-ai");
    expect(getProjectActions(demo!)).toEqual([
      {
        kind: "source",
        label: "View Source",
        url: "https://github.com/ElaiElaiElai1113/leadflow-rentalops-ai",
      },
    ]);
    expect(demo?.demo_video_url).toBe("/assets/projects/leadflow-ai.mp4");
    expect(demo?.demo_chapters).toHaveLength(10);
    const times = demo!.demo_chapters!.map((chapter) => chapter.seconds);
    expect(times).toEqual([...new Set(times)].sort((a, b) => a - b));
  });

  it("links OnboardNow to the audited walkthrough and public source", async () => {
    const demo = await getProjectBySlug("onboardnow");
    expect(getProjectActions(demo!)).toEqual([
      {
        kind: "source",
        label: "View Source",
        url: "https://github.com/ElaiElaiElai1113/onboardnow",
      },
    ]);
    expect(demo?.demo_video_url).toBe("/assets/projects/onboardnow.mp4");
    expect(demo?.demo_chapters?.map((chapter) => chapter.seconds)).toEqual([
      0, 4, 10, 15, 19, 24, 29, 33, 37, 41, 44, 52, 55, 59, 63,
    ]);
    expect(demo?.case_study_md).toContain("Kiln & Pine");
  });

  it("connects the move-in walkthrough to both original projects", async () => {
    const demo = await getProjectBySlug("leadflow-onboardnow");
    const lead = await getProjectBySlug("leadflow-ai");
    const onboarding = await getProjectBySlug("onboardnow");
    expect(getProjectActions(demo!)).toEqual([
      { kind: "source", label: "LeadFlow source", url: lead!.repo_url },
      { kind: "source", label: "OnboardNow source", url: onboarding!.repo_url },
    ]);
    expect(demo?.demo_video_url).toBe(
      "/assets/projects/leadflow-onboardnow.mp4",
    );
    expect(demo?.demo_chapters?.map((c) => c.seconds)).toEqual([
      0, 4, 8, 12, 17, 22, 26, 32, 39,
    ]);
    expect(demo?.case_study_md).toContain("three failed delivery attempts");
    expect(matchesProject(demo!, "tenant onboarding", "Automation")).toBe(true);
  });

  it("contains complete hiring-focused metadata", () => {
    for (const project of projects) {
      expect(projectCategories).toContain(project.category);
      expect(states).toContain(project.project_state);
      expect(project.year).toBeGreaterThanOrEqual(2020);
      expect(project.role?.length).toBeGreaterThan(5);
      expect(project.problem?.length).toBeGreaterThan(30);
      expect(project.solution?.length).toBeGreaterThan(30);
      expect(project.case_study_md?.length).toBeGreaterThan(300);
    }
  });

  it("uses HTTPS for every public action", () => {
    for (const project of projects) {
      for (const url of [project.live_url, project.repo_url].filter(Boolean)) {
        expect(new URL(url!).protocol).toBe("https:");
      }
    }
  });

  it("references local media files that exist", () => {
    for (const project of projects) {
      const urls = [
        project.cover_image_url,
        project.demo_video_url,
        ...(project.media ?? []).map((item) => item.url),
      ];
      for (const url of urls.filter(Boolean)) {
        expect(url).toMatch(/^\/assets\//);
        expect(
          existsSync(path.join(process.cwd(), "public", url!.slice(1))),
        ).toBe(true);
      }
    }
  });

  it("returns the approved homepage selection in order", async () => {
    const featured = await getFeaturedProjects();
    expect(featured.map((project) => project.slug)).toEqual([
      "synergize-business-group",
      "canopy",
      "internal-operations",
      "easydrive-ecosystem",
      "stadiops",
      "ai-call-review",
    ]);
  });

  it("keeps every approved project in the published archive", async () => {
    const published = await getPublishedProjects();
    expect(published).toHaveLength(23);
    expect(await getProjectBySlug("sebtravels")).toBeUndefined();
    expect(
      published
        .filter((p) => matchesProject(p, "React Native", "Mobile"))
        .map((p) => p.slug),
    ).toContain("yaya-driver");
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const routes = Array.from(
      sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
      (m) => new URL(m[1]).pathname,
    );
    expect(routes.sort()).toEqual(
      [
        ...Object.keys(pageMeta),
        ...published.map((p) => "/projects/" + p.slug),
      ].sort(),
    );
  });

  it("keeps the previous catalog and makes the automation examples discoverable", async () => {
    const published = await getPublishedProjects();
    expect(published.map(({ slug }) => slug)).toEqual(
      expect.arrayContaining([
        "rewardme",
        "synergize-business-group",
        "innerfire-co",
        "medellin-rewards",
        "stadiops",
      ]),
    );
    expect(
      published
        .filter((p) => p.category === "Automation")
        .map((p) => p.slug)
        .sort(),
    ).toEqual([
      "company-watch",
      "developer-outreach-skills",
      "leadflow-ai",
      "leadflow-onboardnow",
      "onboardnow",
      "pvdocs",
      "zazasync",
    ]);
  });

  it("links both open-source tools and offers the public demo only for Company Watch", async () => {
    const tools = (await getPublishedProjects()).filter((p) =>
      matchesProject(p, "open source", "Automation"),
    );
    expect(tools.map((p) => p.slug)).toEqual([
      "company-watch",
      "developer-outreach-skills",
    ]);
    for (const project of tools) {
      expect(project.repo_url).toBe(
        `https://github.com/ElaiElaiElai1113/${project.slug}`,
      );
      expect(project.cover_alt).toBeTruthy();
    }
    expect(getProjectActions(tools[0])).toEqual([
      {
        kind: "live",
        label: "View Demo",
        url: "https://company-watch-blush.vercel.app/",
      },
      { kind: "source", label: "View Source", url: tools[0].repo_url },
    ]);
    expect(getProjectActions(tools[1])).toEqual([
      { kind: "source", label: "View Source", url: tools[1].repo_url },
    ]);
  });

  it("finds the same three studies under the public demo and platform labels", async () => {
    const published = await getPublishedProjects();
    for (const query of ["Canopy", "Learning platform"]) {
      expect(
        published
          .filter((p) => matchesProject(p, query, "All"))
          .map((p) => p.slug)
          .sort(),
      ).toEqual(query === "Canopy" ? ["canopy"] : ["ai-evaluation", "ai-onboarding", "canopy"]);
    }
  });

  it("resolves removed or unknown project slugs without retryable failures", async () => {
    await expect(getProjectBySlug("issuepilot")).resolves.toBeUndefined();
  });
});

describe("scope of project evidence", () => {
  it("distinguishes local initial portal jobs from a final rebate claim", () => {
    const pv = projectsData.find((p) => p.slug === "pvdocs")!;
    for (const term of ["FormBay", "GreenDeal", "PostgreSQL", "initial"]) expect(pv.summary).toContain(term);
    expect(pv.case_study_md).toContain("eight sample jobs in local simulations");
    expect(pv.case_study_md).toContain("Final rebate submission was outside");
    expect(pv.case_study_md).toContain("neither test sent a second create request");
  });

  it("keeps test and team evidence separate from customer outcomes", () => {
    expect(projectsData.find((p) => p.slug === "innerfire-co")?.summary).toContain("in staging");
    expect(projectsData.find((p) => p.slug === "ai-call-review")?.summary).toContain("assessment");
    expect(JSON.stringify(projectsData)).not.toMatch(/every eligible Shopify signup|both lists contained exactly|first-ad attribution|sole full-stack developer/i);
    expect(pageMeta["/automation"].description).not.toMatch(/two hours|Cloudflare|\bD1\b/i);
  });
});
