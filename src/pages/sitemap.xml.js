// sitemap.xml: one URL per page in src/pages, minus pages search engines shouldn't list.
const EXCLUDE = new Set(['404', 'thank-you']);

const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.slice(2, -'.astro'.length))
  .filter((name) => !EXCLUDE.has(name))
  .map((name) => (name === 'index' ? '/' : `/${name.replace(/\/index$/, '')}/`))
  .sort();

export function GET({ site }) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((path) => `  <url>\n    <loc>${new URL(path, site)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
