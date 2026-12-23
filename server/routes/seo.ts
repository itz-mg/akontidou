import { Router, type Request } from 'express';
import { routes } from '../../src/lib/site';

export const seoRouter = Router();

export const APP_BASE_PATH = '/akontidou';

/**
 * Absolute base for canonical/sitemap/robots URLs.
 *
 * SITE_URL (the real domain, once it exists) is used exactly as given —
 * nothing is appended to it. Without it, the base follows the actual
 * deployment: origin + /akontidou when the request came in under the
 * subpath, plain origin at the domain root.
 */
export function siteBaseUrl(request: Request): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  const origin = `${request.protocol}://${request.get('host')}`;
  const underSubpath =
    request.path === APP_BASE_PATH || request.path.startsWith(`${APP_BASE_PATH}/`);
  return underSubpath ? `${origin}${APP_BASE_PATH}` : origin;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/* Served at the domain root AND under /akontidou, so whichever way the
   site is deployed, crawlers find them where they look. */
const robotsPaths = ['/robots.txt', `${APP_BASE_PATH}/robots.txt`];
const sitemapPaths = ['/sitemap.xml', `${APP_BASE_PATH}/sitemap.xml`];

seoRouter.get(robotsPaths, (request, response) => {
  const base = siteBaseUrl(request);
  const body = ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n');
  response.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(body);
});

seoRouter.get(sitemapPaths, (request, response) => {
  const base = siteBaseUrl(request);
  const entries = (Object.keys(routes) as (keyof typeof routes)[])
    .map((key) => {
      const el = `${base}${routes[key].el}`;
      const en = `${base}${routes[key].en}`;
      const priorities: Record<string, string> = {
        home: '1.0',
        english: '0.9',
        french: '0.9',
        contact: '0.8',
        story: '0.7',
        method: '0.7',
        faq: '0.6',
        privacy: '0.3',
        cookies: '0.3',
      };

      const url = (loc: string, alternates: string) =>
        [
          '  <url>',
          `    <loc>${escapeXml(loc)}</loc>`,
          ...alternates.split('\n').map((line) => `    ${line}`),
          `    <changefreq>monthly</changefreq>`,
          `    <priority>${priorities[key] ?? '0.5'}</priority>`,
          '  </url>',
        ].join('\n');

      const alternates = [
        `<xhtml:link rel="alternate" hreflang="el" href="${escapeXml(el)}"/>`,
        `<xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}"/>`,
        `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(el)}"/>`,
      ].join('\n');

      return [url(el, alternates), url(en, alternates)].join('\n');
    })
    .join('\n');

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entries,
    '</urlset>',
    '',
  ].join('\n');

  response
    .type('application/xml')
    .set('Cache-Control', 'public, max-age=3600')
    .send(body);
});
