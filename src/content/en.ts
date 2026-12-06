/**
 * English copy. Same structure as the Greek dictionary.
 *
 * Short, playful copy (December 2026): the site was deliberately cut to
 * about half its previous length — short sentences, no formal filler.
 * Written from research into the school itself: its Facebook page
 * (10-year anniversary reel, 20 August 2026) and Instagram
 * (@akontidou_school — Michigan results, 15 July 2026; French exam
 * passes, 22 July 2026; "English with Bamboo", 7 September 2026),
 * plus the school's own listings (phone, address, hours).
 * Teacher cards come from the school's own Instagram posts and the
 * teachers' own public Instagram bios (@lorikrikorian, @elena_acon,
 * @zoi.bar). Ioanna's surname and subject are still unknown — the user
 * is asking the school — so her card says so plainly instead of
 * inventing them. Zoi Bar's Greek spelling (Ζωή Μπαρ) is a
 * transliteration — the school calls her "madame Zoe" in its posts;
 * confirm the Greek spelling with the school.
 * Contact details, names and the English class ladder (class names,
 * levels and ages) are real and must not be replaced. Anything that
 * could not be verified — fees, timetables, French exam boards, an
 * email address — is deliberately left to the phone (+30 210 981 0888),
 * never invented. The photographs are real ones from the school's own
 * public Instagram (@akontidou_school), embedded as data URIs in
 * src/lib/photos-home.ts and src/lib/photos-story.ts because the
 * GitHub connector cannot push binary files; see README §4. Two of
 * them show identifiable people (the team selfie; first names on the
 * rainbow crafts) and need the school's explicit approval before
 * this branch is merged.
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
    reviewsNote: '17 reviews on Google — take a look!',
    verifiedNote: 'Details as given by the school itself.',
    languagesValue: 'English · French',
    readMore: 'Read more',
    pageNavLabel: 'Section navigation',
    breadcrumbHome: 'Home',
  },
  meta: {
    home: {
      title: 'Akontidou School of Foreign Languages — English & French, Palaio Faliro',
      description: 'English and French in Palaio Faliro, for children, teenagers and adults. Learning through play — from the first “hello” to Proficiency.',
    },
    story: {
      title: 'Our story — Akontidou School of Foreign Languages',
      description: 'Ten school years in Palaio Faliro: first words, exam nerves, and tears of joy at results. Meet Akontidou School.',
    },
    english: {
      title: 'English courses in Palaio Faliro — Akontidou School',
      description: 'English classes from age 4 to Proficiency, with preparation for Michigan ECCE and ECPE. One phone call is all it takes.',
    },
    french: {
      title: 'French courses in Palaio Faliro — Akontidou School',
      description: 'French classes A1–C2 in Palaio Faliro: language, culture and lots of conversation — from the first “bonjour”.',
    },
    method: {
      title: 'Our method — Akontidou School of Foreign Languages',
      description: 'We understand, we speak, we play — and we do it again until it comes naturally. See how we teach.',
    },
    contact: {
      title: 'Contact — Pliadon 48, Palaio Faliro',
      description: 'Pliadon 48, Palaio Faliro — Monday to Friday, 15:30–21:00. Call 210 981 0888.',
    },
    faq: {
      title: 'Frequently asked questions — Akontidou School',
      description: 'English or French? Which level? What does it cost? The answers families in Palaio Faliro are looking for.',
    },
    privacy: {
      title: 'Privacy policy — Akontidou School',
      description: 'What information the Akontidou School contact form collects, and what your rights are.',
    },
    cookies: {
      title: 'Cookie policy — Akontidou School',
      description: 'Which cookies the Akontidou School website uses — only the essential ones.',
    },
  },
  hero: {
    eyebrow: 'Palaio Faliro · English & French',
    title: 'Languages?',
    titleAccent: 'Child’s play!',
    lead: 'A small, happy neighbourhood school, where English and French are learned through play — from the first “hello” to the certificate.',
    primary: 'Our programmes',
    secondary: 'Contact',
    meta: 'Palaio Faliro · Athens',
    imageAlt: 'Pre Junior’s handmade animal alphabet (A–H) on a desk — at our school',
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
  },
  home: {
    intro: {
      eyebrow: 'The school',
      title: 'Here, language is play.',
      paragraphs: [
        'From Baby Language to Proficiency, every class has its own rhythm and its own jokes. Our goal? That you fall in love with the language you’re learning — the certificates come after, almost on their own.',
      ],
      link: 'The story of the school',
      signature: 'Elena Akontidou',
      signatureRole: 'Head of school',
      imageAlt: 'Yeti, our class mascot, inside our classroom',
      caption: 'Our Yeti, in class',
    },
    programmes: {
      eyebrow: 'Programmes',
      title: 'Two languages, one approach.',
      lead: 'Pick yours — or ask us which one fits best.',
      cta: 'See the programme',
      note: 'Not sure where to start? One call to 210 981 0888 is enough.',
    },
    testimonials: {
      eyebrow: 'Moments & results',
      title: 'What we celebrate.',
      note: 'Moments from the school itself, from its Facebook and Instagram pages.',
      source: 'The school',
      items: [
        {
          quote: '100% success in the Michigan exams in July 2026 — 11 ECCE and 3 ECPE!',
          year: '2026',
        },
        {
          quote: 'Halloween costumes, Christmas parties and an escape room: a language is learned best when we’re having fun.',
          year: '2026',
        },
      ],
    },
    cta: {
      title: 'Ready? Let’s go!',
      body: 'Drop by one afternoon — Monday to Friday, 15:30–21:00 — or give us a call. We’ll treat you to a chat (and a word or two in English).',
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
      tagline: 'From the first “hello” to Proficiency — with games, songs, and serious preparation when the time comes.',
      index: '01',
      summary: 'English here is learned by speaking it. From age 4 to adults.',
      points: [
        'Classes from Baby Language (ages 4–5) to Proficiency (C1–C2).',
        'Preparation for Michigan ECCE and ECPE.',
        'July 2026: 100% success in the Michigan exams — 11 ECCE and 3 ECPE.',
      ],
      accent: 'blue',
    },
    french: {
      key: 'french',
      kicker: 'French',
      title: 'French',
      levels: 'Levels A1 – C2',
      display: 'Français.',
      tagline: 'French with a hint of Paris — from the first “bonjour” to thinking in French.',
      index: '02',
      summary: 'Conversation, songs, stories and a touch of French finesse.',
      points: [
        'Classes A1–C2 for children, teenagers and adults.',
        'A focus on speaking — talking, not just translating.',
        'For certificates, call us on 210 981 0888.',
      ],
      accent: 'burgundy',
    },
  },
  story: {
    eyebrow: 'Our story',
    title: 'A neighbourhood school, with spark.',
    lead: 'Ten school years ago, we opened our doors with a dream: a place where children learn, grow and believe in themselves. The dream goes on!',
    figureAlt:
      'Michigan ECCE certificates and congratulation letters fanned out on a wooden table',
    figureCaption: 'Our certificates — Michigan ECCE, October 2026',
    sections: [
      {
        title: 'Ten years — and counting',
        paragraphs: [
          'In August 2026 we celebrated ten school years: first words, laughter, hugs and successes. We don’t count dates — we count students who started in Baby Language and reached Proficiency.',
        ],
      },
      {
        title: 'How we learn',
        paragraphs: [
          'With conversation, games, songs and celebrations — Halloween, Christmas, even an escape room. Language lives outside the textbook, and we take it out for a walk. Find us at Pliadon 48, every afternoon, Monday to Friday, 15:30–21:00.',
        ],
      },
    ],
    teachers: {
      eyebrow: 'Our team',
      title: 'Our teachers',
      intro:
        'Four teachers, four different stories — and one shared love: watching children speak a foreign language as if it were their own.',
      photoAlt: 'The school’s four teachers in a selfie',
      photoCaption: 'Our team — Elena, Lori, Zoi and Ioanna',
      members: [
        {
          initials: 'EA',
          name: 'Elena Akontidou',
          role: 'Head of school',
          bio: 'The soul of the school — and the dream behind it. Ten years ago she opened the door at Pliadon 48 with one idea: a school where children learn and believe in themselves.',
          instagram: 'elena_acon',
        },
        {
          initials: 'LK',
          name: 'Lori Krikorian',
          role: 'English',
          bio: '“Miss Lori” — from Pre Junior to C Senior. Her C Senior students aced the STYLE Level 4 exam in summer 2026. She studied English Language and Literature, with an MSc in Applications of Psychology in the School Community. In her classes, grammar becomes a game!',
          instagram: 'lorikrikorian',
        },
        {
          initials: 'ZB',
          name: 'Zoi Bar',
          role: 'French',
          bio: '“Madame Zoe” of French! Her students celebrate their exam successes — with crêpes at the Chandeleur crêpe party and plenty of French finesse. For levels and certificates, call us on 210 981 0888.',
          instagram: 'zoi.bar',
        },
        {
          initials: 'IO',
          name: 'Ioanna',
          role: 'Teacher',
          bio: 'The fourth teacher in our team. Her surname and subject will be added here as soon as the school confirms them — until then, you’ll meet her in person, one afternoon at Pliadon 48.',
          instagram: null,
        },
      ],
    },
    moments: {
      eyebrow: 'Moments from the school',
      title: 'Little moments, big joy.',
      items: [
        {
          alt: 'Bamboo the panda and the "English with Bamboo" box in the classroom corner',
          caption: 'Bamboo joined A Junior',
        },
        {
          alt: 'Paper "Grammar Pizza Party" game with "is" and "are" pizza slices',
          caption: 'Grammar Pizza Party',
        },
        {
          alt: 'Juniors’ handmade rainbows decorating the classroom door',
          caption: 'When it rains, look for rainbows',
        },
      ],
    },
    cta: {
      title: 'We would be glad to meet you.',
      body: 'Monday to Friday, 15:30–21:00, at Pliadon 48. Call 210 981 0888 or drop by!',
      primary: 'Contact us',
      secondary: 'Our programmes',
    },
  },
  english: {
    eyebrow: 'English programme',
    title: 'English, with spark, step by step.',
    lead: 'English for everyone — from the first shy “hello” at age 4 to Proficiency. Play when you’re small, goals when you’re bigger.',
    intro: [
      'English here isn’t “just another lesson”. It’s the language we play, sing and solve riddles in — and, when the time comes, pass exams in with a smile.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      {
        title: 'Listening',
        text: 'Stories, songs, dialogues — until the ear starts “catching” English like the language of the neighbourhood.',
      },
      {
        title: 'Speaking',
        text: 'We talk from the first lesson. Mistakes are allowed — actually, required!',
      },
      {
        title: 'Reading & writing',
        text: 'Stories you actually want to finish. Cards, tales and letters on the board.',
      },
      {
        title: 'Grammar & vocabulary',
        text: 'Grammar is the map, words are the treasure. Both, piece by piece, with games.',
      },
    ],
    levelsTitle: 'Language levels',
    levelsLead: 'From A1 to C2, every level is a step. Tap one and see what you’ll be able to do.',
    classes: {
      eyebrow: 'Classes',
      title: 'From Baby Language to Proficiency.',
      lead: 'Every class has its name, its age and its level. Find where your student belongs!',
      groups: [
        {
          title: 'Pre-school',
          note: 'Everything starts with play: songs, colours and stories — in English, of course.',
          items: [
            {
              name: 'Baby Language',
              level: 'Pre-A1',
              age: '4 – 5 years',
              text: 'First English, learned laughing.',
            },
            {
              name: 'Pre-Junior',
              level: 'Pre-A1',
              age: '5 – 6 years',
              text: 'Colours, animals, numbers and lots of imagination.',
            },
          ],
        },
        {
          title: 'Primary school',
          note: 'The years when language sticks best.',
          items: [
            {
              name: 'A Junior',
              level: 'A1',
              age: '6 – 7 years',
              text: 'Letters, first words and first little sentences.',
            },
            {
              name: 'B Junior',
              level: 'A1',
              age: '7 – 8 years',
              text: 'More reading, more talking — and English starts to feel fun.',
            },
            {
              name: 'C Junior',
              level: 'A1',
              age: '8 – 9 years',
              text: 'First little stories and first jokes in English.',
            },
            {
              name: 'A Senior',
              level: 'A2',
              age: '9 – 10 years',
              text: 'More serious work, same enthusiasm.',
            },
            {
              name: 'B Senior',
              level: 'A2',
              age: '10 – 11 years',
              text: 'This is where the language starts to click.',
            },
            {
              name: 'C Senior',
              level: 'A2',
              age: '11 – 12 years',
              text: 'Steady progress, no stress, lots of cheering on.',
            },
            {
              name: 'D Senior',
              level: 'B1',
              age: '12 – 13 years',
              text: 'The step up to B1 — and the feeling of “I can do this!”',
            },
          ],
        },
        {
          title: 'Secondary school',
          note: 'Serious steps, clear goals: Lower and Proficiency.',
          items: [
            {
              name: 'Pre-Lower',
              level: 'B1',
              age: '12 – 14 years',
              text: 'Warming up for Lower: strategy and confidence.',
            },
            {
              name: 'Lower',
              level: 'B2',
              age: '13 – 15 years',
              text: 'The big B2 goal: preparation for the Michigan ECCE.',
            },
            {
              name: 'Proficiency',
              level: 'C1 – C2',
              age: '15 and over',
              text: 'C1–C2 and the ECPE: the top of the climb.',
            },
          ],
        },
      ],
      note: 'Ages are indicative — we find each student’s level together. Call us on 210 981 0888.',
    },
    examsTitle: 'Certificates',
    exams: [
      'We prepare for Michigan ECCE (Lower) and ECPE (Proficiency) — methodically, with practice and no panic.',
      'July 2026: 100% success — 11 ECCE and 3 ECPE, with honours in Speaking, Listening and Grammar.',
    ],
    audiencesTitle: 'Who it is for',
    audiences: [
      {
        title: 'Children',
        text: 'From age 4 — with games, songs and stories.',
      },
      {
        title: 'Teenagers',
        text: 'Lower, Proficiency, and the confidence to speak English anywhere.',
      },
      {
        title: 'Adults',
        text: 'It’s never too late — at your own pace, with your own goals.',
      },
    ],
    note: 'For fees, class times and places, call us on 210 981 0888.',
    cta: {
      title: 'Ask us about the English classes.',
      primary: 'Contact us',
      secondary: 'See French',
    },
  },
  french: {
    eyebrow: 'French programme',
    title: 'French, with spark and finesse.',
    lead: 'French that smells of Paris — from the first “bonjour” to ordering coffee in French without thinking twice.',
    intro: [
      'French is a language of communication and culture — and that’s how we teach it: with conversation, songs and stories. No fear of pronunciation: here we practise it while laughing.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      {
        title: 'Communication',
        text: 'We speak from the first lesson — even if at first it’s with… hand gestures!',
      },
      {
        title: 'Vocabulary',
        text: 'Words that stay: with pictures, games and stories from everyday French life.',
      },
      {
        title: 'Grammar',
        text: 'Even French grammar has its logic — we discover it together, without panic.',
      },
      {
        title: 'French culture',
        text: 'Songs, traditions and stories — a language without its culture is only half a language.',
      },
    ],
    levelsTitle: 'Language levels',
    levelsLead: 'From A1 to C2, every level is a step. Tap one and see what you’ll be able to do.',
    examsTitle: 'Certificates',
    exams: [
      'Our French follows the Common European Framework of Reference (A1–C2).',
      'For certificates and exam preparation this year, call us on 210 981 0888.',
    ],
    audiencesTitle: 'Who it is for',
    audiences: [
      {
        title: 'Children',
        text: 'French through play and song — a second foreign language, learned laughing.',
      },
      {
        title: 'Teenagers',
        text: 'For school, for travel, for the future: French opens doors.',
      },
      {
        title: 'Adults',
        text: 'French for travel, for work, or simply for the joy of it.',
      },
    ],
    note: 'For fees, class times and places, call us on 210 981 0888.',
    cta: {
      title: 'Ask us about the French classes.',
      primary: 'Contact us',
      secondary: 'See English',
    },
  },
  levels: {
    title: 'The six CEFR levels',
    note: 'CEFR levels — the shared “map” of language schools in Europe. We’ll find your level together, over a chat.',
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
        ],
      },
      {
        code: 'A2',
        name: 'Elementary',
        summary: 'The basics “sit”: you shop, ask the way and talk about everyday life.',
        canDo: [
          'Talk about everyday life and your routine.',
          'Shop and ask for information.',
        ],
      },
      {
        code: 'B1',
        name: 'Intermediate',
        summary: 'Comfort begins: you travel, chat and get by on your own.',
        canDo: [
          'Get by in most situations while travelling.',
          'Talk about plans, dreams and experiences.',
        ],
      },
      {
        code: 'B2',
        name: 'Upper intermediate',
        summary: 'The Lower level: you discuss with ease and make your case.',
        canDo: [
          'Talk comfortably with native speakers.',
          'Present and defend your opinion.',
        ],
      },
      {
        code: 'C1',
        name: 'Advanced',
        summary: 'Language becomes a tool: you study, work and express yourself precisely.',
        canDo: [
          'Express yourself fluently, without hunting for words.',
          'Understand demanding texts.',
        ],
      },
      {
        code: 'C2',
        name: 'Proficient',
        summary: 'The Proficiency level: the language is yours now.',
        canDo: [
          'Understand almost everything, written and spoken.',
          'Express yourself precisely — and with humour.',
        ],
      },
    ],
  },
  method: {
    eyebrow: 'Our method',
    title: 'Understand. Speak. Play.',
    lead: 'No magic trick — just a method that works: understanding, conversation and plenty of encouragement. The rest is time (and a little play).',
    pillars: [
      {
        number: '01',
        title: 'Understand first',
        text: 'First we understand, then we memorise. If something doesn’t “sit”, we say it differently — with an example, a game, a joke.',
      },
      {
        number: '02',
        title: 'Talk a lot',
        text: 'Nobody learns a language in silence. We speak, ask, role-play — and sometimes sing.',
      },
      {
        number: '03',
        title: 'Confidence first',
        text: 'The goal isn’t a perfect test — it’s speaking without fear. When confidence comes, the certificates follow.',
      },
    ],
    stepsTitle: 'How we start',
    stepsLead: 'Three simple steps — and you’re off. No paperwork, no stress.',
    steps: [
      {
        title: 'You call',
        text: 'Call us on 210 981 0888, Monday to Friday, 15:30–21:00.',
      },
      {
        title: 'We talk',
        text: 'Together we find the right level and class — with a relaxed chat, not an exam.',
      },
      {
        title: 'We begin',
        text: 'We book a place in the class and you start. We take care of the rest.',
      },
    ],
    quote: '“To inspire every student to love the language they’re learning.” That’s been our goal from day one.',
    cta: {
      title: 'Questions about how we teach?',
      primary: 'Contact us',
      secondary: 'See the programmes',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Come and meet us.',
    lead: 'In person, by phone or with a message. Our door is open every afternoon, Monday to Friday.',
    infoTitle: 'Contact details',
    addressTitle: 'Address',
    phoneTitle: 'Phone',
    hoursTitle: 'Opening hours',
    hoursWeek: 'Monday – Friday: 15:30 – 21:00',
    hoursWeekend: 'Saturday & Sunday: closed',
    directionsCta: 'Get directions',
    mapTitle: 'The school on the map',
    mapConsent: 'The Google map loads only if you choose it.',
    mapLoad: 'Load map',
    mapNote: 'Pliadon 48, Palaio Faliro — near the sea!',
    mapPrivacy: 'If you load the map, Google will see that you visited this page. Without your consent, nothing loads.',
    form: {
      title: 'Contact form',
      intro: 'Write us a few words and we’ll reply during opening hours. In a hurry? The phone is faster: 210 981 0888.',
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
      successBody: 'Thank you! We will reply as soon as possible during opening hours.',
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
    title: 'You ask? We answer!',
    lead: 'What families in Palaio Faliro ask us most. Your question missing? Call us: 210 981 0888.',
    items: [
      {
        q: 'Which languages can I enrol in?',
        a: 'English and French, for children from age 4, teenagers and adults — from Baby Language to Proficiency.',
      },
      {
        q: 'How is the right level chosen?',
        a: 'With a relaxed chat — not an exam. We find where you are and start from there.',
      },
      {
        q: 'How can I find out about fees?',
        a: 'For fees and available places, call us on 210 981 0888 — accurately and without surprises.',
      },
      {
        q: 'Is there preparation for certificates?',
        a: 'Yes — Michigan ECCE (Lower) and ECPE (Proficiency). In July 2026: 100% success! For French, ask us what applies this year.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal information',
    title: 'Privacy policy',
    updatedLabel: 'Last updated',
    updated: 'December 2026',
    notice: 'This policy is awaiting approval by the school. Questions about your data? Call us on 210 981 0888.',
    sections: [
      {
        heading: 'Data controller',
        paragraphs: [
          'The data controller is Akontidou School of Foreign Languages, Pliadon 48, 175 62 Palaio Faliro — head of school Elena Akontidou, tel. 210 981 0888. An email contact address will be added once the school sets one.',
        ],
      },
      {
        heading: 'What we collect',
        paragraphs: [
          'Only what you write in the form: your name, email, optionally your phone number, your subject and your message. No analytics, no tracking — only your cookie choice is stored in your browser.',
        ],
      },
      {
        heading: 'Why & for how long',
        paragraphs: [
          'Your details are used only to answer your enquiry, with your consent — which you can withdraw by calling us. We keep messages only as long as needed; the exact retention period will be set by the school.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You have the right to access, correct and delete your details, and to restrict or object to their processing. To exercise them, call us on 210 981 0888 — or complain to the Hellenic Data Protection Authority.',
        ],
      },
      {
        heading: 'Map & security',
        paragraphs: [
          'Your details are not sold or shared for advertising. If you load the Google map, Google receives your IP address, under its own privacy policy. The form is protected by an origin check, a submission limit and a spam filter.',
        ],
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal information',
    title: 'Cookie policy',
    updatedLabel: 'Last updated',
    updated: 'December 2026',
    notice: 'We use very few cookies — plainly: only the strictly necessary ones and, if you choose it, the Google map.',
    intro: 'This website doesn’t track you. No analytics, no advertising.',
    categoriesTitle: 'Categories',
    categories: [
      {
        title: 'Strictly necessary',
        text: 'Your cookie choice, stored in your browser. Without it, we’d ask you every time!',
        always: true,
      },
      {
        title: 'External content (Google Maps)',
        text: 'The map loads only if you press “Load map”. Then Google applies its own privacy policy.',
        always: false,
      },
      {
        title: 'Analytics and advertising',
        text: 'We don’t use analytics or advertising cookies. At all.',
        always: false,
      },
    ],
    manageTitle: 'Change your choice',
    manageText: 'Changed your mind? Open the settings and choose again — it’s saved straight away.',
    manageCta: 'Open cookie settings',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'This page could not be found.',
    body: 'The page you’re looking for has probably moved — but the school is where it’s always been, at Pliadon 48!',
    cta: 'Back to home',
  },
  footer: {
    tagline: 'A small, happy neighbourhood school — English and French, with play and plenty of love.',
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
    verifiedNote: 'For fees and class times, call 210 981 0888.',
  },
  cookieBanner: {
    title: 'Cookies',
    body: 'Only the strictly necessary cookies — and the Google map, only if you choose it. No tracking. Your call:',
    acceptAll: 'Accept optional',
    essentialOnly: 'Essential only',
    policy: 'Cookie policy',
    label: 'Cookie notice',
  },
};
