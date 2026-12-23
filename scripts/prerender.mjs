/**
 * Build-time prerender: turns the SPA shell (dist/index.html) into one
 * static HTML file per route with the real page content and the full
 * SEO head (title, description, canonical, hreflang, OG/Twitter,
 * JSON-LD) already in the raw HTML.
 *
 * Runs as the last step of `npm run build`, after the client build and
 * the SSR bundle (dist-ssr/entry-server.js). No new dependencies.
 *
 * Canonical base: SITE_URL or VITE_SITE_URL if set at build time (the
 * real domain, used as-is). Otherwise the SITE_BASE_TOKEN placeholder
 * is left in the HTML and the Express server substitutes the correct
 * base per request (root domain or /akontidou subpath). On a purely
 * static host, set VITE_SITE_URL when building — see docs/seo-launch.md.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeOgImage } from './make-og.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const { render, prerenderRoutes, seoHeadHtml, SITE_BASE_TOKEN } = await import(
  path.join(root, 'dist-ssr', 'entry-server.js')
);

const configured = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim();
const base = configured ? configured.replace(/\/+$/, '') : SITE_BASE_TOKEN;

const template = readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html: root div not found — template changed?');
}

function pageHtml(pageKey, locale, routePath) {
  const appHtml = render(routePath);
  if (!appHtml.includes('<h1')) {
    throw new Error(`prerender ${routePath}: no <h1> in rendered output`);
  }
  let html = template;
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${locale}">`);
  // Replace the shell's Greek-home title + description with this page's
  // full SEO head.
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/, '');
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>\s*/, '');
  html = html.replace('</head>', `    ${seoHeadHtml(pageKey, locale, base)}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

for (const { pageKey, locale, path: routePath } of prerenderRoutes) {
  const outDir = path.join(dist, routePath);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, 'index.html'), pageHtml(pageKey, locale, routePath));
  console.log(`prerendered ${routePath}`);
}

// Root document = Greek home page (canonical still points at /el).
writeFileSync(path.join(dist, 'index.html'), pageHtml('home', 'el', '/el'));
console.log('prerendered / (Greek home)');

// 1200x630 share image, composed from the logo + brand colours.
makeOgImage(
  path.join(root, 'public', 'images', 'akontidou-logo-nobg.png'),
  path.join(dist, 'images', 'og-image.png'),
);
console.log('generated images/og-image.png (1200x630)');

// Static robots/sitemap only when the absolute base is known at build
// time; otherwise the Express server serves both dynamically with the
// correct per-request base.
if (configured) {
  const priorities = {
    home: '1.0', english: '0.9', french: '0.9', contact: '0.8',
    story: '0.7', method: '0.7', faq: '0.6', privacy: '0.3', cookies: '0.3',
  };
  const byPage = new Map();
  for (const route of prerenderRoutes) {
    if (!byPage.has(route.pageKey)) byPage.set(route.pageKey, {});
    byPage.get(route.pageKey)[route.locale] = `${base}${route.path}`;
  }
  const entries = [...byPage.entries()].flatMap(([pageKey, urls]) =>
    ['el', 'en'].map((locale) =>
      [
        '  <url>',
        `    <loc>${urls[locale]}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="el" href="${urls.el}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${urls.en}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${urls.el}"/>`,
        '    <changefreq>monthly</changefreq>',
        `    <priority>${priorities[pageKey] ?? '0.5'}</priority>`,
        '  </url>',
      ].join('\n'),
    ),
  );
  writeFileSync(
    path.join(dist, 'sitemap.xml'),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...entries,
      '</urlset>',
      '',
    ].join('\n'),
  );
  writeFileSync(
    path.join(dist, 'robots.txt'),
    ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n'),
  );
  console.log(`wrote static robots.txt + sitemap.xml for ${base}`);
}

// The SSR bundle is a build intermediate, not a deployable.
rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
