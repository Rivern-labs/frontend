import { type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { PageHero, ModuleStrip, SecurityBand } from '../components/page'
import { Section, Eyebrow, Display, Container } from '../components/primitives'
import { FeatureRows, StatRow, CTABand, type FeatureRow } from '../components/blocks'
import { isComingSoon, ComingSoonBadge } from '../../lib/features'
import type { Stat } from '../data/site'
import {
  ChatMock,
  ReviewTableMock,
  ReasoningMock,
  AgentGridMock,
  AnalyticsMock,
  FileTableMock,
  PhoneMock,
} from '../components/mocks'

/* ------------------------------------------------------------------ *
 * Shared product-page template
 * ------------------------------------------------------------------ */

interface ProductSpec {
  breadcrumb: string
  title: ReactNode
  lede: ReactNode
  heroVisual?: ReactNode
  heroTone?: 'bone' | 'dark'
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
  rowsTitle: string
  rowsEyebrow: string
  rows: FeatureRow[]
  stats?: Stat[]
  showModules?: boolean
  showSecurity?: boolean
}

function ProductPage({ spec }: { spec: ProductSpec }) {
  const { pathname } = useLocation()
  const soon = isComingSoon(pathname)
  return (
    <>
      <PageHero
        breadcrumb={spec.breadcrumb}
        title={spec.title}
        lede={spec.lede}
        visual={spec.heroVisual}
        tone={spec.heroTone}
        primary={spec.primary}
        secondary={spec.secondary}
      />

      {soon && (
        <div className="border-y border-ink/8 bg-bone">
          <Container className="flex flex-wrap items-center gap-3 py-3">
            <ComingSoonBadge />
            <span className="text-[13px] text-muted">
              On the roadmap. Join the waitlist to get early access when it ships.
            </span>
          </Container>
        </div>
      )}

      <Section tone="paper">
        <div className="mb-14 max-w-2xl">
          <Eyebrow index="01">{spec.rowsEyebrow}</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,36px)] text-ink">
            {spec.rowsTitle}
          </Display>
        </div>
        <FeatureRows rows={spec.rows} />
      </Section>

      {spec.stats && (
        <Section tone="dark">
          <StatRow stats={spec.stats} dark />
        </Section>
      )}

      {spec.showModules !== false && <ModuleStrip tone="bone" />}
      {spec.showSecurity !== false && <SecurityBand />}
      <CTABand />
    </>
  )
}

/* ------------------------------------------------------------------ *
 * Platform overview
 * ------------------------------------------------------------------ */

export function PlatformOverview() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform',
        title: 'Built for Every Legal Task.',
        lede: 'One secure workspace that reads, reasons, drafts, and delegates — so your team can do its best work, faster.',
        heroVisual: <ChatMock />,
        rowsEyebrow: 'The building blocks',
        rowsTitle: 'Everything your team needs, in one place.',
        rows: [
          {
            eyebrow: 'Assistant',
            title: 'An AI colleague that never sleeps.',
            desc: 'Ask questions, analyze documents, and draft work product grounded in your sources — with citations you can trust.',
            visual: <ChatMock />,
          },
          {
            eyebrow: 'Library',
            title: 'Review thousands of documents at once.',
            desc: 'Extract terms, compare positions, and surface risk across an entire matter in a single pass.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Agents',
            title: 'Delegate the work, keep the judgment.',
            desc: 'Multi-step agents plan, research, and produce first drafts end-to-end — you stay in review.',
            visual: <ReasoningMock />,
          },
        ],
        stats: [
          { value: '20+', label: 'Hours saved per person, monthly' },
          { value: '90%', label: 'Faster first-pass review' },
          { value: '140K+', label: 'Professionals on Jolly' },
          { value: '60', label: 'Countries' },
        ],
        showModules: true,
      }}
    />
  )
}

/* ------------------------------------------------------------------ *
 * Module pages
 * ------------------------------------------------------------------ */

export function Assistant() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Assistant',
        title: 'Your AI Legal Coworker.',
        lede: 'Always-on, always grounded. Ask, analyze, and draft with an assistant that cites its sources and knows your matter.',
        heroVisual: <ChatMock />,
        rowsEyebrow: 'How it works',
        rowsTitle: 'From question to work product, without the busywork.',
        rows: [
          {
            eyebrow: 'Converse',
            title: 'Ask anything, grounded in your sources.',
            desc: 'Bring in documents, playbooks, and trusted legal data. Every answer comes with citations you can verify.',
            visual: <ChatMock />,
          },
          {
            eyebrow: 'Analyze',
            title: 'Surface the insight that matters.',
            desc: 'Compare clauses, flag off-market terms, and check against your positions in seconds.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Draft',
            title: 'Produce review-ready output.',
            desc: 'Generate memos, summaries, and correspondence in your house style, ready for a lawyer’s eye.',
            visual: <ReasoningMock />,
          },
        ],
        stats: [{ value: '8+', label: 'Hours saved per lawyer weekly' }, { value: '100%', label: 'Cited answers' }, { value: '3×', label: 'Faster drafting' }, { value: '24/7', label: 'Availability' }],
      }}
    />
  )
}

export function Library() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Library',
        title: 'The Fastest Way to Review.',
        lede: 'Store, organize, and bulk-analyze thousands of documents — turning a full data room into answers in minutes.',
        heroVisual: <ReviewTableMock />,
        rowsEyebrow: 'At scale',
        rowsTitle: 'One question across your entire document set.',
        rows: [
          {
            eyebrow: 'Extract',
            title: 'Pull terms across thousands of files.',
            desc: 'Run a single query against a whole collection and get a structured, sourced table back.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Organize',
            title: 'Shared collections and DMS sync.',
            desc: 'Keep matters organized with folders, permissions, and a connection to your document system.',
            visual: <FileTableMock />,
          },
          {
            eyebrow: 'Standardize',
            title: 'Consistency from knowledge and playbooks.',
            desc: 'Apply firm precedent and playbooks so every review reflects your positions.',
            visual: <ChatMock />,
          },
        ],
        stats: [{ value: '95%', label: 'Extraction accuracy' }, { value: '500K+', label: 'Files per matter' }, { value: '80%', label: 'Review time cut' }, { value: '5×', label: 'Throughput' }],
      }}
    />
  )
}

export function Research() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Research',
        title: 'Answers Grounded in Trusted Data.',
        lede: 'Legal research you can rely on — grounded in authoritative sources, across jurisdictions, and built on your own work.',
        heroVisual: <ChatMock />,
        rowsEyebrow: 'Sources you trust',
        rowsTitle: 'Research that shows its work.',
        rows: [
          {
            eyebrow: 'Authoritative',
            title: 'Grounded in trusted legal databases.',
            desc: 'Draw from primary law and vetted sources — every conclusion carries a citation.',
            visual: <ChatMock />,
          },
          {
            eyebrow: 'Cross-jurisdiction',
            title: 'Compare positions across borders.',
            desc: 'Analyze how an issue plays out across jurisdictions in a single view.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Contextual',
            title: 'Build on your own matter.',
            desc: 'Blend public authority with your documents so research reflects the deal in front of you.',
            visual: <ReasoningMock />,
          },
        ],
      }}
    />
  )
}

export function Workflows() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Workflows',
        title: 'Streamline the Way You Work.',
        lede: 'Describe a process in plain language and Jolly builds a repeatable, shareable workflow — with your context and logic embedded.',
        heroVisual: <ReasoningMock />,
        rowsEyebrow: 'Words to workflows',
        rowsTitle: 'Automate the repeatable, govern the rest.',
        rows: [
          {
            eyebrow: 'Build',
            title: 'From plain language to automation.',
            desc: 'Type what you want done. Jolly assembles the steps, sources, and checks into a workflow.',
            visual: <ReasoningMock />,
          },
          {
            eyebrow: 'Embed',
            title: 'Your context and logic, baked in.',
            desc: 'Attach playbooks, templates, and conditional logic so workflows reflect how your team works.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Share',
            title: 'Distribute and govern firm-wide.',
            desc: 'Publish trusted workflows with permissions and version control across practice groups.',
            visual: <AgentGridMock />,
          },
        ],
      }}
    />
  )
}

export function Integrations() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Integrations',
        title: 'Your Tools, One Workspace.',
        lede: 'Jolly meets you where you already work — in Word, Outlook, on mobile, and through an open API and MCP.',
        heroVisual: <FileTableMock />,
        rowsEyebrow: 'Fits your stack',
        rowsTitle: 'No new habits required.',
        rows: [
          {
            eyebrow: 'Word & Outlook',
            title: 'Draft and review where you write.',
            desc: 'Native add-ins bring Jolly into the documents and email you live in all day.',
            visual: <FileTableMock />,
          },
          {
            eyebrow: 'Mobile',
            title: 'Your matter in your pocket.',
            desc: 'Ask questions, review answers, and scan documents from anywhere.',
            visual: <PhoneMock />,
          },
          {
            eyebrow: 'API & MCP',
            title: 'Connect Jolly to everything else.',
            desc: 'An open API and MCP support let you wire Jolly into your systems and partners.',
            visual: <ReasoningMock />,
          },
        ],
      }}
    />
  )
}

export function Spaces() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Shared Spaces',
        title: 'Collaborate With Confidence.',
        lede: 'Give teams a governed workspace per matter — shared context, clear permissions, and a full audit trail.',
        heroVisual: <FileTableMock />,
        rowsEyebrow: 'Team by design',
        rowsTitle: 'Shared context without shared risk.',
        rows: [
          {
            eyebrow: 'For firms',
            title: 'A workspace for every matter.',
            desc: 'Keep documents, chats, and workflows organized by matter and team.',
            visual: <FileTableMock />,
          },
          {
            eyebrow: 'For in-house',
            title: 'Bring the business in, safely.',
            desc: 'Collaborate with stakeholders under role-based access and controls.',
            visual: <ChatMock />,
          },
          {
            eyebrow: 'Governance',
            title: 'Every action, accounted for.',
            desc: 'Permissions, retention, and audit logs keep sensitive work compliant.',
            visual: <ReviewTableMock />,
          },
        ],
      }}
    />
  )
}

export function Mobile() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Platform · Mobile',
        title: 'Work Securely From Anywhere.',
        lede: 'The full weight of your Library and Assistant, in your pocket — with the same security controls as the desktop.',
        heroVisual: <PhoneMock />,
        rowsEyebrow: 'On the go',
        rowsTitle: 'Never lose momentum between meetings.',
        rows: [
          {
            eyebrow: 'Access',
            title: 'Your Library, everywhere.',
            desc: 'Search matters and ask questions from your phone with full citations.',
            visual: <PhoneMock />,
          },
          {
            eyebrow: 'Capture',
            title: 'Scan and transcribe on the spot.',
            desc: 'Turn a photographed document or a voice note into searchable, analyzable text.',
            visual: <ChatMock />,
          },
          {
            eyebrow: 'Adopt',
            title: 'Nothing new to learn.',
            desc: 'The same workspace and controls your team already trusts.',
            visual: <ReviewTableMock />,
          },
        ],
      }}
    />
  )
}

export function Agents() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Agents',
        title: 'Delegate the Work. Keep the Judgment.',
        lede: 'Jolly Agents plan, research, and produce first drafts end-to-end — through a transparent Plan → Research → Work → Deliver → Review loop.',
        heroVisual: <ReasoningMock />,
        heroTone: 'dark',
        rowsEyebrow: 'Three ways to run',
        rowsTitle: 'From one-off tasks to a firm-wide agent library.',
        rows: [
          {
            eyebrow: 'Ad hoc',
            title: 'Spin up an agent for any task.',
            desc: 'Describe the goal and let Jolly assemble the steps, sources, and checks on the fly.',
            visual: <ReasoningMock />,
          },
          {
            eyebrow: 'Pre-built',
            title: 'A library of ready agents.',
            desc: 'Start from vetted agents for M&A, litigation, real estate, and more.',
            visual: <AgentGridMock />,
          },
          {
            eyebrow: 'Custom',
            title: 'Build agents your firm trusts.',
            desc: 'Compose custom agents with your playbooks, tools, and review gates.',
            visual: <ChatMock />,
          },
        ],
      }}
    />
  )
}

export function ContractIntelligence() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Contract Intelligence · Beta',
        title: 'Faster Reviews. Stronger Outcomes.',
        lede: 'A dedicated pipeline for contract review — Review, Strengthen, and Measure — with a live dashboard of positions and risk.',
        heroVisual: <ReviewTableMock />,
        primary: { label: 'Join the Waitlist', to: '/contact-sales' },
        rowsEyebrow: 'The pipeline',
        rowsTitle: 'Every contract, held to your standard.',
        rows: [
          {
            eyebrow: 'Review',
            title: 'Read every clause against your playbook.',
            desc: 'Automatically flag off-market and missing terms across the agreement.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Strengthen',
            title: 'Suggest positions that hold.',
            desc: 'Propose fallback language grounded in your precedent and market data.',
            visual: <ChatMock />,
          },
          {
            eyebrow: 'Measure',
            title: 'See risk across the portfolio.',
            desc: 'Track positions, exceptions, and turnaround on a live dashboard.',
            visual: <AnalyticsMock />,
          },
        ],
      }}
    />
  )
}

export function Insights() {
  return (
    <ProductPage
      spec={{
        breadcrumb: 'Jolly Insights',
        title: 'Steer Your AI Rollout With Confidence.',
        lede: 'A live analytics layer for your Jolly deployment — adoption, impact, and benchmarks, with an Insights agent that recommends next steps.',
        heroVisual: <AnalyticsMock />,
        primary: { label: 'Join the Waitlist', to: '/contact-sales' },
        rowsEyebrow: 'Know what’s working',
        rowsTitle: 'Turn usage into a rollout strategy.',
        rows: [
          {
            eyebrow: 'Analytics',
            title: 'Adoption and impact, live.',
            desc: 'Track active users, time saved, and product usage across teams.',
            visual: <AnalyticsMock />,
          },
          {
            eyebrow: 'Benchmarks',
            title: 'See how you compare.',
            desc: 'Measure your adoption against peer firms and internal targets.',
            visual: <ReviewTableMock />,
          },
          {
            eyebrow: 'Recommendations',
            title: 'An agent that guides the next step.',
            desc: 'The Insights agent surfaces where to focus enablement next.',
            visual: <ChatMock />,
          },
        ],
      }}
    />
  )
}
