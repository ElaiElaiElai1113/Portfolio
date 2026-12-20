import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import { CanopyStudio } from "./CanopyStudio";
import { Lab } from "./Lab";
import { demos } from "@/lib/canopy";

function Studio() {
  const { hash } = useLocation();
  return <CanopyStudio anchor={hash.slice(1)} jump={vi.fn()} />;
}
function open(id: string) {
  render(
    <MemoryRouter initialEntries={["/projects/canopy#" + id]}>
      <Studio />
    </MemoryRouter>,
  );
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

describe("Canopy showcase", () => {
  it("links to each workflow and the system map from home", () => {
    render(
      <MemoryRouter>
        <Lab />
      </MemoryRouter>,
    );
    for (const demo of demos)
      expect(
        document.querySelector('a[href="/projects/canopy#' + demo.id + '"]'),
      ).toBeInTheDocument();
  });
  it("recovers the original agent output and clears the run on reset", () => {
    open("agents");
    [
      "Class invitation",
      "Plan brief",
      "Approve handoff",
      "Drop reply",
      "Recover draft",
    ].forEach(click);
    expect(screen.getByRole("status")).toHaveTextContent("ran once");
    expect(screen.getByRole("status")).toHaveTextContent(
      "Invite the field group",
    );
    click("Reset");
    expect(screen.getByRole("status")).not.toHaveTextContent(
      "Invite the field group",
    );
  });
  it("keeps one saved note per learner on replay", () => {
    open("database");
    click("Simulate 16 saves");
    expect(screen.getByText(/2 saved notes · 14 replays/)).toBeVisible();
    click("Replay 16 requests");
    expect(screen.getByText(/2 saved notes · 30 replays/)).toBeVisible();
  });
  it("preserves the voice hold on reconnect and settles once", () => {
    open("voice");
    click("Start competing calls");
    click("Drop connection");
    expect(screen.getByText("6 min")).toBeVisible();
    [
      "Reconnect & play",
      "End after 4 minutes",
      "Replay receipt",
      "Replay receipt",
    ].forEach(click);
    expect(screen.getByRole("status")).toHaveTextContent(
      "No extra minutes used",
    );
    for (const value of [4, 2, 0])
      expect(screen.getByText(value + " min")).toBeVisible();
  });
  it("does not share course completions or restricted access across learner switches", () => {
    open("courses");
    click("Publish lesson");
    fireEvent.click(screen.getAllByRole("button", { name: "Complete" })[1]);
    expect(screen.getByRole("status")).toHaveTextContent("Reed · 1 of 2");
    click("Fern · Basics");
    expect(screen.getByRole("status")).toHaveTextContent("Fern · 0 of 1");
    expect(screen.getAllByRole("button", { name: "Complete" })).toHaveLength(1);
    click("Reed · Field");
    expect(screen.getByRole("button", { name: "Completed" })).toBeDisabled();
  });
  it("connects the architecture to the interactive workflow", () => {
    open("architecture");
    click("PostgreSQL");
    expect(
      within(screen.getByRole("status")).getByText(/unique learner/),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("link", { name: "Try this workflow" }));
    expect(
      screen.getByRole("button", { name: "Lose the reply" }),
    ).toBeVisible();
  });
});
