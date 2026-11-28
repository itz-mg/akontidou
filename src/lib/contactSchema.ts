import { z } from 'zod';

/**
 * Shared between the browser and the Node server so both apply the same rules.
 * The consent field must be an explicit boolean true.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[0-9+()\-.\s]*$/)
    .optional()
    .transform((value) => value || ''),
  interest: z.enum(['english', 'french', 'general']),
  message: z.string().trim().min(10).max(4000),
  consent: z.boolean().refine((value) => value === true, { message: 'consent_required' }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const interestValues = ['english', 'french', 'general'] as const;
