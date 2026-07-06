import { useParams } from 'react-router-dom'
import { SolutionTemplate, type SolutionSpec } from '../components/page'
import type { FeatureCard } from '../components/blocks'

/* ------------------------------------------------------------------ *
 * Five audience solutions share one template. Content is placeholder.
 * ------------------------------------------------------------------ */

function pillars(items: [string, string][]): FeatureCard[] {
  return items.map(([title, desc]) => ({ title, desc }))
}

const SOLUTIONS: Record<string, SolutionSpec> = {
  innovation: {
    breadcrumb: 'For Innovation Teams',
    title: 'Your Expertise, Firm-Wide.',
    lede: 'Turn your best practitioners into leverage for the whole firm — embedding institutional knowledge into AI every lawyer can use.',
    pillars: pillars([
      ['Codify what works', 'Capture playbooks, precedents, and house style into reusable knowledge.'],
      ['Govern the rollout', 'Firm-wide controls, adoption analytics, and clear guardrails.'],
      ['Scale the best', 'Give every team the judgment of your most senior lawyers.'],
    ]),
    tabsTitle: 'How innovation teams use Jolly',
    tabs: [
      { label: 'Knowledge', desc: 'Embed firm precedent and playbooks into every answer.' },
      { label: 'Governance', desc: 'Roll out AI with role-based access and full audit trails.' },
      { label: 'Adoption', desc: 'Track usage and impact across practice groups.' },
      { label: 'Enablement', desc: 'Turn power users into internal champions with shared workflows.' },
    ],
  },
  'in-house': {
    breadcrumb: 'For In-House Teams',
    title: 'From Backlog to Boardroom.',
    lede: 'Clear the queue and elevate legal to a strategic partner — handle more requests without adding headcount.',
    pillars: pillars([
      ['Absorb the volume', 'Triage, draft, and answer routine requests in minutes.'],
      ['Standardize quality', 'Enforce your positions and templates on every matter.'],
      ['Show the impact', 'Report time saved and risk reduced to the business.'],
    ]),
    tabsTitle: 'How in-house teams use Jolly',
    tabs: [
      { label: 'Intake', desc: 'Route and answer business requests without the bottleneck.' },
      { label: 'Contracts', desc: 'Review, redline, and turn agreements against your playbook.' },
      { label: 'Compliance', desc: 'Keep policies current and searchable across the org.' },
      { label: 'Reporting', desc: 'Quantify legal’s contribution with adoption insights.' },
    ],
  },
  transactional: {
    breadcrumb: 'For Transactional Work',
    title: 'Always Ahead of Schedule.',
    lede: 'Move deals faster without cutting corners — diligence, drafting, and disclosure at the pace of the deal.',
    pillars: pillars([
      ['Diligence at scale', 'Read the whole data room and surface what matters.'],
      ['Draft with precision', 'Generate schedules and first drafts grounded in the deal.'],
      ['Close with confidence', 'Track issues to resolution across every workstream.'],
    ]),
    tabsTitle: 'How deal teams use Jolly',
    tabs: [
      { label: 'Diligence', desc: 'Bulk-review the data room and flag risks automatically.' },
      { label: 'Drafting', desc: 'Produce disclosure schedules and ancillaries in a fraction of the time.' },
      { label: 'Negotiation', desc: 'Compare markups against market and your positions instantly.' },
      { label: 'Signing', desc: 'Assemble closing sets and checklists without the scramble.' },
    ],
  },
  litigation: {
    breadcrumb: 'For Litigation Work',
    title: 'Reclaim Time for Strategy.',
    lede: 'Spend less time in the record and more time building the case — grounded in the documents that matter.',
    pillars: pillars([
      ['Master the record', 'Summarize depositions, exhibits, and filings on demand.'],
      ['Find the thread', 'Trace facts and inconsistencies across thousands of pages.'],
      ['Build the argument', 'Draft grounded, cited work product ready for review.'],
    ]),
    tabsTitle: 'How litigators use Jolly',
    tabs: [
      { label: 'Discovery', desc: 'Cut through document volume to the facts that move the case.' },
      { label: 'Depositions', desc: 'Summarize transcripts and pull cited testimony in seconds.' },
      { label: 'Research', desc: 'Ground arguments in trusted, current legal sources.' },
      { label: 'Drafting', desc: 'Produce briefs and chronologies with citations intact.' },
    ],
  },
  'mid-sized-firms': {
    breadcrumb: 'For Mid-Sized & Small Firms',
    title: 'Win the Work You Deserve.',
    lede: 'Punch above your weight — deliver big-firm quality and speed without big-firm overhead.',
    pillars: pillars([
      ['Do more with less', 'Give every lawyer AI leverage across practice areas.'],
      ['Compete on quality', 'Match the polish and turnaround clients expect.'],
      ['Grow profitably', 'Take on more matters without adding fixed cost.'],
    ]),
    tabsTitle: 'How growing firms use Jolly',
    tabs: [
      { label: 'Efficiency', desc: 'Automate the routine so lawyers focus on client work.' },
      { label: 'Quality', desc: 'Ship consistent, cited work product every time.' },
      { label: 'Pitching', desc: 'Turn around proposals and research faster than the competition.' },
      { label: 'Growth', desc: 'Scale capacity without scaling headcount.' },
    ],
  },
}

export const SOLUTION_SLUGS = Object.keys(SOLUTIONS)

export default function Solution() {
  const { slug } = useParams<{ slug: string }>()
  const spec = (slug && SOLUTIONS[slug]) || SOLUTIONS.innovation
  return <SolutionTemplate spec={spec} />
}
