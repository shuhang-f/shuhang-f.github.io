import type { APIRoute } from "astro";
import { caseStudies } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const paths = ["/", "/notes/testing-ai-agents/", ...caseStudies.map(({ slug }) => `/work/${slug}/`)];
  const urls = paths.map(path => `<url><loc>${new URL(path, site)}</loc></url>`).join("\n");
  return new Response(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { "Content-Type": "application/xml" },
  });
};
