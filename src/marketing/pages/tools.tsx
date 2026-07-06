import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHero } from '../components/page'
import { Section, Eyebrow, Display, Lede, Button } from '../components/primitives'
import { Accordion, CTABand } from '../components/blocks'

/* ------------------------------------------------------------------ *
 * Shared field
 * ------------------------------------------------------------------ */

function Field({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  suffix?: string
}) {
  return (
    <label className="block">
      <span className="text-[13px] font-medium text-ink">{label}</span>
      <div className="mt-2 flex items-center rounded-lg border border-ink/15 bg-white px-3 focus-within:border-claret">
        <input
          type="number"
          min={0}
          value={value}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="w-full bg-transparent py-2.5 text-[15px] text-ink outline-none"
        />
        {suffix && <span className="pl-2 text-[13px] text-faint">{suffix}</span>}
      </div>
    </label>
  )
}

function money(n: number) {
  return n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
}

const PRACTICE_FAQ = [
  { q: 'How is time saved estimated?', a: 'We apply conservative, placeholder productivity gains observed across document review, drafting, and research. Swap in your firm’s measured rates for a tailored view.' },
  { q: 'What assumptions drive the model?', a: 'Hours reclaimed per professional per week, converted at your blended rate. All figures are illustrative placeholders.' },
  { q: 'Can we get a custom analysis?', a: 'Yes — contact sales and we’ll build an ROI model against your actual utilization and matter mix.' },
]

/* ------------------------------------------------------------------ *
 * Law-firm calculator — billable-time model
 * ------------------------------------------------------------------ */

function LawFirmCalc() {
  const [lawyers, setLawyers] = useState(40)
  const [rate, setRate] = useState(5000)
  const [hoursSaved, setHoursSaved] = useState(6)

  const result = useMemo(() => {
    const weeklyHours = lawyers * hoursSaved
    const annualHours = weeklyHours * 46 // working weeks
    const annualValue = annualHours * rate
    return { annualHours, annualValue, weeklyHours }
  }, [lawyers, rate, hoursSaved])

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col gap-5">
        <Field label="Number of lawyers" value={lawyers} onChange={setLawyers} />
        <Field label="Blended billable rate" value={rate} onChange={setRate} suffix="/ hr" />
        <Field label="Hours saved per lawyer" value={hoursSaved} onChange={setHoursSaved} suffix="/ wk" />
      </div>
      <div className="rounded-xl bg-obsidian p-8 text-parchment md:p-10">
        <Eyebrow dark>Estimated annual impact</Eyebrow>
        <div className="mt-6 font-serif text-[clamp(40px,6vw,64px)] leading-none tracking-[-0.02em] text-parchment">
          {money(result.annualValue)}
        </div>
        <p className="mt-3 text-[13.5px] text-parchment/55">Recaptured billable value per year</p>
        <div className="mt-8 grid grid-cols-2 gap-6 border-t border-parchment/12 pt-6">
          <div>
            <div className="font-serif text-[28px] text-parchment">{result.annualHours.toLocaleString()}</div>
            <div className="mt-1 text-[12.5px] text-parchment/55">Hours reclaimed / year</div>
          </div>
          <div>
            <div className="font-serif text-[28px] text-parchment">{result.weeklyHours.toLocaleString()}</div>
            <div className="mt-1 text-[12.5px] text-parchment/55">Hours reclaimed / week</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * In-house calculator — multi-year projection
 * ------------------------------------------------------------------ */

function InHouseCalc() {
  const [team, setTeam] = useState(12)
  const [comp, setComp] = useState(2500000)
  const [hoursSaved, setHoursSaved] = useState(5)

  const rows = useMemo(() => {
    const hourlyComp = comp / 1840 // annual working hours
    const annualHours = team * hoursSaved * 46
    const annualValue = annualHours * hourlyComp
    return [1, 2, 3].map((y) => ({ year: y, value: annualValue * y, hours: annualHours * y }))
  }, [team, comp, hoursSaved])

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col gap-5">
        <Field label="Legal team size" value={team} onChange={setTeam} />
        <Field label="Average total compensation" value={comp} onChange={setComp} suffix="/ yr" />
        <Field label="Hours saved per person" value={hoursSaved} onChange={setHoursSaved} suffix="/ wk" />
      </div>
      <div className="overflow-hidden rounded-xl border border-ink/12 bg-white">
        <div className="bg-[#FBFAF7] px-6 py-4">
          <Eyebrow>Cumulative ROI projection</Eyebrow>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/8 text-[11px] uppercase tracking-eyebrow text-faint">
              <th className="px-6 py-3 font-medium">Year</th>
              <th className="py-3 font-medium">Hours reclaimed</th>
              <th className="py-3 pr-6 font-medium text-right">Value</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.year} className="border-b border-ink/6 last:border-0">
                <td className="px-6 py-4 font-serif text-[18px] text-ink">Year {r.year}</td>
                <td className="py-4 text-[14px] text-ink/70">{Math.round(r.hours).toLocaleString()}</td>
                <td className="py-4 pr-6 text-right font-serif text-[20px] text-claret">{money(r.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export default function ROICalculator() {
  const { audience } = useParams<{ audience: string }>()
  const inHouse = audience === 'in-house'
  return (
    <>
      <PageHero
        breadcrumb={inHouse ? 'ROI Calculator · In-House' : 'ROI Calculator · Law Firm'}
        title={inHouse ? 'See Jolly’s Impact on Your Business.' : 'See Jolly’s Impact on Your Firm.'}
        lede={
          inHouse
            ? 'Estimate the value your legal department reclaims with Jolly — projected over three years.'
            : 'Estimate the billable value your firm recaptures when lawyers spend less time on the mechanical.'
        }
        primary={{ label: 'Contact Sales', to: '/contact-sales' }}
      />
      <Section tone="paper">{inHouse ? <InHouseCalc /> : <LawFirmCalc />}</Section>
      <Section tone="bone">
        <div className="mb-8 max-w-2xl">
          <Eyebrow>Assumptions</Eyebrow>
          <Display as="h2" className="mt-5 text-[clamp(22px,3vw,32px)] text-ink">
            How the numbers work.
          </Display>
          <Lede className="mt-4">All figures are illustrative placeholders. Contact us for a model built on your data.</Lede>
        </div>
        <Accordion items={PRACTICE_FAQ} />
      </Section>
      <CTABand title="Want a tailored ROI analysis?" primary={{ label: 'Contact Sales', to: '/contact-sales' }} />
    </>
  )
}

/* ================================================================== *
 * /contact-sales
 * ================================================================== */

export function ContactSales() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', firm: '', role: '', email: '', region: 'Delhi NCR', message: '' })

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  const input =
    'mt-2 w-full rounded-lg border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink outline-none focus:border-claret'

  return (
    <section className="bg-bone">
      <div className="mx-auto grid max-w-[1200px] gap-16 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
        <div>
          <Eyebrow>Request a Demo</Eyebrow>
          <Display as="h1" className="mt-6 text-[clamp(36px,5vw,60px)] text-ink">
            See Jolly on your work.
          </Display>
          <Lede className="mt-6">
            Tell us about your team and we’ll set up a tailored walkthrough — grounded in the kind of
            matters you handle every day.
          </Lede>
          <ul className="mt-10 flex flex-col gap-4 text-[14.5px] text-muted">
            {['A live demo tailored to your practice', 'Security and deployment overview', 'A custom ROI estimate for your team'].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1 text-claret">→</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(20,18,15,0.25)] md:p-10">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-claret text-2xl text-white">✓</div>
              <Display as="h2" className="mt-6 text-[24px] text-ink">
                Thank you.
              </Display>
              <p className="mt-3 max-w-xs text-[14px] text-muted">
                We’ve received your request and will be in touch shortly to schedule your demo.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-medium text-ink">Full name</span>
                  <input required className={input} value={form.name} onChange={(e) => set('name', e.target.value)} />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-ink">Firm / Company</span>
                  <input required className={input} value={form.firm} onChange={(e) => set('firm', e.target.value)} />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-medium text-ink">Role</span>
                  <input className={input} value={form.role} onChange={(e) => set('role', e.target.value)} />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-ink">Work email</span>
                  <input required type="email" className={input} value={form.email} onChange={(e) => set('email', e.target.value)} />
                </label>
              </div>
              <label className="block">
                <span className="text-[13px] font-medium text-ink">Region</span>
                <select className={input} value={form.region} onChange={(e) => set('region', e.target.value)}>
                  <option>Delhi NCR</option>
                  <option>Mumbai</option>
                  <option>Bengaluru</option>
                  <option>Hyderabad</option>
                  <option>Chennai</option>
                  <option>Kolkata</option>
                  <option>Other (India)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[13px] font-medium text-ink">How can we help?</span>
                <textarea
                  rows={4}
                  className={`${input} resize-none`}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                />
              </label>
              <Button variant="solid" className="mt-2 w-full">
                Request a Demo
              </Button>
              <p className="text-center text-[12px] text-faint">
                By submitting, you agree to Jolly’s privacy policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
