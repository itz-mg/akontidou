import express from 'express';
import path from 'node:path';
import { createServer } from 'node:http';
import { securityHeaders } from './middleware/security';
import { contactRouter } from './routes/contact';
import { seoRouter } from './routes/seo';

const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT ?? 3001);
const appBasePath = '/akontidou';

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
    app.use(
      `${appBasePath}/assets`,
      express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }),
    );
    app.use(
      appBasePath,
      express.static(dist, {
        index: false,
        setHeaders: (response, filePath) => {
          if (filePath.includes(`${path.sep}fonts${path.sep}`)) {
            response.setHeader('Cache-Control', 'public, max-age=2592000');
          }
        },
      }),
    );
    app.get(`${appBasePath}/*`, (_request, response) => {
      response.sendFile(path.join(dist, 'index.html'));
    });
    app.get('/', (_request, response) => {
      response.redirect(308, `${appBasePath}/`);
    });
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
