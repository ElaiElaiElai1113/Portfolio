import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { InquiryProvider } from "@/components/ContactDialog";
import { UniqueFooter } from "@/components/UniqueFooter";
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
      <MemoryRouter>
        <InquiryProvider>{ui}</InquiryProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("hiring-focused portfolio content", () => {
  it("links V9 to the archive, featured studies and both résumé actions", () => {
    const { container } = renderWithProviders(<UniqueHomePage />);
    const hrefs = Array.from(container.querySelectorAll("a"), (a) =>
      a.getAttribute("href"),
    );
    for (const slug of [
      "synergize-business-group",
      "canopy",
      "easydrive-ecosystem",
      "company-watch",
      "leadflow-onboardnow",
      "leadflow-ai",
      "onboardnow",
    ]) {
      expect(hrefs).toContain("/projects/" + slug);
    }
    expect(
      screen.getByRole("link", { name: /open project archive/ }),
    ).toHaveAttribute("href", "/projects");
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
    fireEvent.click(screen.getByRole("button",{name:"Next story"}));
    const trigger = screen.getByRole("button", {
      name: "Compare two listings",
    });
    fireEvent.click(trigger);
    const modal = within(await screen.findByRole("dialog"));
    expect(modal.getByText(/Sample data/)).toBeVisible();
    expect(modal.getByText("A-1042")).toBeVisible();
    expect(modal.getByLabelText("Stock number")).toHaveValue("A-1042");
    expect(modal.getByText("/cars/248")).toBeVisible();
    expect(modal.getByDisplayValue("/cars/591")).toBeVisible();
    fireEvent.click(modal.getByRole("button", { name: "Check listings" }));
    expect(modal.getByRole("status")).toHaveTextContent("Keep both listings");
    fireEvent.click(modal.getByRole("button", { name: "Close" }));
    fireEvent.click(trigger);
    expect(within(screen.getByRole("dialog")).getByRole("status")).toHaveTextContent("Ready to compare");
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

  it("validates edits, flags duplicates and clears stale inventory results", () => {
    renderWithProviders(<UniqueHomePage />);
    fireEvent.click(screen.getByRole("button",{name:"Next story"}));
    fireEvent.click(
      screen.getByRole("button", { name: "Compare two listings" }),
    );
    const modal = within(screen.getByRole("dialog"));
    const check = (expected: string) => {
      fireEvent.click(modal.getByText("Check listings"));
      expect(modal.getByRole("status")).toHaveTextContent(expected);
    };
    fireEvent.click(modal.getByText("Same listing"));
    check("Possible duplicate");
    fireEvent.change(modal.getByLabelText("Stock number"), {
      target: { value: "A-1043" },
    });
    expect(modal.getByRole("status")).toHaveTextContent("Ready to compare");
    check("Hold for review");
    fireEvent.change(modal.getByLabelText("Source path"), {
      target: { value: "bad" },
    });
    check("Check the format");
    fireEvent.click(modal.getByText("Missing path"));
    check("required");
    fireEvent.click(modal.getByText("Reset"));
    check("Keep both listings");
  });

  it("makes platform engineering and the separate reconstruction visible from home", () => {
    renderWithProviders(<UniqueHomePage />);
    expect(screen.getByRole("link", { name: /Explore the learning platform/i })).toHaveAttribute("href", "/projects/canopy#knowledge");
    expect(screen.getByRole("link",{name:"Compare two listings"})).toHaveAttribute("href","/projects/easydrive-ecosystem#compare");
    expect(screen.getByRole("link",{name:"Explore work"})).toHaveAttribute("href","/#selected-work");
    const featured = within(screen.getByRole("region", { name: /Selected work/i }));
    expect(featured.getAllByRole("heading", { level: 3 }).map(el => el.textContent))
      .toEqual(["Canopy", "Synergize Business Group", "LeadFlow / RentalOps","EasyDrive Canada"]);
    expect(featured.getByText(/team contribution · independent demo/i)).toBeVisible();
  });

  it("cycles project stories and links directly to the regression test", () => {
    renderWithProviders(<UniqueHomePage />);
    const stories = within(
      screen.getByRole("region", { name: "Project stories" }),
    );
    const next = stories.getByRole("button", { name: "Next story" });
    expect(stories.getByRole("article")).toHaveTextContent("Synergize");
    fireEvent.click(next);
    expect(stories.getByRole("article")).toHaveTextContent("EasyDrive");
    fireEvent.keyDown(next, { key: "ArrowRight" });
    expect(stories.getByRole("article")).toHaveTextContent("Canopy");
    fireEvent.click(next);
    expect(stories.getByRole("article")).toHaveTextContent("Synergize");
    fireEvent.click(screen.getByRole("button", { name: /All 21 projects/i }));
    fireEvent.click(screen.getByRole("button", { name: /Company Watch/i }));
    expect(
      screen.getByRole("link", { name: "Regression test" }),
    ).toHaveAttribute(
      "href",
      expect.stringMatching(/tests\/worker\.test\.ts#L185$/),
    );
  });

  it("keeps dialog keystrokes and swipes inside the active story", () => {
    renderWithProviders(<UniqueHomePage />);
    const stories = within(
      screen.getByRole("region", { name: "Project stories" }),
    );
    fireEvent.click(stories.getByRole("button", { name: "Next story" }));
    fireEvent.click(
      stories.getByRole("button", { name: "Compare two listings" }),
    );
    const stock = screen.getByLabelText("Stock number");
    expect(fireEvent.keyDown(stock, { key: "ArrowLeft" })).toBe(true);
    const touches = [{ clientX: 220, clientY: 150 }];
    fireEvent.touchStart(stock, { touches, changedTouches: touches });
    fireEvent.touchEnd(stock, {
      changedTouches: [{ clientX: 50, clientY: 150 }],
    });
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(stories.getByRole("article")).toHaveTextContent("EasyDrive");
  });

  it("avoids a redundant form handoff when already on the contact page", () => {
    render(
      <MemoryRouter initialEntries={["/contact"]}>
        <InquiryProvider>
          <UniqueFooter />
        </InquiryProvider>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByText("Let’s talk"));
    expect(screen.queryByText("Add details to email")).toBeNull();
    expect(screen.getByText("Open email draft")).toBeVisible();
  });

  it("previews an encoded message and keeps it across contact triggers", () => {
    renderWithProviders(
      <>
        <UniqueHomePage />
        <UniqueFooter />
      </>,
    );
    fireEvent.click(screen.getByText("Discuss a workflow"));
    const input = screen.getByRole("textbox", { name: "Message" });
    fireEvent.change(input, { target: { value: "  " } });
    fireEvent.click(screen.getByText("Preview message"));
    expect(input).toBeInvalid();
    const text = "Can we discuss bookings & fees? #team";
    fireEvent.change(input, { target: { value: text } });
    fireEvent.click(screen.getByText("Preview message"));
    expect(within(screen.getByRole("dialog")).getByRole("status")).toHaveTextContent(
      "Nothing has been sent",
    );
    const url = new URL(
      screen.getByText("Open email draft").getAttribute("href")!,
    );
    expect(url.searchParams.get("body")).toBe("Hi Elijah,\n\n" + text);
    fireEvent.click(screen.getByText("Edit"));
    expect(screen.getByLabelText("Message")).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByText("Let’s talk"));
    expect(screen.getByLabelText("Message")).toHaveValue(text);
    expect(screen.getByRole("combobox")).toHaveValue("Automation");
  });

  it("filters the project picker and opens an interactive ledger", () => {
    renderWithProviders(<UniqueHomePage />);
    fireEvent.click(screen.getByText("All 21 projects"));
    const filter = screen.getByRole("searchbox");
    fireEvent.change(filter, { target: { value: "unmatched-query-xyz" } });
    expect(screen.getByText(/No matching projects/)).toBeVisible();
    fireEvent.click(screen.getByText("Clear search"));
    expect(within(screen.getByRole("dialog")).getByRole("status")).toHaveTextContent("21 of 21");
    fireEvent.change(filter, { target: { value: "Synergize" } });
    fireEvent.click(
      screen.getByRole("button", { name: /Synergize Business Group/ }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Ledger" }));
    expect(within(screen.getByRole("dialog")).getByRole("status")).toHaveTextContent(/first success/);
    expect(screen.getByText("Full project")).toHaveAttribute(
      "href",
      "/projects/synergize-business-group",
    );
  });

  it("builds an editable email draft for the selected service", () => {
    renderWithProviders(<UniqueHomePage />);
    fireEvent.click(screen.getByText("Discuss a workflow"));
    const draft = screen.getByText("Open email draft");
    expect(draft).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:.*Automation/),
    );
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Hiring" },
    });
    expect(draft).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:.*Hiring/),
    );
  });

  it("dismisses the persistent footer dialog when navigating to the contact form", async () => {
    renderWithProviders(<UniqueFooter />);
    fireEvent.click(screen.getByRole("button", { name: "Let’s talk" }));
    fireEvent.click(screen.getByRole("link", { name: "Add details to email" }));
    expect(
      await screen.findByRole("button", { name: "Let’s talk" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).toBeNull();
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

  it("moves keyboard focus to the linked team role after Experience mounts", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter initialEntries={["/experience#learning-platform"]}>
          <ExperiencePage />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(screen.getByRole("heading", { name: "Learning platform · Team contract" })).toHaveFocus();
  });

  it("connects the dated learning platform role to the three engineering studies", () => {
    renderWithProviders(<ExperiencePage />);
    expect(
      screen.getByRole("heading", { name: "Learning platform · Team contract" }),
    ).toBeVisible();
    expect(screen.getByText(/June – December 2026/)).toBeVisible();
    for (const slug of ["canopy", "ai-onboarding", "ai-evaluation"]) {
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
