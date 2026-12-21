import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { PageHead } from "./SEO";
import { DemoTen } from "./DemoTen";
import { MemoryRouter } from "react-router-dom";
import { InquiryProvider } from "./ContactDialog";

it("keeps one parseable graph even when a description contains markup", () => {
  const doc = new DOMParser().parseFromString(
    renderToStaticMarkup(
      <PageHead pathname="/contact" description="</script><img>" />,
    ),
    "text/html",
  );
  expect(doc.querySelectorAll("script")).toHaveLength(1);
  expect(doc.querySelector("img")).toBeNull();
  const graph = JSON.parse(doc.querySelector("script")!.textContent!)["@graph"];
  expect(graph.map((entry: Record<string, string>) => entry["@type"])).toEqual([
    "Person",
    "WebSite",
    "ContactPage",
  ]);
  expect(graph[2].author["@id"]).toBe(graph[0]["@id"]);
  expect(
    renderToStaticMarkup(<PageHead pathname="/missing" noIndex />),
  ).not.toContain("ld+json");
});

it.each([true, false])(
  "uses the surrounding heading level for home=%s",
  (home) => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <InquiryProvider>
          <DemoTen slug="internal-operations" home={home} />
        </InquiryProvider>
      </MemoryRouter>,
    );
    expect(html).toContain(
      home ? "<h3>Which timesheet" : "<h2>Which timesheet",
    );
  },
);
