import { MemoryRouter } from "react-router-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { LearningTrace } from "./LearningTrace";

it("separates the lost receipt from the saved row and keeps learners isolated", () => {
  render(
    <MemoryRouter>
      <LearningTrace />
    </MemoryRouter>,
  );
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));
  const state = () => screen.getByRole("status");
  for (const link of screen.getAllByRole("link")) {
    expect(link.getAttribute("href")).toMatch(
      /^(\/?#(knowledge|voice)$|https:\/\/github\.com\/ElaiElaiElai1113\/canopy-learning-lab\/)/,
    );
  }
  expect(state()).toHaveTextContent("2 sources");
  click("Lose the reply");
  expect(state()).toHaveTextContent("1 saved note");
  expect(state()).toHaveTextContent("No confirmation");
  click("Fern");
  expect(state()).toHaveTextContent("1 source");
  expect(state()).toHaveTextContent("0 saved notes");
  expect(screen.queryByText("Retry save")).toBeNull();
  click("Reed");
  click("Retry save");
  expect(state()).toHaveTextContent("1 saved note");
  expect(state()).toHaveTextContent("Original receipt");
  click("Reset example");
  expect(state()).toHaveTextContent("0 saved notes");
});
