import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AnimatedContactForm } from "@/components/AnimatedContactForm";
import { ThemeProvider } from "@/components/theme-provider";
import { UniqueNavigation } from "@/components/UniqueNavigation";
import { UniquePublicLayout } from "@/layouts/UniquePublicLayout";
import ContactPage from "@/pages/ContactPage";

vi.mock("@/components/animations/ScrollReveal", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => children,
}));

function renderWithProviders(ui: React.ReactNode) {
  return render(
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-a11y-test-theme">
      <MemoryRouter>{ui}</MemoryRouter>
    </ThemeProvider>,
  );
}

function LocationProbe() {
  return <output aria-label="Current route">{useLocation().pathname}</output>;
}

describe("public-page accessibility", () => {
  it("provides a main landmark and keyboard skip link", () => {
    renderWithProviders(
      <UniquePublicLayout>
        <h1>Test page</h1>
      </UniquePublicLayout>,
    );

    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(
      screen.getByRole("link", { name: "Skip to main content" }),
    ).toHaveAttribute("href", "#main-content");
  });

  it("associates visible contact labels with their fields", () => {
    render(<AnimatedContactForm />);

    expect(screen.getByRole("textbox", { name: "Name" })).toHaveAttribute("name", "name");
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveAttribute("name", "email");
    expect(screen.getByRole("textbox", { name: "Subject" })).toHaveAttribute("name", "subject");
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveAttribute("name", "message");
  });

  it("connects contact validation messages to invalid fields", async () => {
    render(<AnimatedContactForm />);

    fireEvent.click(screen.getByRole("button", { name: "Open Email Draft" }));

    const subjectField = screen.getByLabelText("Subject");
    const error = await screen.findByText("Subject must be at least 3 characters");

    await waitFor(() => expect(subjectField).toHaveAttribute("aria-invalid", "true"));
    expect(error).toHaveAttribute("id");
    expect(subjectField.getAttribute("aria-describedby")).toContain(error.id);
  });

  it("copies a useful draft without identity fields and recovers if copying fails", async () => {
    const writeText = vi.fn().mockRejectedValueOnce(new Error("Denied")).mockResolvedValueOnce(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    try {
      render(<AnimatedContactForm />);
      fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Inventory" } });
      fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Can you help import stock?" } });
      const copy = screen.getByRole("button", { name: "Copy message" });
      fireEvent.click(copy);
      expect(await screen.findByLabelText("Copy manually")).toHaveValue("Can you help import stock?");
      expect(screen.getByLabelText("Copy manually")).toHaveFocus();
      fireEvent.click(copy);
      expect(await screen.findByText("Message copied.")).toBeVisible();
      expect(writeText).toHaveBeenLastCalledWith("Can you help import stock?");
      expect(screen.queryByLabelText("Copy manually")).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("gives the mobile menu controls and links concise accessible names", async () => {
    renderWithProviders(<UniqueNavigation />);

    const menuToggle = screen.getByRole("button", { name: "Open menu" });
    expect(menuToggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menuToggle);

    expect(screen.getByRole("button", { name: "Close menu" })).toBe(menuToggle);
    expect(menuToggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(menuToggle).toHaveFocus();
    expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  });

  it("leaves typing and modified browser shortcuts alone", () => {
    renderWithProviders(<><UniqueNavigation /><input aria-label="Search" /><LocationProbe /></>);
    expect(fireEvent.keyDown(screen.getByLabelText("Search"), { key: "p" })).toBe(true);
    expect(fireEvent.keyDown(window, { key: "r", ctrlKey: true })).toBe(true);
    expect(fireEvent.keyDown(window, { key: "p", metaKey: true })).toBe(true);
    expect(screen.getByLabelText("Current route").textContent).toBe("/");
  });

  it("exposes Certifications in primary navigation and through its shortcut", async () => {
    renderWithProviders(
      <>
        <UniqueNavigation />
        <LocationProbe />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByRole("link", { name: "Certifications" })).toHaveAttribute("href", "/certifications");

    fireEvent.keyDown(window, { key: "r" });
    await waitFor(() =>
      expect(screen.getByRole("status", { name: "Current route" })).toHaveTextContent(
        "/certifications",
      ),
    );
  });

  it("keeps shortcut help synchronized with implemented keys", async () => {
    renderWithProviders(<UniqueNavigation />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Keyboard shortcuts" }));
    const dialog = await screen.findByRole("dialog");

    expect(within(dialog).getByText("Certifications")).toBeInTheDocument();
    expect(within(dialog).getByText("r")).toBeInTheDocument();
    expect(within(dialog).getByText("Toggle Theme")).toBeInTheDocument();
    expect(within(dialog).getByText("b")).toBeInTheDocument();
  });

  it("uses level-two headings for contact-page sections", () => {
    renderWithProviders(<ContactPage />);

    for (const name of [
      "Add details to your email",
      "Contact Info",
      "Social Links",
      "Let's Create Something Amazing",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });
});
