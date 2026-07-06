import { type ReactNode } from 'react'
import { Container, Display, Eyebrow, Lede, Button } from './primitives'
import { CardGrid, CTABand, FeatureTabs, QuoteCarousel, Section, type FeatureCard } from './blocks'
import { TESTIMONIALS, CERTS } from '../data/site'
import { CertGrid } from './blocks'

/* ------------------------------------------------------------------ *
 * Interior page hero
 * ------------------------------------------------------------------ */

export function PageHero({
  breadcrumb,
  title,
  lede,
  primary = { label: 'Request a Demo', to: '/contact-sales' },
  secondary,
  tone = 'bone',
  visual,
}: {
  breadcrumb: string
  title: ReactNode
  lede: ReactNode
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
  tone?: 'bone' | 'dark'
  visual?: ReactNode
}) {
  const dark = tone === 'dark'
  return (
    <section className={dark ? 'bg-obsidian text-parchment' : 'bg-bone text-ink'}>
      <Container className="py-20 md:py-28">
        <div className={`grid items-center gap-12 ${visual ? 'lg:grid-cols-[1.05fr_0.95fr]' : ''}`}>
          <div>
            <Eyebrow dark={dark}>{breadcrumb}</Eyebrow>
            <Display as="h1" className={`mt-6 text-[clamp(38px,6vw,72px)] ${dark ? 'text-parchment' : 'text-ink'}`}>
              {title}
            </Display>
            <Lede dark={dark} className="mt-6 text-[18px]">{lede}</Lede>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button to={primary.to} variant={dark ? 'solid-light' : 'solid'}>{primary.label}</Button>
              {secondary && (
                <Button to={secondary.to} variant={dark ? 'outline-light' : 'outline'}>{secondary.label}</Button>
              )}
            </div>
          </div>
          {visual && <div className="animate-fade-up">{visual}</div>}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Module strip — cross-links the platform from solution pages
 * ------------------------------------------------------------------ */

const MODULES: FeatureCard[] = [
  { title: 'Assistant', desc: 'Ask, analyze, and draft with legal-grade AI.', to: '/platform/assistant' },
  { title: 'Library', desc: 'Store and bulk-analyze thousands of documents.', to: '/platform/library' },
  { title: 'Workflows', desc: 'Build multi-step AI in plain language.', to: '/platform/workflows' },
  { title: 'Research', desc: 'Answers grounded in trusted legal sources.', to: '/platform/research' },
]

export function ModuleStrip({ tone = 'paper' }: { tone?: 'paper' | 'bone' }) {
  return (
    <Section tone={tone}>
      <div className="mb-10 flex items-end justify-between">
        <Display as="h2" className="text-[clamp(24px,3vw,34px)] text-ink">One platform, many ways to work.</Display>
        <Button to="/platform" variant="outline" className="hidden shrink-0 sm:inline-flex">Explore the platform</Button>
      </div>
      <CardGrid cards={MODULES} cols={4} />
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Enterprise security band (shared)
 * ------------------------------------------------------------------ */

export function SecurityBand() {
  return (
    <Section tone="dark">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow dark>Security</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(26px,3.4vw,40px)] text-parchment">
            Enterprise-grade security and controls.
          </Display>
          <Lede dark className="mt-5">
            Jolly meets the standards the most demanding legal teams require — SAML SSO, audit logs,
            IP allow-listing, and data-lifecycle management, with no training on your data.
          </Lede>
          <div className="mt-8">
            <Button to="/security" variant="solid-light">More about security</Button>
          </div>
        </div>
        <CertGrid certs={CERTS} dark />
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Solution page template (5 pages share this)
 * ------------------------------------------------------------------ */

export interface SolutionSpec {
  breadcrumb: string
  title: ReactNode
  lede: ReactNode
  pillars: FeatureCard[]
  tabs: { label: string; desc: string }[]
  tabsTitle: string
}

export function SolutionTemplate({ spec }: { spec: SolutionSpec }) {
  return (
    <>
      <PageHero breadcrumb={spec.breadcrumb} title={spec.title} lede={spec.lede} />
      <Section tone="paper">
        <CardGrid cards={spec.pillars} cols={3} numbered />
      </Section>
      <Section tone="bone">
        <div className="mb-12">
          <Eyebrow index="01">How teams work</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,34px)] text-ink">{spec.tabsTitle}</Display>
        </div>
        <FeatureTabs tabs={spec.tabs} />
      </Section>
      <Section tone="paper">
        <div className="max-w-3xl">
          <Eyebrow index="02">In their words</Eyebrow>
          <div className="mt-8">
            <QuoteCarousel items={TESTIMONIALS} />
          </div>
        </div>
      </Section>
      <ModuleStrip tone="bone" />
      <SecurityBand />
      <CTABand />
    </>
  )
}
