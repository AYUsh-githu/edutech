import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";
interface SitemapEntry { path: string; changefreq?: string; priority?: string; }

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/dashboard", changefreq: "weekly", priority: "0.8" },
          { path: "/tutor", changefreq: "weekly", priority: "0.8" },
          { path: "/feedback", changefreq: "weekly", priority: "0.8" },
          { path: "/planner", changefreq: "weekly", priority: "0.8" },
          { path: "/languages", changefreq: "monthly", priority: "0.7" },
          { path: "/integrity", changefreq: "monthly", priority: "0.7" },
          { path: "/progress", changefreq: "weekly", priority: "0.7" },
        ];
        const urls = entries.map((e) => `  <url><loc>${BASE_URL}${e.path}</loc>${e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : ""}${e.priority ? `<priority>${e.priority}</priority>` : ""}</url>`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
