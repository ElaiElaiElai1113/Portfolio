import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { InquiryProvider } from "@/components/ContactDialog";
import { creativeResume, films } from "@/lib/creative";
import CreativePage from "./CreativePage";

function loadPage() {
  return render(
    <MemoryRouter initialEntries={["/creative"]}>
      <InquiryProvider><CreativePage /></InquiryProvider>
    </MemoryRouter>,
  );
}

describe("creative portfolio", () => {
  it("keeps playback opt-in and offers the dedicated résumé", () => {
    const { container } = loadPage();
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByRole("link", { name: "Résumé" })).toHaveAttribute("href", creativeResume);
    expect(screen.getByRole("link", { name: "View creative résumé" })).toHaveAttribute("href", creativeResume);
    fireEvent.click(screen.getByRole("button", { name: "Discuss a video" }));
    expect(screen.getByRole("combobox")).toHaveValue("Video production");
    expect(screen.getByText("Open email draft")).toHaveAttribute("href", expect.stringContaining("Video%20production"));
  });

  it("uses matching copy, transcript and timed captions for the selected opening", () => {
    loadPage();
    fireEvent.click(screen.getByRole("button",{name:"Less room? Turn it up."}));
    const srt = screen.getByRole("link",{name:/Get timed captions/});
    expect(decodeURIComponent(srt.getAttribute("href")!)).toContain("00:00:03,000\r\nLess room? Turn it up.");
    fireEvent.click(screen.getByRole("button",{name:"Play this version"}));
    expect(screen.getByLabelText(/Pulse with on-screen/)).toHaveAttribute("src","/assets/creative/pulse-b.mp4");
    expect(screen.getByText(/^Less room\? Turn it up\. One dial/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button",{name:"Brand"}));
    expect(screen.getByLabelText(/Pulse with on-screen/)).toHaveAttribute("src","/assets/creative/pulse-c.mp4");
  });

  it("seeks the selected film and offers a transcript and retry after an error", () => {
    loadPage();
    fireEvent.click(screen.getByRole("button", { name: films[1].title }));
    fireEvent.click(screen.getByRole("button", { name: /Play Five signs of love at 0:35/ }));
    const player = screen.getByLabelText(/Five signs of love with on-screen/);
    expect(player).toHaveAttribute("src", films[1].src);
    fireEvent.loadedMetadata(player);
    expect((player as HTMLVideoElement).currentTime).toBe(35);
    fireEvent.error(player);
    expect(screen.getByText(films[1].transcript)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Retry video" }));
    expect(screen.getByLabelText(/Five signs of love with on-screen/)).toHaveAttribute("src", films[1].src);
  });
});
