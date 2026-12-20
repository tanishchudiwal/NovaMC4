import type { APIRoute } from 'astro';

const home = (site: URL) => new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${home(site!)}</loc></url>\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
