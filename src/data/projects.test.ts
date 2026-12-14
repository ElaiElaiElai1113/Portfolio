import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { matchesProject } from "@/lib/projectPresentation";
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
  it("contains the sixteen approved projects with unique IDs and slugs", () => {
    expect(projects).toHaveLength(16);
    expect(projects.map((project) => project.slug)).not.toContain("issuepilot");
    expect(new Set(projects.map((project) => project.id)).size).toBe(16);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(16);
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
      const urls = [project.cover_image_url, ...(project.media ?? []).map((item) => item.url)];
      for (const url of urls.filter(Boolean)) {
        expect(url).toMatch(/^\/assets\//);
        expect(existsSync(path.join(process.cwd(), "public", url!.slice(1)))).toBe(true);
      }
    }
  });

  it("returns the approved homepage selection in order", async () => {
    const featured = await getFeaturedProjects();
    expect(featured.map((project) => project.slug)).toEqual([
      "easydrive-ecosystem",
      "draft-recovery",
      "ai-onboarding",
      "ai-evaluation",
      "zazasync",
      "pokebuddy",
    ]);
  });

  it("keeps every approved project in the published archive", async () => {
    expect(await getPublishedProjects()).toHaveLength(16);
  });

  it("keeps the previous catalog and makes both automation examples discoverable", async () => {
    const published = await getPublishedProjects();
    expect(published.map(({ slug }) => slug)).toEqual(expect.arrayContaining([
      "rewardme", "synergize-business-group", "innerfire-co", "medellin-rewards", "stadiops",
    ]));
    expect(published.filter(p => p.category === "Automation").map(p => p.slug).sort())
      .toEqual(["pvdocs", "zazasync"]);
  });

  it("finds the same three studies under either name on the resume", async () => {
    const published = await getPublishedProjects();
    for (const query of ["Setterlun", "Skool"]) {
      expect(published.filter(p => matchesProject(p, query, "All")).map(p => p.slug).sort())
        .toEqual(["ai-evaluation", "ai-onboarding", "draft-recovery"]);
    }
  });

  it("resolves removed or unknown project slugs without retryable failures", async () => {
    await expect(getProjectBySlug("issuepilot")).resolves.toBeUndefined();
  });
});
