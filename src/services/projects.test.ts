import { describe, expect, it, vi } from "vitest";
import projectsData from "@/data/projects.json";
import { getProjectMedia } from "./projects";

vi.mock("@/data/projects.json", () => ({ default: [{ id: "ordered", media: [
  { id: "second", type: "image", url: "/second.webp", sort_order: 2 },
  { id: "first", type: "image", url: "/first.webp", sort_order: 1 },
] }] }));

describe("project media service", () => {
  it("returns media in explicit order without changing the source array", async () => {
    const media = await getProjectMedia("ordered");
    expect(media.map(item => item.id)).toEqual(["first", "second"]);
    expect(projectsData[0].media?.map(item => item.id)).toEqual(["second", "first"]);
    expect(media).not.toBe(projectsData[0].media);
  });
});
