import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { hasWorkOrigin, rememberWork } from "@/lib/workReturn";
import { ScrollToTop } from "@/components/ScrollToTop";

function RouteHarness() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <ScrollToTop />
      <span>{location.pathname}</span>
      <button onClick={() => {
        const link = document.createElement("a");
        link.href = "/projects/stadiops";
        rememberWork(location.key, link, 1);
        navigate("/projects/stadiops", { state: { workOrigin: location.key } });
      }}>Open card</button>
      <button onClick={() => navigate(-1)}>Back</button>
      <button type="button" onClick={() => navigate("/projects")}>Projects</button>
    </>
  );
}

describe("ScrollToTop", () => {
  it("drops a restored card when the next destination comes from outside the list", () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: "/", hash: "#clients", key: "client-list" }]}>
        <RouteHarness />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByText("Open card"));
    fireEvent.click(screen.getByText("Back"));
    expect(hasWorkOrigin("client-list")).toBe(true);
    fireEvent.click(screen.getByText("Projects"));
    expect(hasWorkOrigin("client-list")).toBe(false);
  });

  it("resets both scroll axes after a pathname change", () => {
    document.documentElement.style.scrollBehavior = "smooth";
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);

    render(
      <MemoryRouter initialEntries={["/about"]}>
        <RouteHarness />
      </MemoryRouter>,
    );
    scrollTo.mockClear();

    fireEvent.click(screen.getByRole("button", { name: "Projects" }));

    expect(screen.getByText("/projects")).toBeInTheDocument();
    expect(scrollTo).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: "instant",
    });
    expect(document.documentElement.style.scrollBehavior).toBe("smooth");

    document.documentElement.style.scrollBehavior = "";
  });
});
