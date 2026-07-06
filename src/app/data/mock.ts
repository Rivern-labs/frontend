import type {
  Matter, Hearing, Document, CaseLaw, Statute, Template,
  ReviewFinding, Task, UsageStat, ActivityItem, Thread,
} from './types'

/* ------------------------------------------------------------------ *
 * Formatting helpers
 * ------------------------------------------------------------------ */

/** Indian rupee, lakh/crore grouping. */
export function inr(n: number, opts: { paise?: boolean } = {}): string {
  return n.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: opts.paise ? 2 : 0,
  })
}

/** Compact ₹: 1250000 -> "₹12.5L", 45000000 -> "₹4.5Cr". */
export function inrCompact(n: number): string {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(n % 1e7 === 0 ? 0 : 1)}Cr`
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(n % 1e5 === 0 ? 0 : 1)}L`
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(0)}K`
  return `₹${n}`
}

/* ------------------------------------------------------------------ *
 * Matters
 * ------------------------------------------------------------------ */

export const MATTERS: Matter[] = [
  {
    id: 'm1',
    title: 'Reddy Constructions v. Union of India',
    clients: [{ name: 'Reddy Constructions Pvt. Ltd.', role: 'Petitioner' }],
    opposing: [{ name: 'Union of India', role: 'Respondent No. 1' }, { name: 'NHAI', role: 'Respondent No. 2' }],
    court: 'Delhi High Court',
    bench: "Hon'ble Ms. Justice Prathiba M. Singh",
    caseType: 'W.P.(C)',
    caseNo: '4521/2025',
    practiceArea: 'Arbitration',
    stage: 'Arguments',
    nextHearing: '09-07-2026',
    team: ['You', 'Adv. Ananya Reddy', 'Rohit (Jr.)'],
    docsCount: 34,
    updatedAt: '02-07-2026',
    summary:
      'Challenge to termination of an NHAI works contract and invocation of the arbitration clause under the Arbitration & Conciliation Act, 1996. Interim relief sought against encashment of bank guarantee.',
  },
  {
    id: 'm2',
    title: 'Meridian Industries — Vendor MSA Review',
    clients: [{ name: 'Meridian Industries Ltd.', role: 'Client' }],
    opposing: [{ name: 'Nexa Logistics Pvt. Ltd.', role: 'Counterparty' }],
    court: 'Advisory (In-house)',
    practiceArea: 'Commercial Contracts',
    stage: 'Negotiation',
    team: ['You', 'Vikram Nair (GC)'],
    docsCount: 12,
    updatedAt: '03-07-2026',
    summary:
      'Review and negotiation of a Master Services Agreement with a logistics vendor. Focus on indemnity caps, GST gross-up, limitation of liability, and Delhi jurisdiction.',
  },
  {
    id: 'm3',
    title: 'State v. Kabir Khanna',
    clients: [{ name: 'Kabir Khanna', role: 'Accused' }],
    opposing: [{ name: 'State (NCT of Delhi)', role: 'Prosecution' }],
    court: 'Sessions Court, Saket',
    bench: 'Sh. A. K. Verma, ASJ',
    caseType: 'SC',
    caseNo: '211/2026',
    practiceArea: 'Criminal',
    stage: 'Evidence',
    nextHearing: '07-07-2026',
    team: ['You'],
    docsCount: 58,
    updatedAt: '01-07-2026',
    summary:
      'Defence in a cheating and criminal breach of trust matter under the Bharatiya Nyaya Sanhita, 2023. Cross-examination of PW-3 scheduled; bail already granted.',
  },
  {
    id: 'm4',
    title: 'Project Saffron — Acquisition Due Diligence',
    clients: [{ name: 'Aster Capital', role: 'Acquirer' }],
    opposing: [],
    court: 'Advisory (Transaction)',
    practiceArea: 'M&A',
    stage: 'Due Diligence',
    team: ['You', 'Adv. Priya Deshmukh', 'Sneha (Jr.)'],
    docsCount: 146,
    updatedAt: '03-07-2026',
    summary:
      'Buy-side legal due diligence on a Pune-based SaaS target. Reviewing cap table, material contracts, IP assignments, employment, and regulatory (DPDP, FEMA) exposure.',
  },
  {
    id: 'm5',
    title: 'Sharma v. Sharma',
    clients: [{ name: 'Meera Sharma', role: 'Petitioner' }],
    opposing: [{ name: 'Rakesh Sharma', role: 'Respondent' }],
    court: 'Family Court, Bandra',
    caseType: 'HMA',
    caseNo: '883/2025',
    practiceArea: 'Family',
    stage: 'Pleadings',
    nextHearing: '15-07-2026',
    team: ['You', 'Adv. Ananya Reddy'],
    docsCount: 21,
    updatedAt: '28-06-2026',
    summary:
      'Petition for dissolution of marriage under the Hindu Marriage Act, 1955 with interim maintenance under § 24. Mediation referral pending.',
  },
]

export const matterById = (id?: string) => MATTERS.find((m) => m.id === id)

/* ------------------------------------------------------------------ *
 * Hearings / cause list
 * ------------------------------------------------------------------ */

export const HEARINGS: Hearing[] = [
  { id: 'h1', matterId: 'm3', date: '07-07-2026', time: '11:00 AM', court: 'Sessions Court, Saket', itemNo: '14', purpose: 'Cross-examination of PW-3', status: 'Today' },
  { id: 'h2', matterId: 'm1', date: '09-07-2026', time: '10:30 AM', court: 'Delhi High Court', itemNo: '32', purpose: 'Final arguments on interim relief', status: 'Upcoming' },
  { id: 'h3', matterId: 'm5', date: '15-07-2026', time: '02:00 PM', court: 'Family Court, Bandra', itemNo: '7', purpose: 'Reply to interim maintenance', status: 'Upcoming' },
  { id: 'h4', matterId: 'm1', date: '24-06-2026', time: '10:30 AM', court: 'Delhi High Court', itemNo: '19', purpose: 'Directions', status: 'Adjourned' },
]

export const todaysHearings = () => HEARINGS.filter((h) => h.status === 'Today')
export const upcomingHearings = () => HEARINGS.filter((h) => h.status === 'Today' || h.status === 'Upcoming')
export const hearingsForMatter = (id: string) => HEARINGS.filter((h) => h.matterId === id)

/* ------------------------------------------------------------------ *
 * Documents
 * ------------------------------------------------------------------ */

export const DOCUMENTS: Document[] = [
  { id: 'd1', matterId: 'm1', name: 'Writ Petition (final).pdf', type: 'PDF', sizeKB: 842, uploadedAt: '20-06-2026', tags: ['Pleading'] },
  { id: 'd2', matterId: 'm1', name: 'Works Contract dated 12-03-2022.pdf', type: 'PDF', sizeKB: 3120, uploadedAt: '18-06-2026', tags: ['Contract'] },
  { id: 'd3', matterId: 'm1', name: 'Bank Guarantee.pdf', type: 'PDF', sizeKB: 410, uploadedAt: '18-06-2026', tags: ['Annexure'] },
  { id: 'd4', matterId: 'm2', name: 'Nexa MSA v3 (markup).docx', type: 'DOCX', sizeKB: 220, uploadedAt: '01-07-2026', tags: ['Contract', 'Draft'] },
  { id: 'd5', matterId: 'm4', name: 'Target Cap Table.xlsx', type: 'Sheet', sizeKB: 96, uploadedAt: '30-06-2026', tags: ['Diligence'] },
  { id: 'd6', matterId: 'm4', name: 'Material Contracts', type: 'Folder', uploadedAt: '29-06-2026', tags: [] },
  { id: 'd7', matterId: 'm3', name: 'Chargesheet.pdf', type: 'PDF', sizeKB: 5400, uploadedAt: '10-06-2026', tags: ['Prosecution'] },
]

export const docsForMatter = (id: string) => DOCUMENTS.filter((d) => d.matterId === id)

/* ------------------------------------------------------------------ *
 * Case law (illustrative headnotes — not reproduced reporter text)
 * ------------------------------------------------------------------ */

export const CASE_LAW: CaseLaw[] = [
  {
    id: 'c1',
    parties: 'Vishaka v. State of Rajasthan',
    citation: '(1997) 6 SCC 241',
    court: 'Supreme Court of India',
    year: 1997,
    judges: ['CJI J.S. Verma', 'Sujata V. Manohar J.', 'B.N. Kirpal J.'],
    practiceArea: 'Constitutional',
    headnote: 'Guidelines against sexual harassment at the workplace laid down under Articles 14, 19 and 21 pending legislation.',
    held: 'In the absence of enacted law, international conventions may be read into fundamental rights to fill the gap; binding guidelines issued under Article 141.',
    keyParas: [
      { no: '¶7', text: 'The fundamental right to carry on any occupation is dependent on the availability of a safe working environment.' },
      { no: '¶12', text: 'These guidelines are to be treated as law declared under Article 141 of the Constitution.' },
    ],
    statutesReferred: ['Constitution of India, Art. 14', 'Constitution of India, Art. 21', 'Constitution of India, Art. 141'],
    citedByCount: 4120,
  },
  {
    id: 'c2',
    parties: 'BALCO v. Kaiser Aluminium Technical Services',
    citation: '(2012) 9 SCC 552',
    court: 'Supreme Court of India',
    year: 2012,
    judges: ['S.H. Kapadia CJI', 'D.K. Jain J.', 'Surinder Singh Nijjar J.'],
    practiceArea: 'Arbitration',
    headnote: 'Part I of the Arbitration & Conciliation Act, 1996 has no application to arbitrations seated outside India.',
    held: 'Indian courts have no supervisory jurisdiction over foreign-seated arbitrations; the seat determines the curial law. Prospective overruling of Bhatia International.',
    keyParas: [
      { no: '¶75', text: 'The legislature has intentionally given jurisdiction to two courts — the seat court and the cause-of-action court.' },
      { no: '¶196', text: 'Part I is applicable only to arbitrations which take place within the territory of India.' },
    ],
    statutesReferred: ['Arbitration & Conciliation Act, 1996, § 2(2)', 'Arbitration & Conciliation Act, 1996, § 9'],
    citedByCount: 2870,
  },
  {
    id: 'c3',
    parties: 'Hindustan Construction Co. v. Union of India',
    citation: '(2020) 17 SCC 324',
    court: 'Supreme Court of India',
    year: 2019,
    judges: ['R.F. Nariman J.', 'Surya Kant J.', 'V. Ramasubramanian J.'],
    practiceArea: 'Arbitration',
    headnote: 'Automatic stay on enforcement of arbitral awards upon a § 34 challenge struck down.',
    held: 'The 2015 amendment removing automatic stay applies; deposit conditions may be imposed. Encashment of bank guarantee not stayed merely by pendency of challenge.',
    keyParas: [
      { no: '¶52', text: 'An arbitral award does not become unexecutable merely because a Section 34 petition has been filed.' },
    ],
    statutesReferred: ['Arbitration & Conciliation Act, 1996, § 34', 'Arbitration & Conciliation Act, 1996, § 36'],
    citedByCount: 1340,
  },
  {
    id: 'c4',
    parties: 'Central Inland Water Transport Corp. v. Brojo Nath Ganguly',
    citation: '(1986) 3 SCC 156',
    court: 'Supreme Court of India',
    year: 1986,
    judges: ['D.P. Madon J.', 'A.P. Sen J.'],
    practiceArea: 'Contract',
    headnote: 'An unconscionable term in a contract between parties of unequal bargaining power is void under § 23 of the Contract Act as opposed to public policy.',
    held: 'Courts may refuse to enforce unfair and unreasonable clauses where there is gross inequality of bargaining power.',
    keyParas: [
      { no: '¶89', text: 'The principle of unconscionability applies where the inequality of bargaining power is such that one party has no real choice.' },
    ],
    statutesReferred: ['Indian Contract Act, 1872, § 23'],
    citedByCount: 1980,
  },
]

export const caseById = (id: string) => CASE_LAW.find((c) => c.id === id)

/* ------------------------------------------------------------------ *
 * Statutes (illustrative)
 * ------------------------------------------------------------------ */

export const STATUTES: Statute[] = [
  {
    id: 's1',
    act: 'Arbitration & Conciliation Act, 1996',
    section: '§ 9',
    title: 'Interim measures by Court',
    text: 'A party may, before or during arbitral proceedings or at any time after the making of the arbitral award but before it is enforced, apply to a Court for interim measures of protection, including securing the amount in dispute and preservation of property.',
    crossRefs: ['§ 17', '§ 36'],
  },
  {
    id: 's2',
    act: 'Indian Contract Act, 1872',
    section: '§ 73',
    title: 'Compensation for loss caused by breach',
    text: 'When a contract has been broken, the party who suffers is entitled to receive compensation for any loss or damage caused which naturally arose in the usual course of things, or which the parties knew to be likely at the time they made the contract. Remote and indirect loss is not recoverable.',
    crossRefs: ['§ 74'],
  },
  {
    id: 's3',
    act: 'Bharatiya Nyaya Sanhita, 2023',
    section: '§ 318',
    title: 'Cheating',
    text: 'Whoever, by deceiving any person, fraudulently or dishonestly induces the person so deceived to deliver any property, or to consent that any person shall retain any property, is said to cheat.',
    crossRefs: ['§ 316 (Criminal breach of trust)'],
  },
  {
    id: 's4',
    act: 'Digital Personal Data Protection Act, 2023',
    section: '§ 8',
    title: 'General obligations of Data Fiduciary',
    text: 'A Data Fiduciary shall be responsible for complying with the provisions of this Act in respect of any processing undertaken by it or on its behalf by a Data Processor, and shall implement appropriate technical and organisational measures.',
    crossRefs: ['§ 6 (Consent)', '§ 9'],
  },
]

export const statuteById = (id: string) => STATUTES.find((s) => s.id === id)

/* ------------------------------------------------------------------ *
 * Templates (Indian document types)
 * ------------------------------------------------------------------ */

export const TEMPLATES: Template[] = [
  {
    id: 't1',
    name: 'Legal Notice',
    docType: 'Notice',
    practiceArea: 'Litigation',
    description: 'Statutory / pre-litigation notice under the Indian Contract Act or a special statute.',
    fields: [
      { name: 'sender', label: "Client (sender)", placeholder: 'Reddy Constructions Pvt. Ltd.' },
      { name: 'recipient', label: 'Addressee', placeholder: 'Nexa Logistics Pvt. Ltd.' },
      { name: 'facts', label: 'Facts & default', type: 'textarea', placeholder: 'Non-payment of ₹42,00,000 against Invoice No…' },
      { name: 'demand', label: 'Demand', placeholder: 'Payment within 15 days' },
    ],
    bodyTemplate:
      'LEGAL NOTICE\n\nUnder instructions from and on behalf of my client, {{sender}}, I hereby serve upon you, {{recipient}}, the following notice:\n\n1. That {{facts}}\n\n2. You are hereby called upon to {{demand}}, failing which my client shall be constrained to initiate appropriate civil and criminal proceedings against you at your risk as to costs and consequences.',
  },
  {
    id: 't2',
    name: 'Vakalatnama',
    docType: 'Court Filing',
    practiceArea: 'Litigation',
    description: 'Authority to appear and act, for filing before any court in India.',
    fields: [
      { name: 'client', label: 'Client', placeholder: 'Kabir Khanna' },
      { name: 'court', label: 'Court', placeholder: 'Sessions Court, Saket' },
      { name: 'caseNo', label: 'Case No.', placeholder: 'SC 211/2026' },
    ],
    bodyTemplate:
      'IN THE {{court}}\n\nIn the matter of {{caseNo}}\n\nI, {{client}}, do hereby appoint and retain the below-named advocate to appear, act and plead on my behalf in the above matter and to do all acts necessary in connection therewith.',
  },
  {
    id: 't3',
    name: 'Master Services Agreement',
    docType: 'Contract',
    practiceArea: 'Commercial',
    description: 'India-law MSA with GST, indemnity, LoL and arbitration clauses.',
    fields: [
      { name: 'party1', label: 'Service Provider', placeholder: 'Nexa Logistics Pvt. Ltd.' },
      { name: 'party2', label: 'Customer', placeholder: 'Meridian Industries Ltd.' },
      { name: 'seat', label: 'Arbitration seat', placeholder: 'New Delhi' },
    ],
    bodyTemplate:
      'MASTER SERVICES AGREEMENT\n\nThis Agreement is made between {{party1}} ("Service Provider") and {{party2}} ("Customer").\n\n1. GST: All fees are exclusive of GST, which shall be charged at the applicable rate.\n\n2. Limitation of Liability: Neither party shall be liable for indirect or consequential loss; aggregate liability capped at fees paid in the preceding 12 months.\n\n3. Dispute Resolution: Arbitration under the Arbitration & Conciliation Act, 1996, seat at {{seat}}, courts at {{seat}} to have exclusive jurisdiction.',
  },
  {
    id: 't4',
    name: 'Bail Application',
    docType: 'Court Filing',
    practiceArea: 'Criminal',
    description: 'Regular bail application under the BNSS, 2023.',
    fields: [
      { name: 'applicant', label: 'Applicant / Accused', placeholder: 'Kabir Khanna' },
      { name: 'fir', label: 'FIR No. & PS', placeholder: 'FIR 88/2026, PS Saket' },
      { name: 'grounds', label: 'Grounds', type: 'textarea', placeholder: 'Applicant has clean antecedents; investigation complete…' },
    ],
    bodyTemplate:
      'APPLICATION FOR REGULAR BAIL UNDER THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023\n\nApplicant: {{applicant}}\nArising out of {{fir}}\n\nGrounds: {{grounds}}\n\nIt is therefore prayed that the Applicant be released on bail on such terms as this Hon\'ble Court deems fit.',
  },
]

export const templateById = (id: string) => TEMPLATES.find((t) => t.id === id)

/* ------------------------------------------------------------------ *
 * Contract review findings (Nexa MSA)
 * ------------------------------------------------------------------ */

export const REVIEW_FINDINGS: ReviewFinding[] = [
  { clause: 'Limitation of Liability (Cl. 11)', verdict: 'risk', flag: 'LoL', rationale: 'Liability cap is set at fees of the last 3 months — below your playbook floor of 12 months’ fees.', suggestion: 'Raise cap to aggregate fees paid in the preceding 12 months; carve out confidentiality and indemnity breaches.' },
  { clause: 'Indemnity (Cl. 12)', verdict: 'risk', flag: 'Indemnity', rationale: 'Indemnity is one-sided in favour of the Service Provider only.', suggestion: 'Make indemnity mutual for third-party IP and data-protection claims.' },
  { clause: 'GST & Taxes (Cl. 5)', verdict: 'review', flag: 'GST', rationale: 'Silent on who bears GST rate changes and on TDS gross-up.', suggestion: 'Add: fees exclusive of GST; any change in rate to customer’s account; TDS to be deducted as per law.' },
  { clause: 'Governing Law & Jurisdiction (Cl. 18)', verdict: 'review', flag: 'Jurisdiction', rationale: 'Names Mumbai courts though both parties and performance are in Delhi.', suggestion: 'Align seat and exclusive jurisdiction to New Delhi.' },
  { clause: 'Confidentiality (Cl. 9)', verdict: 'ok', rationale: 'Mutual, survives termination for 3 years — consistent with playbook.' },
  { clause: 'Term & Termination (Cl. 3)', verdict: 'ok', rationale: '30-day termination for convenience with transition assistance — acceptable.' },
  { clause: 'Data Protection (Cl. 15)', verdict: 'review', flag: 'DPDP', rationale: 'References the repealed SPDI Rules, not the DPDP Act, 2023.', suggestion: 'Update to reflect Data Fiduciary/Processor obligations under the DPDP Act, 2023.' },
]

/* ------------------------------------------------------------------ *
 * Tasks, activity, usage
 * ------------------------------------------------------------------ */

export const TASKS: Task[] = [
  { id: 'k1', matterId: 'm3', title: 'Prepare cross-examination questions for PW-3', due: '06-07-2026', done: false, priority: 'High' },
  { id: 'k2', matterId: 'm1', title: 'Finalise written submissions on interim relief', due: '08-07-2026', done: false, priority: 'High' },
  { id: 'k3', matterId: 'm2', title: 'Send revised MSA markup to Vikram', due: '05-07-2026', done: false, priority: 'Medium' },
  { id: 'k4', matterId: 'm4', title: 'Complete DPDP exposure note for Project Saffron', due: '10-07-2026', done: false, priority: 'Medium' },
  { id: 'k5', matterId: 'm5', title: 'Draft reply to interim maintenance application', due: '12-07-2026', done: false, priority: 'Low' },
]

export const ACTIVITY: ActivityItem[] = [
  { id: 'a1', who: 'Adv. Ananya Reddy', action: 'added 3 documents to', target: 'Reddy Constructions v. UoI', when: '2h ago' },
  { id: 'a2', who: 'You', action: 'ran contract review on', target: 'Nexa MSA v3', when: '4h ago' },
  { id: 'a3', who: 'Rohit (Jr.)', action: 'saved a citation to', target: 'Reddy Constructions v. UoI', when: 'Yesterday' },
  { id: 'a4', who: 'Sneha (Jr.)', action: 'uploaded 40 files to', target: 'Project Saffron', when: 'Yesterday' },
]

export const USAGE: UsageStat[] = [
  { product: 'Assistant', hoursSaved: 142, valueINR: 7100000, activeUsers: 28 },
  { product: 'Research', hoursSaved: 96, valueINR: 4800000, activeUsers: 22 },
  { product: 'Drafting', hoursSaved: 88, valueINR: 4400000, activeUsers: 19 },
  { product: 'Contracts', hoursSaved: 64, valueINR: 3200000, activeUsers: 14 },
  { product: 'Library', hoursSaved: 40, valueINR: 2000000, activeUsers: 26 },
]

/* ------------------------------------------------------------------ *
 * Seed assistant threads
 * ------------------------------------------------------------------ */

export const THREADS: Thread[] = [
  {
    id: 'th1',
    matterId: 'm1',
    title: 'Can the bank guarantee be encashed during a § 34 challenge?',
    updatedAt: '02-07-2026',
    messages: [],
  },
]
