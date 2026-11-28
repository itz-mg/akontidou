import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Hostnames the development server is allowed to answer for. In preview
 * environments the exact hostname is injected via ALLOWED_HOSTS (comma
 * separated). Nothing is allow-listed by default beyond Vite's own localhost
 * handling, and wildcards are never used.
 */
const allowedHosts = [process.env.ALLOWED_HOSTS, process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS]
  .filter(Boolean)
  .join(',')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  plugins: [react()],
  // Vercel publishes dist at the domain root; the app route prefix is handled by React Router.
  base: '/',
  server: {
    allowedHosts,
  },
  build: {
    outDir: 'dist',
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    assetsInlineLimit: 2048,
  },
});
