import { useEffect, useState } from 'react'
import {
  Container,
  Section,
  Display,
  Eyebrow,
  Lede,
  Button,
  ArrowLink,
} from '../components/primitives'
import {
  StatRow,
  QuoteCarousel,
  CertGrid,
  LogoMarquee,
  CardGrid,
  CTABand,
  type FeatureCard,
} from '../components/blocks'
import { AppWindow, ChatMock } from '../components/mocks'
import {
  HOME_STATS,
  TESTIMONIALS,
  USE_CASES,
  LOGOS,
  CERTS,
} from '../data/site'

/* ------------------------------------------------------------------ *
 * Hero — dark, full-bleed, product mock alongside
 * ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-obsidian text-parchment">
      {/* Subtle warm vignette + hairline grid — atmosphere, not a loud glow. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 80% at 85% 0%, rgba(129,140,248,0.10) 0%, transparent 55%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(239,233,220,0.06) 1px, transparent 1px)',
          backgroundSize: '96px 100%',
        }}
      />
      <Container className="relative py-20 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <Eyebrow dark>AI for legal and professional services</Eyebrow>
            <Display
              as="h1"
              className="mt-6 text-[clamp(44px,7vw,84px)] text-parchment"
            >
              Practice, Perfected.
            </Display>
            <Lede dark className="mt-7 text-[19px]">
              The top legal teams trust Jolly to raise their craft and cut through
              complexity — on a secure platform built for high-stakes work.
            </Lede>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button to="/contact-sales" variant="solid-light">
                Request a Demo
              </Button>
              <Button to="/customers" variant="ghost-light">
                Our Customers
              </Button>
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:120ms]">
            <ChatMock />
          </div>
        </div>
      </Container>

      <div className="relative border-t border-parchment/10 py-7">
        <Container>
          <LogoMarquee logos={LOGOS} dark />
        </Container>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Sizzle — one-line positioning + product framing
 * ------------------------------------------------------------------ */

function Sizzle() {
  return (
    <Section tone="paper">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <Eyebrow index="01">What Jolly is</Eyebrow>
          <Display
            as="h2"
            className="mt-6 text-[clamp(28px,4vw,46px)] text-ink"
          >
            AI built for legal — not bolted onto it.
          </Display>
          <Lede className="mt-6">
            Do your highest-value work on a platform that reads like a senior
            colleague: grounded, cited, and secure by default. No training on
            your data, ever.
          </Lede>
          <div className="mt-8">
            <ArrowLink to="/platform">See the platform</ArrowLink>
          </div>
        </div>
        <AppWindow title="Assistant — Draft">
          <div className="space-y-3 px-5 py-6 text-[13px] leading-relaxed text-ink/80">
            <div className="font-serif text-[15px] text-ink">
              Memo — Meridian Master Services Agreement
            </div>
            <p className="text-ink/60">
              The agreement is broadly market-standard. Two provisions warrant
              attention before signature
              <sup className="ml-0.5 text-claret">[1]</sup>:
            </p>
            <ul className="space-y-2 text-ink/70">
              <li>• §7.3 caps liability below your playbook floor.</li>
              <li>• §12 auto-renews absent 90-day notice.</li>
            </ul>
            <div className="flex gap-1.5 pt-1">
              <span className="rounded bg-[#F5F3EE] px-1.5 py-0.5 text-[10px] text-ink/50">
                Meridian_MSA.pdf
              </span>
              <span className="rounded bg-[#F5F3EE] px-1.5 py-0.5 text-[10px] text-ink/50">
                Playbook §4
              </span>
            </div>
          </div>
        </AppWindow>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Use-case ticker — rotating vertical list
 * ------------------------------------------------------------------ */

function UseCaseTicker() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % USE_CASES.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <Section tone="bone">
      <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <Display as="h2" className="text-[clamp(24px,3vw,36px)] text-ink">
          Built for the work you do every day —
        </Display>
        <div className="relative h-[64px] overflow-hidden">
          <div
            className="absolute inset-x-0 transition-transform duration-500 ease-out"
            style={{ transform: `translateY(-${i * 64}px)` }}
          >
            {USE_CASES.map((u) => (
              <div
                key={u}
                className="flex h-[64px] items-center font-serif text-[clamp(28px,4vw,44px)] text-claret"
              >
                {u}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Module preview cards
 * ------------------------------------------------------------------ */

const MODULES: FeatureCard[] = [
  {
    title: 'Assistant',
    desc: 'Ask, analyze, and draft with a legal-grade AI colleague.',
    to: '/platform/assistant',
  },
  {
    title: 'Library',
    desc: 'Store and bulk-analyze thousands of documents at once.',
    to: '/platform/library',
  },
  {
    title: 'Workflows',
    desc: 'Turn plain-language instructions into repeatable AI.',
    to: '/platform/workflows',
  },
  {
    title: 'Agents',
    desc: 'Delegate multi-step work end-to-end, keep the judgment.',
    to: '/agents',
  },
]

function Modules() {
  return (
    <Section tone="paper">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <Eyebrow index="02">The platform</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,36px)] text-ink">
            One platform, many ways to work.
          </Display>
        </div>
        <Button to="/platform" variant="outline" className="hidden shrink-0 sm:inline-flex">
          Explore the platform
        </Button>
      </div>
      <CardGrid cards={MODULES} cols={4} />
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Quotes
 * ------------------------------------------------------------------ */

function Quotes() {
  return (
    <Section tone="bone">
      <div className="max-w-3xl">
        <Eyebrow index="03">In their words</Eyebrow>
        <div className="mt-8">
          <QuoteCarousel items={TESTIMONIALS} />
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Stats (dark)
 * ------------------------------------------------------------------ */

function Stats() {
  return (
    <Section tone="dark">
      <div className="mb-4 max-w-2xl">
        <Eyebrow dark index="04">
          By the numbers
        </Eyebrow>
        <Display as="h2" className="mt-5 text-[clamp(24px,3vw,36px)] text-parchment">
          Trusted at the scale legal work demands.
        </Display>
      </div>
      <StatRow stats={HOME_STATS} dark />
    </Section>
  )
}

/* ------------------------------------------------------------------ *
 * Security band
 * ------------------------------------------------------------------ */

function Security() {
  return (
    <Section tone="dark" className="border-t border-parchment/10">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow dark>Security</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(26px,3.4vw,40px)] text-parchment">
            Enterprise-grade security and controls.
          </Display>
          <Lede dark className="mt-5">
            SAML SSO, audit logs, IP allow-listing, and data-lifecycle management —
            with no training on your data. Certified to the standards the most
            demanding legal teams require.
          </Lede>
          <div className="mt-8">
            <Button to="/security" variant="solid-light">
              More about security
            </Button>
          </div>
        </div>
        <CertGrid certs={CERTS} dark />
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <Hero />
      <Sizzle />
      <UseCaseTicker />
      <Modules />
      <Quotes />
      <Stats />
      <Security />
      <CTABand />
    </>
  )
}
