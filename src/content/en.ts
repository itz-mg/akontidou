/**
 * English copy. Same structure as the Greek dictionary.
 *
 * Body text is Lorem ipsum placeholder copy, to be replaced with final content.
 * Contact details, names and the English class ladder (class names, levels and
 * ages) are real and must not be replaced.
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
    addressValue: 'Pliadon 58, 175 62 Palaio Faliro',
    call: 'Call us',
    directions: 'Get directions',
    contactLink: 'Contact',
    reviewsLabel: 'Google rating',
    reviewsValue: '4.9 / 5',
    reviewsNote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    verifiedNote: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    languagesValue: 'English · French',
    readMore: 'Read more',
    pageNavLabel: 'Section navigation',
    breadcrumbHome: 'Home',
  },
  meta: {
    home: {
      title: 'Akontidou School of Foreign Languages — English & French, Palaio Faliro',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
    story: {
      title: 'Our story — Akontidou School of Foreign Languages',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
    },
    english: {
      title: 'English courses in Palaio Faliro — Akontidou School',
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
    },
    french: {
      title: 'French courses in Palaio Faliro — Akontidou School',
      description: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
    },
    method: {
      title: 'Our method — Akontidou School of Foreign Languages',
      description: 'Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
    },
    contact: {
      title: 'Contact — Pliadon 58, Palaio Faliro',
      description: 'Donec ullamcorper nulla non metus auctor fringilla.',
    },
    faq: {
      title: 'Frequently asked questions — Akontidou School',
      description: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
    },
    privacy: {
      title: 'Privacy policy — Akontidou School',
      description: 'Aenean lacinia bibendum nulla sed consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    cookies: {
      title: 'Cookie policy — Akontidou School',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
  },
  hero: {
    eyebrow: 'Palaio Faliro · English & French',
    title: 'Every language,',
    titleAccent: 'a world of its own.',
    lead: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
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
        note: 'Pliadon 58',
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
        value: 'Pliadon 58',
        label: 'Palaio Faliro',
        note: '175 62, Athens',
      },
      {
        value: '15:30 – 21:00',
        label: 'Monday – Friday',
        note: 'Saturday & Sunday closed',
      },
    ],
    note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  },
  home: {
    intro: {
      eyebrow: 'The school',
      title: 'Real learning. Languages with perspective.',
      paragraphs: [
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
        'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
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
          text: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.',
        },
        {
          number: '02',
          title: 'Communication',
          text: 'Cras mattis consectetur purus sit amet fermentum.',
        },
        {
          number: '03',
          title: 'Consistency',
          text: 'Donec ullamcorper nulla non metus auctor fringilla.',
        },
        {
          number: '04',
          title: 'Confidence',
          text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero. Aenean lacinia bibendum nulla sed consectetur.',
        },
      ],
    },
    gallery: {
      eyebrow: 'The school in images',
      title: 'Rooms, books, everyday life.',
      note: 'Aenean lacinia bibendum nulla sed consectetur.',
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
      lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      cta: 'See the programme',
      note: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
    values: {
      eyebrow: 'Our approach',
      title: 'Five principles that keep teaching steady.',
      link: 'How we teach',
    },
    testimonials: {
      eyebrow: 'Reviews',
      title: 'What people say after their years here.',
      note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      source: 'Google review',
      items: [
        {
          quote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
          year: '2025',
        },
        {
          quote: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
          year: '2026',
        },
        {
          quote: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
          year: '2023',
        },
      ],
    },
    cta: {
      title: 'The next step starts here.',
      body: 'Cras mattis consectetur purus sit amet fermentum.',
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
      tagline: 'Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      index: '01',
      summary: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      points: [
        'Aenean lacinia bibendum nulla sed consectetur.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      ],
      accent: 'blue',
    },
    french: {
      key: 'french',
      kicker: 'French',
      title: 'French',
      levels: 'Levels A1 – C2',
      display: 'Français.',
      tagline: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
      index: '02',
      summary: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
      points: [
        'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
        'Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
        'Donec ullamcorper nulla non metus auctor fringilla.',
        'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      ],
      accent: 'burgundy',
    },
  },
  story: {
    eyebrow: 'Our story',
    title: 'A neighbourhood school, sustained over time.',
    lead: 'Aenean lacinia bibendum nulla sed consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    sections: [
      {
        title: 'Decades in the same neighbourhood',
        paragraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        ],
      },
      {
        title: 'Our philosophy',
        paragraphs: [
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
        ],
      },
      {
        title: 'The space',
        paragraphs: [
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
          'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.',
        ],
      },
      {
        title: 'The people',
        paragraphs: [
          'Cras mattis consectetur purus sit amet fermentum.',
          'Donec ullamcorper nulla non metus auctor fringilla.',
        ],
      },
    ],
    owner: {
      label: 'Head of school',
      name: 'Elena Akontidou',
      text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero. Aenean lacinia bibendum nulla sed consectetur.',
    },
    cta: {
      title: 'We would be glad to meet you.',
      body: 'Aenean lacinia bibendum nulla sed consectetur.',
      primary: 'Contact us',
      secondary: 'Our programmes',
    },
  },
  english: {
    eyebrow: 'English programme',
    title: 'English, made clear, step by step.',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    intro: [
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      {
        title: 'Listening',
        text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      },
      {
        title: 'Speaking',
        text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
      },
      {
        title: 'Reading',
        text: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
      },
      {
        title: 'Writing',
        text: 'Cras mattis consectetur purus sit amet fermentum.',
      },
      {
        title: 'Grammar',
        text: 'Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        title: 'Vocabulary',
        text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        title: 'Communication',
        text: 'Aenean lacinia bibendum nulla sed consectetur.',
      },
    ],
    levelsTitle: 'Language levels',
    levelsLead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    classes: {
      eyebrow: 'Classes',
      title: 'From Baby Language to Proficiency.',
      lead: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      groups: [
        {
          title: 'Pre-school',
          note: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
          items: [
            {
              name: 'Baby Language',
              level: 'Pre-A1',
              age: '4 – 5 years',
              text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
            },
            {
              name: 'Pre-Junior',
              level: 'Pre-A1',
              age: '5 – 6 years',
              text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
            },
          ],
        },
        {
          title: 'Primary school',
          note: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
          items: [
            {
              name: 'A Junior',
              level: 'A1',
              age: '6 – 7 years',
              text: 'Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
            },
            {
              name: 'B Junior',
              level: 'A1',
              age: '7 – 8 years',
              text: 'Donec ullamcorper nulla non metus auctor fringilla.',
            },
            {
              name: 'C Junior',
              level: 'A1',
              age: '8 – 9 years',
              text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
            },
            {
              name: 'A Senior',
              level: 'A2',
              age: '9 – 10 years',
              text: 'Aenean lacinia bibendum nulla sed consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            },
            {
              name: 'B Senior',
              level: 'A2',
              age: '10 – 11 years',
              text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            },
            {
              name: 'C Senior',
              level: 'A2',
              age: '11 – 12 years',
              text: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
            },
            {
              name: 'D Senior',
              level: 'B1',
              age: '12 – 13 years',
              text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
            },
          ],
        },
        {
          title: 'Secondary school',
          note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
          items: [
            {
              name: 'Pre-Lower',
              level: 'B1',
              age: '12 – 14 years',
              text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
            },
            {
              name: 'Lower',
              level: 'B2',
              age: '13 – 15 years',
              text: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.',
            },
            {
              name: 'Proficiency',
              level: 'C1 – C2',
              age: '15 and over',
              text: 'Cras mattis consectetur purus sit amet fermentum.',
            },
          ],
        },
      ],
      note: 'Donec ullamcorper nulla non metus auctor fringilla.',
    },
    examsTitle: 'Certificates',
    exams: [
      'Maecenas faucibus mollis interdum, nulla vitae elit libero. Aenean lacinia bibendum nulla sed consectetur.',
      'Aenean lacinia bibendum nulla sed consectetur.',
    ],
    audiencesTitle: 'Who it is for',
    audiences: [
      {
        title: 'Children',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        title: 'Teenagers',
        text: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      },
      {
        title: 'Adults',
        text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      },
    ],
    note: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    cta: {
      title: 'Ask us about the English classes.',
      primary: 'Contact us',
      secondary: 'See French',
    },
  },
  french: {
    eyebrow: 'French programme',
    title: 'French as a language of communication and culture.',
    lead: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
    intro: [
      'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
      'Cras mattis consectetur purus sit amet fermentum.',
    ],
    skillsTitle: 'What the course covers',
    skills: [
      {
        title: 'Communication',
        text: 'Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        title: 'Vocabulary',
        text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        title: 'Grammar',
        text: 'Aenean lacinia bibendum nulla sed consectetur.',
      },
      {
        title: 'Reading',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      {
        title: 'Listening',
        text: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      {
        title: 'French culture',
        text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      },
      {
        title: 'Examinations',
        text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
      },
    ],
    levelsTitle: 'Language levels',
    levelsLead: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
    examsTitle: 'Certificates',
    exams: [
      'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
      'Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
    ],
    audiencesTitle: 'Who it is for',
    audiences: [
      {
        title: 'Children',
        text: 'Donec ullamcorper nulla non metus auctor fringilla.',
      },
      {
        title: 'Teenagers',
        text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        title: 'Adults',
        text: 'Aenean lacinia bibendum nulla sed consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
    ],
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    cta: {
      title: 'Ask us about the French classes.',
      primary: 'Contact us',
      secondary: 'See English',
    },
  },
  levels: {
    title: 'The six CEFR levels',
    note: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    labels: {
      canDo: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    },
    items: [
      {
        code: 'A1',
        name: 'Beginner',
        summary: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
        canDo: [
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
          'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.',
          'Cras mattis consectetur purus sit amet fermentum.',
        ],
      },
      {
        code: 'A2',
        name: 'Elementary',
        summary: 'Donec ullamcorper nulla non metus auctor fringilla.',
        canDo: [
          'Maecenas faucibus mollis interdum, nulla vitae elit libero. Aenean lacinia bibendum nulla sed consectetur.',
          'Aenean lacinia bibendum nulla sed consectetur.',
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        ],
      },
      {
        code: 'B1',
        name: 'Intermediate',
        summary: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
        canDo: [
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
        ],
      },
      {
        code: 'B2',
        name: 'Upper intermediate',
        summary: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
        canDo: [
          'Cras mattis consectetur purus sit amet fermentum.',
          'Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, nulla vitae elit libero.',
          'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
        ],
      },
      {
        code: 'C1',
        name: 'Advanced',
        summary: 'Aenean lacinia bibendum nulla sed consectetur.',
        canDo: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
        ],
      },
      {
        code: 'C2',
        name: 'Proficient',
        summary: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
        canDo: [
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
          'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
          'Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
        ],
      },
    ],
  },
  method: {
    eyebrow: 'Our method',
    title: 'Learning built on understanding.',
    lead: 'Donec ullamcorper nulla non metus auctor fringilla.',
    pillars: [
      {
        number: '01',
        title: 'Genuine understanding',
        text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        number: '02',
        title: 'Active participation',
        text: 'Aenean lacinia bibendum nulla sed consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        number: '03',
        title: 'Steady progress',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        number: '04',
        title: 'Personal guidance',
        text: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      {
        number: '05',
        title: 'Confidence in communication',
        text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      },
    ],
    stepsTitle: 'How we start',
    stepsLead: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    steps: [
      {
        title: 'You call',
        text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
      },
      {
        title: 'We talk',
        text: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.',
      },
      {
        title: 'We begin',
        text: 'Cras mattis consectetur purus sit amet fermentum.',
      },
    ],
    quote: 'Donec ullamcorper nulla non metus auctor fringilla.',
    cta: {
      title: 'Questions about how we teach?',
      primary: 'Contact us',
      secondary: 'See the programmes',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Come and meet us.',
    lead: 'Maecenas faucibus mollis interdum, nulla vitae elit libero. Aenean lacinia bibendum nulla sed consectetur.',
    infoTitle: 'Contact details',
    addressTitle: 'Address',
    phoneTitle: 'Phone',
    hoursTitle: 'Opening hours',
    hoursWeek: 'Monday – Friday: 15:30 – 21:00',
    hoursWeekend: 'Saturday & Sunday: closed',
    directionsCta: 'Get directions',
    mapTitle: 'The school on the map',
    mapConsent: 'Aenean lacinia bibendum nulla sed consectetur.',
    mapLoad: 'Load map',
    mapNote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    mapPrivacy: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    form: {
      title: 'Contact form',
      intro: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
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
      notice: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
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
    lead: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
    items: [
      {
        q: 'Which languages can I enrol in?',
        a: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
      },
      {
        q: 'How is the right level chosen?',
        a: 'Cras mattis consectetur purus sit amet fermentum.',
      },
      {
        q: 'When do lessons take place?',
        a: 'Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        q: 'How can I find out about fees?',
        a: 'Maecenas faucibus mollis interdum, nulla vitae elit libero.',
      },
      {
        q: 'Is there preparation for certificates?',
        a: 'Aenean lacinia bibendum nulla sed consectetur.',
      },
      {
        q: 'How can I get in touch?',
        a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal information',
    title: 'Privacy policy',
    updatedLabel: 'Last updated',
    updated: 'November 2026',
    notice: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    sections: [
      {
        heading: 'Data controller',
        paragraphs: [
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
        ],
      },
      {
        heading: 'What data we collect',
        paragraphs: [
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
          'Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
        ],
      },
      {
        heading: 'Purpose and legal basis',
        paragraphs: [
          'Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.',
          'Donec ullamcorper nulla non metus auctor fringilla.',
        ],
      },
      {
        heading: 'Retention',
        paragraphs: ['Maecenas faucibus mollis interdum, nulla vitae elit libero.'],
      },
      {
        heading: 'Recipients',
        paragraphs: [
          'Aenean lacinia bibendum nulla sed consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
        ],
      },
      {
        heading: 'Security',
        paragraphs: ['Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.'],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.'],
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal information',
    title: 'Cookie policy',
    updatedLabel: 'Last updated',
    updated: 'November 2026',
    notice: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum.',
    intro: 'Cras mattis consectetur purus sit amet fermentum.',
    categoriesTitle: 'Categories',
    categories: [
      {
        title: 'Strictly necessary',
        text: 'Donec ullamcorper nulla non metus auctor fringilla.',
        always: true,
      },
      {
        title: 'External content (Google Maps)',
        text: 'Maecenas faucibus mollis interdum, nulla vitae elit libero. Aenean lacinia bibendum nulla sed consectetur.',
        always: false,
      },
      {
        title: 'Analytics and advertising',
        text: 'Aenean lacinia bibendum nulla sed consectetur.',
        always: false,
      },
    ],
    manageTitle: 'Change your choice',
    manageText: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    manageCta: 'Open cookie settings',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'This page could not be found.',
    body: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    cta: 'Back to home',
  },
  footer: {
    tagline: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    navTitle: 'Navigation',
    programmesTitle: 'Programmes',
    contactTitle: 'Contact',
    legalTitle: 'Legal',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    cookieSettings: 'Cookie settings',
    hours: 'Monday – Friday, 15:30 – 21:00',
    hoursClosed: 'Saturday & Sunday closed',
    ownerLabel: 'Head of school',
    location: 'Palaio Faliro, Athens',
    rights: 'All rights reserved.',
    verifiedNote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  },
  cookieBanner: {
    title: 'Cookies',
    body: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
    acceptAll: 'Accept optional',
    essentialOnly: 'Essential only',
    policy: 'Cookie policy',
    label: 'Cookie notice',
  },
};
