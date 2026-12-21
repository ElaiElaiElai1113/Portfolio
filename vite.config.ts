import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PageHead } from "./src/components/SEO";
import projects from "./src/data/projects.json";
import pageMeta from "./src/data/pageMeta.json";
import type { Plugin } from "vite";
import sharp from "sharp";
import { StaticPage } from "./src/lib/StaticPage";
import { studies, published } from "./src/lib/prebuild";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

// Emit responsive alternatives only when they save bytes. Keep the original
// URL for social cards, older browsers, and the full-size fallback.
function projectImages(): Plugin {
  const variants: Record<string, string> = {};
  return {
    name: "portfolio-cover-images",
    apply: "build",
    async buildStart() {
      for (const src of new Set(published.map((p) => p.cover_image_url))) {
        if (!/^\/assets\/[\w/.-]+\.(jpg|png)$/i.test(src)) continue;
        const input = await readFile(path.join("public", src));
        const original = sharp(input);
        const { width } = await original.metadata();
        const sizes = [];
        for (const size of new Set([
          Math.min(640, width),
          Math.min(1280, width),
        ])) {
          const bytes = await original
            .clone()
            .resize(size)
            .webp({ quality: 84 })
            .toBuffer();
          if (bytes.length >= input.length) continue;
          const digest = createHash("sha256")
            .update(bytes)
            .digest("hex")
            .slice(0, 16);
          const fileName =
            "assets/" + path.basename(src) + "-" + digest + ".webp";
          this.emitFile({ type: "asset", fileName, source: bytes });
          sizes.push("/" + fileName + " " + size + "w");
        }
        if (sizes.length) variants[src] = sizes.join(", ");
      }
    },
    transform(code, id) {
      if (id.endsWith("/ProjectVisual.tsx"))
        return code.replace("__COVER_VARIANTS__", JSON.stringify(variants));
    },
  };
}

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
        ).replace(/<(title|meta|link|script)\b/g, "<$1 data-route-meta");
        const content = renderToStaticMarkup(
          createElement(StaticPage, { pathname: page.pathname }),
        );
        const source = shell
          .replace("</head>", () => meta + "</head>")
          .replace(
            '<div id="root"></div>',
            () => '<div id="root">' + content + "</div>",
          );
        if (!source.includes('class="static-page"'))
          throw Error("Missing static page root");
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
  plugins: [projectImages(), react(), routePages()],
  define: { __STUDY_HTML__: JSON.stringify(studies) },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
