import type { ProjectPlateVariant } from './content';

export type HardwareTopicId =
  | 'computer-hardware'
  | 'cpus'
  | 'gpus'
  | 'memory-storage'
  | 'motherboards'
  | 'customization'
  | 'diy-experiments';

export interface HardwareTopic {
  id: HardwareTopicId;
  index: string;
  label: string;
  shortTitle: string;
  summary: string;
  focusAreas: string[];
  curiosityPrompt: string;
  placeholderNote: string;
  diagramNode: 'board' | 'cpu' | 'gpu' | 'memory' | 'bus' | 'chassis' | 'bench';
}

export type SoftwareTopicId =
  | 'linux-oss'
  | 'arch-linux'
  | 'hyprland-wayland'
  | 'desktop-customization'
  | 'software-dev'
  | 'web-dev'
  | 'ui-ux'
  | 'tools-apps'
  | 'workflow';

export interface SoftwareTopic {
  id: SoftwareTopicId;
  index: string;
  label: string;
  shortCmd: string;
  summary: string;
  focusAreas: string[];
  notes: string;
  previewMode: 'stack' | 'tiling' | 'shell' | 'interface' | 'workflow';
}

export type ShowcaseCategory =
  | 'All'
  | 'Software'
  | 'Web'
  | 'Hardware'
  | 'Experiments'
  | 'Linux Setup';

export interface ProjectGalleryItem {
  src: string;
  alt: string;
}

export interface ShowcaseProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ShowcaseCategory, 'All' | 'Linux Setup'>;
  stageLabel: string;
  status: string;
  role?: string;
  team?: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  imageAlt?: string;
  plateVariant?: ProjectPlateVariant;
  githubUrl?: string;
  liveUrl?: string;
  gallery?: ProjectGalleryItem[];
  linksNote: string;
}

export const HARDWARE_EXPLORER = {
  eyebrow: 'Hardware Exploration',
  title: 'My everyday setup & physical computing.',
  intro:
    'The hardware I use every day alongside a structured map of the components, architectures, and DIY ideas I enjoy exploring deeper.',
  setupTitle: 'My everyday setup',
  everydaySetup: [
    { label: 'Laptop', value: 'Lenovo ThinkPad T470' },
    { label: 'Processor', value: 'Intel Core i5-6200U' },
    { label: 'Memory', value: '16 GB RAM' },
    { label: 'Phone', value: 'CMF Phone 1 by Nothing' },
  ],
  editableNote:
    'Additional hardware notes, devices, or DIY experiments can be added inside src/data/showcase.ts as they happen.',
  topics: [
    {
      id: 'computer-hardware',
      index: '01',
      label: 'Computer Hardware',
      shortTitle: 'Systems Overview',
      summary:
        'Looking beyond the outer enclosure to see how power, compute, memory, graphics, storage, and cooling operate together as one coherent machine.',
      focusAreas: [
        'Signal paths between components',
        'Thermal and acoustic balance',
        'Power delivery and efficiency',
      ],
      curiosityPrompt:
        'How does a calm, balanced desktop system coordinate millions of electrical signals per second without feeling complicated?',
      placeholderNote: 'Notes slot ready for future system studies and diagrams.',
      diagramNode: 'board',
    },
    {
      id: 'cpus',
      index: '02',
      label: 'CPUs & Processors',
      shortTitle: 'CPU Architecture',
      summary:
        'Exploring how processors decode instructions, schedule threads across cores, use cache hierarchies, and manage frequency under thermal limits.',
      focusAreas: [
        'Cores, threads, and scheduling',
        'Cache tiers and latency',
        'Instruction execution basics',
      ],
      curiosityPrompt:
        'Why does keeping small pieces of data close to the CPU core change everyday responsiveness so noticeably?',
      placeholderNote: 'Editable entry for future processor architecture notes.',
      diagramNode: 'cpu',
    },
    {
      id: 'gpus',
      index: '03',
      label: 'GPUs & Graphics',
      shortTitle: 'Graphics Pipeline',
      summary:
        'Understanding how parallel graphics hardware renders interfaces, smooth compositors, shaders, and 3D geometry efficiently.',
      focusAreas: [
        'Parallel workloads vs. serial tasks',
        'Wayland & compositor acceleration',
        'Shader and frame-timing fundamentals',
      ],
      curiosityPrompt:
        'How do hundreds of tiny compute units turn math into crisp reflections and effortless motion on screen?',
      placeholderNote: 'Reserved for future graphics and rendering experiments.',
      diagramNode: 'gpu',
    },
    {
      id: 'memory-storage',
      index: '04',
      label: 'Memory & Storage',
      shortTitle: 'RAM & NVMe',
      summary:
        'Studying the handoff between volatile high-speed memory and persistent storage — from bandwidth and latency to file-system structure.',
      focusAreas: [
        'RAM bandwidth and timing basics',
        'SSD / NVMe persistence concepts',
        'Caching and virtual memory',
      ],
      curiosityPrompt:
        'What actually happens between opening a file from storage and seeing it respond immediately in memory?',
      placeholderNote: 'Editable slot for future storage or memory comparisons.',
      diagramNode: 'memory',
    },
    {
      id: 'motherboards',
      index: '05',
      label: 'Motherboards & Components',
      shortTitle: 'Interconnects',
      summary:
        'Mapping how sockets, chipsets, PCIe lanes, power phases, and I/O ports bind every separate part into a working platform.',
      focusAreas: [
        'PCIe lane distribution',
        'VRM power regulation basics',
        'Firmware, UEFI & boot handoff',
      ],
      curiosityPrompt:
        'How does a motherboard negotiate timing, power, and identity across components from completely different makers?',
      placeholderNote: 'Reserved for future board-layout and firmware notes.',
      diagramNode: 'bus',
    },
    {
      id: 'customization',
      index: '06',
      label: 'Hardware Customization',
      shortTitle: 'Physical Setup',
      summary:
        'Thinking about how physical desk ergonomics, airflow layout, input devices, and calm enclosure design shape how technology feels to use.',
      focusAreas: [
        'Airflow and noise reduction ideas',
        'Clean cable routing and layout',
        'Tactile input and desk minimalism',
      ],
      curiosityPrompt:
        'What small physical adjustments make a workspace quieter, clearer, and more enjoyable to sit at every day?',
      placeholderNote: 'Placeholder for future setup tweaks and photographs.',
      diagramNode: 'chassis',
    },
    {
      id: 'diy-experiments',
      index: '07',
      label: 'DIY Hardware Experiments',
      shortTitle: 'Hands-on Bench',
      summary:
        'Leaving space for practical troubleshooting, electronics curiosity, small prototypes, and honest trial-and-error learning.',
      focusAreas: [
        'Safe component inspection & learning',
        'Basic circuits and prototyping curiosity',
        'Documenting what works and what breaks',
      ],
      curiosityPrompt:
        'What can be learned from carefully testing a simple hardware idea instead of only reading about it?',
      placeholderNote: 'Future DIY hardware tests will be documented here once started.',
      diagramNode: 'bench',
    },
  ] as HardwareTopic[],
};

export const SOFTWARE_EXPLORER = {
  eyebrow: 'Software Exploration',
  title: 'My digital environment & tools.',
  intro:
    'The Arch Linux + Hyprland + Wayland + Noctalia environment I customize every day, alongside the tools and web applications I build with.',
  environmentTitle: 'My digital environment',
  digitalEnvironment: [
    { label: 'Operating system', value: 'Arch Linux' },
    { label: 'Desktop environment', value: 'Hyprland' },
    { label: 'Display server', value: 'Wayland' },
    { label: 'Desktop shell', value: 'Noctalia' },
    { label: 'Customization', value: 'Personal desktop customization' },
    { label: 'Workflow', value: 'Custom Linux workflow' },
  ],
  toolsTitle: 'Tools',
  tools: [
    'VS Code',
    'GitHub',
    'CMake',
    'Web applications',
    'Web development tools',
  ],
  topics: [
    {
      id: 'linux-oss',
      index: '01',
      label: 'Linux & Open Source',
      shortCmd: 'explore linux',
      summary:
        'Appreciating transparent systems where configuration files, documentation, and source code are open to read, understand, and reshape.',
      focusAreas: [
        'Unix-like file system clarity',
        'Community-maintained tools',
        'Learning by reading configs and docs',
      ],
      notes:
        'Open source feels inviting because nothing has to remain a black box if you are curious enough to look inside.',
      previewMode: 'stack',
    },
    {
      id: 'arch-linux',
      index: '02',
      label: 'Arch Linux',
      shortCmd: 'explore arch',
      summary:
        'Exploring a minimal, do-it-yourself Linux distribution that encourages understanding the packages, services, and choices behind a system.',
      focusAreas: [
        'Intentional minimal setup',
        'Package management & maintenance',
        'Learning through the Arch Wiki',
      ],
      notes:
        'Starting minimal turns everyday desktop setup into a practical way to learn how a modern Linux system actually fits together.',
      previewMode: 'shell',
    },
    {
      id: 'hyprland-wayland',
      index: '03',
      label: 'Hyprland & Wayland',
      shortCmd: 'explore hyprland',
      summary:
        'Experimenting with dynamic tiling window management on Wayland — focusing on keyboard-driven flow, crisp geometry, and smooth motion.',
      focusAreas: [
        'Wayland compositor fundamentals',
        'Dynamic tiling & workspace rhythm',
        'Keybinds, gaps, and restraint',
      ],
      notes:
        'Pairing Hyprland with clean visual tools like Noctalia turns window management into a quiet, fast canvas.',
      previewMode: 'tiling',
    },
    {
      id: 'desktop-customization',
      index: '04',
      label: 'Desktop Customization',
      shortCmd: 'explore dotfiles',
      summary:
        'Tuning colors, typography, bars, launchers, and spacing so the desktop feels cohesive, minimal, and free from unnecessary noise.',
      focusAreas: [
        'Monochrome palette restraint',
        'Consistent typography & icons',
        'Modular config organization',
      ],
      notes:
        'Customization works best when every visual choice also makes everyday navigation clearer.',
      previewMode: 'tiling',
    },
    {
      id: 'software-dev',
      index: '05',
      label: 'Software Development',
      shortCmd: 'explore code',
      summary:
        'Developing stronger programming fundamentals, understanding structure, breaking problems into small pieces, and writing clearer code.',
      focusAreas: [
        'Core programming logic',
        'Readable module separation',
        'Debugging through curiosity',
      ],
      notes:
        'Focusing on foundations steadily — preferring clear thinking over chasing every new framework at once.',
      previewMode: 'shell',
    },
    {
      id: 'web-dev',
      index: '06',
      label: 'Web Development',
      shortCmd: 'explore web',
      summary:
        'Building expressive, responsive websites where editorial layout, typography, accessibility, and frontend engineering meet.',
      focusAreas: [
        'Semantic HTML & responsive CSS',
        'Component-driven interfaces',
        'Motion that respects performance',
      ],
      notes:
        'The web makes it easy to turn an early concept into something anyone can open and experience directly.',
      previewMode: 'interface',
    },
    {
      id: 'ui-ux',
      index: '07',
      label: 'UI/UX Exploration',
      shortCmd: 'explore uiux',
      summary:
        'Studying hierarchy, whitespace, contrast, and interaction feedback to make digital tools feel calm, clear, and effortless to navigate.',
      focusAreas: [
        'Visual hierarchy & rhythm',
        'Accessible contrast & focus states',
        'Micro-interactions with purpose',
      ],
      notes:
        'Good interface design removes friction quietly instead of drawing attention to itself.',
      previewMode: 'interface',
    },
    {
      id: 'tools-apps',
      index: '08',
      label: 'Tools & Applications',
      shortCmd: 'explore tools',
      summary:
        'Testing terminal utilities, editors, note tools, and lightweight applications to find dependable software that respects focus.',
      focusAreas: [
        'Lightweight everyday utilities',
        'Keyboard-first editors and shells',
        'Comparing workflows honestly',
      ],
      notes:
        'Choosing fewer, better-understood tools usually beats piling on dozens of overlapping apps.',
      previewMode: 'stack',
    },
    {
      id: 'workflow',
      index: '09',
      label: 'Personal Workflow Customization',
      shortCmd: 'explore workflow',
      summary:
        'Connecting shortcuts, window rules, scripts, and folder habits into a calm routine tailored to studying, building, and experimenting.',
      focusAreas: [
        'Predictable workspace layouts',
        'Small automation ideas',
        'Low-distraction study & build setup',
      ],
      notes:
        'An intentional workflow saves attention for the actual idea you are trying to figure out.',
      previewMode: 'workflow',
    },
  ] as SoftwareTopic[],
};

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  'All',
  'Software',
  'Web',
  'Experiments',
  'Linux Setup',
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'deltax-python-mmc',
    index: '01',
    title: 'DeltaX Python MMC',
    category: 'Software',
    stageLabel: 'Developer',
    status: 'Live & Repository Linked',
    role: 'Developer',
    shortDescription:
      'Digital memory vault for MMC Grade 12 Science (Python), Batch 2084 BS — deployed live with source code hosted on GitHub.',
    overview:
      'DeltaX Python MMC is a software project where I contribute as a developer. Its live site describes it as the permanent digital memory vault for MMC Grade 12 Science (Python), Batch 2084 BS. Explore both the source code and the deployed website below.',
    highlights: [
      'Role: Developer',
      'Live deployment hosted on Vercel',
      'Source code hosted on GitHub',
    ],
    technologies: ['TypeScript', 'PLpgSQL', 'CSS', 'HTML'],
    plateVariant: 'layers',
    githubUrl: 'https://github.com/Deepak-k-xettri/deltaxpythonmmc-v4',
    liveUrl: 'https://deltaxpythonmmc.vercel.app/',
    gallery: [],
    linksNote: 'Source code on GitHub and live website on Vercel.',
  },
  {
    id: 'nova-ai',
    index: '02',
    title: 'NOVA AI',
    category: 'Experiments',
    stageLabel: 'Developer',
    status: 'Live & Repository Linked',
    role: 'Developer',
    shortDescription:
      'Chatbot project deployed live on Vercel with source code hosted on GitHub — linked directly below without invented metrics or claims.',
    overview:
      'NOVA AI is a chatbot project where I contribute as a developer. Both the GitHub repository and the live deployment are linked directly below.',
    highlights: [
      'Role: Developer',
      'Live deployment hosted on Vercel',
      'Source code hosted on GitHub',
    ],
    technologies: ['TypeScript', 'CSS', 'PLpgSQL', 'HTML'],
    plateVariant: 'orbit',
    githubUrl: 'https://github.com/Deepak-k-xettri/chatbot-1',
    liveUrl: 'https://chatbot-1-mmc17.vercel.app/',
    gallery: [],
    linksNote: 'Source code on GitHub and live website on Vercel.',
  },
  {
    id: 'swasthyasetu',
    index: '03',
    title: 'SwasthyaSetu',
    category: 'Web',
    stageLabel: 'Developer',
    status: 'Live & Repository Linked',
    role: 'Developer',
    shortDescription:
      'Bilingual (English & Nepali) Nepal-first healthcare platform connecting patients, verified doctors, hospitals, maternal care, and emergency information.',
    overview:
      "SwasthyaSetu (स्वास्थ्य सेतु) is a Nepal-first, bilingual (English & Nepali) healthcare platform connecting patients, verified doctors, hospitals, maternal care workflows, emergency information (including Nepal's 102 ambulance hotline), and administrators.",
    highlights: [
      'Role: Developer',
      'Hospital and doctor directories with interactive Leaflet / OpenFreeMap mapping',
      'Patient workspace for appointments, private records, medicine reminders, and maternal & newborn care',
      'Doctor and admin workspaces protected by role-based access control and Supabase Row Level Security',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express',
      'Supabase',
      'Leaflet',
      'Gemini API',
    ],
    plateVariant: 'matrix',
    githubUrl: 'https://github.com/mmchackathon-del/MMC-HealthV5',
    liveUrl: 'https://mmc-health-mmc-hackathon.vercel.app/',
    gallery: [],
    linksNote: 'Source code on GitHub and live website on Vercel.',
  },
  {
    id: 'hamro-butwal',
    index: '04',
    title: 'Hamro Butwal',
    category: 'Web',
    stageLabel: 'Team MMC',
    status: 'Live & Repository Linked',
    role: 'Team Leader and Developer',
    team: 'Team MMC',
    shortDescription:
      'Civic problem-solving and municipal intelligence portal for Butwal Sub-Metropolitan City — built with Team MMC.',
    overview:
      'Hamro Butwal is a civic problem-solving web platform for Butwal Sub-Metropolitan City, Rupandehi, Nepal, built for residents, municipal officers, and city administrators to report civic issues, track complaint lifecycles, and support public transparency. Built as a React SPA backed by Supabase PostgreSQL and Row Level Security.',
    highlights: [
      'Role: Team Leader and Developer (Team MMC)',
      'Public wards, news, projects, and civic services views paired with role-based dashboards',
      'Supabase PostgreSQL schema with Row Level Security policies, RPCs, and private storage',
      'Interactive Leaflet mapping integration for municipal context',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'Leaflet',
    ],
    plateVariant: 'monolith',
    githubUrl: 'https://github.com/mmchackathon-del/MMC-GovV4',
    liveUrl: 'https://mmc-hacks.vercel.app/',
    gallery: [],
    linksNote: 'Source code on GitHub and live website on Vercel.',
  },
  {
    id: 'mmc-education',
    index: '05',
    title: 'MMC Education',
    category: 'Web',
    stageLabel: 'Developer',
    status: 'Live & Repository Linked',
    role: 'Developer',
    shortDescription:
      'Bilingual (English & Nepali) education ecosystem (titled Siksha Nepal live) unifying school management, LMS, exams, and demo fee administration.',
    overview:
      'MMC Education — titled Siksha Nepal (शिक्षा नेपाल) on its live deployment — is a bilingual (English & Nepali) digital platform unifying school management, academic administration, Learning Management System (LMS) courses, examinations, demo fee accounting, and institutional communication across 8 canonical roles powered by Supabase Auth.',
    highlights: [
      'Role: Developer',
      'Multi-role access control across 8 roles (Super Admin, Institution Admin, Principal, Teacher, Student, Parent, Accountant, Academic Staff)',
      'LMS course catalogue, structured lessons, assignment submissions, and grading',
      'Instant English and Nepali localization with examination schedules, grading, and demo fee ledger',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
    plateVariant: 'layers',
    githubUrl: 'https://github.com/mmchackathon-del/MMC-Educationv2',
    liveUrl: 'https://mmc-education.vercel.app/',
    gallery: [],
    linksNote: 'Source code on GitHub and live website on Vercel.',
  },
];

export const LINUX_SETUP_EXPLORER = {
  id: 'my-linux-setup',
  index: '06',
  eyebrow: 'Personal Configuration Showcase',
  title: 'My Linux Setup',
  subtitle: 'A customized Arch Linux desktop environment.',
  cardSummary:
    'Daily driver configuration running Arch Linux with Hyprland (Lua), Wayland, and the Noctalia shell on a Lenovo ThinkPad T470.',
  cardTags: ['Arch Linux', 'Hyprland', 'Wayland', 'Noctalia'],
  systemOverview:
    'This is my personal desktop configuration showcase rather than a website project. Everything is built around understanding how each layer of the system behaves — from Wayland window management and a Lua-based Hyprland setup to the calm monochrome graphite and silver interface I use every day.',
  hardwareSpecs: [
    { label: 'Laptop', value: 'Lenovo ThinkPad T470' },
    { label: 'CPU', value: 'Intel Core i5-6200U' },
    { label: 'RAM', value: '16 GB' },
    { label: 'GPU', value: 'Intel HD Graphics 520' },
  ],
  softwareStack: [
    { label: 'Operating system', value: 'Arch Linux' },
    { label: 'Window manager', value: 'Hyprland' },
    { label: 'Display protocol', value: 'Wayland' },
    { label: 'Desktop shell', value: 'Noctalia' },
    { label: 'Terminal', value: 'Kitty' },
    { label: 'File manager', value: 'Yazi' },
    { label: 'Application launcher', value: 'Rofi' },
    { label: 'Lock screen', value: 'GTKLock' },
  ],
  desktopCustomization: [
    'Custom Hyprland configuration using Lua',
    'Custom keybindings and window management',
    'Noctalia desktop shell',
    'Monochrome graphite and silver visual identity',
    'Frosted-glass-inspired interface',
    'Custom SDDM login theme',
  ],
  featuresAndWorkflow: [
    'Custom wallpaper carousel',
    'Curated wallpaper collection',
    'Custom power menu',
    'Shortcut dashboard',
    'Personalized desktop workflow',
  ],
  screenshotNote:
    'No actual screenshots of my Arch Linux desktop are stored in this project yet. Generic stock or generated renders are intentionally excluded so only real captures appear here.',
  screenshotSlots: [
    {
      index: '01',
      title: 'Hyprland & Noctalia Desktop',
      caption: 'Real desktop capture pending — tiling layout, bar, and monochrome theme.',
    },
    {
      index: '02',
      title: 'Wallpaper Carousel & Frosted Glass UI',
      caption: 'Real capture pending — curated wallpaper switcher and translucent layers.',
    },
    {
      index: '03',
      title: 'Custom SDDM Theme & Power Menu',
      caption: 'Real capture pending — login screen styling and quick power actions.',
    },
    {
      index: '04',
      title: 'Shortcut Dashboard & Terminal Workflow',
      caption: 'Real capture pending — Kitty, Yazi, Rofi, and GTKLock setup in action.',
    },
  ],
};
