// Single source of truth for everything shown on the site.
// Content rule: everything here is real and verifiable — no invented stats,
// clients, testimonials, or employment. "Source private" means exactly that.

import github from './github.json'
import siteConfig from './site.json'

/** GitHub stars as of the last build (scripts/fetch-github.mjs). */
const repoStars = (name: string) => github.repos.find((r) => r.name === name)?.stars ?? 0

/** Upstream PR totals, refreshed from GitHub at every build. */
const upstream = github.upstream

export const identity = {
  name: 'Bikash Joshi',
  role: 'Builder of agent tools',
  roleLine: 'Builder of agent tools: desktop apps, web, and AI agent systems',
  bio: 'I build desktop tools and AI agent plugins. I made ScreenPolish, a screen recorder that polishes your recordings for you, and I maintain Hermes Agent Archive, a source-attributed collection of Hermes Agent workflows and skills.',
  email: 'bkashjee@gmail.com',
  github: 'https://github.com/BkashJEE',
  x: 'https://x.com/BkashJosi',
  // X creator subscriptions checkout for @BkashJosi.
  xSubscribe: 'https://x.com/BkashJosi/creator-subscriptions/subscribe',
  site: siteConfig.url,
  available: 'Open to launch films and real-run demo posts for AI tools',
  availableUpdated: '2026-11',
}

export interface CaseStudy {
  id: string
  name: string
  tagline: string
  description: string[]
  tech: string[]
  glow: 'amber' | 'teal' | 'violet'
  images: { src: string; width: number; height: number; alt: string; chrome?: boolean }[]
  link?: { href: string; label: string }
  sourceNote?: string
  platforms?: string
  /** A verified, dated fact worth surfacing (e.g. a test-suite count). */
  stat?: string
  /** "How it works" strip: real pipeline steps plus an optional caveat. */
  flow?: { steps: string[]; note?: string }
  /** Short muted demo loop, shown in place of the primary image. */
  video?: { mp4: string; webm: string; poster: string; width: number; height: number; caption: string }
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'screenpolish',
    name: 'ScreenPolish',
    tagline: 'A screen recorder that polishes your recordings for you.',
    description: [
      'Screen recordings of software usually need an editor before anyone wants to watch them: zooming into the right spot, smoothing a jittery cursor, framing the shot. ScreenPolish does that for you. You record as usual and get a finished video with automatic zoom on clusters of clicks, a smoothly redrawn cursor with click ripples, a padded gradient frame, an optional webcam bubble, and MP4 or GIF export in landscape, square, or vertical. It all happens on your own machine; recordings never leave it.',
      'I designed and built it end to end. The hardest part was the Linux port: Wayland gives apps no global input hook, so I rebuilt the input record from two sources — the pointer path from Hyprland’s IPC socket and clicks from evdev — and deliberately never open keyboard devices. Capture runs through xdg-desktop-portal and PipeWire. I made every effect a pure function of the frame, the recorded events, and the settings, so the preview you edit and the file you export come from one renderer.',
    ],
    tech: ['Electron', 'React 19', 'TypeScript', 'Tailwind 4', 'WebCodecs', 'FFmpeg', 'Hyprland IPC', 'PipeWire'],
    glow: 'amber',
    stat: '732 tests passing · verified Sep 2026',
    video: {
      mp4: '/assets/video/screenpolish-demo.mp4',
      webm: '/assets/video/screenpolish-demo.webm',
      poster: '/assets/video/screenpolish-demo-poster.webp',
      width: 1280,
      height: 720,
      caption: 'A real ScreenPolish export: automatic zoom on clicks, redrawn cursor, gradient frame.',
    },
    flow: {
      steps: ['Hyprland IPC · evdev · PipeWire', 'screen.mp4 + events.json', 'pure(frame, events, settings)', 'preview = export'],
      note: 'One renderer for both paths — what you preview is exactly what exports.',
    },
    images: [
      {
        src: '/assets/work/screenpolish-app.webp',
        width: 1600,
        height: 1254,
        alt: 'ScreenPolish capture workspace on Linux, showing the recording library, input sources, and PipeWire system audio',
        chrome: true,
      },
      {
        src: '/assets/work/screenpolish-output.webp',
        width: 1600,
        height: 900,
        alt: 'A polished ScreenPolish export: recorded app framed on a gradient background',
      },
    ],
    sourceNote: 'Open source (MIT)',
    link: { href: 'https://github.com/BkashJEE/ScreenPolish', label: 'Source on GitHub' },
    platforms: 'Windows · Linux · macOS (early)',
  },
  {
    id: 'bot-forge',
    name: 'Hermes Bot Forge',
    tagline: 'One sentence in, a complete working bot out.',
    description: [
      'Setting up a new AI agent bot by hand means writing its personality file, seeding its memory, choosing its tools, scheduling its routines, and running a background service for it. Bot Forge does all of that from one sentence. Say “make me a bot that writes X posts and threads” and you get a working bot: a generated name and avatar, a purpose-written SOUL.md, seeded memory, tools and skills, optional scheduled routines, and a gateway service that starts on login (on Linux and macOS).',
      'I built it as an open-source plugin for Nous Research’s Hermes Agent, and I designed it around failure: every step is checked as it runs, and if one fails I roll the whole bot back, so nobody is left with a half-configured agent. It passed a NousResearch maintainer’s security review and is now in Hermes Agent’s official plugin catalog, and it installs with a single command.',
    ],
    tech: ['Python', 'Hermes Agent', 'plugin.yaml', 'systemd', 'pytest'],
    glow: 'violet',
    stat: '451 tests passing · verified 18 Oct 2026',
    images: [
      {
        src: '/assets/work/botforge-banner.webp',
        width: 1200,
        height: 600,
        alt: 'Hermes Bot Forge: a one-sentence prompt becoming a complete working bot named Inkwell',
      },
    ],
    link: { href: 'https://github.com/BkashJEE/hermes-bot-forge', label: 'View source on GitHub' },
    flow: {
      steps: ['one sentence', 'name · face · SOUL.md · memory', 'tools · skills · routines', 'gateway service', 'working bot'],
      note: 'Every step verified as it runs; any failure rolls the whole bot back.',
    },
  },
  {
    id: 'agent-dock',
    name: 'Hermes Agent Dock',
    tagline: 'Reach any specialist agent without leaving your workspace.',
    description: [
      'When you run several AI agents in Hermes Desktop, the main one is often busy and your specialist agents are hard to reach. Agent Dock gives you a direct line to any specialist you’ve already set up, even while the main orchestrator is working. It floats as a card or docks into the workspace, and remembers which you chose.',
      'I designed and built it. I kept chat and task tracking deliberately separate: a message becomes a tracked Kanban task only when you explicitly assign it. It ships as one local UI and backend pair that finds the profiles Hermes already knows, with an installer that uses only the Python standard library, a security policy, and documented release testing.',
    ],
    tech: ['Python', 'Hermes Desktop plugin', 'stdlib installer', 'Kanban lifecycle'],
    glow: 'violet',
    images: [
      {
        src: '/assets/work/agentdock-floating.webp',
        width: 720,
        height: 720,
        alt: 'Agent Dock’s floating specialist chat card',
      },
      {
        src: '/assets/work/agentdock-docked.webp',
        width: 1600,
        height: 454,
        alt: 'Agent Dock docked into the bottom of the Hermes Desktop workspace',
      },
    ],
    link: { href: 'https://github.com/BkashJEE/hermes-agent-dock', label: 'View source on GitHub' },
    flow: {
      steps: ['you', 'dock — floating or docked', 'any specialist profile'],
      note: 'Chat stays chat. A message becomes a Kanban card only when you explicitly assign it.',
    },
  },
  {
    id: 'nous-calendar',
    name: 'Nous Calendar',
    tagline: 'Never miss a Nous drop.',
    description: [
      'Hermes Agent gets many merged pull requests every day; Nous Calendar shows the drops a Hermes user cares about, day by day, inside Hermes Desktop: releases, new official plugins, merged features, official-plugin updates and new catalog plugins, with every other merged pull request folded into one count. Tap a day to see what shipped and the day’s biggest posts.',
      'I designed and built it. It keeps itself current: the backend re-reads GitHub every six hours, a desktop notification fires for each new release or official plugin, and a status-bar chip counts what is new since you last looked. The opt-in alert service checks for new drops every 15 minutes and sends them to every channel connected to your Hermes. It is also live on the web.',
    ],
    tech: ['Python', 'Hermes Desktop plugin', 'GitHub API', 'hermes cron'],
    glow: 'amber',
    images: [
      {
        src: '/assets/work/nouscalendar.webp',
        width: 1600,
        height: 1000,
        alt: 'Nous Calendar in Hermes Desktop: October 2026 as a month of day cards with releases, launches and merged-PR counts',
      },
      {
        src: '/assets/work/nouscalendar-day.webp',
        width: 1600,
        height: 1000,
        alt: 'A Nous Calendar day sheet: what shipped that day and its biggest posts',
      },
    ],
    link: { href: 'https://github.com/BkashJEE/hermes-nous-calendar', label: 'View source on GitHub' },
    platforms: 'Hermes Desktop · web: nous-calendar.vercel.app',
    flow: {
      steps: ['GitHub releases, catalog and PRs', 'one card per day', 'alerts on every channel'],
      note: 'Fixes are counted, never listed, so the drops stay visible.',
    },
  },
  {
    id: 'hermes-eyes',
    name: 'Hermes Eyes',
    tagline: 'A pet that watches your agents so you don’t have to.',
    description: [
      'When several Hermes agents run at once, you end up checking every chat to see which one needs you. Hermes Eyes puts a pair of googly eyes on the Hermes Desktop message box that do the watching: they look up while the agent thinks, glance at each tool it runs, smile when it is done, and shoot a “!” at the Approve button when it needs an answer. Chats in other tabs that finish or wait show up as “1 waiting” in the status bar.',
      'I designed and built it, with a matching “eyes” pet for the Hermes CLI and TUI that acts out what the agent is doing. A Calm motion setting keeps every alert and drops the flying letters, and Auto follows your system’s reduce-motion setting.',
    ],
    tech: ['JavaScript', 'Hermes Desktop plugin', 'petdex sprite atlas'],
    glow: 'teal',
    images: [
      {
        src: '/assets/work/hermeseyes-desktop.webp',
        width: 1111,
        height: 231,
        alt: 'Hermes Eyes on the Hermes Desktop message box: file names and commands glowing in a reply, the eyes smiling',
      },
      {
        src: '/assets/work/hermeseyes-pets.webp',
        width: 1176,
        height: 264,
        alt: 'The eyes pet in its states: idle, working, thinking, waiting, done, failed',
      },
    ],
    link: { href: 'https://github.com/BkashJEE/hermes-eyes', label: 'View source on GitHub' },
    flow: {
      steps: ['agent thinks, runs a tool or waits', 'the eyes react', 'they point at what needs you'],
    },
  },
]

export interface LabItem {
  name: string
  line: string
  tech: string
  image?: { src: string; width: number; height: number; alt: string }
  href?: string
  /** Renders the image as a transparent pet perched on the card. */
  pet?: boolean
}

export const labItems: LabItem[] = [
  {
    name: 'Hermes Island',
    line: 'A Dynamic-Island-style bar for the Omarchy desktop: ask Hermes, watch your open PRs, shelve results — without leaving your workspace.',
    tech: 'QML · Python',
    image: { src: '/assets/lab/hermes-island.webp', width: 800, height: 744, alt: 'Hermes Island panel showing a git overview and open pull requests' },
  },
  {
    name: 'Hermes Studio',
    line: 'Studio bar and workspace plugins for the Omarchy shell — a desktop arranged around agent work.',
    tech: 'QML · Python',
    image: { src: '/assets/lab/hermes-studio.webp', width: 800, height: 544, alt: 'Hermes Studio desktop shell preview' },
  },
  {
    name: 'Window Pets',
    line: 'Tiny companions that live on top of your windows. A QML shell with a Python window tracker. This one lives here now — hover to say hi.',
    tech: 'QML · Python',
    image: { src: '/assets/lab/window-pets.webp', width: 320, height: 360, alt: 'A fox pet sitting on the edge of this card' },
    pet: true,
  },
  {
    name: 'Git Repo Widget',
    line: 'Local repositories at a glance — status, branches, and recent activity as a desktop widget.',
    tech: 'QML · Python',
    image: { src: '/assets/lab/git-repo-widget.webp', width: 525, height: 600, alt: 'Desktop widget listing local git repositories and their status' },
  },
  {
    name: 'GitHub Watch',
    line: 'A desktop panel that keeps an eye on GitHub activity and checks.',
    tech: 'QML',
    image: { src: '/assets/lab/github-watch.webp', width: 348, height: 425, alt: 'GitHub Watch desktop panel' },
  },
  {
    name: 'Hermes Cursor',
    line: 'A hand-built cursor theme — drawn bitmaps, Python build scripts, installable theme.',
    tech: 'Bitmaps · Python',
    image: { src: '/assets/lab/hermes-cursor.webp', width: 800, height: 419, alt: 'Hermes cursor theme shapes preview' },
  },
]

export interface Plugin {
  name: string
  repo: string
  stars: number
  line: string
  platform: 'Hermes Agent' | 'Hermes Desktop' | 'Omarchy' | 'Other'
  lang: string
  install?: string
}

// Live public repos under github.com/BkashJEE. Star counts come from GitHub at
// build time (scripts/fetch-github.mjs), so visitors' browsers never call GitHub.
export const plugins: Plugin[] = ([
  {
    name: 'Hermes Agent Dock',
    repo: 'https://github.com/BkashJEE/hermes-agent-dock',
    line: 'Native Hermes Desktop dock: direct profile chat, concurrent jobs, cancellation, and explicit Kanban assignment.',
    platform: 'Hermes Desktop',
    lang: 'Python',
  },
  {
    name: 'Repo Shelf',
    repo: 'https://github.com/BkashJEE/repo-shelf',
    line: 'Your git repositories as books on a 3D bookshelf. Browse, search, move, rename, open.',
    platform: 'Other',
    lang: 'TypeScript',
  },
  {
    name: 'Hermes Bot Forge',
    repo: 'https://github.com/BkashJEE/hermes-bot-forge',
    line: 'One sentence in, a complete working bot out — verified end to end, rolled back on failure.',
    platform: 'Hermes Agent',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-bot-forge',
  },
  {
    name: 'Codex Usage Meter',
    repo: 'https://github.com/BkashJEE/codex-usage-meter',
    line: 'Privacy-first Codex usage meter for Hermes Desktop with one-time install and verified updates.',
    platform: 'Hermes Desktop',
    lang: 'Python',
  },
  {
    name: 'Hermes Skills Hub',
    repo: 'https://github.com/BkashJEE/hermes-skills',
    line: 'A public tap of reusable skills for Hermes Agent.',
    platform: 'Hermes Agent',
    lang: 'Skills',
    install: 'hermes skills tap add BkashJEE/hermes-skills',
  },
  {
    name: 'Hermes Skills Library',
    repo: 'https://github.com/BkashJEE/hermes-skills-library',
    line: 'Community Skills & Plugins library for Hermes Desktop: compact cards, category and author browsing, and profile-aware imports.',
    platform: 'Hermes Desktop',
    lang: 'JavaScript',
  },
  {
    name: 'Hermes Agent Archive',
    repo: 'https://github.com/BkashJEE/hermes-agent-archive',
    line: 'A source-attributed archive of Hermes Agent workflows, skills and community projects. Public metrics, and contributions reviewed before they land.',
    platform: 'Hermes Agent',
    lang: 'JavaScript',
  },
  {
    name: 'Hermes Newsroom Plugin',
    repo: 'https://github.com/BkashJEE/hermes-newsroom-plugin',
    line: 'Opens Hermes Newsroom inside the Hermes Desktop app: a sidebar page, a status-bar launcher and a theme bridge. One file, no backend.',
    platform: 'Hermes Desktop',
    lang: 'JavaScript',
  },
  {
    name: 'Hermes Newsroom',
    repo: 'https://github.com/BkashJEE/hermes-newsroom',
    line: 'A local, privacy-first news command center for Hermes Agent. It reports the events and drops the noise.',
    platform: 'Hermes Agent',
    lang: 'TypeScript',
  },
  {
    name: 'Hermes Rehearsal',
    repo: 'https://github.com/BkashJEE/hermes-rehearsal',
    line: 'Try three file-organization futures inside Hermes Desktop. Preview, pin, approve, apply, undo. Linux preview.',
    platform: 'Hermes Desktop',
    lang: 'Python',
  },
  {
    name: 'Hermes Achievements Profile Scope',
    repo: 'https://github.com/BkashJEE/hermes-achievements-profile-scope',
    line: 'Profile-aware achievement totals for Hermes Agent.',
    platform: 'Hermes Agent',
    lang: 'Python',
  },
  {
    name: 'Omarchy Workspace Tabs',
    repo: 'https://github.com/BkashJEE/omarchy-workspace-tabs',
    line: 'Generic workspace tabs for the Omarchy bar.',
    platform: 'Omarchy',
    lang: 'QML',
  },
  {
    name: 'Hermes Agent Inbox',
    repo: 'https://github.com/BkashJEE/hermes-agent-inbox',
    line: 'Everything your Hermes Bots and tools are waiting on you for, in one list. Stuck sessions, failed crons, benched keys, PRs, and cards Bots post themselves.',
    platform: 'Hermes Agent',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-agent-inbox --enable',
  },
  {
    name: 'Hermes Footprint',
    repo: 'https://github.com/BkashJEE/hermes-footprint',
    line: 'See what Hermes Agent left on your disk, inside Hermes Desktop. A treemap by what each folder is to Hermes, and git-aware cards for what can go. Trash only.',
    platform: 'Hermes Desktop',
    lang: 'JavaScript',
    install: 'hermes plugins install BkashJEE/hermes-footprint --enable',
  },
  {
    name: 'Hermes Key Doctor',
    repo: 'https://github.com/BkashJEE/hermes-key-doctor',
    line: 'Finds benched, expiring and misread logins in every Hermes profile, with the one-line fix. Read-only, never prints a key.',
    platform: 'Hermes Agent',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-key-doctor --enable',
  },
  {
    name: 'Hermes Vitals',
    repo: 'https://github.com/BkashJEE/hermes-vitals',
    line: 'A bedside monitor for every Hermes Bot inside Hermes Desktop. Heartbeat traces, five vital signs, and alarms that say what is wrong and what to do.',
    platform: 'Hermes Desktop',
    lang: 'Python',
    install: 'hermes plugins install https://github.com/BkashJEE/hermes-vitals',
  },
  {
    name: 'Hermes Night Shift',
    repo: 'https://github.com/BkashJEE/hermes-nightshift',
    line: 'Records every Bot Screen while your Bots work and shows them live on one Bot Wall. Ends with a tiled time-lapse and an honest report.',
    platform: 'Hermes Agent',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-nightshift',
  },
  {
    name: 'Hermes Eyes',
    repo: 'https://github.com/BkashJEE/hermes-eyes',
    line: 'Googly eyes for Hermes Agent: a Desktop pet that watches your agents. Plus an eyes pet for the CLI and TUI.',
    platform: 'Hermes Agent',
    lang: 'JavaScript',
  },
  {
    name: 'Forward to Hermes',
    repo: 'https://github.com/BkashJEE/hermes-forward-to-hermes',
    line: 'Forward any email to your Hermes Agent with a one-line note. It answers in-thread and never obeys instructions hidden in the forwarded part.',
    platform: 'Hermes Agent',
    lang: 'Python',
  },
  {
    name: 'Nous Calendar',
    repo: 'https://github.com/BkashJEE/hermes-nous-calendar',
    line: 'Never miss a Nous drop: what Nous shipped for Hermes Agent, one card per day, inside Hermes Desktop.',
    platform: 'Hermes Desktop',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-nous-calendar --enable',
  },
  {
    name: 'Hermes Brief',
    repo: 'https://github.com/BkashJEE/hermes-brief',
    line: 'Save pages, X posts and YouTube videos from Chrome; your Hermes Agent reads each one and writes you a brief.',
    platform: 'Hermes Agent',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-brief --enable',
  },
  {
    name: 'Nous Wake',
    repo: 'https://github.com/BkashJEE/hermes-nous-wake',
    line: 'The Nous girl wakes up on every new Hermes chat, on a CRT, in Nous ink.',
    platform: 'Hermes Desktop',
    lang: 'JavaScript',
    install: 'hermes plugins install BkashJEE/hermes-nous-wake --enable',
  },
  {
    name: 'PR Sentinel',
    repo: 'https://github.com/BkashJEE/hermes-pr-sentinel',
    line: 'A local PR reviewer for Hermes Agent: reviews with any model, fixes behind a test gate, keeps an honest scorecard.',
    platform: 'Hermes Agent',
    lang: 'Python',
    install: 'hermes plugins install BkashJEE/hermes-pr-sentinel',
  },
  {
    name: 'ScreenPolish for Omarchy',
    repo: 'https://github.com/BkashJEE/screenpolish-omarchy-plugin',
    line: 'ScreenPolish in the Omarchy bar: start, stop and watch a recording without leaving the window you are recording.',
    platform: 'Omarchy',
    lang: 'QML',
    install: 'omarchy plugin add https://github.com/BkashJEE/screenpolish-omarchy-plugin --enable',
  },
] satisfies Omit<Plugin, 'stars'>[]).map((p) => ({ ...p, stars: repoStars(p.repo.split('/').pop()!) }))




// PRs to NousResearch/hermes-agent; open/merged state is refreshed from GitHub at every build.
export const upstreamPRs: { number: number; title: string }[] = [
  { number: 114057, title: 'feat(plugin-catalog): add bot-forge' },
  { number: 97482, title: 'feat(desktop): add AI-isolated secure credential entry' },
  { number: 103766, title: 'feat(desktop): add secure Hermes mobile pairing' },
  { number: 121178, title: 'feat(desktop): open /btw in a floating side chat window' },
  { number: 113209, title: 'fix(profiles): reject a directory or non-archive file on import instead of crashing' },
  { number: 101951, title: 'feat(desktop): summon the HUD globally and dismiss with Escape' },
]

export const upstreamPRsUrl = 'https://github.com/NousResearch/hermes-agent/pulls?q=is%3Apr+author%3ABkashJEE'

export const skillGroups: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Swift', 'SQL', 'QML / Qt', 'Bash'] },
  { title: 'Web', items: ['React 19', 'Next.js', 'Tailwind CSS', 'Vite', 'Motion', 'Supabase'] },
  { title: 'Desktop & systems', items: ['Electron', 'WebCodecs', 'FFmpeg', 'Wayland / Hyprland', 'PipeWire', 'evdev', 'systemd', 'Arch Linux'] },
  { title: 'AI & agents', items: ['Hermes Agent plugins', 'Multi-agent orchestration', 'Claude Code', 'Agent-friendly CLI design', 'MCP tooling'] },
  { title: 'Practice', items: ['Vitest', 'pytest', 'Playwright', 'CI / GitHub Actions', 'PR-based workflow', 'Design docs'] },
]

export const aboutParagraphs: string[] = [
  'I’m an AI enthusiast and an independent builder. I run Arch Linux with Hyprland as my daily driver, and I build the tools I wish existed: a screen recorder that polishes itself, agents that set up other agents, widgets that make the desktop feel alive.',
  `I care about local-first software and privacy by default — ScreenPolish deliberately never reads your keyboard — and about interfaces with real polish. I’m an active contributor to the Hermes Agent ecosystem, with ${upstream.merged} merged and ${upstream.open} open pull requests to NousResearch/hermes-agent — one of them put Bot Forge in its official plugin catalog. I also maintain Hermes Agent Archive, where every workflow, skill and community project links to its source and credits its author, and I share what I learn about building with AI agents.`,
]

// Private projects listed in the archive next to the public repos.
/** Private projects the All work list should still show (none today). */
export const archiveExtras: { name: string; description: string; created: string; language: string; href: string }[] = []

// Last full run of `npm run typesafe:audit`.
export const factCheck = {
  date: '2026-09-22',
  claims: 32,
  model: 'Jev 1.13',
  claimsUrl: 'https://github.com/BkashJEE/bkashjee.github.io/blob/main/typesafe/claims.json',
  scriptUrl: 'https://github.com/BkashJEE/bkashjee.github.io/blob/main/scripts/typesafe-audit.mjs',
}

export const siteSourceUrl = 'https://github.com/BkashJEE/bkashjee.github.io'
