import { InventoryExample } from "@/components/InventoryExample";
import { Lab } from "@/components/Lab";
import { DemoTen } from "@/components/DemoTen";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router-dom";
import { AnimatedContactForm } from "@/components/AnimatedContactForm";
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
  it("links the dated EasyDrive role to its case study", () => {
    const { container } = renderWithProviders(<UniqueHomePage />);
    const jobs = within(container.querySelector<HTMLElement>("#experience")!);
    expect(jobs.getByRole("link", { name: "EasyDrive Canada" })).toHaveAttribute(
      "href", "/projects/easydrive-ecosystem",
    );
    expect(jobs.getByText("May – Oct 2026")).toBeVisible();
    expect(jobs.getByText(/WarrantyHub/)).toBeVisible();
  });

  it("links the opening to experience and the résumé, and the handoff to the receiver test", () => {
    const { container } = renderWithProviders(<UniqueHomePage />);
    const intro = container.querySelector(".intro10")!;
    expect(intro.querySelector(".quickResume")).toHaveAttribute("href", "/elijah-de-los-santos-resume.pdf");
    expect(intro.querySelector(".teamLink")).toHaveAttribute("href", "/#experience");
    expect(screen.getByRole("link", { name: /OnboardNow.*five simultaneous.*queued one invitation/i })).toHaveAttribute(
      "href", expect.stringMatching(/onboardnow\/blob\/.+\/tests\/test_workflow.py#L488-L550/),
    );
  });

  it("connects the credit example and booking repair to the right workflows", () => {
    renderWithProviders(<UniqueHomePage />);
    expect(screen.getByRole("link", { name: /Try the Synergize credit race/ })).toHaveAttribute(
      "href", "/projects/synergize-business-group#experiment",
    );
    expect(screen.getByRole("link", { name: /Try the EasyDrive booking fix/ })).toHaveAttribute(
      "href", "/projects/easydrive-ecosystem#appointments",
    );
    expect(screen.getByText(/checked Shopify receipts against subscriber records/)).toBeVisible();
  });

  it("lets a repair prospect reproduce a conflict and choose a free slot", () => {
    renderWithProviders(<DemoTen slug="easydrive-ecosystem" initialWorkflow="slot" />);
    expect(screen.getByRole("button", { name: "Appointments" })).toHaveAttribute("aria-pressed", "true");
    for (const name of ["Book 10 AM", "Book 10 AM again", "Book 10:30 AM"]) {
      fireEvent.click(screen.getByRole("button", { name }));
    }
    expect(screen.getByText(/Two people, two separate appointments/)).toBeVisible();
  });

  it("offers an existing-system fix next to new apps and keeps the topic in the email", () => {
    renderWithProviders(<UniqueHomePage />);
    const work = screen.getByRole("region", { name: "Selected work" });
    fireEvent.click(within(work).getByRole("button", { name: "Need a fix?" }));
    expect(screen.getByRole("combobox")).toHaveValue("Existing system");
    expect(screen.getByText(/what goes wrong/i)).toBeVisible();
    expect(screen.getByText(/one business day.*first review is free.*price before any paid diagnosis/i)).toBeVisible();
    expect(screen.getByText("Open email draft")).toHaveAttribute("href", expect.stringContaining("Existing%20system"));
  });

  it("keeps detailed edits through history and synchronizes an open form with the dialog", () => {
    function HistoryControls() {
      const navigate = useNavigate();
      return <>
        <button onClick={() => navigate(-1)}>Back</button>
        <button onClick={() => navigate(1)}>Forward</button>
      </>;
    }
    renderWithProviders(<>
      <HistoryControls />
      <Routes>
        <Route path="/" element={<UniqueHomePage />} />
        <Route path="/contact" element={<AnimatedContactForm />} />
      </Routes>
      <UniqueFooter />
    </>);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Planning a new app?");
    fireEvent.click(screen.getByText("Add details to email"));
    const details = { Subject: "Scheduling & approvals", Message: "Staff need to approve changes.", Name: "Sam", Email: "sam@example.com" };
    for (const [label, value] of Object.entries(details)) {
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    }
    click("Back");
    click("Forward");
    for (const [label, value] of Object.entries(details)) expect(screen.getByLabelText(label)).toHaveValue(value);
    click("Let’s talk");
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByLabelText("Message")).toHaveValue(details.Message);
    const mail = new URL(dialog.getByText("Open email draft").getAttribute("href")!);
    expect(mail.searchParams.get("subject")).toContain(details.Subject);
    expect(mail.searchParams.get("body")).toContain(details.Message);
    expect(mail.searchParams.get("body")).toContain(details.Name);
    expect(mail.searchParams.get("body")).toContain(details.Email);
    fireEvent.change(dialog.getByLabelText("Message"), { target: { value: "Now we also need reminders." } });
    click("Close");
    expect(screen.getByLabelText("Message")).toHaveValue("Now we also need reminders.");
    expect(screen.getByLabelText("Subject")).toHaveValue(details.Subject);
    click("Back");
    click("Need a fix?");
    expect(screen.getByLabelText("Message")).toHaveValue("Now we also need reminders.");
    click("Replace draft with Existing system");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toContain("existing application");
    fireEvent.click(screen.getByText("Add details to email"));
    expect(screen.getByLabelText("Subject")).toHaveValue("Existing system");
    expect(screen.getByLabelText("Email")).toHaveValue("");
  });

  it("shows checked release outcomes separately from the independent demo", () => {
    renderWithProviders(<ExperiencePage />);
    expect(screen.getByText(/The counts matched/)).toBeInTheDocument();
    expect(screen.getByText(/overlapping retries saved one page/)).toBeInTheDocument();
  });

  it("starts an app inquiry directly from selected work", () => {
    renderWithProviders(<UniqueHomePage />);
    const work = screen.getByRole("region", { name: "Selected work" });
    fireEvent.click(within(work).getByRole("button", { name: "Planning a new app?" }));
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toContain("scope and timeline");
  });

  it.each([
    ["internal-operations", "Discuss approvals", "timesheet"],
    ["ai-call-review", "Discuss a similar issue", "speaker"],
    ["yaya-driver", "Discuss offers", "offer"],
    ["report", "Discuss a similar issue", "Shopify"],
  ])("keeps the %s example in both the preview and email", (slug, trigger, clue) => {
    renderWithProviders(<DemoTen slug={slug} />);
    fireEvent.click(screen.getByRole("button", { name: trigger }));
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toContain(clue);
    fireEvent.click(screen.getByText("Preview message"));
    const draft = screen.getByText("Open email draft");
    expect(draft).toHaveClass("blue");
    expect(new URL(draft.getAttribute("href")!).searchParams.get("body")).not.toMatch(/I tried|I saw/);
    expect(new URL(draft.getAttribute("href")!).searchParams.get("body")).toContain(clue);
    expect(screen.getByText("Copy message")).toBeVisible();
  });

  it("keeps an edited draft when moving between examples until replacement is requested", () => {
    renderWithProviders(<><DemoTen slug="internal-operations" /><DemoTen slug="ai-call-review" /></>);
    fireEvent.click(screen.getByText("Discuss approvals"));
    fireEvent.change(screen.getByLabelText("Message"), {target: {value: "Please keep my custom text"}});
    fireEvent.click(screen.getByRole("button", {name: "Close"}));
    fireEvent.click(screen.getByText("Discuss a similar issue"));
    expect(screen.getByLabelText("Message")).toHaveValue("Please keep my custom text");
    const replace = screen.getByText(/Replace draft with Call review/);
    replace.focus();
    fireEvent.click(replace);
    expect(screen.getByLabelText("Message")).toHaveFocus();
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toContain("speaker");
  });

  it.each(["internal-operations", "pvdocs", "easydrive-ecosystem", "ai-call-review"])(
    "opens the %s case study directly from the homepage example",
    (slug) => {
      renderWithProviders(<DemoTen slug={slug} home />);
      expect(screen.getByRole("link", { name: "Case study" })).toHaveAttribute(
        "href", "/projects/" + slug + "#case-study",
      );
    },
  );

  it("links V11 to the archive, featured studies and both résumé actions", () => {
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

  it("compares listings and starts fresh when the inline example is remounted", () => {
    const example = (
      <InventoryExample inline>
        <a href="#inventory-matching">Read about inventory matching</a>
      </InventoryExample>
    );
    const mounted = renderWithProviders(example);
    expect(screen.getByText(/Sample data/)).toBeVisible();
    expect(screen.getByText("A-1042")).toBeVisible();
    expect(screen.getByLabelText("Stock number")).toHaveValue("A-1042");
    expect(screen.getByText("/cars/248")).toBeVisible();
    expect(screen.getByDisplayValue("/cars/591")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Check listings" }));
    expect(screen.getByRole("status")).toHaveTextContent("Keep both listings");
    mounted.unmount();
    renderWithProviders(example);
    expect(screen.getByRole("status")).toHaveTextContent("Ready to compare");
  });

  it("validates edits, flags duplicates and clears stale inventory results", () => {
    renderWithProviders(<InventoryExample inline>{null}</InventoryExample>);
    const modal = screen;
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

  it("separates the seven highlights, client work and independent examples", () => {
    renderWithProviders(<UniqueHomePage />);
    const featured = within(
      screen.getByRole("region", { name: /Selected work/i }),
    );
    const cards = () =>
      featured
        .getAllByRole("link", { name: /^Read about / })
        .map((a) => a.getAttribute("href")?.split("/").pop());
    const client = [
      "synergize-business-group",
      "easydrive-ecosystem",
      "internal-operations",
      "stadiops",
      "yaya-driver",
    ];
    expect(cards()).toEqual([
      client[0],
      "canopy",
      ...client.slice(1, 4),
      "ai-call-review",
      "yaya-driver",
    ]);
    expect(
      featured.getByRole("link", { name: "Switch learners" }),
    ).toHaveAttribute("href", "/projects/canopy#knowledge");
    expect(featured.getByText(/Independent demo · Public code/i)).toBeVisible();
    fireEvent.click(featured.getByRole("button", { name: "Client work" }));
    expect(cards()).toEqual(client);
    fireEvent.click(featured.getByRole("button", { name: "AI & demos" }));
    expect(cards()).toEqual(["canopy", "ai-call-review"]);
    expect(screen.getByRole("link", { name: "Client work" })).toHaveAttribute(
      "href",
      "/#clients",
    );
  });

  it("keeps live examples separate and links to the regression test", async () => {
    renderWithProviders(<UniqueHomePage />);
    const demos = within(
      screen.getByRole("region", { name: /What happens when things go wrong/ }),
    );
    fireEvent.click(demos.getByText("Approvals"));
    fireEvent.click(await demos.findByText("Apply correction"));
    fireEvent.click(demos.getByText("Approve old version"));
    expect(demos.getByRole("status")).toHaveTextContent("Nothing was approved");
    fireEvent.click(demos.getByText("Review changes"));
    fireEvent.click(demos.getByText("Approve 38 hours"));
    expect(demos.getByRole("status")).toHaveTextContent(
      "Only the revised submission",
    );
    fireEvent.click(demos.getByText("Inventory"));
    expect(demos.getByText("Partial feed")).toBeVisible();
    fireEvent.click(demos.getByText("Approvals"));
    expect(demos.getByText("36 hours")).toBeVisible();
    expect(
      screen.getByRole("link", { name: /Company Watch.*Read test/i }),
    ).toHaveAttribute(
      "href",
      expect.stringMatching(/tests\/worker\.test\.ts#L185-L204$/),
    );
  });

  it("preserves workflow state when opening and closing the archive", async () => {
    renderWithProviders(<UniqueHomePage />);
    fireEvent.click(screen.getByText("Approvals"));
    fireEvent.click(await screen.findByText("Apply correction"));
    fireEvent.click(screen.getByText("All 23 projects"));
    const filter = screen.getByRole("searchbox");
    fireEvent.change(filter, { target: { value: "timesheet" } });
    expect(fireEvent.keyDown(filter, { key: "ArrowLeft" })).toBe(true);
    const touches = [{ clientX: 220, clientY: 150 }];
    fireEvent.touchStart(filter, { touches, changedTouches: touches });
    fireEvent.touchEnd(filter, {
      changedTouches: [{ clientX: 50, clientY: 150 }],
    });
    expect(
      screen.getByRole("link", { name: /Operations & reporting/i }),
    ).toHaveAttribute("href", "/projects/internal-operations");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByText("Approve old version")).toBeVisible();
  });

  it.each([
    [
      "ai-call-review",
      [
        "Correct speaker",
        "Review new transcript",
        "Reassess question",
        "Try AI suggestion",
      ],
      "Review kept",
    ],
    [
      "yaya-driver",
      [
        "Approve employer",
        "Move to Tuesday",
        "Accept old offer",
        "Review Tuesday",
        "Accept Tuesday",
      ],
      "Accepted",
    ],
    [
      "internal-operations",
      ["KPI edits", "Try as teammate", "Try as Sam", "Remove duplicate"],
      "Corrected",
    ],
    [
      "easydrive-ecosystem",
      ["Appointments", "Book 10 AM", "Book 10 AM again", "Book 10:30 AM"],
      "Two people, two separate appointments.",
    ],
    [
      "synergize-business-group",
      ["Complete both", "Inspect receipt", "Retry first order"],
      "Already completed",
    ],
  ] as const)("handles and resets the %s example", (slug, actions, result) => {
    renderWithProviders(<DemoTen slug={slug} />);
    for (const name of actions)
      fireEvent.click(screen.getByRole("button", { name }));
    expect(document.body).toHaveTextContent(result);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(document.body).not.toHaveTextContent(result);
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
    expect(
      within(screen.getByRole("dialog")).getByRole("status"),
    ).toHaveTextContent("Nothing has been sent");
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
    fireEvent.click(screen.getByText("All 23 projects"));
    const filter = screen.getByRole("searchbox");
    fireEvent.change(filter, { target: { value: "unmatched-query-xyz" } });
    expect(screen.getByText(/No matching projects/)).toBeVisible();
    fireEvent.click(screen.getByText("Clear search"));
    expect(
      within(screen.getByRole("dialog")).getByRole("status"),
    ).toHaveTextContent("23 of 23");
    fireEvent.change(filter, { target: { value: "Synergize" } });
    expect(
      screen.getByRole("link", { name: /Synergize Business Group/ }),
    ).toHaveAttribute("href", "/projects/synergize-business-group");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    renderWithProviders(<Lab ledger />);
    fireEvent.click(screen.getByText("Add 25 credits"));
    fireEvent.click(screen.getByText("Retry request"));
    expect(screen.getByText("125 credits")).toBeVisible();
    fireEvent.click(screen.getByText("Reuse ID for 30 credits"));
    expect(screen.getByText(/Conflict/)).toBeVisible();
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
    expect(screen.getByRole("heading", { name: "EasyDrive Canada" })).toBeVisible();
    expect(screen.getByText("May – October 2026")).toBeVisible();
    expect(screen.getByRole("link", { name: /Dealership tools/ })).toHaveAttribute("href", "/projects/easydrive-ecosystem");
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
    expect(
      screen.getByRole("heading", {
        name: "Confidential education platform",
      }),
    ).toHaveFocus();
  });

  it("keeps the independent demo separate from contract work", () => {
    renderWithProviders(<ExperiencePage />);
    expect(
      screen.getByRole("heading", {
        name: "Confidential education platform",
      }),
    ).toBeVisible();
    expect(screen.getByText(/June – December 2026/)).toBeVisible();
    expect(screen.queryByRole("link", { name: /Canopy/i })).toBeNull();
    for (const slug of ["ai-onboarding", "ai-evaluation"]) {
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
