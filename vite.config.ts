import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PageHead } from "./src/components/SEO";
import projects from "./src/data/projects.json";
import pageMeta from "./src/data/pageMeta.json";
import type { Plugin } from "vite";

// Serve the same metadata to link unfurlers that React renders on navigation.
function routePages(): Plugin {
  return {
    name: "portfolio-route-pages",
    enforce: "post",
    apply: "build",
    generateBundle(_, bundle) {
      const entry = bundle["index.html"];
      if (!entry || entry.type !== "asset" || typeof entry.source !== "string")
        throw new Error("Missing portfolio HTML shell");
      const shell = entry.source;
      const pages = [
        ...Object.entries(pageMeta).map(([pathname, data]) => ({
          pathname,
          ...data,
        })),
        ...projects
          .filter((p) => p.status === "published")
          .map((p) => ({
            pathname: "/projects/" + p.slug,
            title: p.title + " Case Study",
            description: p.summary,
            image: p.cover_image_url,
            type: "article" as const,
          })),
      ];
      for (const page of pages) {
        const meta = renderToStaticMarkup(
          createElement(PageHead, page),
        ).replace(/<(title|meta|link)\b/g, "<$1 data-route-meta");
        const source = shell.replace("</head>", () => meta + "</head>");
        if (page.pathname === "/") entry.source = source;
        else
          this.emitFile({
            type: "asset",
            fileName: page.pathname.slice(1) + ".html",
            source,
          });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), routePages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
