import { fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ExperiencePage from "@/pages/ExperiencePage";
import AutomationPage from "@/pages/AutomationPage";
import CertificationsPage from "@/pages/CertificationsPage";
import UniqueAboutPage from "@/pages/UniqueAboutPage";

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
  it("connects the dated Setterlun role to the three engineering studies", () => {
    renderWithProviders(<ExperiencePage />);
    expect(screen.getByRole("heading", { name: "Setterlun University (Skool)" })).toBeVisible();
    expect(screen.getByText(/June – December 2026/)).toBeVisible();
    for (const slug of ["draft-recovery", "ai-onboarding", "ai-evaluation"]) {
      expect(screen.getAllByRole("link").map(link => link.getAttribute("href")))
        .toContain("/projects/" + slug);
    }
  });

  it("compares inventory snapshots without treating a failed check as a restock", () => {
    renderWithProviders(<AutomationPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("ZazaSync");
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
