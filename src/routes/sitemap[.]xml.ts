import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { SITE_URL } from "@/lib/site";

// Single-page site: only "/" is indexable. /auth and /admin are noindex.
const PATHS = ["/"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Use the configured production domain; fall back to the request origin
        // so no preview/localhost URL is ever hardcoded in source.
        const base = (SITE_URL || new URL(request.url).origin).replace(/\/$/, "");

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...PATHS.map((p) =>
            [`  <url>`, `    <loc>${base}${p}</loc>`, `    <changefreq>weekly</changefreq>`, `    <priority>1.0</priority>`, `  </url>`].join("\n"),
          ),
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
