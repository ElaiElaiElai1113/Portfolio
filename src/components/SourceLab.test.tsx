import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ModelCheck } from "./ModelCheck";
import { SourceLab } from "./SourceLab";

it("filters the source before ranking and removes the citation on access changes", () => {
  const jump = vi.fn();
  render(<SourceLab jump={jump} />);
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));
  expect(screen.getByRole("status")).toHaveTextContent("No eligible passage");
  click("Approve briefing");
  expect(screen.getByRole("status")).toHaveTextContent("trap fine sediment");
  click("Basics");
  expect(screen.queryByText(/trap fine sediment/i)).toBeNull();
  click("Field");
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "unknown topic" },
  });
  expect(screen.getByRole("status")).toHaveTextContent("No eligible passage");
  click("Watch retrieval");
  expect(jump).toHaveBeenCalledWith(30);
});

it("reveals clipped results after approval but leaves typing and visible results alone", () => {
  render(<SourceLab jump={vi.fn()} />);
  const panel = screen.getByRole("status");
  panel.scrollIntoView = vi.fn();
  const bounds = vi.spyOn(panel, "getBoundingClientRect");
  bounds.mockReturnValue(new DOMRect(0, 800, 300, window.innerHeight));
  fireEvent.click(screen.getByRole("button", { name: "Approve briefing" }));
  expect(panel.scrollIntoView).toHaveBeenCalledWith({ block: "nearest", behavior: "instant" });
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "survey" } });
  bounds.mockReturnValue(new DOMRect(0, 150, 300, 200));
  fireEvent.click(screen.getByRole("button", { name: "Basics" }));
  expect(panel.scrollIntoView).toHaveBeenCalledTimes(1);
  bounds.mockRestore();
});

it("distinguishes measured results from targets and holds unsupported advice", () => {
  const jump = vi.fn();
  render(<ModelCheck jump={jump} />);
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));
  expect(screen.getByLabelText("Model review")).toHaveTextContent("60% → 60%");
  click("Saved data");
  expect(screen.getByLabelText("Model review")).toHaveTextContent("Use the saved counts");
  click("Conflicting target");
  expect(screen.getByLabelText("Model review")).toHaveTextContent("40% → 60%");
  expect(screen.getByLabelText("Model review")).toHaveTextContent(
    "Hold for review",
  );
  click("Missing data");
  expect(screen.getByLabelText("Model review")).toHaveTextContent(
    "Ask for a worksheet",
  );
  click("Watch model check");
  expect(jump).toHaveBeenCalledWith(70);
});
