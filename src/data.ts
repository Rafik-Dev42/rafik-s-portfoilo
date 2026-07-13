export type Project = {
  title: string
  description: string
  tags: string[]
  live?: string
  repo?: string
  accent: string
}

export type Skill = {
  name: string
  level: number
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Rafik-Dev42' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Email', href: 'mailto:refkarafik42@gmail.com' },
]

export const STATS = [
  { value: '4+', label: 'Years building' },
  { value: '30+', label: 'Projects shipped' },
  { value: '20+', label: 'Happy clients' },
]

export const PROJECTS: Project[] = [
  {
    title: 'Nebula Analytics',
    description:
      'A real-time analytics dashboard with live charts, custom reports, and a blazing-fast data pipeline handling millions of events daily.',
    tags: ['React', 'TypeScript', 'D3.js', 'Node'],
    live: '#',
    repo: '#',
    accent: 'from-violet-500/25 to-fuchsia-500/10',
  },
  {
    title: 'Orbit Commerce',
    description:
      'Headless e-commerce storefront with instant search, animated cart flows, and Stripe checkout. Scores 98+ on Lighthouse.',
    tags: ['Next.js', 'Tailwind', 'Stripe', 'Prisma'],
    live: '#',
    repo: '#',
    accent: 'from-cyan-500/25 to-blue-500/10',
  },
  {
    title: 'Pulse Fitness',
    description:
      'A cross-platform fitness companion with workout tracking, streaks, and social challenges wrapped in playful micro-interactions.',
    tags: ['React Native', 'Expo', 'Supabase'],
    live: '#',
    repo: '#',
    accent: 'from-emerald-500/25 to-teal-500/10',
  },
  {
    title: 'Lumen AI Chat',
    description:
      'A streaming AI assistant UI with markdown rendering, syntax highlighting, and buttery-smooth message animations.',
    tags: ['React', 'Framer Motion', 'OpenAI'],
    live: '#',
    repo: '#',
    accent: 'from-amber-500/25 to-orange-500/10',
  },
]

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', level: 95 },
  { name: 'TypeScript', level: 92 },
  { name: 'Node.js / APIs', level: 88 },
  { name: 'UI / Animation', level: 90 },
  { name: 'Tailwind CSS', level: 94 },
  { name: 'Databases / SQL', level: 82 },
]

export const TECH_MARQUEE = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  'Framer Motion',
  'PostgreSQL',
  'GraphQL',
  'Vite',
  'Docker',
  'AWS',
  'Figma',
]

export const TIMELINE = [
  {
    period: '2023 — Now',
    role: 'Senior Frontend Engineer',
    org: 'Freelance & Contract',
    detail:
      'Leading front-end architecture for startups, shipping polished, animated interfaces that convert.',
  },
  {
    period: '2021 — 2023',
    role: 'Full-Stack Developer',
    org: 'Product Studio',
    detail:
      'Built and maintained web apps end-to-end, from database schema to pixel-perfect UI.',
  },
  {
    period: '2020 — 2021',
    role: 'Junior Web Developer',
    org: 'Digital Agency',
    detail:
      'Delivered responsive marketing sites and learned the craft of clean, maintainable code.',
  },
]
