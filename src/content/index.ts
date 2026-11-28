import type { Locale } from '../lib/site';
import { el, type Content } from './el';
import { en } from './en';

export type { Content };

export const content: Record<Locale, Content> = { el, en };
