/*
  Every string and all seed data for the Lingotree site. Edit copy, courses,
  teachers, prices and the placement test here; components only read it.
  Images go through IMAGES in src/lib/images.ts.
*/
import type { ImageKey } from './lib/images'

export const SITE = {
  name: 'Lingotree',
  tagline: 'Speak a new language, not just study it',
  email: 'hello@lingotree.school',
  phone: '+351 21 000 4400',
  address: 'Rua das Flores 28, 1200-195 Lisbon',
  hours: 'Mon–Fri 8:00–21:30, Sat 9:00–14:00',
  termStart: 'Winter term starts 11 January',
}

export const NAV = [
  { label: 'Courses', to: '/courses' },
  { label: 'Method', to: '/method' },
  { label: 'Teachers', to: '/teachers' },
  { label: 'Pricing', to: '/pricing' },
] as const

/* ---------------------------------------------------------------- Home */

export const HERO = {
  badge: 'Winter term now enrolling',
  titleA: 'A language school where you',
  highlightA: 'talk',
  titleB: 'not just',
  highlightB: 'take notes',
  body: 'Small conversation classes, native-speaking teachers and a weekly speaking plan. In our Lisbon school or live online, from your very first lesson.',
  secondary: 'How it works',
  primary: 'Book a free trial',
  hint: 'Drag the tags around',
}

export type PillTone = 'sprout' | 'lilac' | 'sky'

/** The tags piled at the bottom of the hero. x is % from the left, y px from the bottom, r degrees. */
export const HERO_PILLS: { label: string; tone: PillTone; x: number; y: number; r: number }[] = [
  { label: 'Small groups', tone: 'sprout', x: 1.5, y: 80, r: -12 },
  { label: 'Conversation clubs', tone: 'sprout', x: 15.5, y: 94, r: -5 },
  { label: 'Native teachers', tone: 'lilac', x: 4, y: 38, r: -6 },
  { label: 'Grammar in context', tone: 'sky', x: 0, y: -12, r: 5 },
  { label: 'Speaking feedback', tone: 'sprout', x: 19.5, y: -6, r: -2 },
  { label: 'Pronunciation lab', tone: 'sky', x: 22.5, y: 44, r: 19 },
  { label: 'Speaking confidence', tone: 'sprout', x: 40, y: -8, r: 9 },
  { label: 'Live online classes', tone: 'lilac', x: 42, y: 48, r: -6 },
  { label: 'Exam prep', tone: 'sprout', x: 59, y: 38, r: -52 },
  { label: 'Placement test', tone: 'sky', x: 60.5, y: -8, r: -3 },
  { label: 'Progress reports', tone: 'sky', x: 66.5, y: 46, r: 22 },
  { label: 'Flexible schedule', tone: 'lilac', x: 82, y: 46, r: 6 },
  { label: 'Culture nights', tone: 'lilac', x: 85, y: 90, r: -10 },
  { label: 'Weekly speaking plan', tone: 'sprout', x: 78.5, y: -10, r: -6 },
]

export const STATS = [
  { value: '4,800+', label: 'students since 2014' },
  { value: '8', label: 'languages, all taught by native speakers' },
  { value: '6', label: 'students at most in a group class' },
  { value: '4.9', label: 'average rating from 1,240 reviews' },
]

export const HOME_LANGUAGES = {
  eyebrow: 'Eight languages',
  title: 'Pick the one you have been putting off',
  body: 'Every language runs from complete beginner (A1) to advanced (C1), in groups, one to one or as an intensive.',
  cta: 'See every course',
}

export const HOME_STEPS = {
  eyebrow: 'How it works',
  title: 'From hello to holding your own in four steps',
  body: 'You speak in every lesson. Grammar and vocabulary come in through the conversation, not before it.',
  steps: [
    { title: 'Take the placement test', body: 'Ten minutes, twelve questions. We match you to the right level and group before you pay anything.' },
    { title: 'Try a free lesson', body: 'Join a real class for 45 minutes, in Lisbon or online. Keep going only if it clicks.' },
    { title: 'Speak twice a week', body: 'Groups of six or fewer, a teacher who corrects you kindly and a speaking plan for the days in between.' },
    { title: 'Use it out there', body: 'Conversation clubs, culture nights and city tasks turn the lesson into something you actually say.' },
  ],
  image: 'class-conversation' as ImageKey,
  imageAlt: 'A small group of students laughing around a classroom table',
}

export const HOME_FEATURES = {
  eyebrow: 'What is in a term',
  title: 'Everything that gets you talking, nothing that does not',
  items: [
    { key: 'clubs', title: 'Conversation clubs', body: 'Free weekly meet-ups at our café table, sorted by level, hosted by a teacher.', image: 'cafe-practice' as ImageKey, imageAlt: 'Two friends practising a language over coffee' },
    { key: 'lab', title: 'Pronunciation lab', body: 'Record a sentence, hear it back next to your teacher and see where the stress falls.' },
    { key: 'progress', title: 'Progress you can see', body: 'A report every four weeks: speaking, listening, reading and writing, scored against CEFR.' },
    { key: 'online', title: 'Live online, same class', body: 'Online groups follow the same plan with the same teachers. Switch between them any week.', image: 'online-lesson' as ImageKey, imageAlt: 'A learner in headphones speaking during an online lesson' },
  ],
}

export const HOME_TEACHERS = {
  eyebrow: 'Teachers',
  title: 'Native speakers who trained to teach',
  body: 'Every Lingotree teacher holds a teaching qualification and has at least five years in a classroom.',
  cta: 'Meet all the teachers',
}

export const TESTIMONIALS = [
  { quote: 'I had done three years of apps. After one term here I ordered dinner, argued about football and understood the replies.', name: 'Marta K.', detail: 'Spanish B1, evening group', tone: 'sprout' as PillTone },
  { quote: 'The groups are so small you cannot hide. That was terrifying for a week and then it was the best part.', name: 'Daniel O.', detail: 'Japanese A2, online', tone: 'lilac' as PillTone },
  { quote: 'Moving to Lisbon with no Portuguese felt reckless. The intensive got me through the bank, the landlord and the school gate.', name: 'Priya S.', detail: 'Portuguese A1 to B1, intensive', tone: 'sky' as PillTone },
  { quote: 'Our teacher rewrote the plan around my DELF exam dates. I passed with a margin I did not expect.', name: 'Tom R.', detail: 'French B2, one to one', tone: 'sprout' as PillTone },
  { quote: 'Culture nights are where the language stopped being homework. I have friends from the German club now.', name: 'Ana L.', detail: 'German A2, weekend group', tone: 'lilac' as PillTone },
]

export const HOME_CTA = {
  word: 'Say hola',
  title: 'Your first lesson is on us',
  body: 'Take the placement test, pick a time that suits you and join a real class for free. No card needed.',
  primary: 'Book a free trial',
  secondary: 'Take the placement test',
}

/* ---------------------------------------------------------------- Languages */

export type LanguageId = 'spanish' | 'french' | 'italian' | 'german' | 'portuguese' | 'japanese' | 'korean' | 'mandarin'

export const LANGUAGES: { id: LanguageId; name: string; hello: string; tone: PillTone; speakers: string }[] = [
  { id: 'spanish', name: 'Spanish', hello: 'Hola', tone: 'sprout', speakers: '560 million speakers' },
  { id: 'french', name: 'French', hello: 'Bonjour', tone: 'lilac', speakers: '320 million speakers' },
  { id: 'italian', name: 'Italian', hello: 'Ciao', tone: 'sky', speakers: '68 million speakers' },
  { id: 'german', name: 'German', hello: 'Hallo', tone: 'sprout', speakers: '135 million speakers' },
  { id: 'portuguese', name: 'Portuguese', hello: 'Olá', tone: 'lilac', speakers: '260 million speakers' },
  { id: 'japanese', name: 'Japanese', hello: 'Konnichiwa', tone: 'sky', speakers: '125 million speakers' },
  { id: 'korean', name: 'Korean', hello: 'Annyeong', tone: 'sprout', speakers: '82 million speakers' },
  { id: 'mandarin', name: 'Mandarin', hello: 'Nǐ hǎo', tone: 'lilac', speakers: '1.1 billion speakers' },
]

export const LEVELS = [
  { id: 'A1', name: 'Beginner', body: 'Introduce yourself, order, ask the way.' },
  { id: 'A2', name: 'Elementary', body: 'Talk about your week, plans and past trips.' },
  { id: 'B1', name: 'Intermediate', body: 'Handle most travel, give opinions, tell a story.' },
  { id: 'B2', name: 'Upper intermediate', body: 'Follow films, debate, work in the language.' },
  { id: 'C1', name: 'Advanced', body: 'Express nuance, humour and complex ideas.' },
] as const

export type LevelId = (typeof LEVELS)[number]['id']

export type FormatId = 'group' | 'online' | 'intensive' | 'private'

export const FORMATS: { id: FormatId; name: string; short: string }[] = [
  { id: 'group', name: 'Group in Lisbon', short: 'In person' },
  { id: 'online', name: 'Live online group', short: 'Online' },
  { id: 'intensive', name: 'Intensive', short: 'Intensive' },
  { id: 'private', name: 'One to one', short: '1-to-1' },
]

/* ---------------------------------------------------------------- Courses */

export type Session = { id: string; days: string; time: string; starts: string; seatsLeft: number }

export type Course = {
  slug: string
  language: LanguageId
  title: string
  level: LevelId
  format: FormatId
  weeks: number
  hoursPerWeek: number
  price: number
  priceUnit: string
  teacher: string
  summary: string
  outcomes: string[]
  modules: { title: string; body: string }[]
  sessions: Session[]
  image: ImageKey
}

const modulesFor = (level: LevelId): Course['modules'] =>
  ({
    A1: [
      { title: 'Weeks 1–3: Who you are', body: 'Greetings, numbers, where you are from, what you do. You introduce yourself by the end of lesson one.' },
      { title: 'Weeks 4–6: Getting around', body: 'Ordering, shopping, directions and transport, practised as role plays you will really meet.' },
      { title: 'Weeks 7–9: Your everyday', body: 'Routines, likes and dislikes, simple plans. First conversation club visit.' },
      { title: 'Weeks 10–12: Telling a story', body: 'The first past tense, a short presentation and your A1 speaking check.' },
    ],
    A2: [
      { title: 'Weeks 1–3: Past and present', body: 'Weekends, trips and memories. Contrast two past tenses through storytelling.' },
      { title: 'Weeks 4–6: Plans and wishes', body: 'Future forms, invitations, making and changing arrangements.' },
      { title: 'Weeks 7–9: Problems and fixes', body: 'Complaints, the doctor, the landlord. Polite requests that get results.' },
      { title: 'Weeks 10–12: Opinions', body: 'Agreeing, disagreeing and giving reasons. A2 speaking check.' },
    ],
    B1: [
      { title: 'Weeks 1–3: News and stories', body: 'Retelling articles and podcasts in your own words, linking ideas smoothly.' },
      { title: 'Weeks 4–6: Hypotheticals', body: 'What you would do, could have done and should do. Debates on light topics.' },
      { title: 'Weeks 7–9: Work and study', body: 'Meetings, emails and small talk with colleagues. A mock interview.' },
      { title: 'Weeks 10–12: Culture', body: 'Film, music and humour. Presentation and B1 speaking check.' },
    ],
    B2: [
      { title: 'Weeks 1–3: Argument', body: 'Structuring a case, conceding a point and coming back stronger.' },
      { title: 'Weeks 4–6: Register', body: 'Formal, neutral and slang: when to switch and how.' },
      { title: 'Weeks 7–9: Exam skills', body: 'Timed speaking and writing tasks with examiner-style feedback.' },
      { title: 'Weeks 10–12: Projects', body: 'A recorded interview with a native speaker outside class. B2 check.' },
    ],
    C1: [
      { title: 'Weeks 1–3: Nuance', body: 'Idiom, irony and the words that carry tone.' },
      { title: 'Weeks 4–6: Long form', body: 'Essays, talks and podcasts produced in the language.' },
      { title: 'Weeks 7–9: Professional', body: 'Negotiation, pitching and chairing a meeting.' },
      { title: 'Weeks 10–12: Mastery check', body: 'A panel discussion and a C1 assessment.' },
    ],
  })[level]

const outcomesFor = (level: LevelId): string[] =>
  ({
    A1: ['Introduce yourself and others', 'Order food, buy tickets, ask the way', 'Talk about your day in simple sentences', 'Around 500 words of active vocabulary'],
    A2: ['Tell a story in the past', 'Make and change plans', 'Sort out everyday problems', 'Around 1,000 words of active vocabulary'],
    B1: ['Hold a conversation on most topics', 'Explain an opinion and defend it', 'Follow the main points of a podcast', 'Write a clear email or short article'],
    B2: ['Debate with a native speaker', 'Work or study in the language', 'Follow films without subtitles', 'Sit a B2 certificate with confidence'],
    C1: ['Express nuance and humour', 'Present and negotiate professionally', 'Read literature for pleasure', 'Sit a C1 certificate'],
  })[level]

type CourseSeed = Omit<Course, 'modules' | 'outcomes'>

const COURSE_SEED: CourseSeed[] = [
  {
    slug: 'spanish-a1-evenings', language: 'spanish', title: 'Spanish from zero', level: 'A1', format: 'group', weeks: 12, hoursPerWeek: 3, price: 189, priceUnit: 'month', teacher: 'lucia-ferrer', image: 'class-conversation',
    summary: 'Start speaking Spanish in your first lesson. Two evenings a week in a group of six, with a teacher from Valencia.',
    sessions: [
      { id: 's1', days: 'Mon & Wed', time: '18:30–20:00', starts: '11 Jan', seatsLeft: 2 },
      { id: 's2', days: 'Tue & Thu', time: '19:00–20:30', starts: '12 Jan', seatsLeft: 5 },
    ],
  },
  {
    slug: 'spanish-b1-online', language: 'spanish', title: 'Spanish conversation', level: 'B1', format: 'online', weeks: 12, hoursPerWeek: 3, price: 159, priceUnit: 'month', teacher: 'lucia-ferrer', image: 'online-lesson',
    summary: 'For learners who understand plenty but freeze when it is their turn. Live online, cameras on, lots of talking.',
    sessions: [
      { id: 's1', days: 'Tue & Thu', time: '12:30–14:00', starts: '12 Jan', seatsLeft: 4 },
      { id: 's2', days: 'Sat', time: '10:00–13:00', starts: '16 Jan', seatsLeft: 0 },
    ],
  },
  {
    slug: 'french-a2-group', language: 'french', title: 'French for everyday life', level: 'A2', format: 'group', weeks: 12, hoursPerWeek: 3, price: 189, priceUnit: 'month', teacher: 'helene-marchand', image: 'campus',
    summary: 'Past tenses, plans and problems, practised as the conversations you will have in Paris, Lyon or Montréal.',
    sessions: [{ id: 's1', days: 'Mon & Wed', time: '19:00–20:30', starts: '11 Jan', seatsLeft: 3 }],
  },
  {
    slug: 'french-b2-exam', language: 'french', title: 'French B2 and DELF prep', level: 'B2', format: 'private', weeks: 10, hoursPerWeek: 2, price: 52, priceUnit: 'hour', teacher: 'helene-marchand', image: 'cafe-practice',
    summary: 'One to one with an approved DELF examiner. Timed tasks, model answers and a plan built around your exam date.',
    sessions: [{ id: 's1', days: 'You choose', time: 'Any slot, Mon–Sat', starts: 'Any week', seatsLeft: 8 }],
  },
  {
    slug: 'italian-a1-weekend', language: 'italian', title: 'Italian weekend starter', level: 'A1', format: 'group', weeks: 10, hoursPerWeek: 3, price: 169, priceUnit: 'month', teacher: 'marco-bellini', image: 'kids-class',
    summary: 'Saturday mornings, espresso included. Learn the Italian you need for a first trip and enjoy every minute of it.',
    sessions: [{ id: 's1', days: 'Sat', time: '10:00–13:00', starts: '16 Jan', seatsLeft: 6 }],
  },
  {
    slug: 'german-a2-online', language: 'german', title: 'German elementary', level: 'A2', format: 'online', weeks: 12, hoursPerWeek: 3, price: 159, priceUnit: 'month', teacher: 'jonas-weber', image: 'online-lesson',
    summary: 'Cases without the panic. Clear patterns, lots of speaking and a teacher from Hamburg who loves a good tangent.',
    sessions: [{ id: 's1', days: 'Mon & Thu', time: '18:00–19:30', starts: '11 Jan', seatsLeft: 1 }],
  },
  {
    slug: 'portuguese-intensive', language: 'portuguese', title: 'Portuguese survival intensive', level: 'A1', format: 'intensive', weeks: 4, hoursPerWeek: 15, price: 349, priceUnit: 'month', teacher: 'ines-carvalho', image: 'class-conversation',
    summary: 'Three hours every weekday for four weeks, with city tasks in the afternoon. Built for people who just moved to Lisbon.',
    sessions: [
      { id: 's1', days: 'Mon–Fri', time: '09:30–12:30', starts: '11 Jan', seatsLeft: 3 },
      { id: 's2', days: 'Mon–Fri', time: '09:30–12:30', starts: '8 Feb', seatsLeft: 6 },
    ],
  },
  {
    slug: 'portuguese-b1-group', language: 'portuguese', title: 'European Portuguese, intermediate', level: 'B1', format: 'group', weeks: 12, hoursPerWeek: 3, price: 189, priceUnit: 'month', teacher: 'ines-carvalho', image: 'campus',
    summary: 'Stop switching to English at the café. Fast speech, swallowed vowels and the slang Lisboetas actually use.',
    sessions: [{ id: 's1', days: 'Tue & Thu', time: '18:30–20:00', starts: '12 Jan', seatsLeft: 4 }],
  },
  {
    slug: 'japanese-a1-online', language: 'japanese', title: 'Japanese first steps', level: 'A1', format: 'online', weeks: 12, hoursPerWeek: 3, price: 169, priceUnit: 'month', teacher: 'yui-tanaka', image: 'online-lesson',
    summary: 'Hiragana in week one, real conversations by week four. Polite Japanese for travel, work and anime alike.',
    sessions: [
      { id: 's1', days: 'Mon & Wed', time: '20:00–21:30', starts: '11 Jan', seatsLeft: 2 },
      { id: 's2', days: 'Sun', time: '11:00–14:00', starts: '17 Jan', seatsLeft: 5 },
    ],
  },
  {
    slug: 'korean-a2-group', language: 'korean', title: 'Korean elementary', level: 'A2', format: 'group', weeks: 12, hoursPerWeek: 3, price: 189, priceUnit: 'month', teacher: 'yui-tanaka', image: 'kids-class',
    summary: 'Build from Hangul to everyday chat. Speech levels, food talk and the vocabulary of your favourite dramas.',
    sessions: [{ id: 's1', days: 'Tue & Thu', time: '19:00–20:30', starts: '12 Jan', seatsLeft: 5 }],
  },
  {
    slug: 'mandarin-a1-group', language: 'mandarin', title: 'Mandarin from zero', level: 'A1', format: 'group', weeks: 12, hoursPerWeek: 3, price: 189, priceUnit: 'month', teacher: 'kwame-mensah', image: 'class-conversation',
    summary: 'Tones first, then everything else. Pinyin, the first 300 characters and a lot of confident speaking.',
    sessions: [{ id: 's1', days: 'Mon & Wed', time: '18:00–19:30', starts: '11 Jan', seatsLeft: 4 }],
  },
  {
    slug: 'italian-c1-private', language: 'italian', title: 'Advanced Italian coaching', level: 'C1', format: 'private', weeks: 8, hoursPerWeek: 1, price: 52, priceUnit: 'hour', teacher: 'marco-bellini', image: 'cafe-practice',
    summary: 'For near-fluent speakers who want polish: idiom, regional colour and the confidence to be funny in Italian.',
    sessions: [{ id: 's1', days: 'You choose', time: 'Any slot, Mon–Sat', starts: 'Any week', seatsLeft: 8 }],
  },
]

export const COURSES: Course[] = COURSE_SEED.map((c) => ({ ...c, modules: modulesFor(c.level), outcomes: outcomesFor(c.level) }))

export const COURSES_PAGE = {
  word: 'Courses',
  title: 'Find your course',
  body: 'Twelve courses across eight languages this term. Filter by language, level and how you want to learn.',
  searchLabel: 'Search courses',
  searchPlaceholder: 'Try “evening”, “exam” or “Japanese”',
  empty: { title: 'No course matches those filters', body: 'Clear a filter, or tell us what you need and we will build a one-to-one plan.', cta: 'Clear filters' },
  notSure: { title: 'Not sure of your level?', body: 'The placement test takes ten minutes and recommends a course.', cta: 'Take the test' },
}

export const COURSE_DETAIL = {
  outcomes: 'By the end you can',
  syllabus: 'What you will cover',
  sessions: 'Choose a group',
  full: 'Full',
  seatsLeft: (n: number) => (n === 1 ? '1 seat left' : `${n} seats left`),
  enrol: 'Enrol',
  trial: 'Try a lesson first',
  save: 'Save course',
  saved: 'Saved',
  teacher: 'Your teacher',
  includes: ['Placement check before you start', 'Course book and audio', 'Free conversation clubs', 'Report every four weeks'],
}

/* ---------------------------------------------------------------- Teachers */

export type Teacher = {
  slug: string
  name: string
  languages: LanguageId[]
  from: string
  years: number
  role: string
  bio: string
  fact: string
  image: ImageKey
  tone: PillTone
}

export const TEACHERS: Teacher[] = [
  { slug: 'lucia-ferrer', name: 'Lucía Ferrer', languages: ['spanish'], from: 'Valencia', years: 11, role: 'Head of Spanish', bio: 'Lucía trained at the Instituto Cervantes and has taught everyone from diplomats to nervous first-timers. Her classes are loud in the best way.', fact: 'Will teach you to order paella properly.', image: 'teacher-1', tone: 'sprout' },
  { slug: 'jonas-weber', name: 'Jonas Weber', languages: ['german'], from: 'Hamburg', years: 14, role: 'German teacher', bio: 'Jonas makes German grammar feel like a puzzle you want to finish. He runs the Thursday Stammtisch at the café.', fact: 'Has a separate word for every kind of rain.', image: 'teacher-2', tone: 'sky' },
  { slug: 'yui-tanaka', name: 'Yui Tanaka', languages: ['japanese', 'korean'], from: 'Osaka', years: 7, role: 'Japanese and Korean', bio: 'Yui grew up between Osaka and Busan and teaches both languages side by side. Students say her pronunciation drills are oddly addictive.', fact: 'Runs our anime-and-ramen culture night.', image: 'teacher-3', tone: 'lilac' },
  { slug: 'kwame-mensah', name: 'Kwame Mensah', languages: ['mandarin', 'french'], from: 'Accra and Chengdu', years: 9, role: 'Mandarin teacher', bio: 'Kwame studied in Chengdu for six years and teaches tones with a drum. He also covers French conversation clubs.', fact: 'Speaks five languages, still learning Portuguese.', image: 'teacher-4', tone: 'sprout' },
  { slug: 'helene-marchand', name: 'Hélène Marchand', languages: ['french'], from: 'Lyon', years: 22, role: 'Head of French, DELF examiner', bio: 'Hélène has prepared more than 600 students for DELF and DALF. Calm, precise and very good at finding the one mistake you keep making.', fact: 'Bakes for every exam-day morning.', image: 'teacher-5', tone: 'lilac' },
  { slug: 'marco-bellini', name: 'Marco Bellini', languages: ['italian'], from: 'Bologna', years: 8, role: 'Italian teacher', bio: 'Marco studied film and teaches Italian through it: a scene a week, then you act it out. Nobody leaves his class without a gesture or two.', fact: 'Owns 140 Italian film posters.', image: 'teacher-6', tone: 'sky' },
]

export const TEACHERS_PAGE = {
  word: 'Teachers',
  title: 'The people you will talk to every week',
  body: 'Native speakers with teaching qualifications, chosen for patience as much as for grammar.',
  filterAll: 'All languages',
  join: { title: 'Teach with us', body: 'We hire native-speaking teachers with a recognised qualification and two years in a classroom.', cta: 'Write to us' },
  coursesBy: 'Courses this term',
}

/* ---------------------------------------------------------------- Method */

export const METHOD_PAGE = {
  word: 'Method',
  title: 'Speak first. The rest follows.',
  body: 'Most courses teach you about a language. Ours get you using it: seventy per cent of every lesson is you talking.',
  principles: [
    { title: 'Talk time over textbook time', body: 'Our teachers aim to speak less than a third of each lesson. The rest is pairs, groups and role plays.', tone: 'sprout' as PillTone },
    { title: 'Grammar when you need it', body: 'Rules arrive the moment a conversation needs them, so they stick to something real.', tone: 'lilac' as PillTone },
    { title: 'Mistakes are the material', body: 'Teachers note what you say, then turn the most useful slips into the next ten minutes.', tone: 'sky' as PillTone },
  ],
  weekTitle: 'A week at Lingotree',
  week: [
    { day: 'Mon', title: 'Group lesson', body: '90 minutes. New topic, new structure, lots of pair work.' },
    { day: 'Tue', title: 'Speaking plan', body: '10 minutes. A voice note to your teacher on the week’s topic.' },
    { day: 'Wed', title: 'Group lesson', body: '90 minutes. Role plays and your corrections from Tuesday.' },
    { day: 'Thu', title: 'Conversation club', body: 'Optional. An hour at the café table with other levels.' },
    { day: 'Sat', title: 'Culture night', body: 'Optional, monthly. Film, food or music in the language.' },
  ],
  levelsTitle: 'Levels follow the CEFR',
  levelsBody: 'The Common European Framework of Reference (CEFR) describes what you can do at each level. Each one takes about a term and a half of group lessons.',
  image: 'campus' as ImageKey,
  imageAlt: 'The bright Lingotree student lounge with bookshelves and cushions',
}

/* ---------------------------------------------------------------- Pricing */

export type Plan = {
  id: string
  name: string
  monthly: number
  unit: string
  blurb: string
  features: string[]
  featured?: boolean
  cta: string
}

export const PLANS: Plan[] = [
  { id: 'online', name: 'Online group', monthly: 159, unit: 'month', blurb: 'Live classes from anywhere, same teachers.', features: ['2 lessons a week, 90 minutes each', 'Groups of six or fewer', 'Weekly speaking plan', 'Online conversation clubs'], cta: 'Book a trial' },
  { id: 'group', name: 'Lisbon group', monthly: 189, unit: 'month', blurb: 'Our most popular way to learn.', features: ['2 lessons a week at our school', 'Groups of six or fewer', 'Weekly speaking plan', 'Café clubs and culture nights', 'Switch to online any week'], featured: true, cta: 'Book a trial' },
  { id: 'intensive', name: 'Intensive', monthly: 349, unit: 'month', blurb: 'Fifteen hours a week for fast results.', features: ['3 hours every weekday', 'Afternoon city tasks', 'Daily feedback', 'One level in four weeks'], cta: 'Book a trial' },
  { id: 'private', name: 'One to one', monthly: 52, unit: 'hour', blurb: 'Your goals, your times, your teacher.', features: ['Any slot Monday to Saturday', 'Exam and business prep', 'In person or online', 'Packs of 10 save 10%'], cta: 'Book a trial' },
]

export const PRICING_PAGE = {
  word: 'Pricing',
  title: 'Simple prices, paid monthly or by term',
  body: 'No registration fee, course book included. Pay by term and save 15%. Cancel with 14 days’ notice.',
  billing: { monthly: 'Monthly', term: 'By term' },
  termNote: 'Billed every three months',
  popular: 'Most popular',
  perMonth: '/ month',
  perHour: '/ hour',
  compareTitle: 'Compare the formats',
  compare: [
    { row: 'Lessons a week', values: ['2', '2', '5', 'You choose'] },
    { row: 'Group size', values: ['Up to 6', 'Up to 6', 'Up to 8', '1'] },
    { row: 'Conversation clubs', values: ['Online', 'Yes', 'Yes', 'Yes'] },
    { row: 'Progress report', values: ['Every 4 weeks', 'Every 4 weeks', 'Weekly', 'Every 4 weeks'] },
    { row: 'Free trial lesson', values: ['Yes', 'Yes', 'Yes', '30 minutes'] },
  ],
  faqTitle: 'Questions people ask',
  faq: [
    { q: 'Is the trial lesson really free?', a: 'Yes. You join a real class for 45 minutes and we never ask for a card. If it suits you, enrol afterwards; if not, no follow-up emails.' },
    { q: 'What if I miss a lesson?', a: 'Join the same lesson online that week, or watch the summary notes and voice-note your teacher. Group lessons are not refunded but one-to-one lessons can be moved with 24 hours’ notice.' },
    { q: 'Can I switch between Lisbon and online?', a: 'Any week. Both follow the same plan, so you pick up exactly where you left off.' },
    { q: 'Do you offer certificates?', a: 'Every course ends with a Lingotree certificate mapped to CEFR. We also prepare students for DELE, DELF, Goethe, CAPLE, JLPT, TOPIK and HSK.' },
    { q: 'Are there discounts?', a: 'Pay by term and save 15%. Students, teachers and anyone on unemployment benefit get a further 10% with proof.' },
    { q: 'How do I cancel?', a: 'Email us 14 days before your next billing date. That is it.' },
  ],
}

/* ---------------------------------------------------------------- Placement test */

export type PlacementAnswer = 0 | 1 | 2

export const PLACEMENT = {
  word: 'Placement',
  title: 'Find your level in ten minutes',
  body: 'Twelve can-do statements, from first words to fluent debate. Answer honestly; nobody is grading you, and we check in your first lesson anyway.',
  pickLanguage: 'Which language are you learning?',
  start: 'Start the test',
  options: ['Not yet', 'With some help', 'Comfortably'] as const,
  back: 'Back',
  next: 'Next',
  finish: 'See my level',
  scoring: 'Working out your level',
  resultTitle: (level: string, language: string) => `You are around ${level} in ${language}`,
  resultBody: 'We will confirm this in your first lesson. Here are the courses that fit.',
  retake: 'Retake the test',
  book: 'Book a trial at this level',
  saved: 'Saved to your lessons',
  questions: [
    'I can say hello, introduce myself and say where I am from.',
    'I can order food and drinks and ask how much something costs.',
    'I can describe my daily routine in simple sentences.',
    'I can tell someone what I did last weekend.',
    'I can make, accept and change plans with a friend.',
    'I can explain a problem to a shop, doctor or landlord.',
    'I can give my opinion on a familiar topic and say why.',
    'I can follow the main points of a podcast on a topic I know.',
    'I can talk about hopes, plans and what I would do if things were different.',
    'I can keep a conversation going with a native speaker without much effort.',
    'I can follow a film or TV series without subtitles.',
    'I can present, negotiate or argue a complex point at work.',
  ],
}

/* ---------------------------------------------------------------- Trial booking */

export const TRIAL_PAGE = {
  word: 'Free trial',
  title: 'Book your free trial lesson',
  body: '45 minutes in a real class at your level. No card, no catch.',
  steps: ['Language', 'Time', 'Your details'],
  chooseLanguage: 'Which language?',
  chooseLevel: 'Your level',
  levelHint: 'Not sure? Take the placement test first, or pick your best guess.',
  chooseFormat: 'Where?',
  chooseSlot: 'Pick a time',
  noSlots: 'No trial slots left that day. Try another day.',
  name: 'Full name',
  email: 'Email',
  phone: 'Phone (optional)',
  goal: 'What do you want the language for?',
  goals: ['Travel', 'Moving abroad', 'Work', 'An exam', 'Family and friends', 'Just for me'],
  consent: 'Send me a reminder the day before',
  back: 'Back',
  next: 'Continue',
  submit: 'Book my free lesson',
  submitting: 'Booking',
  successTitle: 'You are booked in',
  successBody: 'We have sent the details to your email. Bring nothing but curiosity.',
  addToLessons: 'See my lessons',
  another: 'Book another',
  reference: 'Reference',
}

export const TRIAL_TIMES = ['10:00', '12:30', '18:00', '19:30']

/* ---------------------------------------------------------------- My lessons */

export const ACCOUNT_PAGE = {
  word: 'My lessons',
  signInTitle: 'Your lessons, in one place',
  signInBody: 'Enter your email to see the trials and courses you have booked on this device.',
  name: 'Your name',
  email: 'Email',
  signIn: 'Continue',
  signingIn: 'Checking',
  hello: (name: string) => `Hello, ${name.split(' ')[0]}`,
  summary: 'Your bookings, level and saved courses on this device.',
  signOut: 'Sign out',
  upcoming: 'Upcoming',
  emptyUpcoming: { title: 'Nothing booked yet', body: 'Your first lesson is free. Pick a time that suits you.', cta: 'Book a free trial' },
  cancel: 'Cancel',
  cancelTitle: 'Cancel this booking?',
  cancelBody: 'Your place will go to the next person on the waiting list.',
  keep: 'Keep it',
  confirmCancel: 'Yes, cancel',
  level: 'Your level',
  emptyLevel: { title: 'No level yet', body: 'Ten minutes, twelve questions.', cta: 'Take the placement test' },
  saved: 'Saved courses',
  emptySaved: { title: 'No saved courses', body: 'Tap Save on any course to keep it here.', cta: 'Browse courses' },
  streak: 'Speaking plan',
  streakBody: 'Tick off each voice note you send your teacher this week.',
}

/* ---------------------------------------------------------------- Contact */

export const CONTACT_PAGE = {
  word: 'Contact',
  title: 'Come and say olá',
  body: 'Visit the school, call us or send a message. We reply within one working day.',
  topics: ['Choosing a course', 'Company training', 'Exams and certificates', 'Teaching at Lingotree', 'Something else'],
  name: 'Name',
  email: 'Email',
  topic: 'Topic',
  message: 'Message',
  submit: 'Send message',
  sending: 'Sending',
  successTitle: 'Message sent',
  successBody: 'Thanks. Someone from the front desk will reply within one working day.',
  another: 'Send another',
  visit: 'Visit the school',
  visitBody: 'Five minutes from Cais do Sodré. Ring the green door.',
  call: 'Call',
  write: 'Write',
  open: 'Opening hours',
}

/* ---------------------------------------------------------------- Footer */

export const FOOTER = {
  newsletterTitle: 'A word a week',
  newsletterBody: 'One useful phrase in each language, every Monday. No spam.',
  newsletterLabel: 'Email address',
  newsletterCta: 'Subscribe',
  newsletterDone: 'Subscribed. See you Monday.',
  columns: [
    { title: 'Learn', links: [{ label: 'Courses', to: '/courses' }, { label: 'Placement test', to: '/placement' }, { label: 'Free trial', to: '/trial' }, { label: 'Pricing', to: '/pricing' }] },
    { title: 'School', links: [{ label: 'Method', to: '/method' }, { label: 'Teachers', to: '/teachers' }, { label: 'Contact', to: '/contact' }, { label: 'My lessons', to: '/account' }] },
    { title: 'Resources', links: [{ label: 'Style guide', to: '/styleguide' }, { label: 'Spanish courses', to: '/courses?language=spanish' }, { label: 'Online courses', to: '/courses?format=online' }, { label: 'Beginner courses', to: '/courses?level=A1' }] },
  ],
  legal: '© 2026 Lingotree Language School. Demo site.',
}

export const NOT_FOUND = {
  word: '404',
  title: 'We could not find that page',
  body: 'Perhaps it was lost in translation. Try one of these instead.',
  home: 'Back to home',
  courses: 'Browse courses',
}
