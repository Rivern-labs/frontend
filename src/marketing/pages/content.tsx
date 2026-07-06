import { PageHero, SecurityBand } from '../components/page'
import { Section, Eyebrow, Display, Lede, ArrowLink, Hairline } from '../components/primitives'
import {
  CardGrid,
  StatRow,
  CTABand,
  LogoMarquee,
  CertGrid,
  Accordion,
  type FeatureCard,
} from '../components/blocks'
import { LOGOS, CERTS, HOME_STATS, BRAND } from '../data/site'

/* ================================================================== *
 * /customers
 * ================================================================== */

const CUSTOMER_STORIES: FeatureCard[] = [
  { meta: 'AmLaw 100', title: 'Cutting diligence from weeks to days', desc: 'How a global firm reengineered deal review around Jolly Agents.', to: '#' },
  { meta: 'In-House', title: 'Clearing a 400-request backlog', desc: 'A lean legal team scaled output without adding headcount.', to: '#' },
  { meta: 'Litigation', title: 'Mastering a million-page record', desc: 'Trial prep grounded in the documents that mattered most.', to: '#' },
  { meta: 'Mid-Market', title: 'Competing above their weight', desc: 'A growing firm delivering big-firm turnaround to clients.', to: '#' },
  { meta: 'Capital Markets', title: 'Faster prospectus comparison', desc: 'Standardizing a high-volume, high-stakes workflow.', to: '#' },
  { meta: 'Real Estate', title: 'Lease review at portfolio scale', desc: 'Abstracting hundreds of leases against one playbook.', to: '#' },
]

export function Customers() {
  return (
    <>
      <PageHero
        breadcrumb="Customers"
        title="Built for High-Stakes Work."
        lede="The world's most demanding legal teams trust Jolly on the matters that matter most. Here's what they've built."
      />
      <Section tone="paper">
        <CardGrid cards={CUSTOMER_STORIES} cols={3} />
      </Section>
      <Section tone="dark">
        <div className="mb-10 max-w-2xl">
          <Eyebrow dark>The results</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,36px)] text-parchment">
            Outcomes our customers report.
          </Display>
        </div>
        <StatRow stats={HOME_STATS} dark />
      </Section>
      <Section tone="bone">
        <p className="mb-8 text-center text-[12px] uppercase tracking-eyebrow text-faint">
          Trusted by leading teams
        </p>
        <LogoMarquee logos={LOGOS} />
      </Section>
      <CTABand />
    </>
  )
}

/* ================================================================== *
 * /security
 * ================================================================== */

const PROTECTIONS: FeatureCard[] = [
  { title: 'Data stays in India', desc: 'Hosted in Indian data centres (Mumbai & Hyderabad), isolated per tenant — aligned to the DPDP Act, 2023.' },
  { title: 'No model training', desc: 'Your data is never used to train models. Ever. Full stop.' },
  { title: 'Enterprise access', desc: 'SAML SSO, SCIM provisioning, role-based access, and IP allow-listing.' },
  { title: 'Full audit trail', desc: 'Every action logged and exportable for compliance and review.' },
  { title: 'Enforceable commitments', desc: 'Contractual guarantees on data handling, retention, and deletion.' },
  { title: 'Independently tested', desc: 'Third-party penetration testing and continuous security review.' },
]

const SECURITY_FAQ = [
  { q: 'Do you train models on our data?', a: 'No. Jolly never uses customer data to train or fine-tune models. Your content stays yours.' },
  { q: 'Where is our data stored?', a: 'All data is stored within India, in Indian data centres (Mumbai and Hyderabad), isolated per tenant with encryption at rest and in transit — consistent with the DPDP Act, 2023.' },
  { q: 'What certifications do you hold?', a: 'Jolly maintains SOC 2 Type II, ISO 27001, ISO 27701, ISO 42001, and complies with GDPR and CCPA.' },
  { q: 'How do you handle access control?', a: 'SAML SSO, SCIM provisioning, granular role-based permissions, IP allow-listing, and complete audit logging.' },
  { q: 'Can we control data retention?', a: 'Yes. Retention and deletion policies are configurable and contractually enforceable.' },
]

export function Security() {
  return (
    <>
      <PageHero
        breadcrumb="Security"
        title="For the Most Sensitive Matters."
        lede="Jolly is built for legal work, which means security is the product — not a feature. Here's how we protect your data."
        tone="dark"
        primary={{ label: 'Explore Security Portal', to: '#' }}
      />
      <Section tone="paper">
        <CardGrid cards={PROTECTIONS} cols={3} numbered />
      </Section>
      <Section tone="dark">
        <div className="mb-10 max-w-2xl">
          <Eyebrow dark>Certifications</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,36px)] text-parchment">
            Certified to the standards you're held to.
          </Display>
        </div>
        <CertGrid certs={CERTS} dark />
      </Section>
      <Section tone="bone">
        <div className="mb-10 max-w-2xl">
          <Eyebrow>Questions</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,36px)] text-ink">
            Security, answered.
          </Display>
        </div>
        <Accordion items={SECURITY_FAQ} />
      </Section>
      <CTABand />
    </>
  )
}

/* ================================================================== *
 * /company
 * ================================================================== */

const VALUES: FeatureCard[] = [
  { title: 'Decisiveness', desc: 'We move with conviction. Clear calls beat perfect ones made too late.' },
  { title: 'Simplicity', desc: 'We cut through complexity so our customers don’t have to.' },
  { title: 'Finish the Job', desc: 'We own outcomes end-to-end — not handoffs, results.' },
]

const NEWS: FeatureCard[] = [
  { meta: 'Announcement', title: 'Jolly Agents reach general availability', desc: 'End-to-end delegation for legal work is now live for all customers.', to: '/newsroom' },
  { meta: 'Partnership', title: 'Jolly joins the legal DMS ecosystem', desc: 'Native sync with leading document management systems.', to: '/newsroom' },
  { meta: 'Milestone', title: '140,000 professionals now on Jolly', desc: 'Adoption crosses a new threshold across 60 countries.', to: '/newsroom' },
]

export function Company() {
  return (
    <>
      <PageHero
        breadcrumb="Company"
        title="Helping the world's best teams transform how they work."
        lede="Jolly is AI built for legal and professional services — from a team that believes the highest-stakes work deserves the best tools."
        secondary={{ label: 'See open roles', to: '/company#careers' }}
      />
      <Section tone="dark">
        <StatRow
          stats={[
            { value: '140K+', label: 'Professionals served' },
            { value: '60', label: 'Countries' },
            { value: '1,500+', label: 'Teams' },
            { value: '65+', label: 'AmLaw 100 firms' },
          ]}
          dark
        />
      </Section>
      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <Eyebrow index="01">Mission</Eyebrow>
            <Display as="h2" className="mt-5 text-[clamp(24px,3vw,34px)] text-ink">
              Raise the craft of legal work.
            </Display>
          </div>
          <Lede className="md:pt-10">
            We build AI that reads like a senior colleague — grounded, cited, and secure — so
            professionals spend less time on the mechanical and more on the work only they can do.
          </Lede>
        </div>
      </Section>
      <Section tone="bone">
        <div className="mb-12 max-w-2xl">
          <Eyebrow index="02">Values</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,34px)] text-ink">
            What we stand for.
          </Display>
        </div>
        <CardGrid cards={VALUES} cols={3} numbered />
      </Section>
      <Section tone="paper">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <Eyebrow index="03">In the news</Eyebrow>
            <Display as="h2" className="mt-5 text-[clamp(24px,3vw,34px)] text-ink">
              Latest from Jolly.
            </Display>
          </div>
          <ArrowLink to="/newsroom">Visit the newsroom</ArrowLink>
        </div>
        <CardGrid cards={NEWS} cols={3} />
      </Section>
      <section id="careers" className="bg-obsidian2 py-20 text-parchment">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <Eyebrow dark>Careers</Eyebrow>
              <Display as="h2" className="mt-5 text-[clamp(24px,3vw,34px)] text-parchment">
                Build the future of legal work.
              </Display>
              <Lede dark className="mt-4">
                We’re hiring across engineering, design, and go-to-market. Come finish the job with us.
              </Lede>
            </div>
            <ArrowLink to="#" dark className="shrink-0">
              View open roles
            </ArrowLink>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  )
}

/* ================================================================== *
 * /about/law-schools
 * ================================================================== */

export function LawSchools() {
  const cols: FeatureCard[] = [
    { title: 'Students', desc: 'Learn to practice with the tools the profession is adopting now.' },
    { title: 'Educators', desc: 'Bring real AI-assisted legal work into the classroom.' },
    { title: 'Administrators', desc: 'Prepare graduates for a market that expects AI fluency.' },
  ]
  return (
    <>
      <PageHero
        breadcrumb="For Law Schools"
        title="Sharpen Your Mind. Shape the Future."
        lede="Jolly for Law Schools puts professional-grade legal AI in the hands of the next generation — and the educators shaping it."
        primary={{ label: 'Partner with us', to: '/contact-sales' }}
      />
      <Section tone="paper">
        <div className="mb-12 max-w-2xl">
          <Eyebrow index="01">Who it's for</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(24px,3vw,34px)] text-ink">
            Built for the whole institution.
          </Display>
        </div>
        <CardGrid cards={cols} cols={3} numbered />
      </Section>
      <SecurityBand />
      <CTABand title="Bring Jolly to your program." primary={{ label: 'Contact us', to: '/contact-sales' }} />
    </>
  )
}

/* ================================================================== *
 * /newsroom
 * ================================================================== */

const POSTS = [
  { date: 'Jun 28, 2026', tag: 'Announcement', title: 'Jolly Agents reach general availability' },
  { date: 'Jun 12, 2026', tag: 'Partnership', title: 'Jolly joins the legal DMS ecosystem' },
  { date: 'May 30, 2026', tag: 'Milestone', title: '140,000 professionals now on Jolly' },
  { date: 'May 14, 2026', tag: 'Product', title: 'Contract Intelligence enters beta' },
  { date: 'Apr 22, 2026', tag: 'Company', title: 'Jolly opens a second India data centre in Hyderabad' },
  { date: 'Apr 03, 2026', tag: 'Security', title: 'Jolly achieves ISO 42001 certification' },
]

export function Newsroom() {
  return (
    <>
      <PageHero breadcrumb="Newsroom" title="What's New at Jolly." lede="Product launches, partnerships, and milestones from across the company." />
      <Section tone="paper">
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {POSTS.map((p, i) => (
            <a key={i} href="#" className="group flex flex-col gap-2 py-7 md:flex-row md:items-baseline md:gap-8">
              <span className="w-32 shrink-0 text-[13px] tabular-nums text-faint">{p.date}</span>
              <span className="w-32 shrink-0 text-[11px] uppercase tracking-eyebrow text-claret">{p.tag}</span>
              <span className="font-serif text-[20px] leading-snug text-ink transition-colors group-hover:text-claret">
                {p.title}
              </span>
            </a>
          ))}
        </div>
      </Section>
      <CTABand />
    </>
  )
}

/* ================================================================== *
 * /blog
 * ================================================================== */

const BLOG_SECTIONS: { heading: string; cards: FeatureCard[] }[] = [
  {
    heading: 'Innovation Spotlight',
    cards: [
      { meta: 'Spotlight', title: 'How top firms operationalize AI', desc: 'Patterns from the teams furthest ahead.', to: '#' },
      { meta: 'Spotlight', title: 'Designing an AI adoption program', desc: 'From pilot to firm-wide in six months.', to: '#' },
      { meta: 'Spotlight', title: 'The new legal tech stack', desc: 'What sits around your AI workspace.', to: '#' },
    ],
  },
  {
    heading: 'Product Announcements',
    cards: [
      { meta: 'Product', title: 'Introducing Jolly Agents', desc: 'End-to-end delegation for legal work.', to: '#' },
      { meta: 'Product', title: 'Contract Intelligence, in beta', desc: 'A dedicated review pipeline.', to: '#' },
      { meta: 'Product', title: 'Insights for AI rollouts', desc: 'Steer adoption with live analytics.', to: '#' },
    ],
  },
  {
    heading: 'Technical Deep Dives',
    cards: [
      { meta: 'Engineering', title: 'Grounding answers in trusted law', desc: 'How Jolly cites its sources.', to: '#' },
      { meta: 'Engineering', title: 'Securing multi-tenant legal AI', desc: 'Isolation, retention, and audit by design.', to: '#' },
      { meta: 'Engineering', title: 'Scaling document extraction', desc: 'One query across a million pages.', to: '#' },
    ],
  },
]

export function Blog() {
  return (
    <>
      <PageHero breadcrumb="Blog" title="Ideas for the Modern Legal Team." lede="Perspectives on legal AI, product, and the craft of professional work." />
      {BLOG_SECTIONS.map((s, i) => (
        <Section key={i} tone={i % 2 === 0 ? 'paper' : 'bone'}>
          <div className="mb-10">
            <Eyebrow index={String(i + 1).padStart(2, '0')}>{s.heading}</Eyebrow>
          </div>
          <CardGrid cards={s.cards} cols={3} />
        </Section>
      ))}
      <CTABand title="Get Jolly updates in your inbox." primary={{ label: 'Subscribe', to: '/contact-sales' }} />
    </>
  )
}

/* ================================================================== *
 * /resources
 * ================================================================== */

const RESOURCES: FeatureCard[] = [
  { meta: 'Report', title: 'The State of Legal AI 2026', desc: 'Benchmark data on adoption, impact, and ROI across the profession.', to: '#' },
  { meta: 'Webinar', title: 'Running an AI pilot that sticks', desc: 'A practical playbook from teams who’ve done it.', to: '#' },
  { meta: 'Guide', title: 'Evaluating legal AI vendors', desc: 'The security and capability questions that matter.', to: '#' },
  { meta: 'Report', title: 'ROI models for in-house legal', desc: 'How to quantify time saved and risk reduced.', to: '#' },
  { meta: 'Webinar', title: 'Contract review at scale', desc: 'A live walkthrough of Library and Agents.', to: '#' },
  { meta: 'Guide', title: 'Building your first workflow', desc: 'From plain language to a governed, shared process.', to: '#' },
]

export function Resources() {
  return (
    <>
      <PageHero breadcrumb="Resource Center" title="Everything You Need to Go Further." lede="Reports, webinars, and guides to help your team adopt and scale legal AI." />
      <Section tone="paper">
        <CardGrid cards={RESOURCES} cols={3} />
      </Section>
      <section className="bg-obsidian2 py-16 text-parchment">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-10">
          <div>
            <Eyebrow dark>Jolly Academy</Eyebrow>
            <Display as="h2" className="mt-4 text-[clamp(22px,3vw,32px)] text-parchment">
              Get certified on Jolly.
            </Display>
          </div>
          <ArrowLink to="https://academy.jolly.ai" dark>
            Explore courses
          </ArrowLink>
        </div>
      </section>
      <CTABand />
    </>
  )
}

/* ================================================================== *
 * /press
 * ================================================================== */

export function Press() {
  return (
    <>
      <PageHero
        breadcrumb="Brand & Press"
        title="Jolly Brand Guidelines."
        lede="Logos, wordmarks, and usage guidance for press and partners. For media inquiries, reach our team directly."
        primary={{ label: 'Download brand assets', to: '#' }}
        secondary={{ label: `Email ${BRAND.pressEmail}`, to: `mailto:${BRAND.pressEmail}` }}
      />
      <Section tone="paper">
        <div className="grid gap-px overflow-hidden rounded-lg bg-ink/10 md:grid-cols-2">
          {['Logotype', 'Logomark'].map((label) => (
            <div key={label} className="flex flex-col items-center justify-center gap-6 bg-bone p-16">
              <div className="flex h-24 items-center justify-center font-serif text-4xl text-ink">
                {label === 'Logomark' ? 'J' : 'Jolly'}
              </div>
              <Hairline />
              <span className="text-[12px] uppercase tracking-eyebrow text-faint">{label}</span>
            </div>
          ))}
        </div>
      </Section>
      <CTABand title="Working on a story?" primary={{ label: `Contact ${BRAND.pressEmail}`, to: `mailto:${BRAND.pressEmail}` }} />
    </>
  )
}

/* ================================================================== *
 * /partnerships
 * ================================================================== */

export function Partnerships() {
  const cards: FeatureCard[] = [
    { title: 'Product Partners', desc: 'Integrate with Jolly through our open API and MCP to extend the workspace.' },
    { title: 'Go-to-Market Partners', desc: 'Resell, refer, and co-sell Jolly to the teams you already serve.' },
    { title: 'Ecosystem', desc: 'Join a growing network of DMS, research, and productivity integrations.' },
  ]
  return (
    <>
      <PageHero
        breadcrumb="Partnerships"
        title="Jolly Partners."
        lede="Build with us, sell with us, and extend Jolly into the tools legal teams rely on."
        primary={{ label: 'Become a Partner', to: '/contact-sales' }}
      />
      <Section tone="paper">
        <CardGrid cards={cards} cols={3} numbered />
      </Section>
      <SecurityBand />
      <CTABand title="Let's build together." primary={{ label: 'Become a Partner', to: '/contact-sales' }} />
    </>
  )
}

/* ================================================================== *
 * /legal
 * ================================================================== */

export function Legal() {
  const groups = [
    { heading: 'Terms', links: ['Terms of Service', 'Order Form Addenda', 'Acceptable Use Policy'] },
    { heading: 'Privacy', links: ['Privacy Policy', 'Cookie Policy', 'Data Processing Addendum'] },
    { heading: 'Compliance', links: ['AI Policy', 'Subprocessors', 'Security Overview'] },
  ]
  return (
    <>
      <PageHero breadcrumb="Legal" title="Legal." lede="Our terms, policies, and compliance documentation in one place." />
      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-3">
          {groups.map((g) => (
            <div key={g.heading}>
              <h3 className="text-[12px] uppercase tracking-eyebrow text-claret">{g.heading}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {g.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[15px] text-ink transition-colors hover:text-claret">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <CTABand />
    </>
  )
}
