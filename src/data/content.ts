export type NavSectionId =
  | 'home'
  | 'about'
  | 'interests'
  | 'projects'
  | 'journey'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface InterestItem {
  index: string;
  id: string;
  title: string;
  summary: string;
  story: string;
  exploring: string[];
  topics: string[];
  image: string;
  alt: string;
}

export interface ApproachPrinciple {
  index: string;
  title: string;
  description: string;
}

export interface JourneyStage {
  index: string;
  label: string;
  title: string;
  summary: string;
  focusItems: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Hardware'
  | 'Software'
  | 'Interface'
  | 'Experiments';

export type ProjectPlateVariant = 'monolith' | 'layers' | 'matrix' | 'orbit';

export interface ProjectSlot {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  stageLabel: string;
  summary: string;
  details: string[];
  tags: string[];
  plateVariant: ProjectPlateVariant;
  repositoryNote: string;
}

export type SocialIconId =
  | 'github'
  | 'instagram'
  | 'discord'
  | 'facebook';

export interface ContactChannel {
  id: string;
  label: string;
  icon: SocialIconId;
  handlePlaceholder: string;
  note: string;
  accessibleLabel: string;
  url?: string;
  detailMessage: string;
}

export const HERO_SCULPTURE_FALLBACK =
  '/src/assets/images/hero_sculpture_fallback_1798552123615.jpg';

export const BRAND = {
  wordmark: 'VYXO',
  personName: 'Deepak',
  location: 'Nepal',
  education: 'Grade 12 Student',
  philosophyQuote: '"Scatter happiness and love all over."',
  primaryTagline: 'Curious by nature. Creative by experimentation.',
  secondaryTagline:
    'I believe technology should be more than something we use — it should make everyday life easier.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'interests', label: 'Interests' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
];

export const ALL_SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'interests',
  'projects',
  'journey',
  'contact',
];

export const HERO_CONTENT = {
  headingLineOne: 'Curious by nature.',
  headingLineTwo: 'Creative by experimentation.',
  intro:
    'A little quirky, endlessly curious, and always exploring something new.',
  supporting:
    "Hey, I'm Deepak — also known as Vyxo. Exploring software, hardware, Linux, and ideas that make everyday life easier.",
  primaryCta: 'Explore my world',
  secondaryCta: 'Discover My Projects',
  metadata: ['VYXO.', 'Deepak', 'Nepal'],
};

export const INTRO_CONTENT = {
  label: '01 / About Me',
  heading: "Hey, I'm Deepak — also known as Vyxo.",
  lead: "I'm an introverted, curious technology enthusiast who loves exploring the mysteries of how things work.",
  paragraphs: [
    'From software and hardware to Linux, web development, and creative experiments, I enjoy discovering new things and turning ideas into working projects.',
    'I love collecting technology-related things, experimenting with tools, and working with people to bring ideas to life.',
    'I especially enjoy collaborative projects, teamwork, and taking the initiative when a group needs direction.',
    "I'm still learning, exploring, and figuring out what I can create next.",
  ],
  highlights: [
    {
      index: '01',
      label: 'Identity',
      value: 'Deepak · VYXO',
      detail: 'Introverted, curious tech enthusiast in Nepal',
    },
    {
      index: '02',
      label: 'Personality',
      value: 'Quirky, silly, friendly.',
      detail: 'Introverted & quiet at first, always curious',
    },
    {
      index: '03',
      label: 'Collaboration',
      value: 'Collaborative & Team leader',
      detail: 'Bringing ideas to life with people and guiding teamwork',
    },
    {
      index: '04',
      label: 'Current Mindset',
      value: 'Still Learning',
      detail: 'Exploring and figuring out what I can create next',
    },
  ],
  alsoCuriousAbout: [
    'Technology',
    'Hardware',
    'Software',
    'Linux',
    'DIY',
    'Web development',
    'Creative experiments',
    'Collecting tech',
  ],
};

export const INTERESTS_CONTENT = {
  label: '02 / My Interests',
  heading: 'Different worlds. One curious mind.',
  subheading:
    'Select any area to explore what keeps me curious — from the physical devices on my desk to the digital experiences built on top.',
  items: [
    {
      index: '01',
      id: 'technology',
      title: 'Technology',
      summary: 'Exploring how things work.',
      story:
        "I love digging into the mysteries behind everyday technology — collecting interesting tech-related things, testing tools, and learning what's happening beneath the surface.",
      exploring: [
        'Understanding how everyday devices work',
        'Collecting and trying interesting tech tools',
        'Turning curiosity into working projects',
      ],
      topics: ['Exploration', 'Systems', 'Curiosity'],
      image: '/src/assets/images/project_smart_city_1798552883265.jpg',
      alt: 'Architectural monochrome relief city model beneath a frosted smoked-glass urban map layer on dark slate',
    },
    {
      index: '02',
      id: 'hardware',
      title: 'Hardware',
      summary: 'Computers, components, and devices.',
      story:
        'From my everyday ThinkPad T470 and CMF Phone 1 to the processors, memory, and parts inside computers, I enjoy understanding the physical side of computing.',
      exploring: [
        'Computers, components, and everyday devices',
        'How processors, memory, and storage interact',
        'Practical hardware curiosity and care',
      ],
      topics: ['ThinkPad T470', 'CMF Phone 1', 'Components'],
      image: '/src/assets/images/interest_hardware_1798552122883.jpg',
      alt: 'Macro studio photograph of matte black anodized heatsink fins beside a silicon processor die on dark slate',
    },
    {
      index: '03',
      id: 'software',
      title: 'Software',
      summary: 'Applications, systems, and development.',
      story:
        'Software turns hardware into something alive. I explore operating systems, applications, and development tools to build things that make everyday life easier.',
      exploring: [
        'Applications, operating systems, and workflows',
        'Developing useful tools and working projects',
        'Open-source ecosystems and problem solving',
      ],
      topics: ['Applications', 'Systems', 'Development'],
      image: '/src/assets/images/interest_software_1798552124625.jpg',
      alt: 'Abstract monochrome studio render of layered smoked glass planes and silver geometric rails',
    },
    {
      index: '04',
      id: 'linux',
      title: 'Linux',
      summary: 'Customizing and understanding my own environment.',
      story:
        'Running Arch Linux with Hyprland and the Noctalia shell lets me shape a calm, customized digital environment while genuinely understanding every layer of my setup.',
      exploring: [
        'Arch Linux system fundamentals',
        'Hyprland & Wayland tiling workflows',
        'Noctalia desktop shell customization',
      ],
      topics: ['Arch Linux', 'Hyprland', 'Noctalia'],
      image: '/src/assets/images/interest_customization_1798552125685.jpg',
      alt: 'Close-up studio photograph of a machined dark aluminum console corner with a knurled silver dial and blank dark keycaps',
    },
    {
      index: '05',
      id: 'diy-experimentation',
      title: 'DIY',
      summary: 'Experimenting and making things work.',
      story:
        'I learn best by trying things myself, tweaking how tools behave, making mistakes along the way, and figuring out what actually makes something work.',
      exploring: [
        'Testing small ideas independently',
        'Experimenting and tinkering with setups',
        'Learning through hands-on trial and error',
      ],
      topics: ['Experiments', 'Tinkering', 'Hands-on'],
      image: '/src/assets/images/interest_diy_1798552124518.jpg',
      alt: 'Overhead flat-lay photograph of brushed steel calipers, dark unlabelled circuit board, aluminum enclosure, and precision driver',
    },
    {
      index: '06',
      id: 'web-development',
      title: 'Web development',
      summary: 'Creating useful digital experiences.',
      story:
        'The web lets me turn ideas into something anyone can open and use. I enjoy combining layout, design, and technology to build useful digital experiences.',
      exploring: [
        'Clean, responsive digital experiences',
        'Combining design and frontend engineering',
        'Collaborating to bring web ideas to life',
      ],
      topics: ['Websites', 'UI/UX', 'Frontend'],
      image: '/src/assets/images/interest_web_development_1798552569623.jpg',
      alt: 'Minimalist studio photograph of a dark anodized aluminum frame holding frosted glass and brushed silver architectural grid blocks',
    },
  ] as InterestItem[],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Hardware',
  'Software',
  'Interface',
  'Experiments',
];

export const PROJECTS_CONTENT = {
  label: '03 / Selected Explorations',
  heading: "Things I've explored. Things I've created.",
  note: 'Phase 01 placeholder slots — structured for future project entries, documentation, and repository links without fabricating completed work.',
  slots: [
    {
      id: 'slot-hardware',
      index: '01',
      title: 'Hardware Study Slot',
      category: 'Hardware',
      stageLabel: 'Upcoming Entry',
      summary:
        'Reserved slot for documenting computer hardware teardowns, component studies, cooling experiments, and electronics learning notes.',
      details: [
        'This card is a reusable demonstration template designed for Phase 02 content integration.',
        'It supports large visual previews, structured hardware specifications, component lists, lessons learned, and external links.',
        'No completed builds or benchmarks are claimed here yet.',
      ],
      tags: ['Hardware', 'Systems', 'Documentation'],
      plateVariant: 'monolith',
      repositoryNote: 'Documentation and reference links will be added in a future phase.',
    },
    {
      id: 'slot-software',
      index: '02',
      title: 'Software & Linux Slot',
      category: 'Software',
      stageLabel: 'Upcoming Entry',
      summary:
        'Reserved slot for open-source explorations, Linux configuration notes, command-line utilities, and web development studies.',
      details: [
        'Built to present technical architecture, language choices, and concise changelogs once real projects are ready to publish.',
        'Clean typography keeps code stacks and repository notes readable without badge clutter.',
        'Placeholder only — ready to swap with real entries from the centralized data file.',
      ],
      tags: ['Linux', 'Open Source', 'Web'],
      plateVariant: 'layers',
      repositoryNote: 'Repository URL will be connected once published.',
    },
    {
      id: 'slot-interface',
      index: '03',
      title: 'Environment & UI Slot',
      category: 'Interface',
      stageLabel: 'Upcoming Entry',
      summary:
        'Reserved slot for desktop customization setups, window-manager themes, typography studies, and UI/UX interface prototypes.',
      details: [
        'Supports side-by-side imagery, color token summaries, keyboard workflow notes, and design rationale.',
        'Intentional framing allows screenshots or photographs to sit cleanly inside the plate container.',
        'Structured placeholder awaiting curated visual entries.',
      ],
      tags: ['UI/UX', 'Desktop', 'Customization'],
      plateVariant: 'matrix',
      repositoryNote: 'Design files and dotfile links will be added later.',
    },
    {
      id: 'slot-experiments',
      index: '04',
      title: 'DIY Experiment Slot',
      category: 'Experiments',
      stageLabel: 'Upcoming Entry',
      summary:
        'Reserved slot for small weekend experiments, independent prototypes, curiosity-driven tests, and unfinished ideas worth sharing.',
      details: [
        'Created to capture honest iteration — what sparked the idea, what worked, and what changed along the way.',
        'Pairs neatly with photography, diagrams, or short interactive demos when added in later phases.',
        'Demonstration record only; no achievements are fabricated.',
      ],
      tags: ['DIY', 'Prototyping', 'Exploration'],
      plateVariant: 'orbit',
      repositoryNote: 'Experiment notes will be linked as they are written.',
    },
  ] as ProjectSlot[],
};

export const PHILOSOPHY_CONTENT = {
  label: 'Personal Philosophy',
  heading: '"Scatter happiness and love all over."',
  lines: [
    'Stay curious.',
    'Explore how things work.',
    'Experiment and collaborate.',
    'Be kind, friendly, and a little silly.',
    'Build things that make life easier.',
  ],
  closing:
    'I believe technology should be more than something we use. It should be something we explore, understand, and use to make everyday life easier.',
};

export const APPROACH_CONTENT = {
  label: '04 / My Approach',
  heading: 'How I approach technology.',
  intro:
    'These are not professional credentials or finished rules — just the honest way I like to learn, tinker, and figure things out.',
  principles: [
    {
      index: '01',
      title: 'Explore before assuming.',
      description:
        'Look around, test options, and stay open before deciding how something ought to work.',
    },
    {
      index: '02',
      title: 'Understand before modifying.',
      description:
        'Take a moment to learn how the pieces connect before changing a setting, layout, or line of code.',
    },
    {
      index: '03',
      title: 'Experiment instead of only observing.',
      description:
        'Real understanding clicks faster when you try things yourself rather than only watching from the outside.',
    },
    {
      index: '04',
      title: 'Learn from mistakes.',
      description:
        'Breaking a setup or hitting an error is part of the process — it usually teaches more than getting it right on the first try.',
    },
    {
      index: '05',
      title: 'Build things that are useful.',
      description:
        'Even small experiments feel better when they solve a real friction or make an everyday task simpler.',
    },
    {
      index: '06',
      title: 'Keep discovering new possibilities.',
      description:
        'There is always another tool, idea, or perspective worth exploring when curiosity leads the way.',
    },
  ] as ApproachPrinciple[],
};

export const JOURNEY_CONTENT = {
  label: '05 / My Goal & Journey',
  heading: 'Building things that are genuinely useful.',
  intro:
    "To create things that make people's lives easier in different ways, using technology and the power of the internet. To keep learning, collaborating, experimenting, and building things that are genuinely useful.",
  stages: [
    {
      index: '01',
      label: 'Current Stage',
      title: 'Introverted, curious, always learning',
      summary:
        'A little weird, a little silly, quiet at first, and curious always — balancing Grade 12 in Nepal while exploring how software and hardware fit together.',
      focusItems: ['Grade 12 student', 'Based in Nepal', 'Quiet at first'],
    },
    {
      index: '02',
      label: 'Everyday Environment',
      title: 'ThinkPad T470 meets Arch Linux',
      summary:
        'Spending time customizing Hyprland and Noctalia on Arch Linux, experimenting with web development tools, and figuring out what works best day to day.',
      focusItems: ['Arch Linux', 'Hyprland', 'Noctalia', 'ThinkPad T470'],
    },
    {
      index: '03',
      label: 'Future Direction',
      title: 'Useful tools through technology & the web',
      summary:
        "Working toward turning ideas into genuinely useful projects that make people's lives easier — through teamwork, initiative, and steady experimentation.",
      focusItems: ['Collaboration', 'Teamwork', 'Useful digital products'],
    },
  ] as JourneyStage[],
  goalsLabel: 'My Goal',
  goalsNote:
    'Keep learning, collaborating, experimenting, and building things that are genuinely useful.',
  goals: [
    {
      index: '01',
      title: "Make people's lives easier",
      description: 'Use technology and the power of the internet to solve everyday friction in practical ways.',
    },
    {
      index: '02',
      title: 'Collaborate and bring ideas to life',
      description: 'Work well with people in teams and take the initiative when a group needs direction.',
    },
    {
      index: '03',
      title: 'Turn curiosity into working projects',
      description: 'Move beyond just reading by experimenting, testing tools, and building real things.',
    },
    {
      index: '04',
      title: 'Explore software and hardware in depth',
      description: 'Keep digging into how computers, devices, Linux, and web apps actually work together.',
    },
    {
      index: '05',
      title: 'Keep experimenting with creative ideas',
      description: 'Stay open to new tools, quirky concepts, and better ways to customize my workflow.',
    },
    {
      index: '06',
      title: 'Stay curious always',
      description: 'Enjoy the process of learning and figuring out what to create next.',
    },
  ],
};

export const CONTACT_CONTENT = {
  label: '06 / Contact',
  heading: 'Have an idea, a project, or something interesting to discuss?',
  subheading: "Let's connect and create something useful.",
  disclaimer:
    'Social profiles link directly below. The contact form validates locally, and message delivery is not yet connected to a backend service.',
  formTitle: 'Send a message',
  formUnconfiguredNote:
    'Form delivery is not connected yet — no backend email or form service is configured, so messages are validated locally and not sent.',
  channels: [
    {
      id: 'github',
      label: 'GitHub',
      icon: 'github',
      handlePlaceholder: 'Deepak-k-xettri',
      note: 'Repositories & code',
      accessibleLabel: 'Visit Deepak on GitHub (opens in a new tab)',
      url: 'https://github.com/Deepak-k-xettri',
      detailMessage: 'GitHub profile for Deepak (VYXO).',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      icon: 'instagram',
      handlePlaceholder: '@deepak_k_chettri',
      note: 'Moments & updates',
      accessibleLabel: 'Visit Deepak on Instagram (opens in a new tab)',
      url: 'https://www.instagram.com/deepak_k_chettri/',
      detailMessage: 'Instagram profile for Deepak.',
    },
    {
      id: 'discord',
      label: 'Discord',
      icon: 'discord',
      handlePlaceholder: 'Discord Profile',
      note: 'Direct chats & communities',
      accessibleLabel: 'Open Deepak Discord profile (opens in a new tab)',
      url: 'https://discord.com/users/714651717651791943',
      detailMessage: 'Discord user profile for Deepak.',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      icon: 'facebook',
      handlePlaceholder: 'Facebook Profile',
      note: 'Connect & say hi',
      accessibleLabel: 'Visit Deepak on Facebook (opens in a new tab)',
      url: 'https://www.facebook.com/karki.dipak.108082/',
      detailMessage: 'Facebook profile for Deepak.',
    },
  ] as ContactChannel[],
};
