import type { APIRoute } from 'astro';

// Search engines only read robots.txt at the domain root: it takes effect once the site has its own domain.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site)).href}\n`);
