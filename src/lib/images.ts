/*
  Every image on the site goes through this one map. The files in
  public/images are generated placeholders; swap in your own photography by
  replacing a file (same name) or pointing a key at a new URL.
*/
export const IMAGES = {
  'class-conversation': '/images/class-conversation.webp',
  'online-lesson': '/images/online-lesson.webp',
  'cafe-practice': '/images/cafe-practice.webp',
  campus: '/images/campus.webp',
  'kids-class': '/images/kids-class.webp',
  'teacher-1': '/images/teacher-1.webp',
  'teacher-2': '/images/teacher-2.webp',
  'teacher-3': '/images/teacher-3.webp',
  'teacher-4': '/images/teacher-4.webp',
  'teacher-5': '/images/teacher-5.webp',
  'teacher-6': '/images/teacher-6.webp',
} as const

export type ImageKey = keyof typeof IMAGES

export const img = (key: ImageKey) => IMAGES[key]
