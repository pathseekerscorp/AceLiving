// robots.txt: blocks crawlers on dev.* builds, allows them on the live domain.
export function GET({ site }) {
  const isDev = site?.hostname.startsWith('dev.');
  const body = isDev
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
