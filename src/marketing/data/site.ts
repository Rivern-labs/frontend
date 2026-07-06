// Marketing content for Jolly — an AI platform for Indian lawyers and law firms.
// Names, firms, and metrics are realistic placeholders until real data is supplied.

export const BRAND = {
  name: 'Jolly',
  tenant: 'Khaitan Varma & Co.',
  tagline: 'AI for Indian legal and professional services.',
  pressEmail: 'press@jolly.legal',
}

export interface Stat {
  value: string
  label: string
}

export const HOME_STATS: Stat[] = [
  { value: '22+', label: 'Hours saved per advocate each month' },
  { value: '18,000+', label: 'Advocates and in-house counsel on Jolly' },
  { value: '600+', label: 'Firms and legal departments' },
  { value: '24', label: 'High Courts covered' },
  { value: '40+', label: 'Practice areas supported' },
]

export interface Testimonial {
  quote: string
  name: string
  title: string
  org: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Jolly reads a 300-page paper book the way a diligent junior would — but in minutes. It surfaces the exact citation with the paragraph number, so I walk into court prepared, not panicked.',
    name: 'Adv. Ananya Reddy',
    title: 'Partner, Disputes',
    org: 'Reddy & Associates, Hyderabad',
  },
  {
    quote:
      'Our in-house team clears vendor contracts against our playbook in an afternoon instead of a week. It understands Indian Stamp Act nuances and GST clauses out of the box.',
    name: 'Vikram Nair',
    title: 'General Counsel',
    org: 'Meridian Industries Ltd.',
  },
  {
    quote:
      'For a firm our size, Jolly is like adding ten associates. We now pitch for mandates we would earlier have turned away.',
    name: 'Adv. Priya Deshmukh',
    title: 'Managing Partner',
    org: 'Deshmukh Legal, Pune',
  },
]

export const USE_CASES: string[] = [
  'Contract Review',
  'Case Law Research',
  'Cause List Tracking',
  'Due Diligence',
  'Drafting & Vetting',
  'Compliance & GST',
  'Deposition Analysis',
]

// Placeholder Indian firm / client names for the logo strip.
export const LOGOS: string[] = [
  'Khaitan Varma & Co.',
  'Reddy & Associates',
  'Deshmukh Legal',
  'Chandrasekhar Law',
  'Iyer & Menon',
  'Sharma Chambers',
  'Bose & Partners',
  'Grover Legal LLP',
]

export interface Cert {
  name: string
  seal: string // short badge label
  href: string
}

export const CERTS: Cert[] = [
  { name: 'SOC 2 Type II', seal: 'SOC 2', href: '#' },
  { name: 'ISO 27001', seal: 'ISO', href: '#' },
  { name: 'DPDP Act 2023', seal: 'DPDP', href: '#' },
  { name: 'ISO 27701', seal: 'ISO', href: '#' },
  { name: 'CERT-In Empanelled', seal: 'CERT-In', href: '#' },
  { name: 'ISO 42001 (AI)', seal: 'ISO', href: '#' },
]
