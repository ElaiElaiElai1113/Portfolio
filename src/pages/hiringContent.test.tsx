import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ExperiencePage from "@/pages/ExperiencePage";
import AutomationPage from "@/pages/AutomationPage";
import CertificationsPage from "@/pages/CertificationsPage";
import UniqueAboutPage from "@/pages/UniqueAboutPage";
import UniqueHomePage from "@/pages/UniqueHomePage";

function renderWithProviders(ui: React.ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("hiring-focused portfolio content", () => {
  it("links V5 to the archive, featured studies and both résumé actions", () => {
    const { container } = renderWithProviders(<UniqueHomePage />);
    const hrefs = Array.from(container.querySelectorAll("a"), (a) =>
      a.getAttribute("href"),
    );
    for (const slug of [
      "draft-recovery",
      "easydrive-ecosystem",
      "company-watch",
    ]) {
      expect(hrefs).toContain("/projects/" + slug);
    }
    expect(screen.getByText("Project archive")).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(
      screen.getByLabelText("View resume PDF in a new tab"),
    ).toHaveAttribute("target", "_blank");
    expect(screen.getByLabelText("Download resume PDF")).toHaveAttribute(
      "download",
      "Elijah-De-Los-Santos-Resume.pdf",
    );
  });

  it("compares the sample listings, resets after dismissal and opens the full project", async () => {
    renderWithProviders(<UniqueHomePage />);
    const trigger = screen.getByRole("button", { name: "Try inventory check" });
    fireEvent.click(trigger);
    const modal = within(await screen.findByRole("dialog"));
    expect(modal.getByText(/Sample data/)).toBeVisible();
    expect(modal.getAllByText("A-1042")).toHaveLength(2);
    expect(modal.getByText("/cars/248")).toBeVisible();
    expect(modal.getByText("/cars/591")).toBeVisible();
    fireEvent.click(modal.getByRole("button", { name: "Check listings" }));
    expect(modal.getByRole("status")).toHaveTextContent("Stock numbers match");
    fireEvent.click(modal.getByRole("button", { name: "Close" }));
    fireEvent.click(trigger);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Two listings to compare",
    );
    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Case study",
      }),
    );
    expect(screen.getByText("Full project")).toHaveAttribute(
      "href",
      "/projects/easydrive-ecosystem",
    );
  });

  it("keeps the legacy engineering notes link and both studies", () => {
    render(
      <MemoryRouter initialEntries={["/#notes"]}>
        <UniqueHomePage />
      </MemoryRouter>,
    );
    expect(screen.getByText("Engineering notes")).toBeVisible();
    for (const slug of ["stadiops", "ai-evaluation"]) {
      expect(
        document.querySelector('a[href="/projects/' + slug + '"]'),
      ).not.toBeNull();
    }
  });

  it("shows the résumé months for client work, Stadiops and certifications", async () => {
    const experience = renderWithProviders(<ExperiencePage />);
    expect(await screen.findByText(/March 2026 - Present/)).toBeInTheDocument();
    expect(screen.getByText(/April – September 2026/)).toBeInTheDocument();
    experience.unmount();
    renderWithProviders(<CertificationsPage />);
    expect(await screen.findAllByText("October 2025")).toHaveLength(2);
  });

  it("connects the dated Setterlun role to the three engineering studies", () => {
    renderWithProviders(<ExperiencePage />);
    expect(
      screen.getByRole("heading", { name: "Setterlun University (Skool)" }),
    ).toBeVisible();
    expect(screen.getByText(/June – December 2026/)).toBeVisible();
    for (const slug of ["draft-recovery", "ai-onboarding", "ai-evaluation"]) {
      expect(
        screen.getAllByRole("link").map((link) => link.getAttribute("href")),
      ).toContain("/projects/" + slug);
    }
  });

  it("compares inventory snapshots without treating a failed check as a restock", () => {
    renderWithProviders(<AutomationPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "ZazaSync",
    );
    fireEvent.click(screen.getByRole("button", { name: "Restocked" }));
    expect(screen.getByRole("status")).toHaveTextContent("Alert queued");
    fireEvent.click(screen.getByRole("button", { name: "Check failed" }));
    expect(screen.getByRole("status")).toHaveTextContent("Stock unknown");
    fireEvent.click(screen.getByRole("button", { name: "Still out" }));
    expect(screen.getByRole("status")).toHaveTextContent("No alert");
  });

  it("uses one honest certification disclosure instead of repeated placeholders", async () => {
    renderWithProviders(<CertificationsPage />);

    expect(
      await screen.findByText(
        "Public credential links are not displayed here yet. Supporting documentation can be discussed during the hiring process.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("Credential details available on request."),
    ).not.toBeInTheDocument();
  });

  it("prioritizes technologies demonstrated by shipped portfolio work", () => {
    renderWithProviders(<UniqueAboutPage />);

    for (const technology of [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Shopify",
      "Flutter",
      "Playwright",
    ]) {
      expect(screen.getAllByText(technology).length).toBeGreaterThan(0);
    }
    expect(
      screen.queryByText(/React, Node\.js, and whatever tools fit the job/),
    ).not.toBeInTheDocument();
  });
});
