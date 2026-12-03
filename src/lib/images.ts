/*
  Every image on the site goes through this one map. Files live in
  public/images; replace a file (same name) or point a key at a new URL.
*/
export const IMAGES = {
  'hero-books': '/images/hero-books.webp',
  'reading-room': '/images/reading-room.webp',
  'dictionary-pages': '/images/dictionary-pages.webp',
  'about-books': '/images/about-books.webp',
} as const

export type ImageKey = keyof typeof IMAGES

export const img = (key: ImageKey) => IMAGES[key]
