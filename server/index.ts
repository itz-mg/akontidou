import express from 'express';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createServer } from 'node:http';
import { securityHeaders } from './middleware/security';
import { contactRouter } from './routes/contact';
import { APP_BASE_PATH, seoRouter, siteBaseUrl } from './routes/seo';
import { SITE_BASE_TOKEN } from '../src/lib/seo';
import { routes } from '../src/lib/site';

const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT ?? 3001);
const appBasePath = APP_BASE_PATH;

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(securityHeaders(isProduction));
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});
app.use('/api', contactRouter);
app.use(seoRouter);

async function start() {
  if (isProduction) {
    const dist = path.resolve(process.cwd(), 'dist');
    const staticOptions = {
      index: false,
      /* No directory redirects: /el must serve the prerendered page
         directly, not 301 to /el/ away from its canonical URL. */
      redirect: false,
      setHeaders: (response: express.Response, filePath: string) => {
        if (filePath.includes(`${path.sep}fonts${path.sep}`)) {
          response.setHeader('Cache-Control', 'public, max-age=2592000');
        }
      },
    };
    /* Assets and public files resolve both at the domain root and under
       the /akontidou subpath, matching the two deployments. */
    for (const mount of [appBasePath, '/']) {
      app.use(
        `${mount === '/' ? '' : mount}/assets`,
        express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }),
      );
      app.use(mount, express.static(dist, staticOptions));
    }

    /* Prerendered pages: one static HTML file per route (see
       scripts/prerender.mjs). The SITE_BASE_TOKEN placeholder in
       canonical/OG/JSON-LD URLs is replaced with the correct absolute
       base for this deployment (real domain via SITE_URL, otherwise
       request origin + actual base path). Unknown paths fall back to
       the SPA shell exactly as before. */
    const knownRoutes = new Set(
      Object.values(routes).flatMap((byLocale) => [byLocale.el, byLocale.en]),
    );
    const pageCache = new Map<string, string>();
    const servePage = (request: express.Request, response: express.Response) => {
      const clean = request.path.replace(/\/+$/, '') || '/';
      const route =
        clean === '/' || clean === appBasePath
          ? '/el'
          : clean.startsWith(`${appBasePath}/`)
            ? clean.slice(appBasePath.length)
            : clean;
      const file = knownRoutes.has(route)
        ? path.join(dist, route, 'index.html')
        : path.join(dist, 'index.html');
      const base = siteBaseUrl(request);
      const cacheKey = `${file}|${base}`;
      let html = pageCache.get(cacheKey);
      if (!html) {
        const source = existsSync(file) ? file : path.join(dist, 'index.html');
        html = readFileSync(source, 'utf8').split(SITE_BASE_TOKEN).join(base);
        pageCache.set(cacheKey, html);
      }
      response.type('html').send(html);
    };

    app.get('/', (request, response) => {
      /* Real domain: root goes to the Greek home. Subpath hosting keeps
         its existing behaviour of landing under /akontidou/. */
      if (process.env.SITE_URL?.trim()) {
        response.redirect(308, '/el');
      } else {
        response.redirect(308, `${appBasePath}/`);
      }
      void request;
    });
    app.get([appBasePath, `${appBasePath}/`, `${appBasePath}/*`, '/el', '/el/*', '/en', '/en/*'], servePage);
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
    console.error('[server] unhandled error:', error instanceof Error ? error.message : error);
    if (response.headersSent) return;
    response.status(500).json({ error: 'server_error' });
  });

  const server = createServer(app);
  server.listen(port, '0.0.0.0', () => {
    console.log(`[server] ${isProduction ? 'production' : 'development'} mode on http://0.0.0.0:${port}`);
  });
}

start().catch((error) => {
  console.error('[server] failed to start:', error);
  process.exit(1);
});
