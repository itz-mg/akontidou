import nodemailer, { type Transporter } from 'nodemailer';
import type { ContactInput } from '../../src/lib/contactSchema';

const interestLabels: Record<ContactInput['interest'], string> = {
  english: 'Αγγλικά / English',
  french: 'Γαλλικά / French',
  general: 'Γενικές πληροφορίες / General information',
};

export function isDeliveryConfigured(): boolean {
  return Boolean(process.env.CONTACT_TO && (process.env.SMTP_HOST || process.env.CONTACT_WEBHOOK_URL));
}

let transporter: Transporter | null = null;

function mailTransport(): Transporter {
  if (transporter) return transporter;

  const port = Number(process.env.SMTP_PORT ?? 587);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    requireTLS: port !== 465,
  });

  return transporter;
}

/**
 * Sends the enquiry to the school. Plain-text email only: no user input is
 * interpolated into HTML, so there is no injection surface.
 */
export async function deliverEnquiry(data: ContactInput): Promise<void> {
  const receivedAt = new Date().toISOString();

  if (process.env.CONTACT_WEBHOOK_URL) {
    const response = await fetch(process.env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.CONTACT_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        interest: data.interest,
        message: data.message,
        receivedAt,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with ${response.status}`);
    }
    return;
  }

  const lines = [
    'Νέο μήνυμα από τη φόρμα επικοινωνίας του ιστότοπου.',
    '',
    `Ονοματεπώνυμο: ${data.name}`,
    `Email: ${data.email}`,
    `Τηλέφωνο: ${data.phone || '—'}`,
    `Ενδιαφέρον: ${interestLabels[data.interest]}`,
    '',
    'Μήνυμα:',
    data.message,
    '',
    `Λήψη: ${receivedAt}`,
  ];

  await mailTransport().sendMail({
    to: process.env.CONTACT_TO,
    from: process.env.CONTACT_FROM || process.env.CONTACT_TO,
    replyTo: data.email,
    subject: `Μήνυμα ιστότοπου — ${interestLabels[data.interest]}`,
    text: lines.join('\n'),
  });
}
