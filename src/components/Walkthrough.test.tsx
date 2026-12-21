import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Walkthrough } from "./Walkthrough";

const chapters = [
  { seconds: 0, label: "Opening", text: "Initial state" },
  { seconds: 5, label: "Check", text: "Check saved rates" },
  { seconds: 10, label: "Result", text: "Hold for review" },
];

it("syncs the reader to playback and lets readers pause and step both ways", () => {
  render(<Walkthrough src="/test.mp4" title="Test" chapters={chapters} showReader />);
  const video = screen.getByLabelText(/Test walkthrough/) as HTMLVideoElement;
  Object.defineProperty(video, "readyState", { value: 4 });
  const play = vi.spyOn(video, "play").mockResolvedValue(undefined);
  const pause = vi.spyOn(video, "pause").mockImplementation(() => {});
  const reader = screen.getByRole("region", { name: "Chapter reader" });
  const next = screen.getByRole("button", { name: "Next chapter" });
  const previous = screen.getByRole("button", { name: "Previous chapter" });
  expect(previous).toBeDisabled();
  fireEvent.timeUpdate(video, { target: { currentTime: 5 } });
  expect(reader).toHaveTextContent("Check saved rates");
  fireEvent.click(next);
  expect(pause).toHaveBeenCalled();
  expect(video.currentTime).toBe(10);
  expect(next).toBeDisabled();
  fireEvent.click(previous);
  expect(video.currentTime).toBe(5);
  fireEvent.click(screen.getByText("0:10 · Result"));
  expect(video.currentTime).toBe(10);
  expect(play).toHaveBeenCalled();
});

it("keeps the chapter reader usable when media fails", () => {
  render(<Walkthrough src="/missing.mp4" title="Test" chapters={chapters} showReader />);
  fireEvent.error(screen.getByLabelText(/Test walkthrough/));
  expect(screen.getByRole("alert")).toHaveTextContent("Video unavailable");
  fireEvent.click(screen.getByRole("button", { name: "Next chapter" }));
  expect(screen.getByRole("region", { name: "Chapter reader" })).toHaveTextContent("Check saved rates");
});

it("detects an error that happened before the player mounted", () => {
  const previous = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "error");
  Object.defineProperty(HTMLMediaElement.prototype, "error", {configurable:true, get:()=>({code:4})});
  try {
    render(<Walkthrough src="/early.mp4" title="Test" chapters={chapters} showReader />);
    expect(screen.getByRole("alert")).toHaveTextContent("Video unavailable");
  } finally {
    if (previous) Object.defineProperty(HTMLMediaElement.prototype, "error", previous);
    else Reflect.deleteProperty(HTMLMediaElement.prototype,"error");
  }
});

it("restores the latest chapter when selections precede video metadata", () => {
  render(<Walkthrough src="/slow.mp4" title="Test" chapters={chapters} showReader />);
  const video = screen.getByLabelText(/Test walkthrough/) as HTMLVideoElement;
  vi.spyOn(video, "pause").mockImplementation(() => {});
  const next = screen.getByRole("button", { name: "Next chapter" });
  fireEvent.click(next);
  fireEvent.click(next);
  fireEvent.timeUpdate(video);
  expect(video.currentTime).toBe(0);
  expect(screen.getByRole("region", { name: "Chapter reader" })).toHaveTextContent("Hold for review");
  Object.defineProperty(video, "readyState", { value: 2 });
  fireEvent.loadedMetadata(video);
  expect(video.currentTime).toBe(10);
  fireEvent.timeUpdate(video, { target: { currentTime: 0 } });
  fireEvent.seeked(video);
  expect(video.currentTime).toBe(10);
  fireEvent.seeked(video, { target: { currentTime: 0 } });
  expect(video.currentTime).toBe(0);
});
