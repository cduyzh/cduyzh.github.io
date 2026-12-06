import { LocalizedProfile, LocalizedProject, LocalizedUI } from '../../types/i18n';
import { projectCovers } from '../projectCovers';

export const enProfile: LocalizedProfile = {
  name: 'CDUYZH',
  handle: 'cduyzh',
  title: 'Creative Developer · AI Tools · Indie Software Craft',
  subtitle: 'Building products that turn ideas into intuitive everyday craft.',
  roles: ['Frontend Architecture', 'AI Applications', 'Native macOS Utilities', 'Product Design'],
  location: 'Chengdu, China',
  status: 'Based in Chengdu · Exploring New Horizons',
  bio: {
    headline: 'About Me',
    paragraphs: [
      "I'm cduyzh, a creative developer and indie maker based in Chengdu. When I'm not architecting complex interfaces, I build lightweight AI tools, native macOS utilities, and pragmatic products designed to solve everyday friction with uncompromising polish."
    ],
    keywords: ['Web Architecture', 'AI Workflows', 'Native macOS Apps', 'Interface Craft']
  }
};

export const enProjects: LocalizedProject[] = [
  {
    id: '12',
    slug: 'iscreenshot',
    category: 'mac',
    title: 'iScreenshot',
    summary: 'Capture scrolling screenshots, add annotations, and record your screen with system audio.',
    description: 'A native macOS capture tool for scrolling screenshots, screen color picking, annotations, canvas framing, and screen recording with system audio.',
    status: 'Released',
    tags: ['macOS Utility', 'Screen Capture', 'Design Tool'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['Swift', 'SwiftUI', 'macOS'],
    highlights: [
      'Native menu bar resident with instant hotkey capture, color loupe & scrolling stitch',
      'Pro framing canvas with customizable gradient backdrops, padding, radius & shadow',
      'Instant markup annotations, privacy pixel mosaics, and clipboard copy or file export'
    ],
    demoUrl: 'https://apps.cduyzh.top/iScreenshot/',
    repoUrl: 'https://github.com/cduyzh/SnapScreen',
    featured: true,
    cover: '/assets/iscreenshot-project.jpg',
    coverAlt: 'iScreenshot dark-studio artwork showing a macOS capture selection frame, pixel loupe, markup toolbar, scrolling strip, and recording waveform'
  },
  {
    id: '11',
    slug: 'mac-translator',
    category: 'mac',
    title: 'iTrans',
    summary: 'Translate selected text with Google, DeepSeek, or your local Magpie/Codex setup.',
    description: 'A native macOS menu bar translator. iTrans 1.1.0 adds direct local Magpie HTTP and Codex CLI routes that reuse existing credentials without another API key in iTrans, live model and reasoning controls, side-by-side translation, and local terminology memory.',
    status: 'Released',
    tags: ['macOS Utility', 'Translation', 'Menu Bar'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['Swift', 'SwiftUI', 'macOS'],
    highlights: [
      'Open a side-by-side translation panel with a keyboard shortcut',
      'Choose Google, your DeepSeek API key, or local Magpie/Codex credentials',
      'Discover models and supported reasoning levels, including None where available, with local terminology memory'
    ],
    demoUrl: 'https://apps.cduyzh.top/iTrans/',
    repoUrl: 'https://github.com/cduyzh/iTrans',
    featured: true,
    cover: '/assets/itrans-project.jpg',
    coverAlt: 'iTrans dark-studio artwork showing side-by-side translation glass panes, a luminous neural prism bridge, dual-engine toggle, and shortcut keycaps'
  },
  {
    id: '09',
    slug: 'cards-score',
    category: 'mobile',
    title: 'Cards Score',
    summary: 'Multiplayer scoring, settlement, and match history for cards, mahjong, and board games.',
    description: 'A WeChat mini program with multiplayer rooms, round scoring, real-time sync, automated settlement, match history, and leaderboards.',
    status: 'Released',
    tags: ['WeChat Mini-Program', 'Scorekeeper', 'Board Games'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['WeChat Mini Program', 'Cloud Base', 'TypeScript'],
    highlights: [
      'Multiplayer real-time score sync with seamless offline recovery',
      'Record each round and review every player’s running total',
      'Scoring modes and settlement rankings for cards and mahjong'
    ],
    qrCode: '/assets/cards-score-qrcode.jpg',
    featured: true,
    cover: '/assets/cards-score-project.jpg',
    coverAlt: 'Cards Score moody tabletop artwork with jade mahjong tiles, black-and-gold playing cards, and a dark-mode four-player scorekeeper phone on emerald felt'
  },
  {
    id: '14',
    slug: 'disksweep',
    category: 'mac',
    title: 'DiskSweep',
    summary: 'Find large files, exact duplicates, and app leftovers, then confirm what goes to Trash.',
    description: 'A native macOS disk and file cleanup utility. It aggregates directory sizes from real file metadata, locates large and byte-identical duplicate files, and organizes apps and leftovers. Everyday cleanup moves items to the system Trash after confirmation, where they remain recoverable.',
    status: 'Unreleased',
    tags: ['macOS Utility', 'Disk Space', 'File Cleanup'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['Swift', 'SwiftUI', 'AppKit', 'SQLite'],
    highlights: ['Disk overview and directory tree', 'Large-file and SHA-256 duplicate detection', 'Trash-first cleanup and app uninstaller'],
    demoUrl: 'https://github.com/cduyzh/DiskSweep/releases/tag/v0.3.0',
    repoUrl: 'https://github.com/cduyzh/DiskSweep',
    featured: true,
    cover: '/assets/disksweep-icon.png',
    coverAlt: 'DiskSweep application icon'
  },
  {
    id: '13',
    slug: 'mediaforge',
    category: 'mac',
    title: 'MediaForge',
    summary: 'Extract web videos, turn clips into Live Photos or GIFs, and organize them locally.',
    description: 'A native macOS media workshop that also runs from the command line. It extracts, trims, and converts videos from several platforms, creates Apple Live Photos, and files the results into a local archive.',
    status: 'Unreleased',
    tags: ['macOS Utility', 'Media Processing', 'Video Archive'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['Swift', 'SwiftUI', 'AVFoundation', 'Photos'],
    highlights: ['Video extraction from Bilibili, RED, and X', 'Live Photo and WeChat-ready GIF creation', 'Shared local processing through the desktop app and CLI'],
    demoUrl: 'https://github.com/cduyzh/MediaSaver/releases/tag/v1.10.0',
    repoUrl: 'https://github.com/cduyzh/MediaSaver',
    featured: true,
    cover: '/assets/mediaforge-live.webp',
    coverAlt: 'Actual MediaForge v1.10.0 window showing video import and Live Photo and GIF output options'
  },
  {
    id: '01',
    slug: 'hsr-archive',
    category: 'game',
    title: 'HSR Speedrun Archive',
    summary: 'Find Honkai: Star Rail endgame clears and replays by team, cost, and result.',
    description: 'Curated clearing logs across Memory of Chaos, Pure Fiction, and Apocalyptic Shadow. Filter by character eidolons, light cones, gold cost, and replay videos.',
    status: 'Released',
    tags: ['Game Analytics', 'Speedrun Database', 'Submission System', 'Star Rail'],
    year: '2026',
    role: 'Creator & Frontend Lead',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Tailwind CSS'],
    highlights: [
      'Multi-mode seasonal combat workbench with URL state sync for one-click sharing',
      'Meta telemetry dashboard tracking character usage rates and team synergies',
      'Community submission workflow with automated duplicate detection and gold-cost auditing'
    ],
    demoUrl: 'https://hsr-archive.cduyzh.top/',
    featured: true,
    cover: '/assets/hsr-archive-project.jpg',
    coverAlt: 'HSR Speedrun Archive cosmic vault artwork with golden astrolabe rings, smoked-glass hexagonal monoliths, four endgame mode emblems, and replay filmstrips'
  },
  {
    id: '02',
    slug: 'hsr-trend',
    category: 'game',
    title: 'HSR HP Trends',
    summary: 'Compare enemy HP, changes between periods, and wave details across endgame modes.',
    description: 'Interactive Honkai: Star Rail endgame charts showing enemy HP, period-over-period changes, and wave breakdowns across Memory of Chaos, Pure Fiction, Apocalyptic Shadow, and Anomaly Arbitration.',
    status: 'Released',
    tags: ['Game Analytics', 'Data Visualization', 'Trend Modeling', 'Star Rail'],
    year: '2026',
    role: 'Creator & Data Analyst',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'ECharts', 'Tailwind CSS'],
    highlights: [
      'Unified multi-mode statistical baseline displaying total HP and period growth',
      'Cache-driven client architecture computing charts on-the-fly with instant return visits',
      'Responsive mobile viewport engineering with overflow-safe tab scrolling'
    ],
    demoUrl: 'https://hsr-trend.cduyzh.top/',
    featured: true,
    cover: '/assets/hsr-trend-project.jpg',
    coverAlt: 'HSR HP Trends dark data visualization artwork with ascending mint-cyan and amber-gold trend curves, perspective grid, and multi-wave crystal bars'
  },
  {
    id: '15',
    slug: 'hsr-action-lab',
    category: 'game',
    title: 'HSR Action Lab',
    summary: 'Calculate speed breakpoints and action value, then simulate action advance, energy, and team buffs.',
    description: 'A Honkai: Star Rail battle planner for action value and speed breakpoint calculations, team and buff simulations, action advance, and energy-cycle planning. Scenarios can be saved, imported, and exported.',
    status: 'Released',
    tags: ['Honkai: Star Rail', 'Speed Calculator', 'Team Planner'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['TypeScript', 'Vue', 'Web Workers'],
    highlights: ['Calculate action value and speed thresholds', 'Simulate team action advance and buffs', 'Save and export battle plans'],
    demoUrl: 'https://hsr.cduyzh.top/',
    featured: true,
    cover: '/assets/hsr-action-lab-project.jpg',
    coverAlt: 'HSR Action Lab precision timeline artwork with a calibrated speed-breakpoint chronometer dial, four action-value tracks, coral action-advance leap arc, and SP/energy gauges'
  },
  {
    id: '10',
    slug: 'panda-svg',
    category: 'web',
    title: 'Panda Cycling Lab',
    summary: 'One panda-on-a-bicycle prompt, with SVG animations from different AI models to compare.',
    description: 'A gallery of SVG animations generated by GPT, Claude, DeepSeek, Qwen, and other models from the same panda-riding-a-bicycle prompt. Browse the resulting drawings and animation styles.',
    status: 'Released',
    tags: ['Generative AI', 'SVG Animation', 'Code Gen', 'LLM Benchmark'],
    year: '2026',
    role: 'Creator & Developer',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Generative AI'],
    highlights: [
      'Compare model outputs created from the same prompt',
      'Browse different drawings, SVG structures, and animation styles',
      'Built with native HTML, CSS, and JavaScript'
    ],
    demoUrl: 'https://panda.cduyzh.top/',
    repoUrl: 'https://github.com/cduyzh/panda-bicycle-svg-gallery',
    featured: true,
    cover: '/assets/panda-project.jpg',
    coverAlt: 'Panda Cycling Lab vector blueprint artwork showing a geometric neon-outlined panda riding a bicycle with Bezier handles and ghosted multi-model wireframe echoes'
  },
  {
    id: '03',
    slug: 'luna-note',
    category: 'mobile',
    title: 'Luna Note',
    summary: 'Privacy-first menstrual cycle tracking and mindful partner care notifications with on-device encryption.',
    description: 'A calm, ad-free health companion designed to replace bloated commercial apps with clean typography, zero cloud tracking, and gentle partner check-ins.',
    status: 'In Development',
    tags: ['Health & Wellness', 'Privacy First', 'Cycle Prediction', 'Partner Care'],
    year: '2026',
    role: 'Concept & Developer',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'IndexedDB', 'PWA'],
    highlights: [
      'Client-side hardware encryption ensuring health data never leaves the device',
      'Radial cycle visualizer rendering follicular, ovulation, and luteal phases',
      'Gentle partner synchronization delivering mindful, non-intrusive status reminders'
    ],
    featured: true,
    cover: projectCovers.lunaNote,
    coverAlt: 'Luna Note Concept Preview'
  },
  {
    id: '04',
    slug: 'chengdu-radar',
    category: 'mobile',
    title: 'Chengdu Micro-Grid Precipitation Radar',
    summary: 'Hyper-local weather visualization tracking convective cloud clusters across Chengdu municipal districts.',
    description: 'Built for Chengdu’s complex basin topography, synthesizing Doppler radar mosaic tiles and nowcasting extrapolation into a clutter-free timeline.',
    status: 'In Development',
    tags: ['Meteorology', 'Data Visualization', 'GIS', 'Local Weather'],
    year: '2026',
    role: 'Data Pipelines & Frontend',
    technologies: ['TypeScript', 'Canvas / WebGL', 'Weather APIs', 'GeoJSON'],
    highlights: [
      'District-level fine grid slices providing clear convective cloud vectors',
      'Stripped of noisy commercial widgets to focus purely on radar precipitation',
      'Lightweight GPU rendering pipeline optimized for high-resolution Doppler tiles'
    ],
    featured: true,
    cover: projectCovers.chengduWeather,
    coverAlt: 'Chengdu Rain Radar Concept'
  },
  {
    id: '05',
    slug: 'game-radar',
    category: 'game',
    title: 'Upcoming Games Release Radar',
    summary: 'Curated timeline tracking launch windows, platform milestones, and delay tracking for PC & consoles.',
    description: 'Aggregates scattered announcements across Steam, PlayStation, and Nintendo into an organized release countdown with custom hype filtering.',
    status: 'Concept Phase',
    tags: ['Gaming Radar', 'Data Aggregation', 'Release Calendar', 'Indie Games'],
    year: '2026',
    role: 'System Concept & Scraping',
    technologies: ['Next.js', 'TypeScript', 'Node.js Scraping', 'Tailwind CSS'],
    highlights: [
      'Live release date change log highlighting delays and confirmed launch windows',
      'Multi-axis filtering across platforms, game engines, and release quarters',
      'Personal anticipation shortlist with one-click iCal calendar export'
    ],
    featured: true,
    cover: projectCovers.gameRadar,
    coverAlt: 'Upcoming Game Radar Timeline'
  },
  {
    id: '06',
    slug: 'prompt-matrix',
    category: 'mobile',
    title: 'GPT Image Prompt Lab',
    summary: 'Modular prompt engineering library deconstructing styles, lighting recipes, and camera perspectives for generative imaging.',
    description: 'Eliminates lost prompts and inconsistent image generation with modular syntax blocks for art genres, lighting setups, render engines, and composition rules.',
    status: 'Research',
    tags: ['Generative AI', 'Prompt Engineering', 'Design Systems', 'Inspiration Hub'],
    year: '2025',
    role: 'Designer & Architect',
    technologies: ['React', 'TypeScript', 'LocalStorage', 'Tailwind CSS'],
    highlights: [
      'Parametric prompt synthesis supporting dynamic slot placeholders and variable tokens',
      'Taxonomic tagging across lighting, optical focal lengths, textures, and artist styles',
      'Offline JSON snapshot exports preserving battle-tested production recipes'
    ],
    featured: false,
    cover: projectCovers.promptMatrix,
    coverAlt: 'Prompt Matrix Syntax Tree'
  },
  {
    id: '07',
    slug: 'starrail-intel',
    category: 'game',
    title: 'Star Rail Enemy Weakness & Toughness Index',
    summary: 'Fast-lookup compendium of boss elemental resistances, toughness bars, and crowd control immunities.',
    description: 'A rapid reference tool designed for high-difficulty turn-based runs, clearly organizing boss vulnerability profiles and mechanical patterns.',
    status: 'Research',
    tags: ['Game Guide', 'Enemy Mechanics', 'Team Building', 'Star Rail'],
    year: '2025',
    role: 'Research & Frontend',
    technologies: ['React', 'TypeScript', 'Static Indexing', 'Fuzzy Search'],
    highlights: [
      'Structured breakdown of elemental resistances, toughness bars, and speed thresholds',
      'Rapid filtering by elemental weakness and seasonal Abyss rotations',
      'Zero-dependency static architecture delivering sub-millisecond offline fuzzy search'
    ],
    featured: false,
    cover: projectCovers.starRailIntel,
    coverAlt: 'Star Rail Boss Intelligence Preview'
  },
  {
    id: '08',
    slug: 'avatar-workflow',
    category: 'mobile',
    title: 'Character Portrait Pipeline',
    summary: 'Automated generative workflow synthesizing stylized character portraits and uniform character profile cards.',
    description: 'A pipeline connecting generative diffusion models with deterministic web layout engines to produce consistent character profile sheets.',
    status: 'Research',
    tags: ['AI Workflows', 'Character Design', 'Web Layouts', 'Visual Identity'],
    year: '2025',
    role: 'Pipeline Design & Frontend',
    technologies: ['TypeScript', 'Canvas', 'HTML-to-Image', 'SVG'],
    highlights: [
      'Standardized character sheet templates supporting high-DPI lossless export',
      'Unified palette and lighting post-processing pipeline for cast consistency',
      'Real-time web layout tuner for rapid prompt refinement and proportion balancing'
    ],
    featured: false,
    cover: projectCovers.avatarWorkflow,
    coverAlt: 'Character Portrait Pipeline Preview'
  }
];

export const enUI: LocalizedUI = {
  nav: {
    about: 'Project notes',
    projects: 'Projects',
    capabilities: 'Technical DNA',
    contact: 'Contact',
    cta: 'GitHub',
    brandAria: 'CDUYZH Home',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    switchLangAria: 'Switch to Chinese / 切换为中文',
    skipToProjects: 'Skip to projects',
    mainNavAria: 'Main navigation'
  },
  hero: {
    eyebrow: 'CDUYZH · INDIE MAKER & ENGINEER',
    titleLine1: 'Turning ideas',
    titleLine2: 'into intuitive, everyday craft.',
    description: 'Bridging code, aesthetics, and systems engineering. Building products that solve real problems with uncompromising polish.',
    exploreBtn: 'Explore My Works',
    aboutBtn: 'Get to Know Me',
    revealEyebrow: 'FROM INSPIRATION TO SCREEN',
    revealTitle: 'Software built with intention feels distinctly different.',
    revealDesc: 'From gaming telemetry to native desktop utilities, every project is shaped to solve authentic needs.',
    companionHeading: 'Lightweight tools, effortless focus.',
    companionCaption: 'Clean scorekeeping · Stay in the game',
    companionBadge: 'WeChat Mini Program',
    noteText: 'An inquisitive mind. A body of authentic work.',
    noteLine1: 'An inquisitive mind.',
    noteLine2: 'A body of authentic work.',
    scrollHint: 'Scroll to explore',
    bottomLocation: 'CHENGDU, CHINA',
    bottomHint: 'Scroll to explore',
    bottomTagline: 'IDEAS INTO REALITY'
  },
  about: {
    eyebrow: 'ABOUT ME / BEHIND THE WORK',
    titleLine1: 'Engineering is the starting line.',
    titleLine2: 'Experience is the entire purpose.',
    intro: "I'm cduyzh, a creative developer based in Chengdu. I find genuine joy in turning spontaneous sparks of inspiration into robust web applications, native desktop utilities, and mobile products that feel effortless in daily use.",
    disciplines: [
      { title: 'Web Interface Engineering', text: 'Crafting responsive, intuitive micro-interactions grounded in rock-solid architecture.' },
      { title: 'AI Application Craft', text: 'Transforming generative models into tactile, reliable utilities that accelerate real work.' },
      { title: 'Indie Product Practice', text: 'Originating from personal friction, building focused tools with uncompromised polish.' }
    ],
    chatLink: 'Tell me about what you are building',
    portraitCaption: 'Stay curious. Build relentlessly.',
    portraitLocation: 'CDUYZH / CHENGDU',
    footnoteMindset: 'Effortless usability is always the highest form of design.',
    footnoteIndex: '01 — THE MINDSET'
  },
  projects: {
    eyebrow: 'THE COLLECTION',
    title: 'The collection',
    intro: 'Mac utilities, game data, a scorekeeper, and pandas on bicycles.',
    filterGroupAria: 'Filter by category',
    categories: {
      all: 'All projects',
      game: 'Gaming Tools',
      mobile: 'WeChat Mini Program',
      mac: 'macOS Utilities',
      web: 'Web Tools'
    },
    countText: (count: number, visibleCount?: number) =>
      `${count} Project${count === 1 ? '' : 's'}${visibleCount && count > visibleCount ? ` · Showing ${visibleCount}` : ''}`,
    viewMore: 'Load More Works',
    openProject: 'Open project',
    downloadRelease: 'Download app',
    viewSource: 'View Source',
    scanQr: 'Scan QR Code',
    comingSoon: 'Coming Soon',
    inProgress: 'In Progress',
    qrModalEyebrow: 'WeChat Mini Program',
    qrModalDesc: 'Scan with WeChat to start using the mini-program instantly.',
    qrModalClose: 'Close QR Code modal',
    qrModalDone: 'Done'
  },
  capabilities: {
    eyebrow: '/ 03 — CAPABILITIES',
    title: 'TECHNICAL DOMAIN',
    desc: 'Crafting software at the intersection of rigorous systems engineering, fluid digital typography, and modern AI models.',
    categories: [
      {
        title: 'Frontend Architecture',
        items: ['React 19', 'TypeScript', 'Next.js (App Router)', 'Taro (Cross-platform)', 'Tailwind CSS', 'WebGL / Three.js', 'Motion & Spring Physics']
      },
      {
        title: 'AI & Generative Workflows',
        items: ['LLM Orchestration', 'Multi-Modal Reasoning', 'Autonomous Agent Hubs', 'Prompt Engineering', 'Vector Embeddings', 'Streaming Token Canvases']
      },
      {
        title: 'Infrastructure & Tools',
        items: ['Docker Containers', 'Nginx / Caddy Proxy', 'Node.js / Express', 'Git Workflow & CI/CD', 'Cloud Run / Serverless', 'Performance Profiling']
      },
      {
        title: 'Design Systems & Craft',
        items: ['Accessible Primitives (WCAG)', 'Mathematical Typography Scales', 'Sub-millisecond Micro-Interactions', 'Dark Mode Ergonomics', 'Editorial Layouts']
      }
    ]
  },
  contact: {
    eyebrow: 'CONTACT / LINKS',
    heading: 'Projects & feedback',
    headingHighlight: 'Email / GitHub',
    description: '',
    sendEmail: 'Send Email',
    copySuccess: 'Email address copied to clipboard',
    copyError: 'Copy failed. Please copy manually: ',
    copied: 'Copied',
    emailLabel: 'Email Address',
    copyEmailAria: 'Copy',
    channelsAria: 'Profiles & Contact Channels',
    availability: ''
  },
  footer: {
    tagline: 'Selected projects · Chengdu',
    backToTop: 'Back to Top',
    copyright: `Copyright © ${new Date().getFullYear()} CDUYZH.`,
    rights: 'All rights reserved.',
    beian: 'ICP 2026054840-1',
    location: 'Chengdu, China'
  },
  seo: {
    title: 'CDUYZH Projects - macOS Apps, Web Tools & Indie Software',
    description: 'Released projects by cduyzh, including iScreenshot, iTrans, Honkai: Star Rail data tools, Panda Cycling Lab, and Cards Score.',
    keywords: 'cduyzh, macOS apps, Web tools, iScreenshot, iTrans, Cards Score, Honkai Star Rail, HSR Speedrun Archive, HSR HP Trends, HSR Action Lab, Panda Cycling Lab',
    ogTitle: 'CDUYZH Projects - macOS Apps, Web Tools & Indie Software',
    ogDescription: 'iScreenshot, iTrans, Honkai: Star Rail data tools, Panda Cycling Lab, and the Cards Score WeChat mini program.',
    geoPlace: 'Chengdu'
  }
};
