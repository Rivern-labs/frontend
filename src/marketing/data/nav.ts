// Single source of truth for marketing navigation (header mega-menus + footer).
// White-labeled Jolly product taxonomy. Routes map 1:1 to page components.

export interface NavItem {
  label: string
  to: string
  desc?: string
  badge?: string
  external?: boolean
}

export interface MegaColumn {
  heading?: string
  items: NavItem[]
}

export interface MegaMenu {
  label: string
  columns: MegaColumn[]
  feature?: {
    eyebrow: string
    title: string
    desc: string
    to: string
  }
}

export const PLATFORM: MegaMenu = {
  label: 'Platform',
  columns: [
    {
      heading: 'Work',
      items: [
        { label: 'Overview', to: '/platform', desc: 'How the Jolly modules work as one.' },
        { label: 'Assistant', to: '/platform/assistant', desc: 'Ask, analyze, and draft with legal-grade AI.' },
        { label: 'Library', to: '/platform/library', desc: 'Store, organize, and bulk-analyze documents.' },
        { label: 'Research', to: '/platform/research', desc: 'Answers grounded in trusted legal sources.' },
        { label: 'Agents', to: '/agents', desc: 'Autonomous agents that finish legal work.' },
        { label: 'Workflows', to: '/platform/workflows', desc: 'Build multi-step AI in plain language.' },
      ],
    },
    {
      heading: 'Extend',
      items: [
        { label: 'Integrations', to: '/platform/integrations', desc: 'Jolly inside Word, Outlook, email, and your stack.' },
        { label: 'Shared Spaces', to: '/platform/spaces', desc: 'Collaborate across teams behind ethical walls.' },
        { label: 'Contract Intelligence', to: '/contract-intelligence', desc: 'Triage, review, and negotiate at scale.', badge: 'Waitlist' },
        { label: 'Insights', to: '/insights', desc: 'Analytics and benchmarks for your rollout.', badge: 'Waitlist' },
        { label: 'Jolly Mobile', to: '/platform/mobile', desc: 'Query, scan, and transcribe from anywhere.' },
      ],
    },
  ],
  feature: {
    eyebrow: 'New',
    title: 'Jolly Agents',
    desc: 'Delegate research, drafting, and review end-to-end. You keep the judgment.',
    to: '/agents',
  },
}

export const SOLUTIONS: MegaMenu = {
  label: 'Solutions',
  columns: [
    {
      heading: 'By team',
      items: [
        { label: 'Innovation', to: '/solutions/innovation', desc: 'Drive firm-wide transformation.' },
        { label: 'In-House', to: '/solutions/in-house', desc: 'Shift from backlog to strategy.' },
        { label: 'Transactional', to: '/solutions/transactional', desc: 'Move deals faster, with control.' },
        { label: 'Litigation', to: '/solutions/litigation', desc: 'Reclaim time for strategy.' },
        { label: 'Mid-Sized Firms', to: '/solutions/mid-sized-firms', desc: 'Outsized impact for lean teams.' },
      ],
    },
  ],
  feature: {
    eyebrow: 'Customer story',
    title: 'A new era of legal collaboration',
    desc: 'How leading firms and enterprises put Jolly to work across every matter.',
    to: '/customers',
  },
}

export const RESOURCES: MegaMenu = {
  label: 'Resources',
  columns: [
    {
      heading: 'Learn',
      items: [
        { label: 'Blog', to: '/blog', desc: 'Product updates, insights, and deep dives.' },
        { label: 'Resource Center', to: '/resources', desc: 'Reports, webinars, and guides.' },
        { label: 'Jolly Academy', to: 'https://academy.jolly.ai', desc: 'On-demand training and workflows.', external: true },
        { label: 'Help Center', to: 'https://help.jolly.ai', desc: 'Documentation and support.', external: true },
      ],
    },
    {
      heading: 'Evaluate',
      items: [
        { label: 'ROI Calculator — Law Firm', to: '/roi-calculator/law-firm', desc: "See Jolly's impact on your firm." },
        { label: 'ROI Calculator — In-House', to: '/roi-calculator/in-house', desc: "See Jolly's impact on your business." },
        { label: 'Press Kit', to: '/press', desc: 'Brand assets and guidelines.' },
      ],
    },
  ],
}

export const COMPANY: MegaMenu = {
  label: 'Company',
  columns: [
    {
      heading: 'About',
      items: [
        { label: 'Company', to: '/company', desc: 'Our mission, values, and team.' },
        { label: 'Newsroom', to: '/newsroom', desc: 'Press releases and announcements.' },
        { label: 'Careers', to: '/company#careers', desc: 'Help shape the future of legal work.' },
        { label: 'Law Schools', to: '/about/law-schools', desc: 'Jolly for students and faculty.' },
        { label: 'Partners', to: '/partnerships', desc: 'Build and grow with Jolly.' },
      ],
    },
  ],
}

export const MEGA_MENUS: MegaMenu[] = [PLATFORM, SOLUTIONS, RESOURCES, COMPANY]

// Direct (non-dropdown) header links between the mega-menus.
export const DIRECT_LINKS: NavItem[] = [
  { label: 'Customers', to: '/customers' },
  { label: 'Security', to: '/security' },
]

export const FOOTER_COLUMNS: MegaColumn[] = [
  {
    heading: 'Platform',
    items: [
      { label: 'Assistant', to: '/platform/assistant' },
      { label: 'Library', to: '/platform/library' },
      { label: 'Research', to: '/platform/research' },
      { label: 'Agents', to: '/agents' },
      { label: 'Workflows', to: '/platform/workflows' },
      { label: 'Integrations', to: '/platform/integrations' },
      { label: 'Shared Spaces', to: '/platform/spaces' },
    ],
  },
  {
    heading: 'Solutions',
    items: [
      { label: 'Innovation', to: '/solutions/innovation' },
      { label: 'In-House', to: '/solutions/in-house' },
      { label: 'Transactional', to: '/solutions/transactional' },
      { label: 'Litigation', to: '/solutions/litigation' },
      { label: 'Mid-Sized Firms', to: '/solutions/mid-sized-firms' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'Customers', to: '/customers' },
      { label: 'Security', to: '/security' },
      { label: 'About', to: '/company' },
      { label: 'Newsroom', to: '/newsroom' },
      { label: 'Careers', to: '/company#careers' },
      { label: 'Law Schools', to: '/about/law-schools' },
    ],
  },
  {
    heading: 'Resources',
    items: [
      { label: 'Blog', to: '/blog' },
      { label: 'Resource Center', to: '/resources' },
      { label: 'Jolly Academy', to: 'https://academy.jolly.ai', external: true },
      { label: 'Help Center', to: 'https://help.jolly.ai', external: true },
      { label: 'Legal', to: '/legal' },
      { label: 'Press Kit', to: '/press' },
    ],
  },
  {
    heading: 'Follow',
    items: [
      { label: 'X', to: 'https://x.com', external: true },
      { label: 'LinkedIn', to: 'https://linkedin.com', external: true },
      { label: 'YouTube', to: 'https://youtube.com', external: true },
    ],
  },
]
