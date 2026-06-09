const DEMO_MSG_USER = "I need to draft a mutual NDA for a SaaS partnership with a data processor in the EU. What key clauses should I include?";
const DEMO_MSG_AI = `Great question. A mutual NDA for an EU SaaS partnership should include these key clauses:

<strong>1. Definition of Confidential Information</strong>
Clearly define what constitutes confidential information, including software APIs, customer data, pricing structures, and trade secrets. GDPR Article 4(1) references should be incorporated.

<strong>2. Purpose Limitation</strong>
Specify that the receiving party may only use confidential information for evaluating the potential partnership. This aligns with GDPR Art. 5(1)(b) data minimization principles.

<strong>3. Data Processing Addendum (DPA)</strong>
Since the partner will process EU personal data, you need a DPA under GDPR Art. 28. Key terms include: processing instructions, data breach notification (72 hours), and sub-processor authorization.

<strong>4. Standard of Care</strong>
Require the receiving party to protect confidential info using "reasonable care" but no less than the care used for their own similar information. Some jurisdictions require a "commercially reasonable" standard.

<strong>5. Term and Survival</strong>
NDA obligations typically survive 2–5 years, with trade secret protections lasting indefinitely (or as long as the info remains a trade secret under relevant law).

<strong>6. Jurisdiction</strong>
Specify governing law and venue. For an EU partnership, Irish or English law with arbitration in a neutral venue is common.

Would you like me to draft a specific clause or generate a full NDA template using the Draft tool?`;

const IS_SIGNED_IN = localStorage.getItem('jollyai_signed_in') === 'true';
const FIRST_VISIT = !IS_SIGNED_IN && !localStorage.getItem('jollyai_visited');
if (FIRST_VISIT) localStorage.setItem('jollyai_visited', '1');
let isAuthenticated = IS_SIGNED_IN;

const STATE = {
  threads: FIRST_VISIT ? [] : [
    {
      id: 't1',
      title: 'Mutual NDA for EU SaaS Partnership',
      messages: [
        { role: 'user', content: DEMO_MSG_USER },
        { role: 'assistant', content: DEMO_MSG_AI, followUps: ['Draft the NDA', 'Explain DPA requirements', 'Compare CA vs EU standards', 'List governing law options'] },
      ],
    },
  ],
  activeThreadId: FIRST_VISIT ? null : 't1',
  isSearching: false,
  sidebarOpen: true,
  sourcesOpen: false,
  sources: [],
  spaces: [
    { id: 'sp1', name: 'Acme Corp Merger', color: '#1e3a5f', files: [], threads: [] },
    { id: 'sp2', name: 'Q1 Compliance Review', color: '#5a4a32', files: [], threads: [] },
  ],
  activeSpaceId: null,
  customizeOpen: false,
  skills: [
    { id: 'sk1', name: 'Legal Contract Review', desc: 'Review and analyze legal contracts for risk and compliance', on: true },
    { id: 'sk2', name: 'Legal Compliance', desc: 'Regulatory compliance verification and monitoring', on: true },
    { id: 'sk3', name: 'Sales Draft Outreach', desc: 'Generate personalized sales outreach drafts', on: true },
    { id: 'sk4', name: 'Sales Course Prep', desc: 'Prepare sales training materials and courses', on: false },
    { id: 'sk5', name: 'Data Exploration', desc: 'Explore and analyze data with natural language queries', on: false },
  ],
  connectors: [
    { id: 'cn1', name: 'Gmail', desc: 'Connect your Gmail inbox for email search and analysis', on: true },
    { id: 'cn2', name: 'Google Calendar', desc: 'Sync calendar events and scheduling', on: true },
    { id: 'cn3', name: 'Outlook', desc: 'Microsoft Outlook email and calendar integration', on: false },
    { id: 'cn4', name: 'Claude.ai', desc: 'Connect Claude.ai for cross-assistant collaboration', on: false },
    { id: 'cn5', name: 'Apollo.io', desc: 'Sales intelligence and prospect data', on: false },
    { id: 'cn6', name: 'Salesforce', desc: 'CRM data, contacts, and deal pipeline', on: false },
    { id: 'cn7', name: 'Notion', desc: 'Access your Notion docs, wikis, and databases', on: false },
    { id: 'cn8', name: 'Slack', desc: 'Search and analyze Slack messages and channels', on: false },
    { id: 'cn9', name: 'Google Drive', desc: 'Search and analyze documents in Google Drive', on: false },
    { id: 'cn10', name: 'SharePoint', desc: 'Microsoft SharePoint document management', on: false },
    { id: 'cn11', name: 'Dropbox', desc: 'Access files and folders from Dropbox', on: false },
    { id: 'cn12', name: 'Box', desc: 'Enterprise content management platform', on: false },
    { id: 'cn13', name: 'OneDrive', desc: 'Microsoft OneDrive cloud storage', on: false },
    { id: 'cn14', name: 'Confluence', desc: 'Atlassian Confluence wiki and documentation', on: false },
    { id: 'cn15', name: 'Jira', desc: 'Project management and issue tracking', on: false },
    { id: 'cn16', name: 'HubSpot', desc: 'Marketing, sales, and service CRM', on: false },
    { id: 'cn17', name: 'DocuSign', desc: 'E-signature and agreement management', on: false },
    { id: 'cn18', name: 'Westlaw', desc: 'Legal research database integration', on: false },
    { id: 'cn19', name: 'PACER', desc: 'Federal court records and docket search', on: false },
    { id: 'cn20', name: 'LexisNexis', desc: 'Legal research and business intelligence', on: false },
    { id: 'cn21', name: 'GitHub', desc: 'Code repositories and issue tracking', on: false },
    { id: 'cn22', name: 'GitLab', desc: 'DevOps and repository management', on: false },
    { id: 'cn23', name: 'Linear', desc: 'Issue tracking and project management', on: false },
    { id: 'cn24', name: 'Asana', desc: 'Work management and team collaboration', on: false },
    { id: 'cn25', name: 'Trello', desc: 'Visual project management with boards', on: false },
    { id: 'cn26', name: 'Discord', desc: 'Community chat and channel search', on: false },
    { id: 'cn27', name: 'Telegram', desc: 'Messaging platform integration', on: false },
    { id: 'cn28', name: 'WhatsApp', desc: 'WhatsApp message search and analysis', on: false },
    { id: 'cn29', name: 'Zendesk', desc: 'Customer support ticket analysis', on: false },
    { id: 'cn30', name: 'Intercom', desc: 'Customer messaging and support', on: false },
    { id: 'cn31', name: 'Stripe', desc: 'Payment processing and transaction data', on: false },
    { id: 'cn32', name: 'QuickBooks', desc: 'Accounting and financial data', on: false },
  ],
  workflowCategories: [
    {
      name: 'Research',
      items: [
        { id: 'wf1', name: 'Research', desc: 'Conduct comprehensive legal and business research', on: true },
        { id: 'wf2', name: 'Key Driver Analysis', desc: 'Identify key drivers and influencing factors', on: true },
        { id: 'wf3', name: 'Evidence Brief', desc: 'Compile evidence summaries for legal briefs', on: false },
        { id: 'wf4', name: 'Intelligence Monitor', desc: 'Monitor intelligence sources for relevant updates', on: false },
        { id: 'wf5', name: 'Sourcing Screen', desc: 'Screen potential sources and vendors', on: false },
        { id: 'wf6', name: 'Product Teardown', desc: 'Analyze product features, pricing, and positioning', on: false },
        { id: 'wf7', name: 'Equity Research Council', desc: 'Equity research and market analysis', on: false },
      ]
    },
    {
      name: 'Utility',
      items: [
        { id: 'wf8', name: 'Prompt Refinement', desc: 'Refine and optimize AI prompts for better outputs', on: false },
        { id: 'wf9', name: 'Message Polish', desc: 'Polish and improve message tone and clarity', on: false },
      ]
    },
    {
      name: 'Sales',
      items: [
        { id: 'wf10', name: 'Prospect Research', desc: 'Research sales prospects and companies', on: false },
        { id: 'wf11', name: 'Outlook Message Account', desc: 'Compose and manage Outlook messages', on: false },
        { id: 'wf12', name: 'Outlook Account Profile', desc: 'Build and manage Outlook account profiles', on: false },
        { id: 'wf13', name: 'Customer Demo', desc: 'Prepare and run customer demo scripts', on: false },
        { id: 'wf14', name: 'Competitive Intelligence', desc: 'Gather and analyze competitive intelligence', on: false },
      ]
    },
    {
      name: 'Writing',
      items: [
        { id: 'wf15', name: 'Message Polish', desc: 'Polish written messages for clarity and impact', on: false },
        { id: 'wf16', name: 'Document Summary', desc: 'Generate concise summaries of documents', on: false },
      ]
    },
    {
      name: 'Legal',
      items: [
        { id: 'wf17', name: 'Final Pass', desc: 'Final legal review and quality check', on: false },
      ]
    },
  ],
  sharePeople: [
    { id: 'sp1', name: 'Romit Kumar', email: 'romit@jollyai.com', role: 'owner', initials: 'RK' },
    { id: 'sp2', name: 'Alice Smith', email: 'alice@lawfirm.com', role: 'editor', initials: 'AS' },
    { id: 'sp3', name: 'Bob Jones', email: 'bob@corp.com', role: 'viewer', initials: 'BJ' },
  ],
};

const MOCK_SOURCES = [
  {
    id: 's1',
    title: 'Non-Disclosure Agreement Guide | Cornell LII',
    domain: 'law.cornell.edu',
    excerpt: 'A non-disclosure agreement (NDA) is a legally binding contract that establishes a confidential relationship. The party or parties signing the agreement agree that sensitive information they may obtain will not be shared with any third party.',
    date: 'Mar 12, 2026',
    url: '#',
  },
  {
    id: 's2',
    title: 'Key Clauses in Startup NDAs | LegalZoom',
    domain: 'legalzoom.com',
    excerpt: 'Startup NDAs typically include: definition of confidential information, exclusions from confidential information, obligations of receiving party, time periods, and jurisdictions.',
    date: 'Feb 28, 2026',
    url: '#',
  },
  {
    id: 's3',
    title: 'Trade Secrets Protection Under DTSA',
    domain: 'congress.gov',
    excerpt: 'The Defend Trade Secrets Act of 2016 provides a federal private right of action for trade secret misappropriation, creating uniform protection across state lines.',
    date: 'Jan 15, 2026',
    url: '#',
  },
  {
    id: 's4',
    title: 'Mutual vs. Unilateral NDAs | TechGC',
    domain: 'techgc.com',
    excerpt: 'In a mutual NDA, both parties agree to protect each others confidential information. In a unilateral NDA, only one party discloses while the other receives and agrees to protect.',
    date: 'Mar 5, 2026',
    url: '#',
  },
  {
    id: 's5',
    title: 'California Employee Non-Compete Law | CA.gov',
    domain: 'leginfo.legislature.ca.gov',
    excerpt: 'California Business and Professions Code Section 16600 voids most non-compete agreements, with limited exceptions for sale of business and dissolution of partnership.',
    date: 'Feb 10, 2026',
    url: '#',
  },
  {
    id: 's6',
    title: 'GDPR Data Processing Requirements | ICO',
    domain: 'ico.org.uk',
    excerpt: 'Under Article 6 of the GDPR, processing of personal data is lawful only if and to the extent at least one of six specified bases applies, including consent, contract, legal obligation, vital interests, public task, and legitimate interests.',
    date: 'Jan 8, 2026',
    url: '#',
  },
];

const QUERY_RESPONSES = {
  'What are the key clauses in an NDA for a startup?': {
    answer: `A well-structured NDA for a startup should include the following key clauses:

**1. Definition of Confidential Information**
This is the foundation of the NDA. It must clearly define what constitutes confidential information, including written (marked as confidential) and oral disclosures (summarized in writing within 30 days)[1]. A well-drafted definition should also include information that a reasonable person would understand to be confidential given the nature of the disclosure.

**2. Exclusions from Confidential Information**
Standard exclusions apply to information that:
<ul>
  <li>Is or becomes publicly available through no fault of the receiving party</li>
  <li>Was already known to the receiving party prior to disclosure</li>
  <li>Is independently developed by the receiving party without use of the disclosing party's confidential information</li>
  <li>Is rightfully obtained from a third party without restriction</li>
</ul>

**3. Obligations of the Receiving Party**
The receiving party must agree to:
<ul>
  <li>Maintain confidentiality using reasonable care (at least the same degree of care as for their own confidential information)</li>
  <li>Limit access to those with a genuine need to know</li>
  <li>Not disclose without prior written consent</li>
  <li>Return or destroy confidential information upon request</li>
</ul>

**4. Time Period**
Most startup NDAs have a term of 2–5 years for the confidentiality obligation. Trade secrets may be protected indefinitely under applicable law[3].

**5. Jurisdiction and Governing Law**
Specify which state's law governs the agreement. Most VC-backed startups in Delaware include Delaware law. For operations in California, be mindful that certain restrictive covenants may be void under California law[5].

**6. Permitted Disclosures**
Include carve-outs for disclosures required by law, court order, or regulatory authority, provided the receiving party gives prompt notice.`,
    title: 'Key NDA Clauses for Startups',
  },
  'Compare employment laws: California vs Texas': {
    answer: `California and Texas take fundamentally different approaches to employment law. Here are the critical differences:

**At-Will Employment**
Both states are at-will employment jurisdictions, meaning either party may terminate the employment relationship at any time without cause. However, California's public policy exceptions are broader, covering more protected categories[5].

**Non-Compete Agreements**
California <strong>voids nearly all non-compete agreements</strong> under Business and Professions Code Section 16600, with limited exceptions for the sale of a business or dissolution of a partnership. Texas enforces non-competes as long as they are reasonable in scope, geography, and duration[1].

**Wage and Hour**
California law requires:
<ul>
  <li><strong>Overtime pay</strong> after 8 hours per day (not just 40 per week)</li>
  <li><strong>Meal breaks</strong> of 30 minutes for shifts over 5 hours</li>
  <li><strong>Rest breaks</strong> of 10 minutes per 4 hours worked</li>
  <li><strong>Minimum wage</strong> of $16.00/hour (2024, higher in certain cities)</li>
</ul>
Texas follows federal FLSA standards only: overtime after 40 hours/week, no state meal or rest break requirements, minimum wage at the federal rate of $7.25/hour[2].

**Paid Leave**
California mandates paid sick leave (1 hour per 30 hours worked), Paid Family Leave (PFL), State Disability Insurance (SDI), and disability insurance. Texas has no state paid leave requirements[4].

**Anti-Discrimination Protections**
California's Fair Employment and Housing Act (FEHA) covers more protected characteristics than federal law and applies to employers with 5+ employees. Texas follows federal Title VII and applies to 15+ employees.

**Key Takeaway**: Companies operating in both states need two distinct employment policies, especially for remote/hybrid workforces. California's regulatory burden is substantially higher, which directly affects compliance costs and operational complexity.`,
    title: 'CA vs TX Employment Law Comparison',
  },
  'What are the GDPR requirements for data processing?': {
    answer: `Under Article 6 of the GDPR, data processing is lawful only if one of six legal bases applies[6]:

**The Six Lawful Bases for Processing**

<ol>
  <li><strong>Consent</strong> — The data subject has given clear, unambiguous consent for a specific purpose. Must be freely given, specific, informed, and withdrawable at any time.</li>
  <li><strong>Contract</strong> — Processing is necessary for performing a contract with the data subject or taking steps at their request before entering a contract.</li>
  <li><strong>Legal Obligation</strong> — Processing is necessary to comply with a legal obligation (e.g., tax reporting, anti-money laundering checks).</li>
  <li><strong>Vital Interests</strong> — Processing is necessary to protect someone's life (typically used in emergency medical situations).</li>
  <li><strong>Public Task</strong> — Processing is necessary for official functions or tasks carried out in the public interest.</li>
  <li><strong>Legitimate Interests</strong> — Processing is necessary for the legitimate interests of the controller or a third party, unless overridden by the data subject's rights (most flexible but requires a Legitimate Interests Assessment).</li>
</ol>

**Key Compliance Requirements**

Beyond establishing a lawful basis, organizations must:
<ul>
  <li><strong>Provide privacy notices</strong> that clearly inform data subjects what data is collected and why</li>
  <li><strong>Implement Data Protection by Design and Default</strong> under Article 25</li>
  <li><strong>Conduct Data Protection Impact Assessments</strong> (DPIAs) for high-risk processing</li>
  <li><strong>Appoint a Data Protection Officer</strong> if processing involves large-scale monitoring or special categories of data</li>
  <li><strong>Maintain records of processing activities</strong> (Article 30)</li>
  <li><strong>Report personal data breaches</strong> to the supervisory authority within 72 hours (Article 33)</li>
  <li><strong>Honor data subject rights</strong> including access, rectification, erasure, restriction, portability, and objection</li>
</ul>

**Penalties**: Fines up to €20 million or 4% of annual global turnover, whichever is higher.`,
    title: 'GDPR Compliance Requirements',
  },
  'Draft a non-compete clause for a software engineer': {
    answer: `<blockquote class="legal-quote">
<strong>IMPORTANT NOTE:</strong> Non-compete clauses are void or severely restricted in California, Minnesota, Oklahoma, North Dakota, and Washington D.C. as of 2024–2026. This draft is provided for jurisdictions where non-competes are enforceable when reasonable. Always consult with local counsel.
</blockquote>

**Sample Non-Competition Clause**

> *"In consideration of the specialized training, access to proprietary technology, and confidential information provided to Employee, Employee agrees that during the term of employment and for a period of <strong>twelve (12) months</strong> following the termination of employment for any reason, Employee shall not, directly or indirectly, within the <strong>Restricted Territory</strong>, engage in or provide services (whether as employee, consultant, director, or otherwise) to any business that develops or provides <strong>Competing Services</strong>."*

**Key Elements to Customize**

<ol>
  <li><strong>Duration</strong> — 6–12 months is generally considered reasonable; 18+ months triggers stricter scrutiny</li>
  <li><strong>Geographic Scope</strong> — Should be tied to where the employee actually worked or had market impact</li>
  <li><strong>Definition of Competing Services</strong> — Must be specific to the employer's actual business, not boilerplate</li>
  <li><strong>Consideration</strong> — In many states, a non-compete signed <em>after</em> employment begins requires additional consideration (bonus, promotion, equity grant)</li>
</ol>

**Enforceability Factors**

Courts typically evaluate:
<ul>
  <li>Whether the restriction protects a legitimate business interest (not merely preventing competition)</li>
  <li>Whether the scope is no broader than necessary to protect that interest</li>
  <li>Whether the restriction unduly burdens the employee's ability to earn a living</li>
  <li>Whether the restriction harms the public interest</li>
</ul>

**Alternatives to Consider**
- Non-solicitation agreements (often more enforceable)
- Garden leave clauses (employee receives pay during the restricted period)
- Confidentiality agreements (always enforceable regardless of jurisdiction)`,
    title: 'Non-Compete Drafting Guide',
  },
};

const FOLLOW_UPS_DEFAULT = [
  'What is the statute of limitations on this?',
  'Are there any recent court rulings on this?',
  'What are the penalties for non-compliance?',
  'How does this apply to Delaware entities?',
  'Draft a template clause for this issue',
];

const MOCK_ANSWERS = [
  `Based on established legal principles and current case law, here is the analysis:

**Applicable Legal Framework**

The analysis under governing law requires careful consideration of the specific factual circumstances. Courts have consistently held that when evaluating such matters, the totality of circumstances test applies[1].

Three primary factors emerge from the relevant jurisprudence:
<ol>
  <li><strong>The scope of the obligation</strong> — defined by the original agreement between parties</li>
  <li><strong>The reasonableness standard</strong> — as applied under the relevant state statute[5]</li>
  <li><strong>The public interest consideration</strong> — courts weigh the broader impact on third parties</li>
</ol>

**Recent Developments**

As of early 2026, several jurisdictions have issued rulings that refine the application of these principles[3]. The trend suggests increasing judicial scrutiny of boilerplate provisions and a preference for negotiated, specific terms.

**Practical Recommendations**
<ul>
  <li>Review existing agreements to ensure they align with current standards</li>
  <li>Consider jurisdiction-specific requirements before taking action</li>
  <li>Document the business rationale for any restrictive provisions</li>
  <li>Seek local counsel for matters involving multiple states</li>
</ul>`,
];

const DRAFT_TEMPLATES = [
  { id: 'nda', name: 'Non-Disclosure Agreement', desc: 'Mutual or unilateral NDA for protecting confidential information', icon: '🔒', category: 'Contracts' },
  { id: 'ea', name: 'Employment Agreement', desc: 'Standard employment contract with key provisions', icon: '👔', category: 'Employment' },
  { id: 'nc', name: 'Non-Compete Agreement', desc: 'Restrictive covenant for protecting business interests', icon: '🚫', category: 'Employment' },
  { id: 'cnd', name: 'Cease & Desist Letter', desc: 'Formal demand to stop unlawful activity', icon: '⚖️', category: 'Litigation' },
  { id: 'msa', name: 'Master Services Agreement', desc: 'Framework for ongoing service relationships', icon: '📋', category: 'Contracts' },
  { id: 'sow', name: 'Statement of Work', desc: 'Detailed scope for specific projects', icon: '📄', category: 'Contracts' },
  { id: 'ipa', name: 'Independent Contractor Agreement', desc: 'Engage freelancers and independent contractors', icon: '🤝', category: 'Employment' },
  { id: 'dmca', name: 'DMCA Takedown Notice', desc: 'Copyright infringement takedown request', icon: '🛡️', category: 'Litigation' },
];

const DRAFT_TEMPLATE_FIELDS = {
  nda: [
    { key: 'party1', label: 'Disclosing Party', type: 'text', placeholder: 'Full legal name' },
    { key: 'party2', label: 'Receiving Party', type: 'text', placeholder: 'Full legal name' },
    { key: 'type', label: 'NDA Type', type: 'select', options: ['Mutual', 'Unilateral'] },
    { key: 'jurisdiction', label: 'Governing Law', type: 'text', placeholder: 'e.g., Delaware' },
    { key: 'term', label: 'Confidentiality Period', type: 'text', placeholder: 'e.g., 3 years' },
    { key: 'purpose', label: 'Purpose of Disclosure', type: 'textarea', placeholder: 'Describe why confidential information will be shared...' },
  ],
  ea: [
    { key: 'employee', label: 'Employee Name', type: 'text', placeholder: 'Full legal name' },
    { key: 'employer', label: 'Employer Name', type: 'text', placeholder: 'Company legal name' },
    { key: 'title', label: 'Job Title', type: 'text', placeholder: 'e.g., Software Engineer' },
    { key: 'salary', label: 'Annual Salary', type: 'text', placeholder: 'e.g., $120,000' },
    { key: 'location', label: 'Work Location', type: 'text', placeholder: 'e.g., San Francisco, CA' },
    { key: 'start_date', label: 'Start Date', type: 'text', placeholder: 'e.g., June 1, 2026' },
    { key: 'at_will', label: 'At-Will Employment', type: 'select', options: ['Yes', 'No'] },
  ],
  nc: [
    { key: 'employee', label: 'Employee Name', type: 'text', placeholder: 'Full legal name' },
    { key: 'employer', label: 'Employer Name', type: 'text', placeholder: 'Company legal name' },
    { key: 'duration', label: 'Restriction Period', type: 'text', placeholder: 'e.g., 12 months' },
    { key: 'geography', label: 'Geographic Scope', type: 'text', placeholder: 'e.g., 50-mile radius' },
    { key: 'business', label: 'Business Description', type: 'textarea', placeholder: 'Describe the business interests to protect...' },
    { key: 'jurisdiction', label: 'Governing Law', type: 'text', placeholder: 'e.g., Texas' },
  ],
  cnd: [
    { key: 'sender', label: 'Sender Name/Entity', type: 'text', placeholder: 'Your full legal name or company' },
    { key: 'recipient', label: 'Recipient Name/Entity', type: 'text', placeholder: 'The party being demanded to cease' },
    { key: 'infringement', label: 'Description of Violation', type: 'textarea', placeholder: 'Describe the infringing or unlawful activity...' },
    { key: 'demand', label: 'Action Required', type: 'textarea', placeholder: 'What must the recipient do to comply?' },
    { key: 'deadline', label: 'Compliance Deadline', type: 'text', placeholder: 'e.g., 14 days from receipt' },
  ],
  msa: [
    { key: 'provider', label: 'Service Provider', type: 'text', placeholder: 'Company providing services' },
    { key: 'client', label: 'Client', type: 'text', placeholder: 'Company receiving services' },
    { key: 'services', label: 'Description of Services', type: 'textarea', placeholder: 'General description of services to be provided...' },
    { key: 'term', label: 'Initial Term', type: 'text', placeholder: 'e.g., 12 months' },
    { key: 'payment', label: 'Payment Terms', type: 'text', placeholder: 'e.g., Net 30' },
    { key: 'jurisdiction', label: 'Governing Law', type: 'text', placeholder: 'e.g., New York' },
  ],
  sow: [
    { key: 'project_name', label: 'Project Name', type: 'text', placeholder: 'e.g., Website Redesign' },
    { key: 'client', label: 'Client', type: 'text', placeholder: 'Client company name' },
    { key: 'provider', label: 'Provider', type: 'text', placeholder: 'Service provider name' },
    { key: 'scope', label: 'Scope of Work', type: 'textarea', placeholder: 'Detailed description of deliverables...' },
    { key: 'timeline', label: 'Timeline', type: 'text', placeholder: 'e.g., 8 weeks from kickoff' },
    { key: 'fee', label: 'Fee', type: 'text', placeholder: 'e.g., $50,000' },
  ],
  ipa: [
    { key: 'contractor', label: 'Contractor Name', type: 'text', placeholder: 'Full legal name' },
    { key: 'client', label: 'Client Name', type: 'text', placeholder: 'Company or individual' },
    { key: 'services', label: 'Services to Perform', type: 'textarea', placeholder: 'Detailed description of services...' },
    { key: 'fee', label: 'Compensation', type: 'text', placeholder: 'e.g., $100/hour or $5,000 flat' },
    { key: 'term', label: 'Term', type: 'text', placeholder: 'e.g., 6 months' },
    { key: 'jurisdiction', label: 'Governing Law', type: 'text', placeholder: 'e.g., California' },
  ],
  dmca: [
    { key: 'owner', label: 'Copyright Owner', type: 'text', placeholder: 'Name of rights holder' },
    { key: 'infringing_url', label: 'Infringing URL', type: 'text', placeholder: 'URL where content appears' },
    { key: 'original_url', label: 'Original Work URL', type: 'text', placeholder: 'URL of your original content' },
    { key: 'description', label: 'Description of Infringed Work', type: 'textarea', placeholder: 'Describe the copyrighted work...' },
    { key: 'platform', label: 'Platform/Hosting Provider', type: 'text', placeholder: 'e.g., GitHub, Cloudflare' },
  ],
};

function generateDraft(templateId, fields) {
  const f = fields;
  switch (templateId) {
    case 'nda':
      return `NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement (the "Agreement") is entered into as of ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} by and between:

${f.party1} ("Disclosing Party")

and

${f.party2} ("Receiving Party")

1. PURPOSE
${f.purpose || 'The parties wish to explore a potential business relationship and may disclose confidential information to each other.'}

2. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" means all information disclosed by the Disclosing Party to the Receiving Party, whether orally or in writing, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information and circumstances of disclosure.

3. EXCLUSIONS
Confidential Information does not include information that: (a) is or becomes publicly available without breach of this Agreement; (b) was known to the Receiving Party prior to disclosure; (c) is independently developed by the Receiving Party; or (d) is rightfully obtained from a third party.

4. OBLIGATIONS
The Receiving Party shall: (a) maintain confidentiality using reasonable care; (b) limit access to those with a genuine need to know; (c) not disclose without prior written consent; and (d) return or destroy Confidential Information upon request.

5. TERM
The obligations under this Agreement shall survive for a period of ${f.term || '3 years'} from the date of disclosure. Trade secrets shall remain protected indefinitely.

6. GOVERNING LAW
This Agreement shall be governed by the laws of ${f.jurisdiction || 'the State of Delaware'}.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

______________________________        ______________________________
${f.party1 || 'Disclosing Party'}                         ${f.party2 || 'Receiving Party'}`;

    case 'ea':
      return `EMPLOYMENT AGREEMENT

This Employment Agreement (the "Agreement") is made effective as of ${f.start_date || '[Start Date]'}, by and between:

${f.employer || '[Employer]'} ("Company")

and

${f.employee || '[Employee]'} ("Employee")

1. POSITION AND DUTIES
Employee shall serve as ${f.title || '[Job Title]'} and shall perform duties assigned by the Company.

2. COMPENSATION
The Company shall pay Employee an annual salary of ${f.salary || '[Salary]'}, payable in accordance with the Company's standard payroll practices.

3. AT-WILL EMPLOYMENT
This employment is ${f.at_will === 'No' ? 'not ' : ''}at-will${f.at_will === 'No' ? '. Termination shall only be for cause or as otherwise specified herein.' : ', meaning either party may terminate the relationship at any time, with or without cause or notice.'}

4. WORK LOCATION
Employee's primary work location shall be ${f.location || '[Location]'}, subject to remote work arrangements.

5. CONFIDENTIALITY
Employee agrees to protect the Company's confidential information both during and after employment.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

______________________________        ______________________________
${f.employer || '[Employer]'}                            ${f.employee || '[Employee]'}`;

    case 'nc':
      return `NON-COMPETITION AGREEMENT

This Non-Competition Agreement (the "Agreement") is entered into as of ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} by and between:

${f.employer || '[Employer]'} ("Company")

and

${f.employee || '[Employee]'} ("Employee")

[IMPORTANT: This agreement may be void or unenforceable in California and certain other jurisdictions. Consult legal counsel.]

1. COVENANT NOT TO COMPETE
Employee agrees that during employment and for ${f.duration || '12 months'} after termination, Employee shall not, within ${f.geography || '[Geographic Scope]'}, directly or indirectly engage in any business that competes with the Company's business.

2. COMPETING BUSINESS
Competing business means any entity that engages in: ${f.business || '[Description of Company Business]'}.

3. NON-SOLICITATION
Employee agrees not to solicit any customers or employees of the Company during the restricted period.

4. CONSIDERATION
Employee acknowledges that this Agreement is supported by adequate consideration, including access to confidential information and specialized training.

5. GOVERNING LAW
This Agreement shall be governed by the laws of ${f.jurisdiction || '[State]'}.

______________________________        ______________________________
${f.employer || '[Employer]'}                            ${f.employee || '[Employee]'}`;

    case 'cnd':
      return `CEASE AND DESIST LETTER

${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

VIA CERTIFIED MAIL AND EMAIL

To: ${f.recipient || '[Recipient]'}

From: ${f.sender || '[Sender]'}

Re: CEASE AND DESIST — Unauthorized Activity

Dear ${f.recipient || 'Recipient'}:

This letter serves as formal notice that you are hereby directed to CEASE AND DESIST from the following conduct:

${f.infringement || '[Description of the infringing activity]'}

You are hereby demanded to take the following actions immediately:

${f.demand || '[Specific actions required]'}

Please confirm in writing within ${f.deadline || 'fourteen (14) days'} that you have complied with this demand.

FAILURE TO COMPLY MAY RESULT IN LEGAL ACTION, INCLUDING A LAWSUIT FOR DAMAGES AND INJUNCTIVE RELIEF.

This letter does not waive any rights or remedies held by ${f.sender || '[Sender]'}, all of which are expressly reserved.

Sincerely,

______________________________
${f.sender || '[Sender]'}`;

    case 'msa':
      return `MASTER SERVICES AGREEMENT

This Master Services Agreement (the "Agreement") is entered into as of ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} by and between:

${f.provider || '[Service Provider]'} ("Provider")

and

${f.client || '[Client]'} ("Client")

1. SERVICES
Provider shall perform the services described in one or more Statements of Work (SOWs) executed under this Agreement. The general scope includes: ${f.services || '[Description of Services]'}.

2. TERM
The initial term shall be ${f.term || '12 months'}, automatically renewing for successive terms unless either party provides notice.

3. PAYMENT
Client shall pay Provider according to the following terms: ${f.payment || 'Net 30'}.

4. INTELLECTUAL PROPERTY
Each party retains ownership of its pre-existing intellectual property. Deliverables specifically developed for Client shall be owned by Client upon full payment.

5. CONFIDENTIALITY
Each party agrees to protect the other's confidential information.

6. LIMITATION OF LIABILITY
Neither party shall be liable for indirect, incidental, or consequential damages. Total liability shall not exceed the total fees paid under this Agreement.

7. GOVERNING LAW
This Agreement shall be governed by the laws of ${f.jurisdiction || '[State]'}.

IN WITNESS WHEREOF, the parties have executed this Agreement.

______________________________        ______________________________
${f.provider || '[Provider]'}                              ${f.client || '[Client]'}`;

    case 'sow':
      return `STATEMENT OF WORK

SOW Number: SOW-${Date.now().toString(36).toUpperCase()}

Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

This Statement of Work is incorporated into the Master Services Agreement between:

${f.provider || '[Provider]'} ("Provider")

and

${f.client || '[Client]'} ("Client")

1. PROJECT NAME
${f.project_name || '[Project Name]'}

2. SCOPE OF WORK
${f.scope || '[Detailed scope description]'}

3. DELIVERABLES
Provider shall deliver the work product described in the scope above, as mutually agreed upon.

4. TIMELINE
The project shall be completed within ${f.timeline || '[Timeline]'} from the effective date.

5. FEE AND PAYMENT SCHEDULE
The total fee for this SOW shall be ${f.fee || '[Fee]'}, payable according to the schedule set forth in the MSA.

6. ACCEPTANCE CRITERIA
Client shall have fourteen (14) days to review and accept deliverables, with reasonable opportunity to request revisions.

IN WITNESS WHEREOF, the parties have executed this Statement of Work.

______________________________        ______________________________
Provider                                      Client`;

    case 'ipa':
      return `INDEPENDENT CONTRACTOR AGREEMENT

This Independent Contractor Agreement (the "Agreement") is entered into as of ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} by and between:

${f.client || '[Client]'} ("Client")

and

${f.contractor || '[Contractor]'} ("Contractor")

1. SERVICES
Client engages Contractor to perform the following services: ${f.services || '[Description of Services]'}.

2. INDEPENDENT CONTRACTOR STATUS
Contractor is an independent contractor, not an employee. Nothing in this Agreement creates an employment, partnership, or agency relationship.

3. COMPENSATION
Client shall pay Contractor ${f.fee || '[Compensation]'} for the services rendered.

4. TERM
This Agreement shall commence and continue for ${f.term || '[Term]'} unless earlier terminated.

5. TAXES
Contractor is solely responsible for all taxes, including self-employment tax, and shall indemnify Client for any tax liabilities arising from misclassification.

6. INTELLECTUAL PROPERTY
All work product created under this Agreement shall be owned by Client as work made for hire, to the fullest extent permitted by law.

7. GOVERNING LAW
This Agreement shall be governed by the laws of ${f.jurisdiction || '[State]'}.

IN WITNESS WHEREOF, the parties have executed this Agreement.

______________________________        ______________________________
${f.client || '[Client]'}                               ${f.contractor || '[Contractor]'}`;

    case 'dmca':
      return `DMCA TAKEDOWN NOTICE

${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

To: ${f.platform || '[Platform/Hosting Provider]'}
Copyright Agent

From: ${f.owner || '[Copyright Owner]'}

RE: NOTICE OF COPYRIGHT INFRINGEMENT — DMCA 17 U.S.C. § 512(c)(3)

Dear Copyright Agent:

I, ${f.owner || '[Copyright Owner]'}, am the copyright owner of the following original work:

${f.description || '[Description of the copyrighted work]'}

A copy of my original work can be found at: ${f.original_url || '[URL of original work]'}

I have a good faith belief that the following material on your platform infringes my copyright:

Infringing URL: ${f.infringing_url || '[Infringing URL]'}

I hereby request that you remove or disable access to the infringing material immediately.

I declare, under penalty of perjury, that:
1. I am the owner of the copyright in the work identified above;
2. The information in this notice is accurate; and
3. I have a good faith belief that the use of the material in the manner complained of is not authorized by me, my agent, or the law.

Sincerely,

______________________________
${f.owner || '[Copyright Owner]'}

Signature: __________________________
Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;

    default:
      return `[Draft document template. Please fill in the required fields to generate your document.]`;
  }
}

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function formatTime() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${m} ${ampm}`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function getResponseForQuery(query) {
  const key = Object.keys(QUERY_RESPONSES).find(k =>
    query.toLowerCase().includes(k.toLowerCase().slice(0, 20))
  );
  if (key) return QUERY_RESPONSES[key];
  return null;
}

function generateThreadTitle(query) {
  if (query.length < 40) return query;
  return query.slice(0, 38) + '...';
}

function renderSpaceList() {
  const list = document.getElementById('space-list');
  list.innerHTML = STATE.spaces.map(s => `
    <div class="space-item ${s.id === STATE.activeSpaceId ? 'active' : ''}" data-space-id="${s.id}">
      <div class="space-icon" style="background:${s.color}">
        ${s.name.charAt(0).toUpperCase()}
      </div>
      <div class="space-info">
        <div class="space-name">${escapeHtml(s.name)}</div>
        <div class="space-meta">${s.files.length} files</div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.space-item').forEach(el => {
    el.addEventListener('click', function() {
      const id = this.dataset.spaceId;
      activateSpace(id);
    });
  });
}

function activateSpace(id) {
  STATE.activeSpaceId = id;
  renderSpaceList();
  const space = STATE.spaces.find(s => s.id === id);
  if (!space) return;

  showSpaceContextBar(space);
  hideSources();
  switchToHomeView();
  STATE.activeThreadId = null;
  document.querySelectorAll('.thread-item').forEach(i => i.classList.remove('active'));
  document.getElementById('search-input').placeholder = `Ask about ${space.name}...`;
  document.getElementById('search-input').focus();
}

function showSpaceContextBar(space) {
  let bar = document.getElementById('space-context-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'space-context-bar';
    bar.className = 'space-context-bar';
    const homeView = document.getElementById('home-view');
    homeView.insertBefore(bar, homeView.querySelector('.home-content'));
  }
  bar.innerHTML = `
    <div class="space-indicator" style="background:${space.color}">${space.name.charAt(0).toUpperCase()}</div>
    <div class="space-label">${escapeHtml(space.name)}</div>
    <div class="space-file-count">${space.files.length} file${space.files.length !== 1 ? 's' : ''}</div>
    <button class="search-action-btn" id="space-files-btn" title="Manage files" style="margin-left:4px">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 4V12C2 13.1046 2.89543 14 4 14H12C13.1046 14 14 13.1046 14 12V4C14 2.89543 13.1046 2 12 2H4C2.89543 2 2 2.89543 2 4Z" stroke="currentColor" stroke-width="1.3"/>
        <path d="M6 4.5H10M6 7.5H8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="search-action-btn" id="clear-space-btn" title="Deselect space">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      </svg>
    </button>
  `;

  document.getElementById('space-files-btn').addEventListener('click', () => showSpaceFilesModal(space));
  document.getElementById('clear-space-btn').addEventListener('click', () => clearSpaceContext());
  bar.style.display = 'flex';
}

function clearSpaceContext() {
  STATE.activeSpaceId = null;
  renderSpaceList();
  const bar = document.getElementById('space-context-bar');
  if (bar) bar.style.display = 'none';
  document.getElementById('search-input').placeholder = 'Ask any legal question...';
}

function showSpaceFilesModal(space) {
  const overlay = document.getElementById('modal-overlay');
  const body = overlay.querySelector('.modal-body');
  const title = overlay.querySelector('.modal-title');

  title.textContent = space.name + ' — Files';

  body.innerHTML = `
    <div class="space-file-list" id="space-file-list">
      ${space.files.length === 0
        ? '<div style="text-align:center;padding:16px;color:var(--text-tertiary);font-size:0.85rem">No files uploaded yet.</div>'
        : space.files.map((f, i) => `
          <div class="space-file-item">
            <div class="file-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 2V14H13V2H3Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                <path d="M6 5.5H10M6 8.5H8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="file-name">${escapeHtml(f.name)}</div>
            <div class="file-size">${f.size}</div>
            <button class="file-remove" data-file-index="${i}" title="Remove file">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        `).join('')
      }
    </div>
    <div class="file-upload-area" id="file-upload-area">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 6V22M6 14H22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <div class="upload-text">Upload files to this space</div>
      <div class="upload-hint">PDF, DOCX, TXT — up to 25MB</div>
      <input type="file" id="file-input" accept=".pdf,.docx,.doc,.txt" multiple style="display:none">
    </div>
  `;

  document.getElementById('file-upload-area').addEventListener('click', () => {
    document.getElementById('file-input').click();
  });
  document.getElementById('file-input').addEventListener('change', function(e) {
    for (const file of e.target.files) {
      space.files.push({
        name: file.name,
        size: formatFileSize(file.size),
      });
    }
    showSpaceFilesModal(space);
    renderSpaceList();
  });
  body.querySelectorAll('.file-remove').forEach(btn => {
    btn.addEventListener('click', function() {
      const idx = parseInt(this.dataset.fileIndex);
      space.files.splice(idx, 1);
      showSpaceFilesModal(space);
      renderSpaceList();
    });
  });

  overlay.querySelector('.modal-footer').style.display = 'none';
  overlay.classList.add('show');
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(1) + ' MB';
}

function showCreateSpaceModal() {
  const overlay = document.getElementById('modal-overlay');
  const body = overlay.querySelector('.modal-body');
  const title = overlay.querySelector('.modal-title');
  const footer = overlay.querySelector('.modal-footer');

  title.textContent = 'Create new space';
  footer.style.display = 'flex';
  footer.innerHTML = `
    <button class="modal-btn secondary" id="modal-cancel">Cancel</button>
    <button class="modal-btn primary" id="modal-confirm">Create space</button>
  `;

  body.innerHTML = `
    <label for="space-name-input">Space name</label>
    <input type="text" id="space-name-input" placeholder="e.g., Acme Corp Merger" autofocus>
    <label for="space-desc-input">Description (optional)</label>
    <textarea id="space-desc-input" placeholder="What is this space for?"></textarea>
  `;

  overlay.classList.add('show');

  document.getElementById('modal-cancel').addEventListener('click', () => overlay.classList.remove('show'));
  document.getElementById('modal-confirm').addEventListener('click', () => {
    const name = document.getElementById('space-name-input').value.trim();
    if (!name) return;
    const colors = ['#1e3a5f', '#5a4a32', '#2d5a8e', '#3b2e1e', '#1f3a5f', '#4a3f28'];
    const color = colors[STATE.spaces.length % colors.length];
    STATE.spaces.push({ id: 'sp' + Date.now(), name, color, files: [], threads: [] });
    renderSpaceList();
    overlay.classList.remove('show');
    activateSpace(STATE.spaces[STATE.spaces.length - 1].id);
  });
}

function showSkillsModal() {
  const overlay = document.getElementById('modal-overlay');
  const body = overlay.querySelector('.modal-body');
  const title = overlay.querySelector('.modal-title');
  const footer = overlay.querySelector('.modal-footer');

  title.textContent = 'Skills';
  footer.style.display = 'flex';
  footer.innerHTML = `
    <button class="modal-btn primary" id="modal-cancel">Done</button>
  `;

  body.innerHTML = STATE.skills.map(s => `
    <div class="skill-card">
      <div class="skill-icon">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 2L11.5 6.5L16 7L12.5 10.5L13.5 15L9 12.5L4.5 15L5.5 10.5L2 7L6.5 6.5L9 2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="skill-info">
        <div class="skill-name">${escapeHtml(s.name)}</div>
        <div class="skill-desc">${escapeHtml(s.desc)}</div>
      </div>
      <button class="skill-toggle ${s.on ? 'on' : ''}" data-skill-id="${s.id}"></button>
    </div>
  `).join('');

  overlay.classList.add('show');

  body.querySelectorAll('.skill-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
      const skill = STATE.skills.find(sk => sk.id === this.dataset.skillId);
      if (skill) {
        skill.on = !skill.on;
        this.classList.toggle('on');
      }
    });
  });

  document.getElementById('modal-cancel').addEventListener('click', () => overlay.classList.remove('show'));
}

function showConnectorsModal() {
  const overlay = document.getElementById('modal-overlay');
  const body = overlay.querySelector('.modal-body');
  const title = overlay.querySelector('.modal-title');
  const footer = overlay.querySelector('.modal-footer');

  title.textContent = 'Connectors';
  footer.style.display = 'flex';
  footer.innerHTML = `
    <button class="modal-btn primary" id="modal-cancel">Done</button>
  `;

  body.innerHTML = STATE.connectors.map(c => `
    <div class="skill-card">
      <div class="skill-icon">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7" stroke="currentColor" stroke-width="1.3"/>
          <path d="M4 9H14M9 4V14" stroke="currentColor" stroke-width="1.3"/>
        </svg>
      </div>
      <div class="skill-info">
        <div class="skill-name">${escapeHtml(c.name)}</div>
        <div class="skill-desc">${escapeHtml(c.desc)}</div>
      </div>
      <button class="skill-toggle ${c.on ? 'on' : ''}" data-connector-id="${c.id}"></button>
    </div>
  `).join('');

  overlay.classList.add('show');

  body.querySelectorAll('.skill-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
      const conn = STATE.connectors.find(c => c.id === this.dataset.connectorId);
      if (conn) {
        conn.on = !conn.on;
        this.classList.toggle('on');
      }
    });
  });

  document.getElementById('modal-cancel').addEventListener('click', () => overlay.classList.remove('show'));
}

function showWorkflowsModal() {
  const overlay = document.getElementById('modal-overlay');
  const body = overlay.querySelector('.modal-body');
  const title = overlay.querySelector('.modal-title');
  const footer = overlay.querySelector('.modal-footer');

  title.textContent = 'Workflows';
  footer.style.display = 'flex';
  footer.innerHTML = `
    <button class="modal-btn primary" id="modal-cancel">Done</button>
  `;

  body.innerHTML = STATE.workflowCategories.map(cat => `
    <div class="wf-category">
      <div class="wf-category-header">
        <span class="wf-category-name">${escapeHtml(cat.name)}</span>
      </div>
      ${cat.items.map(w => `
        <div class="skill-card">
          <div class="skill-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="5" cy="5" r="2.5" stroke="currentColor" stroke-width="1.3"/>
              <circle cx="13" cy="5" r="2.5" stroke="currentColor" stroke-width="1.3"/>
              <circle cx="9" cy="13" r="2.5" stroke="currentColor" stroke-width="1.3"/>
              <path d="M7 6.5L7.5 7L9 10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              <path d="M11 6.5L10.5 7L9.5 9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="skill-info">
            <div class="skill-name">${escapeHtml(w.name)}</div>
            <div class="skill-desc">${escapeHtml(w.desc)}</div>
          </div>
          <button class="skill-toggle ${w.on ? 'on' : ''}" data-wf-id="${w.id}"></button>
        </div>
      `).join('')}
    </div>
  `).join('');

  overlay.classList.add('show');

  body.querySelectorAll('.skill-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
      for (const cat of STATE.workflowCategories) {
        const wf = cat.items.find(w => w.id === this.dataset.wfId);
        if (wf) {
          wf.on = !wf.on;
          this.classList.toggle('on');
          break;
        }
      }
    });
  });

  document.getElementById('modal-cancel').addEventListener('click', () => overlay.classList.remove('show'));
}

/* ====================== SETTINGS PAGE ====================== */
const SETTINGS_SECTIONS = {
  account: {
    title: 'Account',
    desc: 'Manage your account details and email preferences.',
    render: () => `
      <div class="settings-field">
        <label class="settings-field-label">Full name</label>
        <input type="text" class="settings-field-input" value="Romit Kumar" disabled>
        <div class="settings-field-hint">Managed by your identity provider</div>
      </div>
      <div class="settings-field">
        <label class="settings-field-label">Email address</label>
        <input type="email" class="settings-field-input" value="romit@jollyai.com" disabled>
      </div>
      <div class="settings-divider"></div>
      <div class="settings-field">
        <label class="settings-field-label">Delete account</label>
        <p style="font-size:0.825rem;color:var(--text-tertiary);margin:0 0 12px;line-height:1.5">Permanently delete your account and all associated data. This action cannot be undone.</p>
        <button style="padding:8px 16px;background:transparent;border:1px solid #e74c3c;color:#e74c3c;border-radius:var(--radius-md);font-size:0.8rem;font-weight:500;cursor:pointer">Delete account</button>
      </div>
    `
  },
  preference: {
    title: 'Preference',
    desc: 'Configure your Jolly AI experience.',
    render: () => `
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Beta features</div>
          <div class="settings-toggle-desc">Try experimental features before they are released</div>
        </div>
        <div class="settings-toggle-switch"></div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Usage statistics</div>
          <div class="settings-toggle-desc">Help us improve by sharing anonymous usage data</div>
        </div>
        <div class="settings-toggle-switch on"></div>
      </div>
      <div class="settings-field">
        <label class="settings-field-label">Response language</label>
        <select class="settings-field-input">
          <option>English (US)</option>
          <option>English (UK)</option>
          <option>Spanish</option>
          <option>French</option>
          <option>German</option>
        </select>
      </div>
    `
  },
  personalization: {
    title: 'Personalization',
    desc: 'Customize how Jolly AI responds to you.',
    render: () => `
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Auto-suggest follow-ups</div>
          <div class="settings-toggle-desc">Show suggested follow-up questions after each response</div>
        </div>
        <div class="settings-toggle-switch on"></div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Context-aware responses</div>
          <div class="settings-toggle-desc">Tailor responses based on your role and past activity</div>
        </div>
        <div class="settings-toggle-switch on"></div>
      </div>
      <div class="settings-field">
        <label class="settings-field-label">Default AI personality</label>
        <select class="settings-field-input">
          <option>Professional</option>
          <option>Concise</option>
          <option>Detailed</option>
          <option>Friendly</option>
        </select>
      </div>
    `
  },
  notification: {
    title: 'Notification',
    desc: 'Manage your notification preferences.',
    render: () => `
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Email notifications</div>
          <div class="settings-toggle-desc">Receive email updates about your account and activity</div>
        </div>
        <div class="settings-toggle-switch on"></div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Push notifications</div>
          <div class="settings-toggle-desc">Receive push notifications for important updates</div>
        </div>
        <div class="settings-toggle-switch"></div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <div class="settings-toggle-label">Weekly digest</div>
          <div class="settings-toggle-desc">Receive a weekly summary of your activity</div>
        </div>
        <div class="settings-toggle-switch on"></div>
      </div>
    `
  },
  skills: {
    title: 'Skills',
    desc: 'Manage your installed skills and their settings.',
    render: () => `
      ${STATE.skills.map(s => `
        <div class="skill-card">
          <div class="skill-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L11.5 6.5L16 7L12.5 10.5L13.5 15L9 12.5L4.5 15L5.5 10.5L2 7L6.5 6.5L9 2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="skill-info">
            <div class="skill-name">${escapeHtml(s.name)}</div>
            <div class="skill-desc">${escapeHtml(s.desc)}</div>
          </div>
          <button class="skill-toggle ${s.on ? 'on' : ''}" data-sk="${s.id}"></button>
        </div>
      `).join('')}
    `
  },
  connectors: {
    title: 'Connectors',
    desc: 'Manage your connected apps and services.',
    render: () => `
      ${STATE.connectors.map(c => `
        <div class="skill-card">
          <div class="skill-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="7" stroke="currentColor" stroke-width="1.3"/>
              <path d="M4 9H14M9 4V14" stroke="currentColor" stroke-width="1.3"/>
            </svg>
          </div>
          <div class="skill-info">
            <div class="skill-name">${escapeHtml(c.name)}</div>
            <div class="skill-desc">${escapeHtml(c.desc)}</div>
          </div>
          <button class="skill-toggle ${c.on ? 'on' : ''}" data-cn="${c.id}"></button>
        </div>
      `).join('')}
    `
  },
  upgrade: {
    title: 'Upgrade to Enterprise',
    desc: 'Unlock the full power of Jolly AI for your organization.',
    render: () => `
      <div class="settings-enterprise-card">
        <h3>Jolly AI Enterprise</h3>
        <p>Get advanced security controls, dedicated support, custom AI models, and enterprise-grade compliance features. Perfect for law firms and legal departments.</p>
        <button class="settings-enterprise-btn">Contact sales</button>
      </div>
      <div class="settings-field">
        <label class="settings-field-label">Company name</label>
        <input type="text" class="settings-field-input" placeholder="Enter your company name">
      </div>
      <div class="settings-field">
        <label class="settings-field-label">Team size</label>
        <select class="settings-field-input">
          <option>1-10</option>
          <option>11-50</option>
          <option>51-200</option>
          <option>201-1000</option>
          <option>1000+</option>
        </select>
      </div>
    `
  },
  about: {
    title: 'About Enterprise',
    desc: 'Information about Jolly AI Enterprise edition.',
    render: () => `
      <div class="settings-about-section">
        <div class="settings-about-row">
          <span class="settings-about-label">Version</span>
          <span class="settings-about-value">1.2.0</span>
        </div>
        <div class="settings-about-row">
          <span class="settings-about-label">Build</span>
          <span class="settings-about-value">2026.05.28</span>
        </div>
        <div class="settings-about-row">
          <span class="settings-about-label">Edition</span>
          <span class="settings-about-value">Enterprise Trial</span>
        </div>
        <div class="settings-about-row">
          <span class="settings-about-label">Data region</span>
          <span class="settings-about-value">United States</span>
        </div>
        <div class="settings-about-row">
          <span class="settings-about-label">Security</span>
          <span class="settings-about-value">SOC 2 Type II</span>
        </div>
      </div>
    `
  }
};

let currentSetting = 'account';

function openSettings() {
  const overlay = document.getElementById('settings-overlay');
  overlay.style.display = 'flex';
  switchSetting('account');
}

function closeSettings() {
  const overlay = document.getElementById('settings-overlay');
  overlay.style.display = 'none';
}

function switchSetting(key) {
  currentSetting = key;
  const section = SETTINGS_SECTIONS[key];
  if (!section) return;

  /* Update nav active state */
  document.querySelectorAll('.settings-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.setting === key);
  });

  /* Render content */
  const content = document.getElementById('settings-content');
  content.innerHTML = `
    <div class="settings-content-section">
      <h2 class="settings-content-title">${escapeHtml(section.title)}</h2>
      <p class="settings-content-desc">${escapeHtml(section.desc)}</p>
      ${section.render()}
    </div>
  `;

  /* Wire up toggle switches in settings */
  content.querySelectorAll('.settings-toggle-switch').forEach(el => {
    el.addEventListener('click', function() {
      this.classList.toggle('on');
    });
  });

  /* Wire up skill/connector toggles in settings */
  content.querySelectorAll('.skill-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.toggle('on');
      const sk = this.dataset.sk;
      const cn = this.dataset.cn;
      if (sk) {
        const skill = STATE.skills.find(s => s.id === sk);
        if (skill) skill.on = !skill.on;
      }
      if (cn) {
        const conn = STATE.connectors.find(c => c.id === cn);
        if (conn) conn.on = !conn.on;
      }
    });
  });
}

function renderSources() {
  const list = document.getElementById('sources-list');
  list.innerHTML = MOCK_SOURCES.map((src, i) => `
    <div class="source-card">
      <div class="source-card-header">
        <div class="source-index">${i + 1}</div>
        <div class="source-title">${escapeHtml(src.title)}</div>
      </div>
      <div class="source-domain">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1.1"/>
          <path d="M2 6H10M6 2C7.5 3.2 8.3 5 8.5 6C8.3 7 7.5 8.8 6 10C4.5 8.8 3.7 7 3.5 6C3.7 5 4.5 3.2 6 2Z" stroke="currentColor" stroke-width="1.1"/>
        </svg>
        ${escapeHtml(src.domain)}
      </div>
      <div class="source-excerpt">${escapeHtml(src.excerpt)}</div>
      <div class="source-card-footer">
        <span class="source-date">${src.date}</span>
        <button class="source-open-btn" onclick="window.open('${src.url}','_blank')">
          Open source
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 9L9 3M9 3H4.5M9 3V7.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  `).join('');
}

function renderMessage(msg) {
  const isUser = msg.role === 'user';
  const time = msg.time || formatTime();
  return `
    <div class="message" style="animation: slideUp 0.3s ease both;">
      <div class="message-header">
        <div class="message-avatar ${isUser ? 'user' : 'assistant'}">
          ${isUser ? 'RK' : 'JA'}
        </div>
        <div class="message-author">${isUser ? 'Romit Kumar' : 'Jolly AI'}</div>
        <div class="message-time">${time}</div>
      </div>
      ${isUser
        ? `<div class="message-query">${escapeHtml(msg.content)}</div>`
        : `<div class="message-content">${msg.content}</div>`
      }
    </div>
  `;
}

function renderTypingIndicator() {
  return `
    <div class="message" style="animation: slideUp 0.3s ease both; border-bottom: none;">
      <div class="message-header">
        <div class="message-avatar assistant">JA</div>
        <div class="message-author">Jolly AI</div>
        <div class="message-time">${formatTime()}</div>
      </div>
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
}

function renderFollowUps(followUps) {
  if (!followUps || followUps.length === 0) return '';
  return `
    <div class="follow-ups">
      <div class="follow-ups-title">Follow-up questions</div>
      <div class="follow-up-chips">
        ${followUps.map(q => `<button class="follow-up-chip" data-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join('')}
      </div>
    </div>
  `;
}

function getThread() {
  return STATE.threads.find(t => t.id === STATE.activeThreadId);
}

function switchToThreadView() {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('thread-view').classList.add('active');
  const activeItem = document.querySelector('.thread-item.active');
  if (activeItem) activeItem.classList.remove('active');
}

function switchToHomeView() {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('home-view').classList.add('active');
}

function switchToLibraryView() {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('library-view').classList.add('active');
  document.getElementById('library-view').style.display = '';
}

/* ====================== DRAFT ====================== */
function renderDraftTemplates() {
  const grid = document.getElementById('draft-templates');
  grid.innerHTML = DRAFT_TEMPLATES.map(t => `
    <div class="draft-template-card" data-template-id="${t.id}">
      <div class="template-icon">${t.icon}</div>
      <div class="template-name">${escapeHtml(t.name)}</div>
      <div class="template-desc">${escapeHtml(t.desc)}</div>
      <div class="template-category">${escapeHtml(t.category)}</div>
    </div>
  `).join('');

  grid.querySelectorAll('.draft-template-card').forEach(card => {
    card.addEventListener('click', function() {
      const id = this.dataset.templateId;
      showDraftForm(id);
    });
  });
}

function showDraftForm(templateId) {
  const template = DRAFT_TEMPLATES.find(t => t.id === templateId);
  if (!template) return;
  const fields = DRAFT_TEMPLATE_FIELDS[templateId];
  if (!fields) return;

  document.getElementById('draft-templates').style.display = 'none';
  document.getElementById('draft-form').style.display = 'block';
  document.getElementById('draft-output').style.display = 'none';

  const formBody = document.getElementById('draft-form-body');
  formBody.innerHTML = `
    <h3 style="font-size:1.1rem;font-weight:600;color:var(--text-primary);margin-bottom:16px">
      ${template.icon} ${escapeHtml(template.name)}
    </h3>
    ${fields.map(f => {
      const label = escapeHtml(f.label);
      const key = f.key;
      if (f.type === 'select') {
        return `
          <div class="draft-form-field">
            <label for="df-${key}">${label}</label>
            <select id="df-${key}">
              ${f.options.map(o => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
        `;
      } else if (f.type === 'textarea') {
        return `
          <div class="draft-form-field">
            <label for="df-${key}">${label}</label>
            <textarea id="df-${key}" placeholder="${escapeHtml(f.placeholder || '')}"></textarea>
          </div>
        `;
      } else {
        return `
          <div class="draft-form-field">
            <label for="df-${key}">${label}</label>
            <input type="text" id="df-${key}" placeholder="${escapeHtml(f.placeholder || '')}">
          </div>
        `;
      }
    }).join('')}
    <button class="draft-generate-btn" id="draft-generate-btn">Generate Document</button>
  `;

  document.getElementById('draft-generate-btn').addEventListener('click', function() {
    const values = {};
    fields.forEach(f => {
      const el = document.getElementById('df-' + f.key);
      values[f.key] = el ? el.value.trim() : '';
    });
    showDraftOutput(templateId, values);
  });
}

function showDraftOutput(templateId, values) {
  const template = DRAFT_TEMPLATES.find(t => t.id === templateId);
  const output = generateDraft(templateId, values);

  document.getElementById('draft-templates').style.display = 'none';
  document.getElementById('draft-form').style.display = 'none';
  document.getElementById('draft-output').style.display = 'block';

  const outputBody = document.getElementById('draft-output-body');
  outputBody.innerHTML = `<pre style="white-space:pre-wrap;font-family:var(--font-sans);line-height:1.8">${escapeHtml(output)}</pre>`;
}

function resetDraftView() {
  document.getElementById('draft-templates').style.display = 'grid';
  document.getElementById('draft-form').style.display = 'none';
  document.getElementById('draft-output').style.display = 'none';
  renderDraftTemplates();
}

function switchToDraftView() {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('draft-view').classList.add('active');
  resetDraftView();
}

function showSources() {
  const panel = document.getElementById('sources-panel');
  panel.classList.remove('hidden');
  STATE.sourcesOpen = true;
  const btn = document.getElementById('thread-sources-btn');
  if (btn) btn.classList.add('active');
}

function hideSources() {
  const panel = document.getElementById('sources-panel');
  panel.classList.add('hidden');
  STATE.sourcesOpen = false;
  const btn = document.getElementById('thread-sources-btn');
  if (btn) btn.classList.remove('active');
}

function createNewThread(title) {
  const id = 't' + Date.now();
  const thread = { id, title: title || 'New thread', messages: [] };
  STATE.threads.push(thread);
  STATE.activeThreadId = id;
  document.getElementById('thread-header-title').textContent = thread.title;

  renderThreadList();
  const items = document.querySelectorAll('.thread-item');
  items.forEach(item => item.classList.remove('active'));
  const lastItem = items[items.length - 1];
  if (lastItem) lastItem.classList.add('active');

  return thread;
}

function renderThreadList() {
  const list = document.getElementById('thread-list');
  list.innerHTML = STATE.threads.map(t => `
    <div class="thread-item ${t.id === STATE.activeThreadId ? 'active' : ''}" data-thread-id="${t.id}">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1" y="1" width="12" height="12" rx="3" stroke="currentColor" stroke-width="1.2"/>
        <path d="M4 5H10M4 7.5H8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(t.title)}</span>
      <button class="thread-delete-btn" data-thread-id="${t.id}" title="Delete thread">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 2L10 10M10 2L2 10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  `).join('');

  document.querySelectorAll('.thread-item').forEach(el => {
    el.addEventListener('click', function(e) {
      if (e.target.closest('.thread-delete-btn')) return;
      const id = this.dataset.threadId;
      loadThread(id);
    });
  });

  document.querySelectorAll('.thread-delete-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const id = this.dataset.threadId;
      deleteThread(id);
    });
  });
}

function deleteThread(id) {
  const idx = STATE.threads.findIndex(t => t.id === id);
  if (idx === -1) return;
  STATE.threads.splice(idx, 1);
  if (STATE.activeThreadId === id) {
    STATE.activeThreadId = null;
    hideSources();
    switchToHomeView();
    document.getElementById('search-input').placeholder = 'Ask any legal question...';
  }
  renderThreadList();
}

function updateActiveThreadItem() {
  renderThreadList();
}

function loadThread(id) {
  STATE.activeThreadId = id;
  updateActiveThreadItem();
  const thread = getThread();
  if (!thread) return;

  const container = document.getElementById('thread-container');
  document.getElementById('thread-header-title').textContent = thread.title;

  if (thread.messages.length === 0) {
    container.innerHTML = '';
    switchToThreadView();
    return;
  }

  let html = '';
  thread.messages.forEach(m => {
    html += renderMessage(m);
    if (m.role === 'assistant' && m.followUps && m.followUps.length) {
      html += renderFollowUps(m.followUps);
    }
  });
  container.innerHTML = html;
  container.scrollTop = container.scrollHeight;
  switchToThreadView();
}

function processQuery(query, source) {
  const input = source === 'home'
    ? document.getElementById('search-input')
    : document.getElementById('thread-search-input');
  input.value = '';

  let thread = getThread();
  if (!thread || source === 'home') {
    const title = generateThreadTitle(query);
    thread = createNewThread(title);
  }

  thread.messages.push({ role: 'user', content: query, time: formatTime() });

  const container = document.getElementById('thread-container');

  if (thread.messages.length === 1) {
    container.innerHTML = thread.messages.map(m => renderMessage(m)).join('');
  } else {
    container.insertAdjacentHTML('beforeend', renderMessage(thread.messages[thread.messages.length - 1]));
  }

  container.insertAdjacentHTML('beforeend', renderTypingIndicator());
  container.scrollTop = container.scrollHeight;
  switchToThreadView();

  const response = getResponseForQuery(query);
  const answer = response ? response.answer : MOCK_ANSWERS[0];

  const followUps = FOLLOW_UPS_DEFAULT;

  setTimeout(() => {
    const typingEl = container.querySelector('.typing-indicator');
    if (typingEl) {
      typingEl.closest('.message')?.remove();
    }

    const aiMsg = { role: 'assistant', content: answer, time: formatTime(), followUps };
    thread.messages.push(aiMsg);

    container.insertAdjacentHTML('beforeend', renderMessage(aiMsg));

    const fuHtml = renderFollowUps(followUps);
    if (fuHtml) {
      container.insertAdjacentHTML('beforeend', fuHtml);
    }

    container.scrollTop = container.scrollHeight;

    updateActiveThreadItem();

    showSources();
    renderSources();
  }, 800 + Math.random() * 600);
}

document.addEventListener('DOMContentLoaded', function() {
  renderThreadList();

  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');

  function handleHomeSearch() {
    const query = searchInput.value.trim();
    if (!query) return;
    processQueryWithAuth(query, 'home');
  }

  searchBtn.addEventListener('click', handleHomeSearch);
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') handleHomeSearch();
  });

  const threadSearchInput = document.getElementById('thread-search-input');
  const threadSearchBtn = document.getElementById('thread-search-btn');

  function handleThreadSearch() {
    const query = threadSearchInput.value.trim();
    if (!query) return;
    processQueryWithAuth(query, 'thread');
  }

  threadSearchBtn.addEventListener('click', handleThreadSearch);
  threadSearchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') handleThreadSearch();
  });

  document.getElementById('suggested-grid').addEventListener('click', function(e) {
    const card = e.target.closest('.suggested-card');
    if (card) {
      const query = card.dataset.query;
      document.getElementById('search-input').value = query;
      processQueryWithAuth(query, 'home');
    }
  });

  /* Library card clicks — set query and go to home */
  document.getElementById('library-view').addEventListener('click', function(e) {
    const card = e.target.closest('.library-card');
    if (card) {
      const query = card.dataset.prompt;
      switchToHomeView();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.querySelector('.nav-item[data-view="home"]').classList.add('active');
      const input = document.getElementById('search-input');
      if (input) {
        input.value = query;
        input.focus();
      }
      processQueryWithAuth(query, 'home');
    }
  });

  document.getElementById('thread-container').addEventListener('click', function(e) {
    const chip = e.target.closest('.follow-up-chip');
    if (chip) {
      const query = chip.dataset.query;
      document.getElementById('thread-search-input').value = query;
      processQueryWithAuth(query, 'thread');
    }
  });

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      this.classList.add('active');
      const view = this.dataset.view;
      hideSources();
      if (view === 'home') {
        switchToHomeView();
        STATE.activeThreadId = null;
        document.querySelectorAll('.thread-item').forEach(i => i.classList.remove('active'));
      } else if (view === 'draft') {
        STATE.activeThreadId = null;
        document.querySelectorAll('.thread-item').forEach(i => i.classList.remove('active'));
        switchToDraftView();
      } else if (view === 'library') {
        STATE.activeThreadId = null;
        document.querySelectorAll('.thread-item').forEach(i => i.classList.remove('active'));
        switchToLibraryView();
      } else {
        alert(`Navigating to ${view}. Feature coming soon.`);
      }
    });
  });

  document.getElementById('new-thread-btn').addEventListener('click', function() {
    clearSpaceContext();
    hideSources();
    switchToHomeView();
    document.getElementById('search-input').value = '';
    document.getElementById('search-input').placeholder = 'Ask any legal question...';
    document.getElementById('search-input').focus();
    STATE.activeThreadId = null;
    document.querySelectorAll('.thread-item').forEach(i => i.classList.remove('active'));
  });

  window.addEventListener('resize', function() {
    if (window.innerWidth > 1024 && STATE.sourcesOpen) {
      document.getElementById('sources-panel').classList.remove('hidden');
    }
  });

  document.getElementById('sources-close').addEventListener('click', hideSources);

  document.getElementById('thread-sources-btn').addEventListener('click', function() {
    const panel = document.getElementById('sources-panel');
    const isHidden = panel.classList.contains('hidden');
    if (isHidden) {
      showSources();
      renderSources();
    } else {
      hideSources();
    }
    this.classList.toggle('active', panel.classList.contains('hidden') === false);
  });

  function toggleTheme() {
    const app = document.getElementById('app');
    app.classList.toggle('dark-theme');
  }

  /* User Menu & Notifications */
  const userCard = document.getElementById('user-card');
  const notifBell = document.getElementById('notif-bell');
  const userMenu = document.getElementById('sidebar-user-menu');
  const notifPanel = document.getElementById('sidebar-notif-panel');

  function closeUserMenu() { userMenu.classList.remove('show'); }
  function closeNotifPanel() { notifPanel.classList.remove('show'); }

  function handleUserCardClick(e) {
    if (e.target.closest('#notif-bell')) return;
    if (!isAuthenticated) {
      showAuth('signup');
      return;
    }
    closeNotifPanel();
    userMenu.classList.toggle('show');
  }

  userCard.addEventListener('click', handleUserCardClick);

  notifBell.addEventListener('click', function(e) {
    closeUserMenu();
    notifPanel.classList.toggle('show');
  });

  document.addEventListener('click', function(e) {
    if (!userMenu.contains(e.target) && !userCard.contains(e.target)) {
      closeUserMenu();
    }
    if (!notifPanel.contains(e.target) && !notifBell.contains(e.target)) {
      closeNotifPanel();
    }
  });

  renderUserCard();

  userMenu.querySelectorAll('.user-menu-item').forEach(item => {
    item.addEventListener('click', function() {
      const action = this.dataset.action;
      closeUserMenu();
      switch (action) {
        case 'settings':
          openSettings();
          break;
        case 'upgrade':
          alert('Upgrade plan — coming soon.');
          break;
        case 'install':
          alert('Install app — coming soon.');
          break;
        case 'appearance':
          toggleTheme();
          break;
        case 'language':
          alert('Language settings — coming soon.');
          break;
        case 'help':
          alert('Help — coming soon.');
          break;
        case 'signout':
          if (confirm('Sign out of Jolly AI?')) {
            alert('Signed out.');
          }
          break;
      }
    });
  });

  /* Thread Three-Dot Menu */
  const moreBtn = document.getElementById('thread-more-btn');
  const moreDropdown = document.getElementById('thread-more-dropdown');

  function closeMoreDropdown() {
    moreDropdown.classList.remove('show');
  }

  moreBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    moreDropdown.classList.toggle('show');
  });

  document.addEventListener('click', function(e) {
    if (!moreBtn.contains(e.target) && !moreDropdown.contains(e.target)) {
      closeMoreDropdown();
    }
  });

  moreDropdown.querySelectorAll('.thread-more-item').forEach(item => {
    item.addEventListener('click', function() {
      const action = this.dataset.action;
      closeMoreDropdown();
      const thread = getThread();
      switch (action) {
        case 'share':
          openShareModal();
          break;
        case 'add-to-space':
          if (STATE.spaces.length === 0) {
            alert('No spaces available. Create a space first.');
          } else {
            alert('Add to space — feature coming soon.');
          }
          break;
        case 'rename':
          if (!thread) { alert('No active thread.'); break; }
          const newTitle = prompt('Rename thread:', thread.title);
          if (newTitle && newTitle.trim()) {
            thread.title = newTitle.trim();
            renderThreadList();
            document.getElementById('thread-header-title').textContent = thread.title;
          }
          break;
        case 'export-pdf':
        case 'export-md':
        case 'export-docx':
          const formats = { 'export-pdf': 'PDF', 'export-md': 'Markdown', 'export-docx': 'DOCX' };
          alert(`Export as ${formats[action]} — coming soon.`);
          break;
      }
    });
  });

  /* Share Modal */
  function openShareModal() {
    const overlay = document.getElementById('share-overlay');
    renderSharePeople();
    overlay.classList.add('show');
  }

  function renderSharePeople() {
    const list = document.getElementById('share-people-list');
    document.getElementById('share-people-count').textContent = STATE.sharePeople.length;
    list.innerHTML = STATE.sharePeople.map(p => `
      <div class="share-person">
        <div class="share-person-avatar">${p.initials}</div>
        <div class="share-person-info">
          <div class="share-person-name">${escapeHtml(p.name)}</div>
          <div class="share-person-email">${escapeHtml(p.email)}</div>
        </div>
        <span class="share-person-role ${p.role}">${p.role}</span>
        ${p.role !== 'owner' ? `
          <button class="share-person-remove" data-person-id="${p.id}" title="Remove">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
          </button>
        ` : ''}
      </div>
    `).join('');

    list.querySelectorAll('.share-person-remove').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = this.dataset.personId;
        STATE.sharePeople = STATE.sharePeople.filter(p => p.id !== id);
        renderSharePeople();
      });
    });
  }

  document.getElementById('share-modal-close').addEventListener('click', function() {
    document.getElementById('share-overlay').classList.remove('show');
  });

  document.getElementById('share-overlay').addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('show');
  });

  document.getElementById('share-add-btn').addEventListener('click', function() {
    const input = document.getElementById('share-email-input');
    const email = input.value.trim();
    if (!email || !email.includes('@')) return;
    const role = document.getElementById('share-role-select').value;
    const name = email.split('@')[0].replace(/[._-]/g, ' ');
    const displayName = name.charAt(0).toUpperCase() + name.slice(1);
    const initials = name.split(' ').map(w => w.charAt(0).toUpperCase()).slice(0, 2).join('');
    STATE.sharePeople.push({
      id: 'sp' + Date.now(),
      name: displayName,
      email: email,
      role: role,
      initials: initials,
    });
    input.value = '';
    renderSharePeople();
  });

  document.getElementById('share-email-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') document.getElementById('share-add-btn').click();
  });

  document.getElementById('share-copy-btn').addEventListener('click', function() {
    const btn = this;
    navigator.clipboard.writeText(window.location.href).then(() => {
      btn.classList.add('copied');
      const span = btn.querySelector('span');
      const original = span.textContent;
      span.textContent = 'Link copied!';
      setTimeout(() => {
        btn.classList.remove('copied');
        span.textContent = original;
      }, 2000);
    }).catch(() => {
      alert('Could not copy link.');
    });
  });

  document.getElementById('draft-back-btn').addEventListener('click', function() {
    document.getElementById('draft-form').style.display = 'none';
    document.getElementById('draft-templates').style.display = 'grid';
    renderDraftTemplates();
  });

  document.getElementById('draft-output-back-btn').addEventListener('click', function() {
    document.getElementById('draft-output').style.display = 'none';
    document.getElementById('draft-form').style.display = 'block';
  });

  document.getElementById('sidebar-toggle').addEventListener('click', function() {
    const sidebar = document.getElementById('sidebar');
    STATE.sidebarOpen = !STATE.sidebarOpen;
    sidebar.classList.toggle('collapsed');
    this.querySelector('svg').style.transform = STATE.sidebarOpen ? 'rotate(0deg)' : 'rotate(180deg)';
  });

  renderSpaceList();

  document.getElementById('add-space-btn').addEventListener('click', showCreateSpaceModal);

  const customizeToggle = document.getElementById('customize-toggle');
  const customizeContent = document.getElementById('customize-content');
  customizeToggle.addEventListener('click', function() {
    STATE.customizeOpen = !STATE.customizeOpen;
    this.classList.toggle('open');
    customizeContent.classList.toggle('open');
  });

  document.getElementById('skills-btn').addEventListener('click', showSkillsModal);
  document.getElementById('connectors-btn').addEventListener('click', showConnectorsModal);
  document.getElementById('workflows-btn').addEventListener('click', showWorkflowsModal);

  document.getElementById('modal-close-btn').addEventListener('click', () => {
    document.getElementById('modal-overlay').classList.remove('show');
  });
  document.getElementById('modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('show');
  });

  /* Settings */
  document.getElementById('settings-close-btn').addEventListener('click', closeSettings);
  document.querySelectorAll('.settings-nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      switchSetting(this.dataset.setting);
    });
  });

  /* Auth Overlay */
  const authOverlay = document.getElementById('auth-overlay');
  const authSignin = document.getElementById('auth-signin');
  const authSignup = document.getElementById('auth-signup');

  function showAuth(mode) {
    hideOTPStep();
    const otpDebug = document.getElementById('auth-otp-debug');
    if (otpDebug) otpDebug.style.display = 'none';
    authSignin.style.display = mode === 'signin' ? '' : 'none';
    authSignup.style.display = mode === 'signup' ? '' : 'none';
    authOverlay.classList.add('show');
  }

  function closeAuth() {
    authOverlay.classList.remove('show');
  }

  document.getElementById('auth-close').addEventListener('click', closeAuthAndDiscard);
  authOverlay.addEventListener('click', function(e) {
    if (e.target === this) closeAuthAndDiscard();
  });

  document.getElementById('auth-show-signup').addEventListener('click', function(e) {
    e.preventDefault();
    showAuth('signup');
  });

  document.getElementById('auth-show-signin').addEventListener('click', function(e) {
    e.preventDefault();
    showAuth('signin');
  });

  /* --- Auth OTP State --- */
  let currentOTP = null;
  let otpResendTimer = null;

  function renderUserCard() {
    const nameEl = document.getElementById('user-name-text');
    const planEl = document.getElementById('user-plan-text');
    const avatarEl = document.getElementById('user-avatar-text');
    if (!nameEl) return;
    if (isAuthenticated) {
      nameEl.textContent = 'Romit Kumar';
      planEl.textContent = 'Pro plan';
      avatarEl.textContent = 'RK';
    } else {
      nameEl.textContent = 'Sign Up';
      planEl.textContent = 'Create account';
      avatarEl.textContent = '?';
    }
  }

  function generateOTP() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function showOTPStep(email) {
    const signupForm = document.getElementById('auth-signup-form');
    const otpStep = document.getElementById('auth-otp-step');
    const otpEmail = document.getElementById('auth-otp-email');
    const toggleText = document.getElementById('auth-signup-toggle');
    const debugEl = document.getElementById('auth-otp-debug');
    signupForm.style.display = 'none';
    otpStep.style.display = '';
    toggleText.style.display = 'none';
    otpEmail.textContent = email;

    currentOTP = generateOTP();

    /* For demo: show the code on screen */
    debugEl.textContent = 'Debug: Your verification code is ' + currentOTP;
    debugEl.style.display = 'block';

    /* Reset all digit inputs */
    const inputs = otpStep.querySelectorAll('.auth-otp-digit');
    inputs.forEach(inp => {
      inp.value = '';
      inp.classList.remove('filled');
    });
    setTimeout(() => inputs[0].focus(), 200);
  }

  /* OTP input delegation — attached once */
  document.querySelector('.auth-otp-inputs').addEventListener('input', function(e) {
    const input = e.target.closest('.auth-otp-digit');
    if (!input) return;
    input.value = input.value.replace(/[^0-9]/g, '');
    if (input.value) {
      input.classList.add('filled');
      const idx = Array.from(this.querySelectorAll('.auth-otp-digit')).indexOf(input);
      const next = this.querySelectorAll('.auth-otp-digit')[idx + 1];
      if (next) next.focus();
    }
  });

  document.querySelector('.auth-otp-inputs').addEventListener('keydown', function(e) {
    const input = e.target.closest('.auth-otp-digit');
    if (!input) return;
    if (e.key === 'Backspace' && !input.value) {
      const inputs = this.querySelectorAll('.auth-otp-digit');
      const idx = Array.from(inputs).indexOf(input);
      if (idx > 0) {
        inputs[idx - 1].focus();
        inputs[idx - 1].value = '';
        inputs[idx - 1].classList.remove('filled');
      }
    }
  });

  document.querySelector('.auth-otp-inputs').addEventListener('paste', function(e) {
    const input = e.target.closest('.auth-otp-digit');
    if (!input) return;
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
    const inputs = this.querySelectorAll('.auth-otp-digit');
    for (let j = 0; j < Math.min(paste.length, inputs.length); j++) {
      inputs[j].value = paste[j];
      inputs[j].classList.add('filled');
    }
    const nextIdx = Math.min(paste.length, inputs.length - 1);
    inputs[nextIdx].focus();
  });

  function hideOTPStep() {
    const signupForm = document.getElementById('auth-signup-form');
    const otpStep = document.getElementById('auth-otp-step');
    const toggleText = document.getElementById('auth-signup-toggle');
    const errorEl = document.getElementById('auth-otp-error');
    signupForm.style.display = '';
    otpStep.style.display = 'none';
    toggleText.style.display = '';
    errorEl.classList.remove('show');
    currentOTP = null;
  }

  function handleSignIn(e) {
    e.preventDefault();
    markAuthenticated();
    renderUserCard();
    closeAuth();
    if (pendingQuery) {
      processQuery(pendingQuery.query, pendingQuery.source);
      pendingQuery = null;
    }
  }

  function handleSignUp(e) {
    e.preventDefault();
    const email = document.getElementById('auth-signup-email').value.trim();
    if (!email) return;
    showOTPStep(email);
  }

  function verifyOTP() {
    const inputs = document.querySelectorAll('#auth-otp-step .auth-otp-digit');
    const entered = Array.from(inputs).map(inp => inp.value).join('');
    const errorEl = document.getElementById('auth-otp-error');

    if (entered.length !== 6) {
      errorEl.textContent = 'Please enter all 6 digits.';
      errorEl.classList.add('show');
      return;
    }

    if (entered !== currentOTP) {
      errorEl.textContent = 'Incorrect code. Try again.';
      errorEl.classList.add('show');
      inputs.forEach(inp => { inp.value = ''; inp.classList.remove('filled'); });
      inputs[0].focus();
      return;
    }

    errorEl.classList.remove('show');
    markAuthenticated();
    renderUserCard();
    closeAuth();
    if (pendingQuery) {
      processQuery(pendingQuery.query, pendingQuery.source);
      pendingQuery = null;
    }
  }

  function resendOTP() {
    const email = document.getElementById('auth-signup-email').value.trim();
    currentOTP = generateOTP();
    const debugEl = document.getElementById('auth-otp-debug');
    debugEl.textContent = 'Debug: Your new verification code is ' + currentOTP;
    debugEl.style.display = 'block';
    const inputs = document.querySelectorAll('#auth-otp-step .auth-otp-digit');
    inputs.forEach(inp => { inp.value = ''; inp.classList.remove('filled'); });
    inputs[0].focus();
    const errorEl = document.getElementById('auth-otp-error');
    errorEl.classList.remove('show');
  }

  /* Auth Event Listeners */
  document.getElementById('auth-signin-form').addEventListener('submit', handleSignIn);
  document.getElementById('auth-signup-form').addEventListener('submit', handleSignUp);
  document.getElementById('auth-signin-btn').addEventListener('click', handleSignIn);
  document.getElementById('auth-signup-btn').addEventListener('click', handleSignUp);

  document.getElementById('auth-otp-verify-btn').addEventListener('click', verifyOTP);
  document.getElementById('auth-otp-resend-link').addEventListener('click', function(e) {
    e.preventDefault();
    resendOTP();
  });

  /* Auth: social buttons simulate sign-in directly (no OTP) */
  document.querySelectorAll('.auth-social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      markAuthenticated();
      renderUserCard();
      closeAuth();
      if (pendingQuery) {
        processQuery(pendingQuery.query, pendingQuery.source);
        pendingQuery = null;
      }
    });
  });

  let pendingQuery = null;

  function processQueryWithAuth(query, source) {
    if (!isAuthenticated && FIRST_VISIT) {
      pendingQuery = { query, source };
      showAuth('signup');
      return;
    }
    processQuery(query, source);
  }

  function markAuthenticated() {
    isAuthenticated = true;
    localStorage.setItem('jollyai_signed_in', 'true');
  }

  /* Close auth without signing in — discard the pending query */
  function closeAuthAndDiscard() {
    hideOTPStep();
    closeAuth();
    if (pendingQuery) {
      pendingQuery = null;
    }
  }

  if (STATE.activeThreadId) {
    loadThread(STATE.activeThreadId);
  } else {
    const searchBar = document.getElementById('search-container');
    if (searchBar) setTimeout(() => searchInput.focus(), 500);
  }
});
