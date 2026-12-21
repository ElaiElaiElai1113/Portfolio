import type { Project, ProjectCategory, ProjectState } from "@/types/portfolio";

export const PROJECT_CATEGORIES = [
  "All",
  "Business Systems",
  "Commerce",
  "SaaS",
  "AI",
  "Mobile",
  "Automation",
] as const;

export type ProjectCategoryFilter = "All" | ProjectCategory;

const stateLabels: Record<ProjectState, string> = {
  "live-product": "Live Product",
  demo: "Demo",
  "source-available": "Source Available",
  "client-work": "Client Work",
  "independent-build": "Independent Build",
  "archived-build": "Archived Build",
};

export type ProjectAction = {
  kind: "live" | "source";
  label: string;
  url: string;
};

export function getProjectStateLabel(state: ProjectState) {
  return stateLabels[state];
}

export function projectCategoriesFor(
  project: Pick<Project, "category" | "additional_categories">,
) {
  return [project.category, ...(project.additional_categories ?? [])];
}

export function getProjectBadges(project: Project) {
  if (
    project.client_work &&
    project.project_state === "demo" &&
    project.delivery_label
  ) {
    return [project.delivery_label];
  }
  const badges = [getProjectStateLabel(project.project_state)];
  if (project.client_work && project.project_state !== "client-work") {
    badges.push("Client Work");
  }
  return badges;
}

export function getProjectActions(project: Project): ProjectAction[] {
  const actions: ProjectAction[] = [];
  if (project.live_url && project.project_state !== "archived-build") {
    actions.push({
      kind: "live",
      label:
        project.project_state === "demo" ? "View Demo" : "Visit Live Product",
      url: project.live_url,
    });
  }
  if (project.repo_url) {
    actions.push({
      kind: "source",
      label: project.source_label ?? "View Source",
      url: project.repo_url,
    });
  }
  for (const link of project.source_links ?? []) {
    actions.push({ kind: "source", ...link });
  }
  return actions;
}

export function matchesProject(
  project: Project,
  query: string,
  category: ProjectCategoryFilter,
) {
  if (category !== "All" && !projectCategoriesFor(project).includes(category))
    return false;
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  const synonyms: Record<string, string> = {
    "medellin-rewards":"medellin gift cards qr loyalty checkout mobile",
    "innerfire-co":"checkout subscriptions",
    "rewardme":"loyalty checkout business rewards",
    "dailymacros":"checkout orders",
    stadiops:
      "booking bookings checkout participant participants dependent appointment",
    "easydrive-ecosystem":
      "bookings booking appointments listings duplicates inventory warranty warrantyhub contracts crm bridgework",
    "synergize-business-group": "business credits retry ledger balances",
    "leadflow-ai": "crm outages rental automation handoff",
    "leadflow-onboardnow": "crm move-in handoff",
    canopy:
      "lesson search simultaneous retries permissions attendance agents ai knowledge base voice courses classroom coaching WebRTC",
  };
  const terms = [
    project.title,
    project.summary,
    project.slug,
    project.role,
    ...projectCategoriesFor(project),
    ...project.stack,
    ...project.tags,
    synonyms[project.slug],
  ]
    .join(" ")
    .toLowerCase();
  return normalized
    .split(/\s+/)
    .every((word) => terms.includes(word === "bookings" ? "booking" : word));
}
