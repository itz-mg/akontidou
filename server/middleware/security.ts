import type { NextFunction, Request, Response } from 'express';

/**
 * Security headers. The development CSP is relaxed only for Vite's HMR client
 * and React refresh preamble; production ships a strict policy.
 * Google Fonts is allow-listed for the Caveat/Playpen Sans handwriting
 * stylesheet (fonts.googleapis.com) and its woff2 files (fonts.gstatic.com).
 */
export function securityHeaders(isProduction: boolean) {
  const contentSecurityPolicy = isProduction
    ? [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "frame-ancestors 'self'",
        "form-action 'self'",
        "img-src 'self' data:",
        "font-src 'self' data: https://fonts.gstatic.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "script-src 'self'",
        "connect-src 'self'",
        'frame-src https://www.google.com https://maps.google.com',
      ].join('; ')
    : [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "frame-ancestors 'self'",
        "form-action 'self'",
        "img-src 'self' data:",
        "font-src 'self' data: https://fonts.gstatic.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "script-src 'self' 'unsafe-inline'",
        "connect-src 'self' ws: wss:",
        'frame-src https://www.google.com https://maps.google.com',
      ].join('; ');

  return (_request: Request, response: Response, next: NextFunction) => {
    response.setHeader('Content-Security-Policy', contentSecurityPolicy);
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('X-Frame-Options', 'SAMEORIGIN');
    response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    response.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    if (isProduction) {
      response.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  };
}

/**
 * Same-origin check for state-changing requests. The form uses no cookies, so
 * this is defence in depth rather than the primary control.
 */
export function sameOriginOnly(request: Request, response: Response, next: NextFunction) {
  const origin = request.get('origin');
  if (!origin) return next();

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return response.status(403).json({ error: 'forbidden_origin' });
  }

  const host = request.get('host');
  if (!host || originHost !== host) {
    return response.status(403).json({ error: 'forbidden_origin' });
  }
  return next();
}
