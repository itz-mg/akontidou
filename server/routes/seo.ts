import { Router, type Request } from 'express';
import { routes } from '../../src/lib/site';

export const seoRouter = Router();

function baseUrl(request: Request): string {
  const configured = process.env.SITE_URL?.trim();
  const origin = configured
    ? configured.replace(/\/+$/, '')
    : `${request.protocol}://${request.get('host')}`;
  return `${origin}/akontidou`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

seoRouter.get('/robots.txt', (request, response) => {
  const base = baseUrl(request);
  const body = ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n');
  response.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(body);
});

seoRouter.get('/sitemap.xml', (request, response) => {
  const base = baseUrl(request);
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
