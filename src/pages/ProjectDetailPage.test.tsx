import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProjectDetailPage from "./ProjectDetailPage";
import type { Project } from "@/types/portfolio";

const project: Project = { id: "restricted", slug: "restricted", title: "Client Portal", cover_image_url: "/cover.webp", summary: "Product workflows", stack: ["React"], tags: [], category: "SaaS", project_state: "client-work", year: 2026, access: "restricted", access_note: "Access is limited to client accounts.", live_url: "https://private.example", repo_url: "https://github.com/private/repo", demo_video_url: "https://private.example/demo", capabilities: [{ name: "AI Agents", purpose: "Prepare outreach", workflow: "Choose an agent, add context, review the response.", media_ids: ["image-0"], catalog: [{ name: "Sales agents", items: ["Discovery helper", "Objection coach"] }] }], media: Array.from({ length: 7 }, (_, i) => ({ id: `image-${i}`, type: "image", url: `/full-${i}.webp`, thumbnail_url: `/thumb-${i}.webp`, caption: `Workflow ${i}`, sort_order: i, group: "Platform" })) };
let currentProject = project;
vi.mock("@/services", () => ({ getProjectBySlug: async () => currentProject, getProjectMedia: async () => currentProject.media, getPublishedProjects: async () => [currentProject] }));
const scrollIntoView = vi.fn();
beforeEach(() => { currentProject = project; scrollIntoView.mockClear(); Element.prototype.scrollIntoView = scrollIntoView; });
function setup() { render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><MemoryRouter initialEntries={["/projects/restricted"]}><Routes><Route path="/projects/:slug" element={<ProjectDetailPage />} /></Routes></MemoryRouter></QueryClientProvider>); }
describe("project detail evidence", () => {
  it("leads with the cover, followed by selected screenshots and capabilities", async () => {
    setup();
    const cover = await screen.findByRole("img", { name: "Client Portal product preview" });
    const previews = await screen.findByRole("region", { name: "Selected screenshots" });
    const capabilities = screen.getByRole("region", { name: "Product capabilities" });
    expect(cover.compareDocumentPosition(previews) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(previews.compareDocumentPosition(capabilities) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
  it("keeps legacy projects free of duplicate selected-preview sections", async () => {
    currentProject = { ...project, access: undefined, access_note: undefined, capabilities: undefined };
    setup();
    await screen.findByRole("button", { name: "View screenshots" });
    expect(screen.getByRole("img", { name: "Client Portal product preview" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Selected screenshots" })).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Product capabilities" })).not.toBeInTheDocument();
  });
  it("shows client access context and previews while suppressing all external actions", async () => {
    setup();
    expect(await screen.findByText(project.access_note!)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Visit Live|View Source|Watch Demo/ })).not.toBeInTheDocument();
    const previews = await screen.findByRole("region", { name: "Selected screenshots" });
    expect(within(previews).getAllByRole("img")).toHaveLength(4);
    expect(document.querySelector('img[src^="/full"]')).toBeNull();
  });
  it("activates the gallery before scrolling from the screenshot action", async () => {
    setup();
    fireEvent.click(await screen.findByRole("button", { name: "View screenshots" }));
    await waitFor(() => expect(screen.getByRole("tab", { name: "Media Gallery" })).toHaveAttribute("aria-selected", "true"));
    expect(screen.getByRole("button", { name: /Show more/ })).toBeInTheDocument();
    expect(scrollIntoView).toHaveBeenCalled();
    scrollIntoView.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "View screenshots" }));
    expect(scrollIntoView).toHaveBeenCalled();
  });
  it("uses immediate gallery scrolling when reduced motion is preferred", async () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(), addListener: vi.fn(), removeListener: vi.fn() });
    try {
      setup();
      fireEvent.click(await screen.findByRole("button", { name: "View screenshots" }));
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
  it("shows capability workflows with expandable grouped catalogs", async () => {
    setup();
    expect(await screen.findByText("Prepare outreach")).toBeInTheDocument();
    expect(screen.getByText(project.capabilities![0].workflow)).toBeInTheDocument();
    const summary = screen.getByText("Sales agents (2)");
    const details = summary.closest("details")!;
    expect(details).not.toHaveAttribute("open");
    fireEvent.click(summary);
    expect(details).toHaveAttribute("open");
    expect(screen.getByText("Objection coach")).toBeVisible();
  });
  it("opens related capability screenshots and can return to the full gallery", async () => {
    setup();
    fireEvent.click(await screen.findByRole("button", { name: "View AI Agents screenshots" }));
    const panel = screen.getByRole("tabpanel", { name: "Media Gallery" });
    expect(within(panel).getAllByRole("img")).toHaveLength(1);
    expect(within(panel).getByRole("img")).toHaveAttribute("src", "/thumb-0.webp");
    fireEvent.click(screen.getByRole("button", { name: "Show all screenshots" }));
    expect(within(panel).getAllByRole("img")).toHaveLength(6);
  });
});
