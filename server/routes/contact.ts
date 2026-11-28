import { Router } from 'express';
import { contactSchema } from '../../src/lib/contactSchema';
import { createRateLimit } from '../middleware/rateLimit';
import { sameOriginOnly } from '../middleware/security';
import { deliverEnquiry, isDeliveryConfigured } from '../services/deliver';

export const contactRouter = Router();

const limiter = createRateLimit({ max: 5, windowMs: 10 * 60 * 1000 });

contactRouter.get('/contact', (_request, response) => {
  response.json({ configured: isDeliveryConfigured() });
});

contactRouter.post('/contact', limiter, sameOriginOnly, async (request, response) => {
  if (!request.is('application/json')) {
    return response.status(415).json({ error: 'unsupported_media_type' });
  }

  // Honeypot check runs before validation and is acknowledged silently.
  const honeypot = (request.body as Record<string, unknown> | undefined)?.company;
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    return response.status(200).json({ ok: true });
  }

  const parsed = contactSchema.safeParse(request.body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? 'form');
      if (!fields[field]) fields[field] = issue.message;
    }
    return response.status(400).json({ error: 'invalid', fields });
  }

  if (!isDeliveryConfigured()) {
    return response.status(503).json({ error: 'not_configured' });
  }

  try {
    await deliverEnquiry(parsed.data);
  } catch (error) {
    // Never log message contents: enquiries contain personal data.
    console.error('[contact] delivery failed:', error instanceof Error ? error.message : 'unknown error');
    return response.status(502).json({ error: 'delivery_failed' });
  }

  return response.status(200).json({ ok: true });
});

contactRouter.all('*', (_request, response) => {
  response.status(404).json({ error: 'not_found' });
});
