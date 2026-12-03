/*
  Every string and all school data for the Akontidou site. Business details,
  the class ladder and the CEFR levels come from the school; components only
  read from here. Images go through IMAGES in src/lib/images.ts.
  NOTE: Most narrative copy has been replaced with lorem ipsum placeholder;
  only the identity details, class names, levels, contact data and form labels
  are real.
*/

export const SITE = {
  name: 'Akontidou',
  fullName: 'Akontidou School of Foreign Languages',
  greekName: 'Σχολή Ξένων Γλωσσών Ακοντίδου',
  tagline: 'Every language, a world of its own',
  owner: 'Elena Akontidou',
  phone: '210 981 0888',
  phoneHref: 'tel:+302109810888',
  address: 'Pliadon 58, 175 62 Palaio Faliro',
  addressGreek: 'Πλειάδων 58, 175 62 Παλαιό Φάληρο',
  city: 'Palaio Faliro, Athens',
  hours: 'Monday–Friday, 15:30–21:00',
  hoursNote: 'Saturday & Sunday closed',
  rating: { value: '4.9', count: 17 },
  maps: {
    embed: 'https://www.google.com/maps?q=37.9302004,23.6997463&z=17&hl=en&output=embed',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=37.9302004,23.6997463&destination_place_id=ChIJdcw4ZYq9oRQR6uqOm8EcnEM&travelmode=walking',
  },
}

export type PillTone = 'sprout' | 'lilac' | 'sky'

export const NAV = [
  { label: 'The school', to: '/story' },
  { label: 'Programmes', to: '/courses' },
  { label: 'Method', to: '/method' },
  { label: 'FAQ', to: '/faq' },
] as const

/* ---------------------------------------------------------------- Home */

export const HERO = {
  badge: 'Palaio Faliro · English & French',
  titleA: 'Every language,',
  highlightA: 'a world',
  titleB: 'of its',
  highlightB: 'own.',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  primary: 'See the programmes',
  primaryTo: '/courses',
  secondary: 'Visit the school',
  secondaryTo: '/contact',
  hint: 'Drag the tags around',
}

/** The tags piled at the bottom of the hero. x is % from the left, y px from the bottom, r degrees. */
export const HERO_PILLS: { label: string; tone: PillTone; x: number; y: number; r: number }[] = [
  { label: 'English A1–C2', tone: 'sky', x: 1.5, y: 80, r: -12 },
  { label: 'French A1–C2', tone: 'sprout', x: 15.5, y: 94, r: -5 },
  { label: 'Baby Language', tone: 'lilac', x: 4, y: 38, r: -6 },
  { label: 'Juniors', tone: 'sky', x: 0, y: -12, r: 5 },
  { label: 'Seniors', tone: 'sprout', x: 19.5, y: -6, r: -2 },
  { label: 'Lower', tone: 'lilac', x: 22.5, y: 44, r: 19 },
  { label: 'Proficiency', tone: 'sky', x: 40, y: -8, r: 9 },
  { label: 'Children from 4', tone: 'sprout', x: 42, y: 48, r: -6 },
  { label: 'Teenagers', tone: 'lilac', x: 59, y: 38, r: -52 },
  { label: 'Adults', tone: 'sky', x: 60.5, y: -8, r: -3 },
  { label: 'Small groups', tone: 'sprout', x: 66.5, y: 46, r: 22 },
  { label: 'Certificate preparation', tone: 'lilac', x: 82, y: 46, r: 6 },
  { label: 'Palaio Faliro', tone: 'sky', x: 85, y: 90, r: -10 },
  { label: 'Google 4.9 ★', tone: 'sprout', x: 78.5, y: -10, r: -6 },
]

export const STATS = [
  { value: SITE.rating.value, label: `Google rating from ${SITE.rating.count} reviews` },
  { value: '2', label: 'languages: English and French, A1 to C2' },
  { value: 'A1–C2', label: 'six CEFR levels, from first words to Proficiency' },
  { value: '15:30–21:00', label: 'Monday to Friday, at the school in Palaio Faliro' },
]

export const HOME_INTRO = {
  eyebrow: 'The school',
  title: 'Real learning. Languages with perspective.',
  paragraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  ],
  link: 'The story of the school',
  signature: SITE.owner,
  signatureRole: 'Head of school',
  image: 'about-books' as const,
  imageAlt: 'Stacks of books on a wooden shelf',
}

export const HOME_PROGRAMMES = {
  eyebrow: 'Programmes',
  title: 'Two languages, one approach.',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  cta: 'Compare the programmes',
}

/* ---------------------------------------------------------------- Programmes */

export type ProgrammeKey = 'english' | 'french'

export type Programme = {
  key: ProgrammeKey
  title: string
  display: string
  levels: string
  ages: string
  tagline: string
  summary: string
  points: string[]
  skillsTitle: string
  skills: { title: string; body: string }[]
  examsTitle: string
  exams: string[]
  audiencesTitle: string
  audiences: { title: string; body: string }[]
  tone: PillTone
  image: 'hero-books' | 'reading-room'
  imageAlt: string
  note: string
}

export const PROGRAMMES: Programme[] = [
  {
    key: 'english',
    title: 'English',
    display: 'English.',
    levels: 'Levels A1 – C2',
    ages: 'From 4 years old',
    tagline: 'English for children, teenagers and adults, from Baby Language to Proficiency.',
    summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      { title: 'Listening', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Speaking', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Reading', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Writing', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
    examsTitle: 'Certificates',
    exams: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'],
    audiencesTitle: 'Who it is for',
    audiences: [
      { title: 'Children', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Teenagers', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Adults', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
    tone: 'sky',
    image: 'hero-books',
    imageAlt: 'Old gold-tooled books on a dark library shelf',
    note: 'Lessons run Monday to Friday, 15:30–21:00.',
  },
  {
    key: 'french',
    title: 'French',
    display: 'Français.',
    levels: 'Levels A1 – C2',
    ages: 'Children, teenagers and adults',
    tagline: 'French as a language of communication and culture.',
    summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      { title: 'Communication', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Vocabulary', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
    examsTitle: 'Certificates',
    exams: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.'],
    audiencesTitle: 'Who it is for',
    audiences: [
      { title: 'Children', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Teenagers', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { title: 'Adults', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
    tone: 'sprout',
    image: 'reading-room',
    imageAlt: 'A reading room with wooden shelves and old books',
    note: 'Lessons run Monday to Friday, 15:30–21:00.',
  },
]

export const PROGRAMMES_PAGE = {
  word: 'Programmes',
  title: 'Two languages, one approach.',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  classesTitle: 'English classes, age by age',
  classesBody: 'The English programme runs as one ladder.',
  notSure: {
    title: 'Not sure where to start?',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    cta: 'Talk to the school',
  },
  ctaTitle: 'Ask us about the classes.',
  ctaBody: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
}

/* The English class ladder: pre-school, primary and secondary. */
export const CLASSES = {
  groups: [
    {
      title: 'Pre-school',
      note: 'First contact with English, through play, songs and stories.',
      items: [
        { name: 'Baby Language', level: 'Pre-A1', age: '4 – 5 years' },
        { name: 'Pre-Junior', level: 'Pre-A1', age: '5 – 6 years' },
      ],
    },
    {
      title: 'Primary school',
      note: 'The Junior and Senior series, building reading, writing and speaking together.',
      items: [
        { name: 'A Junior', level: 'A1', age: '6 – 7 years' },
        { name: 'B Junior', level: 'A1', age: '7 – 8 years' },
        { name: 'C Junior', level: 'A1', age: '8 – 9 years' },
        { name: 'A Senior', level: 'A2', age: '9 – 10 years' },
        { name: 'B Senior', level: 'A2', age: '10 – 11 years' },
        { name: 'C Senior', level: 'A2', age: '11 – 12 years' },
        { name: 'D Senior', level: 'B1', age: '12 – 13 years' },
      ],
    },
    {
      title: 'Secondary school',
      note: 'Pre-Lower, Lower and Proficiency, with certificate preparation at the top.',
      items: [
        { name: 'Pre-Lower', level: 'B1', age: '12 – 14 years' },
        { name: 'Lower', level: 'B2', age: '13 – 15 years' },
        { name: 'Proficiency', level: 'C1 – C2', age: '15 and over' },
      ],
    },
  ],
  note: 'Ages are indicative: the class a student joins depends on what they already know.',
}

/* ---------------------------------------------------------------- Levels */

export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export const LEVELS: { id: LevelId; name: string; body: string }[] = [
  { id: 'A1', name: 'Beginner', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { id: 'A2', name: 'Elementary', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { id: 'B1', name: 'Intermediate', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { id: 'B2', name: 'Upper intermediate', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { id: 'C1', name: 'Advanced', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { id: 'C2', name: 'Proficient', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
]

/* ---------------------------------------------------------------- Method */

export const METHOD_PAGE = {
  word: 'Method',
  title: 'Learning built on understanding.',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  pillars: [
    { number: '01', title: 'Genuine understanding', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { number: '02', title: 'Active participation', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { number: '03', title: 'Steady progress', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { number: '04', title: 'Personal guidance', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { number: '05', title: 'Confidence in communication', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  ],
  stepsTitle: 'How we start',
  stepsLead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  steps: [
    { title: 'You call', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { title: 'We talk', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { title: 'We begin', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  ],
  quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  levelsTitle: 'Levels follow the CEFR',
  levelsBody: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  ctaTitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  ctaBody: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
}

/* ---------------------------------------------------------------- Story */

export const STORY_PAGE = {
  word: 'School',
  eyebrow: 'The school',
  title: 'A neighbourhood school, sustained over time.',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  sections: [
    {
      title: 'Decades in the same neighbourhood',
      paragraphs: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ],
    },
    {
      title: 'Our philosophy',
      paragraphs: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      ],
    },
    {
      title: 'The space',
      paragraphs: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      ],
    },
    {
      title: 'The people',
      paragraphs: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      ],
    },
  ],
  owner: {
    label: 'Head of school',
    name: SITE.owner,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  ctaTitle: 'We would be glad to meet you.',
  ctaBody: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
}

/* ---------------------------------------------------------------- FAQ */

export const FAQ_PAGE = {
  word: 'FAQ',
  eyebrow: 'Frequently asked questions',
  title: 'What families ask us most.',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  items: [
    {
      q: 'Which languages can I enrol in?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      q: 'What ages do you teach?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      q: 'How is the right level chosen?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      q: 'When do lessons take place?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      q: 'How can I find out about fees?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      q: 'Is there preparation for certificates?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      q: 'How can I get in touch?',
      a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
  ],
}

/* ---------------------------------------------------------------- Contact */

export const CONTACT_PAGE = {
  word: 'Contact',
  eyebrow: 'Contact',
  title: 'Come and meet us.',
  body: 'Visit the school on Pliadon 58, call during opening hours or send a message. We will answer as soon as we can.',
  topics: ['English', 'French'],
  name: 'Full name',
  email: 'Email',
  topic: 'Interest',
  message: 'Message',
  submit: 'Send message',
  sending: 'Sending',
  successTitle: 'Your message was sent',
  successBody: 'Thank you for getting in touch. We will reply during opening hours.',
  another: 'Send another',
  visit: 'Visit the school',
  visitBody: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  call: 'Call',
  write: 'Write to us',
  open: 'Opening hours',
  hoursWeek: 'Monday – Friday: 15:30 – 21:00',
  hoursWeekend: 'Saturday & Sunday: closed',
  mapTitle: 'The school on the map',
  mapNote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  directions: 'Get directions',
  ratingLabel: 'Google rating',
}

/* ---------------------------------------------------------------- Footer */

export const FOOTER = {
  tagline: 'English and French in Palaio Faliro, from A1 to C2, for children, teenagers and adults.',
  columns: [
    {
      title: 'Programmes',
      links: [
        { label: 'All programmes', to: '/courses' },
        { label: 'English', to: '/courses/english' },
        { label: 'French', to: '/courses/french' },
        { label: 'Class ladder', to: '/courses' },
      ],
    },
    {
      title: 'The school',
      links: [
        { label: 'Our story', to: '/story' },
        { label: 'Method', to: '/method' },
        { label: 'FAQ', to: '/faq' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    {
      title: 'Find us',
      links: [
        { label: 'Pliadon 58', to: '/contact' },
        { label: 'Palaio Faliro', to: '/contact' },
        { label: '210 981 0888', to: '/contact' },
        { label: 'Opening hours', to: '/contact' },
      ],
    },
  ],
  legal: '© 2026 Akontidou School of Foreign Languages. All rights reserved.',
}

export const NOT_FOUND = {
  word: '404',
  title: 'This page could not be found',
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  home: 'Back to home',
  courses: 'See the programmes',
}
