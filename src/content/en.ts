/**
 * English copy. Same structure as the Greek dictionary.
 *
 * Final copy (December 2026), written from research into the school itself:
 * its Facebook page (10-year anniversary reel, 20 August 2026) and Instagram
 * (@akontidou_school — Michigan results, 15 July 2026; "English with Bamboo",
 * 7 September 2026), plus the school's own listings (phone, address, hours).
 * Teacher cards (December 2026) come from the school's own Instagram posts
 * (Lori Krikorian thanked for STYLE Level 4, 16 July 2026; "Miss Lori's"
 * classes; "THE team", 10 November 2025) and the teachers' own public
 * Instagram bios (@lorikrikorian, @elena_acon). Ioanna's surname and subject
 * are still unknown — the user is asking the school — so her card says so
 * plainly instead of inventing them.
 * Contact details, names and the English class ladder (class names, levels and
 * ages) are real and must not be replaced. Anything that could not be verified
 * — fees, timetables, teacher photographs (both teachers' profiles are
 * private; no usable public photo was found), French exam boards, an email
 * address — is deliberately left to the phone (+30 210 981 0888), never invented.
 */
import type { Content } from './el';

export const en: Content = {
  langName: 'English',
  langShort: 'EN',
  switchToName: 'Ελληνικά',
  switchToShort: 'ΕΛ',
  skipToContent: 'Skip to content',
  nav: {
    home: 'Home',
    story: 'The School',
    english: 'English',
    french: 'French',
    method: 'Our Method',
    contact: 'Contact',
    faq: 'FAQ',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    menuLabel: 'Main navigation',
    callCta: '210 981 0888',
  },
  common: {
    phoneLabel: 'Phone',
    addressLabel: 'Address',
    hoursLabel: 'Opening hours',
    hoursValue: 'Monday – Friday, 15:30 – 21:00',
    hoursNote: 'Saturday & Sunday closed',
    addressValue: 'Pliadon 48, 175 62 Palaio Faliro',
    call: 'Call us',
    directions: 'Get directions',
    contactLink: 'Contact',
    reviewsLabel: 'Google rating',
    reviewsValue: '4.9 / 5',
    reviewsNote: 'The rating visitors see on Google — take a look at the reviews there, and tell us what you think in person.',
    verifiedNote: 'The school’s details — phone, address, hours — as given by the school itself.',
    languagesValue: 'English · French',
    readMore: 'Read more',
    pageNavLabel: 'Section navigation',
    breadcrumbHome: 'Home',
  },
  meta: {
    home: {
      title: 'Akontidou School of Foreign Languages — English & French, Palaio Faliro',
      description: 'English and French in Palaio Faliro, for children, teenagers and adults. Small steps, lots of talking, and languages worth loving — from the first “hello” to Proficiency.',
    },
    story: {
      title: 'Our story — Akontidou School of Foreign Languages',
      description: 'Ten school years in Palaio Faliro: first words in English, exam nerves, and tears of joy at results. This is the story of Akontidou School.',
    },
    english: {
      title: 'English courses in Palaio Faliro — Akontidou School',
      description: 'English classes from age 4 to Proficiency, with preparation for Michigan ECCE and ECPE. One phone call is all it takes to start.',
    },
    french: {
      title: 'French courses in Palaio Faliro — Akontidou School',
      description: 'French classes A1–C2 in Palaio Faliro. Language, culture and lots of conversation — from the first “bonjour” to feeling at ease.',
    },
    method: {
      title: 'Our method — Akontidou School of Foreign Languages',
      description: 'First we understand, then we speak, then we do it again — until it comes naturally. See how we teach at Akontidou School.',
    },
    contact: {
      title: 'Contact — Pliadon 48, Palaio Faliro',
      description: 'Pliadon 48, Palaio Faliro — Monday to Friday, 15:30–21:00. Call 210 981 0888 or send us a message.',
    },
    faq: {
      title: 'Frequently asked questions — Akontidou School',
      description: 'English or French? Which level? What does it cost? Answers to the questions families in Palaio Faliro ask us most.',
    },
    privacy: {
      title: 'Privacy policy — Akontidou School',
      description: 'What information the Akontidou School contact form collects, why, and what your rights are.',
    },
    cookies: {
      title: 'Cookie policy — Akontidou School',
      description: 'Which cookies the Akontidou School website uses — only the essential ones, plus the Google map, only if you choose it.',
    },
  },
  hero: {
    eyebrow: 'Palaio Faliro · English & French',
    title: 'Every language,',
    titleAccent: 'a world of its own.',
    lead: 'A small neighbourhood school in Palaio Faliro, where English and French are learned through play, conversation and plenty of patience — from the first “hello” and “bonjour” to the certificate.',
    primary: 'Our programmes',
    secondary: 'Contact',
    meta: 'Palaio Faliro · Athens',
    imageAlt: 'Old gold-tooled books on a dark library shelf',
  },
  band: {
    items: [
      {
        label: 'Language',
        value: 'English',
        note: 'A1 – C2',
      },
      {
        label: 'Language',
        value: 'French',
        note: 'A1 – C2',
      },
      {
        label: 'Area',
        value: 'Palaio Faliro',
        note: 'Pliadon 48',
      },
      {
        label: 'Hours',
        value: 'Monday – Friday',
        note: '15:30 – 21:00',
      },
    ],
  },
  trust: {
    title: 'School facts',
    items: [
      {
        value: '4.9 / 5',
        label: 'Google rating',
        note: '17 reviews',
      },
      {
        value: 'English · French',
        label: 'The school’s languages',
        note: 'Children, teenagers, adults',
      },
      {
        value: 'Pliadon 48',
        label: 'Palaio Faliro',
        note: '175 62, Athens',
      },
      {
        value: '15:30 – 21:00',
        label: 'Monday – Friday',
        note: 'Saturday & Sunday closed',
      },
    ],
    note: 'Ten school years, hundreds of students, and one habit: celebrating every small win like a big one. The numbers below are the ones we know for sure — for the rest, just call us.',
  },
  home: {
    intro: {
      eyebrow: 'The school',
      title: 'Real learning. Languages with perspective.',
      paragraphs: [
        'Here, a foreign language isn’t a lesson that “has” to be done — it’s play, conversation and curiosity. From Baby Language to Proficiency, every class has its own rhythm, its own jokes and its own small triumphs.',
        'Our goal is simple, and we say it from day one: to inspire every student to love the language they’re learning. The certificates come after that — almost on their own, once the language becomes a daily habit.',
      ],
      link: 'The story of the school',
      signature: 'Elena Akontidou',
      signatureRole: 'Head of school',
      imageAlt: 'Stacks of books tied with string on a wooden shelf',
      caption: 'Indicative image',
    },
    philosophy: {
      eyebrow: 'Our approach',
      title: 'Knowledge is built step by step.',
      items: [
        {
          number: '01',
          title: 'Understanding',
          text: 'First we understand, then we memorise. If something doesn’t quite “sit”, we say it differently — with an example, a game, a story.',
        },
        {
          number: '02',
          title: 'Communication',
          text: 'Language is for talking. From the very first lesson, students speak, ask, laugh and — yes — make mistakes. Mistakes are our favourite material.',
        },
        {
          number: '03',
          title: 'Consistency',
          text: 'A little at a time, every week, with no gaps and no panic. Progress in a language is like watering a plant: regular, steady and patient.',
        },
        {
          number: '04',
          title: 'Confidence',
          text: 'Nobody learns a language while afraid to speak. So we celebrate every attempt — even when the sentence comes out a little… creatively wrong.',
        },
      ],
    },
    gallery: {
      eyebrow: 'The school in images',
      title: 'Rooms, books, everyday life.',
      note: 'The photos are indicative — the books, though, are real, as is our love for them. You’ll find photos from the school on our Facebook and Instagram pages.',
      items: [
        {
          alt: 'A reading room with wooden shelves and old books',
          caption: 'Reading room',
        },
        {
          alt: 'An open dictionary showing columns of text',
          caption: 'Dictionary, detail',
        },
      ],
      plateLabel: 'Indicative images',
    },
    programmes: {
      eyebrow: 'Programmes',
      title: 'Two languages, one approach.',
      lead: 'Two languages, one philosophy: we learn by playing, talking and laughing. Pick yours — or ask us which one fits best.',
      cta: 'See the programme',
      note: 'Not sure where to start? One call to 210 981 0888 is enough — together we’ll find the right level and class.',
    },
    values: {
      eyebrow: 'Our approach',
      title: 'Five principles that keep teaching steady.',
      link: 'How we teach',
    },
    testimonials: {
      eyebrow: 'Results & moments',
      title: 'What we celebrate at the school.',
      note: 'These aren’t other people’s words — they’re moments from the school itself, from its Facebook and Instagram pages.',
      source: 'The school',
      items: [
        {
          quote: '100% success in the Michigan exams in July 2026 — 11 students passed ECCE (Lower) and 3 passed ECPE (Proficiency), with honours in speaking, listening and grammar.',
          year: '2026',
        },
        {
          quote: 'In August 2026 we celebrated ten school years: first words in English, nerves before exams, tears of joy at results — and countless hugs.',
          year: '2026',
        },
        {
          quote: 'Halloween costumes, Christmas parties, themed dress-up days and an escape room: a language is learned best when we’re having fun.',
          year: '2026',
        },
      ],
    },
    cta: {
      title: 'The next step starts here.',
      body: 'Give us a call or drop by one afternoon — Monday to Friday, 15:30–21:00. We’ll treat you to a conversation (and maybe a word or two in English).',
      primary: 'Call 210 981 0888',
      secondary: 'Send us a message',
    },
  },
  programmes: {
    english: {
      key: 'english',
      kicker: 'English',
      title: 'English',
      levels: 'Levels A1 – C2',
      display: 'English.',
      tagline: 'From the first “hello” to Proficiency — with games, songs, stories and, when the time comes, serious preparation for certificates.',
      index: '01',
      summary: 'English here is learned the way it should be: by speaking it. From age 4 to adults, with classes by age and level.',
      points: [
        'Classes from Baby Language (ages 4–5) to Proficiency (C1–C2).',
        'Preparation for Michigan Language Assessment ECCE (Lower) and ECPE (Proficiency).',
        'In July 2026 our students passed the Michigan exams with 100% success — 11 ECCE and 3 ECPE.',
        'Games, Halloween, Christmas parties and escape rooms — because language lives outside the textbook too.',
      ],
      accent: 'blue',
    },
    french: {
      key: 'french',
      kicker: 'French',
      title: 'French',
      levels: 'Levels A1 – C2',
      display: 'Français.',
      tagline: 'French with a hint of Paris and plenty of conversation — from the first “bonjour” to thinking in French.',
      index: '02',
      summary: 'French is a language of communication and culture — and that’s how we teach it: with conversation, songs, stories and a touch of French finesse.',
      points: [
        'Classes A1–C2 for children, teenagers and adults.',
        'A focus on speaking — talking, not just translating.',
        'French culture in the lesson: songs, stories and traditions.',
        'For certificates and levels, call us on 210 981 0888 — we’ll tell you what applies this year.',
      ],
      accent: 'burgundy',
    },
  },
  story: {
    eyebrow: 'Our story',
    title: 'A neighbourhood school, sustained over time.',
    lead: 'Ten school years ago, we opened the school’s doors with a dream: a place where children learn, grow and believe in themselves. The dream goes on — with the same first words, the same exam nerves and the same tears of joy at results.',
    sections: [
      {
        title: 'Ten school years — and counting',
        paragraphs: [
          'In August 2026 we celebrated ten school years in Palaio Faliro. Ten years full of first words in English, questions, laughter at break time, hugs and successes — thousands of small moments that filled our classrooms.',
          'We don’t count the years in dates, but in students who started in Baby Language and reached Proficiency — and in parents who trusted us again and again.',
        ],
      },
      {
        title: 'Our philosophy',
        paragraphs: [
          'We want to inspire every student to love the language they’re learning. When a language is loved, grammar stops being a “lesson” and becomes a game — and the certificates follow almost on their own.',
          'That’s why our lessons have conversation, games, songs and celebrations: Halloween, Christmas, themed days, even an escape room. Language lives outside the textbook — and we take it out for a walk.',
        ],
      },
      {
        title: 'The space',
        paragraphs: [
          'You’ll find us at Pliadon 48, in Palaio Faliro — a small, friendly neighbourhood school, open every afternoon, Monday to Friday, 15:30–21:00.',
          'You won’t find lecture halls and cold classrooms here. You’ll find rooms that smell of books, a board full of words, and people who know you by your first name.',
        ],
      },
      {
        title: 'The people',
        paragraphs: [
          'Behind the school is Elena Akontidou — the head of the school — together with Lori Krikorian and Ioanna. Three teachers who love languages and, above all, the children learning them.',
          'Meet them one by one below — and in person, one afternoon at the school, even better.',
        ],
      },
    ],
    teachers: {
      eyebrow: 'Our team',
      title: 'Our teachers',
      intro:
        'Three teachers, three different stories — and one shared love: watching children speak a foreign language as if it were their own.',
      members: [
        {
          initials: 'EA',
          name: 'Elena Akontidou',
          role: 'Head of school',
          bio: 'The soul of the school — and the dream behind it. Ten school years ago she opened the door at Pliadon 48 with one idea: a school where children learn, grow and believe in themselves. On her Instagram the school comes first — then travel, music and dogs.',
          instagram: 'elena_acon',
        },
        {
          initials: 'LK',
          name: 'Lori Krikorian',
          role: 'English',
          bio: '“Miss Lori” to the little ones — and the bigger ones too. She teaches English from Pre Junior to C Senior, and her C Senior students aced every part of the STYLE Level 4 exam in summer 2026. She studied English Language and Literature and holds an MSc in Applications of Psychology in the School Community. In her classes, grammar becomes a game — like the day her A Senior class learned the days of the week dancing, with music and riddles.',
          instagram: 'lorikrikorian',
        },
        {
          initials: 'IO',
          name: 'Ioanna',
          role: 'Teacher',
          bio: 'The third teacher in our team. Her surname and subject will be added here as soon as the school confirms them — until then, you’ll meet her in person, one afternoon at Pliadon 48.',
          instagram: null,
        },
      ],
    },
    cta: {
      title: 'We would be glad to meet you.',
      body: 'Monday to Friday, 15:30–21:00, at Pliadon 48. Call 210 981 0888 or drop by — we’d love to meet you.',
      primary: 'Contact us',
      secondary: 'Our programmes',
    },
  },
  english: {
    eyebrow: 'English programme',
    title: 'English, made clear, step by step.',
    lead: 'English for everyone — from the first shy “hello” at age 4 to Proficiency. With play when you’re small, with a goal when you’re bigger, and always with plenty of conversation.',
    intro: [
      'English at our school isn’t “just another lesson”. It’s the language we play, sing and solve escape-room riddles in — and, when the time comes, pass exams in with a smile.',
      'Every student starts at their own level and moves at their own pace. Classes are grouped by age and level, from Baby Language to Proficiency, and progress shows — word by word, week by week.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      {
        title: 'Listening',
        text: 'We listen to stories, songs and dialogues — until the ear starts “catching” English like it’s the language of the neighbourhood.',
      },
      {
        title: 'Speaking',
        text: 'We speak from the first lesson. Mistakes are allowed — actually, they’re required. That’s how a language is learned.',
      },
      {
        title: 'Reading',
        text: 'We read stories you want to finish — not texts you want to forget.',
      },
      {
        title: 'Writing',
        text: 'We write cards, stories and — yes — letters on the board. Small steps, clear thinking, correct spelling.',
      },
      {
        title: 'Grammar',
        text: 'Grammar isn’t a punishment: it’s the map. We learn it piece by piece, with examples from everyday life.',
      },
      {
        title: 'Vocabulary',
        text: 'Words, words, words — with games, pictures and repetition that never gets boring.',
      },
      {
        title: 'Communication',
        text: 'At the end of the day, this is what counts: being able to say what you think, to whoever you’re thinking it to.',
      },
    ],
    levelsTitle: 'Language levels',
    levelsLead: 'From A1 to C2, every level is a step — and every step has its own view. Tap a level and see what you’ll be able to do.',
    classes: {
      eyebrow: 'Classes',
      title: 'From Baby Language to Proficiency.',
      lead: 'From Baby Language to Proficiency, every class has its name, its age and its level. Find where your student belongs — and if you’re not sure, ask us.',
      groups: [
        {
          title: 'Pre-school',
          note: 'Everything starts with play here: songs, colours, stories and lots of hugs — in English, of course.',
          items: [
            {
              name: 'Baby Language',
              level: 'Pre-A1',
              age: '4 – 5 years',
              text: 'First English through play, songs and stories. Here, “hello” is learned while laughing.',
            },
            {
              name: 'Pre-Junior',
              level: 'Pre-A1',
              age: '5 – 6 years',
              text: 'Just before school, English becomes a daily habit: colours, animals, numbers and plenty of imagination.',
            },
          ],
        },
        {
          title: 'Primary school',
          note: 'The years when language “sticks” best: reading, writing and lots of conversation, at the child’s own pace.',
          items: [
            {
              name: 'A Junior',
              level: 'A1',
              age: '6 – 7 years',
              text: 'The first “proper” step: letters, simple words and the first small sentences — with lots of patience and praise.',
            },
            {
              name: 'B Junior',
              level: 'A1',
              age: '7 – 8 years',
              text: 'We read, write and talk more and more — and discover that English is fun.',
            },
            {
              name: 'C Junior',
              level: 'A1',
              age: '8 – 9 years',
              text: 'The first little stories, the first jokes in English, and confidence growing along with the vocabulary.',
            },
            {
              name: 'A Senior',
              level: 'A2',
              age: '9 – 10 years',
              text: 'More serious work, same enthusiasm: texts, grammar and conversations that last longer than one sentence.',
            },
            {
              name: 'B Senior',
              level: 'A2',
              age: '10 – 11 years',
              text: 'This is where the language starts to “click”: more reading, more writing, and the first steps towards Lower.',
            },
            {
              name: 'C Senior',
              level: 'A2',
              age: '11 – 12 years',
              text: 'Preparation with a goal: steady progress, revision and practice — no stress, lots of encouragement.',
            },
            {
              name: 'D Senior',
              level: 'B1',
              age: '12 – 13 years',
              text: 'The step up to B1: more demanding texts, richer vocabulary, and the feeling that “I can do this”.',
            },
          ],
        },
        {
          title: 'Secondary school',
          note: 'Serious steps, clear goals: Lower, Proficiency, and the confidence to speak English without nerves.',
          items: [
            {
              name: 'Pre-Lower',
              level: 'B1',
              age: '12 – 14 years',
              text: 'Warming up for Lower: strategy, practice, and the confidence that an exam is just a day like any other.',
            },
            {
              name: 'Lower',
              level: 'B2',
              age: '13 – 15 years',
              text: 'The big B2 goal: preparation for the Michigan ECCE — methodical, practised, and with people who believe in you.',
            },
            {
              name: 'Proficiency',
              level: 'C1 – C2',
              age: '15 and over',
              text: 'C1–C2 and the ECPE: the top of the climb. For those who want English to be their language now.',
            },
          ],
        },
      ],
      note: 'Ages are indicative — we find each student’s level together, with a chat (and sometimes a short placement chat). Call us on 210 981 0888.',
    },
    examsTitle: 'Certificates',
    exams: [
      'We prepare for the Michigan Language Assessment ECCE (Lower, B2) and ECPE (Proficiency, C1–C2) — methodically, with practice and no panic.',
      'In July 2026, 14 of our students passed the Michigan exams with 100% success: 11 in ECCE and 3 in ECPE, with honours in Speaking (5), Listening (4) and Grammar, Vocabulary and Reading (3).',
    ],
    audiencesTitle: 'Who it is for',
    audiences: [
      {
        title: 'Children',
        text: 'From age 4, with games, songs and stories. English becomes their favourite “lesson” — although here we don’t even call it a lesson.',
      },
      {
        title: 'Teenagers',
        text: 'Lower, Proficiency, and the confidence to speak English anywhere — from school to travelling.',
      },
      {
        title: 'Adults',
        text: 'It’s never too late: classes for adults too, at their own pace and with their own goals. Ask us on the phone.',
      },
    ],
    note: 'For fees, class times and available places, call us on 210 981 0888 — each year is shaped around the students.',
    cta: {
      title: 'Ask us about the English classes.',
      primary: 'Contact us',
      secondary: 'See French',
    },
  },
  french: {
    eyebrow: 'French programme',
    title: 'French as a language of communication and culture.',
    lead: 'French that smells of Paris and sounds like a song — from the first “bonjour” to ordering coffee in French without thinking twice.',
    intro: [
      'French is a language of communication and culture — and that’s how we teach it: with conversation, songs, stories and a little French finesse. No fear of pronunciation: here we practise it while laughing.',
      'From the first steps (A1) to feeling at ease (C2), each level builds on the last — with patience, repetition and plenty of talking.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      {
        title: 'Communication',
        text: 'We speak from the first lesson — even if at first we speak with… hand gestures. That’s how all good conversations begin.',
      },
      {
        title: 'Vocabulary',
        text: 'Words that stay: with pictures, games and stories from everyday French life.',
      },
      {
        title: 'Grammar',
        text: 'Even French grammar has its logic — we discover it piece by piece, without panic.',
      },
      {
        title: 'Reading',
        text: 'We read stories and texts you want to finish — and suddenly, French reads itself.',
      },
      {
        title: 'Listening',
        text: 'We listen to French until the ear gets used to it — songs, dialogues and stories.',
      },
      {
        title: 'French culture',
        text: 'Songs, traditions, stories and a little French culture — because a language without its culture is only half a language.',
      },
      {
        title: 'Examinations',
        text: 'For certificates and levels, call us on 210 981 0888 — we’ll tell you what applies this year and what preparation we offer.',
      },
    ],
    levelsTitle: 'Language levels',
    levelsLead: 'From A1 to C2, every level is a step. Tap a level and see what you’ll be able to do in French.',
    examsTitle: 'Certificates',
    exams: [
      'Our French follows the Common European Framework of Reference (A1–C2).',
      'For certificates, levels and exam preparation this year, call us on 210 981 0888 — we’ll tell you exactly what we offer.',
    ],
    audiencesTitle: 'Who it is for',
    audiences: [
      {
        title: 'Children',
        text: 'French through play and song — a second foreign language learned while laughing.',
      },
      {
        title: 'Teenagers',
        text: 'For school, for travel, for the future: French opens doors — and we open them together.',
      },
      {
        title: 'Adults',
        text: 'French for travel, for work, or simply for the joy of it. It’s never too late for a “bonjour”.',
      },
    ],
    note: 'For fees, class times and available places, call us on 210 981 0888.',
    cta: {
      title: 'Ask us about the French classes.',
      primary: 'Contact us',
      secondary: 'See English',
    },
  },
  levels: {
    title: 'The six CEFR levels',
    note: 'The levels are from the Common European Framework of Reference (CEFR) — the shared “map” used by language schools across Europe. We’ll find your level together, over a chat.',
    labels: {
      canDo: 'What you’ll be able to do at this level:',
    },
    items: [
      {
        code: 'A1',
        name: 'Beginner',
        summary: 'The first steps: you greet people, introduce yourself and get by with the basics.',
        canDo: [
          'Greet people and introduce yourself.',
          'Understand simple, slow sentences.',
          'Say a few words about yourself and your family.',
        ],
      },
      {
        code: 'A2',
        name: 'Elementary',
        summary: 'The basics “sit”: you shop, ask the way and talk about everyday life.',
        canDo: [
          'Talk about everyday life and your routine.',
          'Shop and ask for information.',
          'Understand simple texts and announcements.',
        ],
      },
      {
        code: 'B1',
        name: 'Intermediate',
        summary: 'Comfort begins: you travel, chat and get by on your own.',
        canDo: [
          'Get by in most situations while travelling.',
          'Talk about plans, dreams and experiences.',
          'Write simple texts about things you know.',
        ],
      },
      {
        code: 'B2',
        name: 'Upper intermediate',
        summary: 'The Lower level: you discuss with ease and make your case.',
        canDo: [
          'Talk comfortably with native speakers.',
          'Present and defend your opinion.',
          'Understand texts with more complex ideas.',
        ],
      },
      {
        code: 'C1',
        name: 'Advanced',
        summary: 'Language becomes a tool: you study, work and express yourself precisely.',
        canDo: [
          'Express yourself fluently, without hunting for words.',
          'Understand demanding texts and hidden meanings.',
          'Write clear, well-structured texts.',
        ],
      },
      {
        code: 'C2',
        name: 'Proficient',
        summary: 'The Proficiency level: the language is yours now.',
        canDo: [
          'Understand almost everything, written and spoken.',
          'Express yourself precisely, subtly and with humour.',
          'Use the language like a native speaker.',
        ],
      },
    ],
  },
  method: {
    eyebrow: 'Our method',
    title: 'Learning built on understanding.',
    lead: 'There’s no magic trick — but there is a method that works: understanding, conversation, repetition and plenty of encouragement. The rest is a matter of time (and a little play).',
    pillars: [
      {
        number: '01',
        title: 'Genuine understanding',
        text: 'First we understand, then we memorise. If something doesn’t “sit”, we say it differently — with an example, a game, a story.',
      },
      {
        number: '02',
        title: 'Active participation',
        text: 'Nobody learns a language in silence. Our students speak, ask, role-play and — sometimes — sing.',
      },
      {
        number: '03',
        title: 'Steady progress',
        text: 'Step by step, level by level. No jumps and no gaps — progress shows, week by week.',
      },
      {
        number: '04',
        title: 'Personal guidance',
        text: 'Every student is different — and we know them by name. Guidance is personal, and so is the encouragement.',
      },
      {
        number: '05',
        title: 'Confidence in communication',
        text: 'The goal isn’t a perfect test — it’s speaking without fear. When confidence comes, the certificates follow.',
      },
    ],
    stepsTitle: 'How we start',
    stepsLead: 'Three simple steps — and you’re off. No paperwork, no stress, no commitments from the first phone call.',
    steps: [
      {
        title: 'You call',
        text: 'Call us on 210 981 0888, Monday to Friday, 15:30–21:00. Tell us about the student — age, level, goals — and we’ll listen.',
      },
      {
        title: 'We talk',
        text: 'Together we find the right level and class. If needed, we have a short, relaxed placement chat — a conversation, not an exam.',
      },
      {
        title: 'We begin',
        text: 'We book a place in the class and you start. Books, notebooks and plenty of enthusiasm — we take care of the rest.',
      },
    ],
    quote: '“To inspire every student to love the language they’re learning.” That’s been our goal from day one — and the reason we celebrate every small win like a big one.',
    cta: {
      title: 'Questions about how we teach?',
      primary: 'Contact us',
      secondary: 'See the programmes',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Come and meet us.',
    lead: 'Come and meet us — in person, by phone or with a message. Our door is open every afternoon, Monday to Friday.',
    infoTitle: 'Contact details',
    addressTitle: 'Address',
    phoneTitle: 'Phone',
    hoursTitle: 'Opening hours',
    hoursWeek: 'Monday – Friday: 15:30 – 21:00',
    hoursWeekend: 'Saturday & Sunday: closed',
    directionsCta: 'Get directions',
    mapTitle: 'The school on the map',
    mapConsent: 'The Google map loads only if you choose it — so we share nothing with Google before you tell us to.',
    mapLoad: 'Load map',
    mapNote: 'You’ll find us at Pliadon 48, in Palaio Faliro — near the sea and the area’s bus stops.',
    mapPrivacy: 'If you load the map, Google will see that you visited this page and will apply its own privacy policy. Without your consent, nothing loads.',
    form: {
      title: 'Contact form',
      intro: 'Write us a few words — about the student, the level or your question — and we’ll reply during opening hours. If you’re in a hurry, the phone is faster: 210 981 0888.',
      name: 'Full name',
      namePlaceholder: 'e.g. Maria Papadopoulou',
      email: 'Email',
      emailPlaceholder: 'e.g. maria@example.com',
      phone: 'Phone (optional)',
      phonePlaceholder: 'e.g. +30 69X XXX XXXX',
      interest: 'Interest',
      interestOptions: [
        {
          value: 'english',
          label: 'English',
        },
        {
          value: 'french',
          label: 'French',
        },
        {
          value: 'general',
          label: 'General information',
        },
      ],
      message: 'Message',
      messagePlaceholder: 'Tell us a little about the student, the level or your question.',
      consent: 'I agree to my details being processed to answer my enquiry, in line with the',
      consentLink: 'privacy policy',
      submit: 'Send message',
      submitting: 'Sending…',
      successTitle: 'Your message was sent.',
      successBody: 'Thank you for getting in touch. We will reply as soon as possible during opening hours.',
      errorTitle: 'The message was not sent.',
      errorBody: 'Something went wrong. Please try again or call us on 210 981 0888.',
      notConfiguredTitle: 'The form is not active yet.',
      notConfiguredBody: 'Email delivery has not been configured by the school yet. In the meantime, please call 210 981 0888.',
      notice: 'Your message goes straight to the school, and only to answer your enquiry. We don’t share it with anyone else.',
      validation: {
        nameRequired: 'Please enter your name.',
        nameShort: 'That name looks too short.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'That email address doesn’t look right.',
        phoneInvalid: 'The phone number contains invalid characters.',
        messageRequired: 'Please write your message.',
        messageShort: 'The message is too short (at least 10 characters).',
        interestRequired: 'Please choose a subject.',
        consentRequired: 'Your consent is needed before sending the message.',
      },
    },
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'What families ask us most.',
    lead: 'What families in Palaio Faliro ask us most — with simple answers. If your question is missing, the phone is always open: 210 981 0888.',
    items: [
      {
        q: 'Which languages can I enrol in?',
        a: 'English and French, for children from age 4, teenagers and adults — from Baby Language to Proficiency.',
      },
      {
        q: 'How is the right level chosen?',
        a: 'With a conversation — and, if needed, a short, relaxed placement chat. It isn’t an exam, it’s a chat: we find where you are and start from there.',
      },
      {
        q: 'When do lessons take place?',
        a: 'Lessons take place in the afternoons, Monday to Friday, 15:30–21:00. Class times are set each year — call us to find out what applies this year.',
      },
      {
        q: 'How can I find out about fees?',
        a: 'For fees and available places, call us on 210 981 0888. Each year is shaped around the classes and students, so we prefer to tell you on the phone — accurately and without surprises.',
      },
      {
        q: 'Is there preparation for certificates?',
        a: 'Yes — we prepare for the Michigan Language Assessment ECCE (Lower) and ECPE (Proficiency). In July 2026 our students achieved 100% success in the Michigan exams. For French, ask us what applies this year.',
      },
      {
        q: 'How can I get in touch?',
        a: 'By phone on 210 981 0888 (Monday–Friday, 15:30–21:00), in person at Pliadon 48, or with the contact form on this page. And on social media: you’ll find us on Facebook and Instagram.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal information',
    title: 'Privacy policy',
    updatedLabel: 'Last updated',
    updated: 'December 2026',
    notice: 'This policy is awaiting approval by the school. If you have a question about your data, call us on 210 981 0888.',
    sections: [
      {
        heading: 'Data controller',
        paragraphs: [
          'The data controller is Akontidou School of Foreign Languages, Pliadon 48, 175 62 Palaio Faliro — head of school Elena Akontidou, tel. 210 981 0888.',
          'For data-protection questions you can reach the school by phone. An email contact address will be added once the school sets one.',
        ],
      },
      {
        heading: 'What data we collect',
        paragraphs: [
          'Through the contact form we collect only what you write to us: your name, email, optionally your phone number, your subject of interest and your message.',
          'The website uses no analytics and does not track your browsing. The only preference stored in your browser is your cookie choice.',
        ],
      },
      {
        heading: 'Purpose and legal basis',
        paragraphs: [
          'We use the form’s details only to answer your enquiry — nothing else, nothing more.',
          'The legal basis is your consent, which you give when you send the message. You can withdraw it at any time by calling us.',
        ],
      },
      {
        heading: 'Retention',
        paragraphs: ['We keep messages only as long as needed to answer and follow up on your enquiry. The exact retention period will be set by the school.'],
      },
      {
        heading: 'Recipients',
        paragraphs: [
          'Your details are not sold, rented or shared with third parties for advertising.',
          'If you choose to load the Google map, Google receives your IP address and browsing information, under its own privacy policy.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You have the right to access, correct and delete your details, and to restrict or object to their processing.',
          'To exercise your rights, call us on 210 981 0888. You also have the right to complain to the Hellenic Data Protection Authority.',
        ],
      },
      {
        heading: 'Security',
        paragraphs: ['The contact form is protected by an origin check, a submission limit and a spam filter. Messages are sent as plain text, without formatting.'],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['If anything in this policy changes, the “Last updated” date at the top of the page will be updated.'],
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal information',
    title: 'Cookie policy',
    updatedLabel: 'Last updated',
    updated: 'December 2026',
    notice: 'We use very few cookies — and we’ll tell you plainly: only the strictly necessary ones and, if you choose it, the Google map.',
    intro: 'This website doesn’t track you. We have no analytics, no advertising, and we share nothing with third parties — unless you ask us to load the map.',
    categoriesTitle: 'Categories',
    categories: [
      {
        title: 'Strictly necessary',
        text: 'Your cookie choice, stored in your browser. Without it, we’d ask you every time you visit — and nobody wants that.',
        always: true,
      },
      {
        title: 'External content (Google Maps)',
        text: 'The map loads only if you press “Load map” or accept optional content. Then Google applies its own privacy policy.',
        always: false,
      },
      {
        title: 'Analytics and advertising',
        text: 'We don’t use analytics or advertising cookies. At all. If that ever changes, you’ll see it here first — and we’ll ask you.',
        always: false,
      },
    ],
    manageTitle: 'Change your choice',
    manageText: 'Changed your mind? No problem — open the settings and choose again. Your choice is saved straight away.',
    manageCta: 'Open cookie settings',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'This page could not be found.',
    body: 'The page you’re looking for has probably moved — or never existed. Don’t worry: the school is where it’s always been, at Pliadon 48. Head back home and start from there.',
    cta: 'Back to home',
  },
  footer: {
    tagline: 'A small neighbourhood school in Palaio Faliro — English and French, with play, conversation and plenty of love for language.',
    navTitle: 'Navigation',
    programmesTitle: 'Programmes',
    contactTitle: 'Contact',
    legalTitle: 'Legal',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    cookieSettings: 'Cookie settings',
    socialTitle: 'Follow us',
    facebook: 'Facebook',
    instagram: 'Instagram',
    hours: 'Monday – Friday, 15:30 – 21:00',
    hoursClosed: 'Saturday & Sunday closed',
    ownerLabel: 'Head of school',
    location: 'Palaio Faliro, Athens',
    rights: 'All rights reserved.',
    verifiedNote: 'All details on this page come from the school itself. For fees and class times, call 210 981 0888.',
  },
  cookieBanner: {
    title: 'Cookies',
    body: 'We use only the strictly necessary cookies — and the Google map, only if you choose it. No analytics, no tracking. Your call:',
    acceptAll: 'Accept optional',
    essentialOnly: 'Essential only',
    policy: 'Cookie policy',
    label: 'Cookie notice',
  },
};
