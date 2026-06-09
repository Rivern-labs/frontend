export const demoSources = [
  {
    id: 's1',
    title: 'Non-Disclosure Agreement Guide',
    domain: 'law.cornell.edu',
    excerpt: 'A non-disclosure agreement establishes a confidential relationship and duties around sensitive information.',
    date: 'Mar 12, 2026',
  },
  {
    id: 's2',
    title: 'GDPR Data Processing Contracts',
    domain: 'ico.org.uk',
    excerpt: 'Controllers must use contracts with processors that set out subject matter, duration, instructions, and safeguards.',
    date: 'Feb 28, 2026',
  },
  {
    id: 's3',
    title: 'Trade Secret Protection Under DTSA',
    domain: 'congress.gov',
    excerpt: 'The Defend Trade Secrets Act provides a federal civil cause of action for trade secret misappropriation.',
    date: 'Jan 15, 2026',
  },
];

export const demoThreads = [
  {
    id: 't1',
    title: 'Mutual NDA for EU SaaS Partnership',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'I need to draft a mutual NDA for a SaaS partnership with a data processor in the EU. What key clauses should I include?',
      },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'A mutual NDA for an EU SaaS partnership should clearly define confidential information, limit use to the partnership evaluation, include GDPR Article 28 data processing terms, require commercially reasonable safeguards, and set survival periods for ordinary confidential information and trade secrets. Add breach notice duties, sub-processor restrictions, return or destruction language, and a governing law clause that matches the commercial relationship.',
        sources: demoSources,
        followUps: ['Draft the NDA', 'Explain DPA requirements', 'Compare CA vs EU standards'],
      },
    ],
  },
];

export const suggestedQuestions = [
  'What are the key clauses in an NDA for a startup?',
  'Compare employment laws: California vs Texas',
  'What are the GDPR requirements for data processing?',
  'Draft a non-compete clause for a software engineer',
];

export const libraryPrompts = [
  { section: 'Legal Research', title: 'Case Law Research', desc: 'Find relevant precedents and summarize holdings.', prompt: 'Research relevant case law for [legal issue].' },
  { section: 'Legal Research', title: 'Statute Summary', desc: 'Explain statutory requirements in plain English.', prompt: 'Summarize the statutory requirements for [topic].' },
  { section: 'Legal Research', title: 'Jurisdiction Scan', desc: 'Compare controlling law across target jurisdictions.', prompt: 'Compare how [legal issue] is treated in [jurisdiction A], [jurisdiction B], and [jurisdiction C].' },
  { section: 'Contract Analysis', title: 'NDA Review', desc: 'Spot confidentiality and data-processing risks.', prompt: 'Review this NDA for missing protections and negotiation risks.' },
  { section: 'Contract Analysis', title: 'Clause Rewrite', desc: 'Turn risky language into balanced terms.', prompt: 'Rewrite this clause to be enforceable and balanced.' },
  { section: 'Contract Analysis', title: 'Liability Matrix', desc: 'Compare caps, exclusions, and indemnities.', prompt: 'Create a liability matrix for this agreement.' },
  { section: 'Sales & Business', title: 'Prospect Research', desc: 'Prepare company context for a client call.', prompt: 'Research [company] for a legal services sales call.' },
  { section: 'Sales & Business', title: 'Competitive Analysis', desc: 'Compare vendors or legal positions.', prompt: 'Create a competitive analysis comparing [A] and [B].' },
  { section: 'Sales & Business', title: 'Outreach Draft', desc: 'Draft a polished legal-business email.', prompt: 'Draft a concise outreach email for [audience] about [topic].' },
  { section: 'Compliance & Regulation', title: 'GDPR Checklist', desc: 'Build a practical privacy compliance list.', prompt: 'Create a GDPR data processing compliance checklist.' },
  { section: 'Compliance & Regulation', title: 'SOC 2 Checklist', desc: 'Map evidence needed for SOC 2 Type II.', prompt: 'Create a SOC 2 Type II readiness checklist.' },
  { section: 'Compliance & Regulation', title: 'SEC Summary', desc: 'Summarize regulatory guidance and action items.', prompt: 'Summarize the key regulatory changes in the latest SEC guidance.' },
];

export const draftTemplates = [
  { id: 'nda', icon: 'NDA', name: 'Mutual NDA', category: 'Contracts', desc: 'Two-way confidentiality agreement for partnerships and diligence.' },
  { id: 'msa', icon: 'MSA', name: 'Master Services Agreement', category: 'Commercial', desc: 'Core services terms with payment, IP, warranty, and liability sections.' },
  { id: 'dpa', icon: 'DPA', name: 'Data Processing Addendum', category: 'Privacy', desc: 'GDPR-ready controller and processor obligations.' },
  { id: 'employment', icon: 'EMP', name: 'Employment Offer', category: 'HR', desc: 'Offer letter with role, compensation, benefits, and conditions.' },
];

export const productSettings = {
  user: { name: 'Romit Kumar', email: 'romit@jollyai.com', plan: 'Enterprise' },
  skills: [
    { id: 'sk1', name: 'Legal Contract Review', desc: 'Analyze contracts for legal and commercial risk.', on: true },
    { id: 'sk2', name: 'Legal Compliance', desc: 'Monitor obligations and regulatory requirements.', on: true },
    { id: 'sk3', name: 'Sales Draft Outreach', desc: 'Draft polished client and prospect outreach.', on: true },
    { id: 'sk4', name: 'Data Exploration', desc: 'Ask questions across connected matter data.', on: false },
    { id: 'sk5', name: 'Evidence Brief', desc: 'Compile facts and citations into a brief-ready summary.', on: false },
  ],
  connectors: ['Gmail', 'Google Drive', 'Outlook', 'SharePoint', 'Westlaw', 'PACER', 'LexisNexis', 'DocuSign', 'Slack', 'Salesforce', 'Notion', 'Box'].map((name, index) => ({
    id: `cn${index + 1}`,
    name,
    desc: `Connect ${name} to search and reason over authorized content.`,
    on: index < 2,
  })),
  workflows: ['Research', 'Evidence Brief', 'Contract Redline', 'Compliance Monitor', 'Message Polish', 'Final Pass'].map((name, index) => ({
    id: `wf${index + 1}`,
    name,
    desc: `Run a guided ${name.toLowerCase()} workflow with saved preferences.`,
    on: index < 2,
  })),
};

export const bootstrapFallback = {
  threads: demoThreads,
  libraryPrompts,
  draftTemplates,
  settings: productSettings,
};
