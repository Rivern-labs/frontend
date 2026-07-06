import { useEffect, useRef, useState } from 'react'
import { CitationChip, Btn } from '../components/ui'
import { Icon } from '../components/icons'
import { JollyMark } from '../../marketing/components/Brand'
import { caseById, statuteById } from '../data/mock'
import type { Citation, Message } from '../data/types'

/* ------------------------------------------------------------------ *
 * Mock grounded answer engine — keyword → canned Indian-law answer.
 * ------------------------------------------------------------------ */

interface Canned {
  match: RegExp
  text: string
  citations: Citation[]
}

const KB: Canned[] = [
  {
    match: /bank guarantee|encash|section 34|§ ?34|stay|award/i,
    text:
      'A Section 34 challenge does not, by itself, stay enforcement of the arbitral award or bar encashment of an unconditional bank guarantee. After the 2015 amendment, the automatic stay was removed — the award-debtor must obtain a specific stay under § 36, which the court may grant on conditions such as deposit. The Supreme Court in Hindustan Construction Co. v. Union of India confirmed that an award does not become unexecutable merely because a § 34 petition is pending. An unconditional bank guarantee is an independent contract; injunctions against encashment are granted only on the narrow grounds of established fraud or irretrievable injustice.',
    citations: [
      { kind: 'case', ref: 'HCC v. Union of India, (2020) 17 SCC 324, ¶52', sourceId: 'c3', pinpoint: '¶52' },
      { kind: 'statute', ref: 'Arbitration Act, 1996, § 36', sourceId: 's1' },
    ],
  },
  {
    match: /foreign|seat|part i|bhatia|balco|jurisdiction of.*arbitration/i,
    text:
      'For a foreign-seated arbitration, Part I of the Arbitration & Conciliation Act, 1996 does not apply. In BALCO v. Kaiser Aluminium the Constitution Bench held that the seat of arbitration determines the supervisory jurisdiction, and Indian courts cannot grant interim relief under § 9 for arbitrations seated abroad (for agreements post-6 September 2012). If the seat is in India, § 9 relief remains available.',
    citations: [
      { kind: 'case', ref: 'BALCO v. Kaiser, (2012) 9 SCC 552, ¶196', sourceId: 'c2', pinpoint: '¶196' },
      { kind: 'statute', ref: 'Arbitration Act, 1996, § 9', sourceId: 's1' },
    ],
  },
  {
    match: /unconscionable|unfair|bargaining|void|standard form/i,
    text:
      'An unfair or unreasonable clause in a contract between parties of grossly unequal bargaining power may be struck down as opposed to public policy under § 23 of the Indian Contract Act, 1872. In Central Inland Water Transport Corp. v. Brojo Nath Ganguly the Supreme Court refused to enforce such a clause. This is most persuasive where the weaker party had no real choice — for example, a standard-form contract with a public-sector undertaking.',
    citations: [
      { kind: 'case', ref: 'CIWTC v. Brojo Nath, (1986) 3 SCC 156, ¶89', sourceId: 'c4', pinpoint: '¶89' },
      { kind: 'statute', ref: 'Contract Act, 1872, § 23', sourceId: 's2' },
    ],
  },
  {
    match: /cheat|breach of trust|318|316|criminal|bns/i,
    text:
      'Cheating under § 318 of the Bharatiya Nyaya Sanhita, 2023 requires deception plus a fraudulent or dishonest inducement to deliver property or to do/omit an act. Where the accused also held entrusted property, criminal breach of trust under § 316 may be charged in the alternative. The prosecution must prove dishonest intention at the inception of the transaction — a mere failure to repay is not cheating.',
    citations: [
      { kind: 'statute', ref: 'BNS, 2023, § 318 (Cheating)', sourceId: 's3' },
    ],
  },
]

const DEFAULT_ANSWER: Canned = {
  match: /.*/,
  text:
    'Here is a grounded starting point. Based on the matter context and Indian law, I have outlined the position below with sources. Add a document with @ or narrow the question (e.g. mention the statute, court, or clause) for a more specific, citation-backed answer.',
  citations: [
    { kind: 'statute', ref: 'Contract Act, 1872, § 73', sourceId: 's2' },
  ],
}

function answerFor(q: string): Canned {
  return KB.find((k) => k.match.test(q)) ?? DEFAULT_ANSWER
}

const SUGGESTIONS = [
  'Can the bank guarantee be encashed during a § 34 challenge?',
  'Does Part I apply to a Singapore-seated arbitration?',
  'Is a one-sided liability cap enforceable in India?',
  'Ingredients of cheating under the BNS, 2023?',
]

const SCOPES = ['@case-law', '@statute', '@document']

/* ------------------------------------------------------------------ */

let idc = 0
const nextId = () => `msg${++idc}`

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [source, setSource] = useState<Citation | null>(null)
  const [scopes, setScopes] = useState<string[]>(['@matter'])
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streaming])

  function toggleScope(s: string) {
    setScopes((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))
  }

  function send(text: string) {
    const q = text.trim()
    if (!q || streaming) return
    const userMsg: Message = { id: nextId(), role: 'user', text: q }
    setMessages((m) => [...m, userMsg])
    setDraft('')
    setStreaming(true)

    const ans = answerFor(q)
    const words = ans.text.split(' ')
    const aid = nextId()
    setMessages((m) => [...m, { id: aid, role: 'assistant', text: '', citations: [] }])

    let i = 0
    const timer = setInterval(() => {
      i += 3
      const partial = words.slice(0, i).join(' ')
      setMessages((m) => m.map((msg) => (msg.id === aid ? { ...msg, text: partial } : msg)))
      if (i >= words.length) {
        clearInterval(timer)
        setMessages((m) => m.map((msg) => (msg.id === aid ? { ...msg, text: ans.text, citations: ans.citations } : msg)))
        setStreaming(false)
      }
    }, 40)
  }

  const empty = messages.length === 0

  return (
    <div className="flex h-full">
      {/* Chat column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-5 py-6 md:px-8">
            {empty ? (
              <div className="pt-10">
                <h1 className="font-serif text-[28px] tracking-[-0.01em] text-ink dark:text-ink-d">Ask Jolly.</h1>
                <p className="mt-2 text-[14px] text-muted dark:text-muted-d">
                  Grounded in Indian statutes and case law. Every answer shows its sources.
                </p>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => send(s)} className="rounded-xl border border-hair bg-white px-4 py-3 text-left text-[13.5px] text-ink transition-colors hover:border-claret/40 dark:border-hair-d dark:bg-card-d dark:text-ink-d">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((m) =>
                  m.role === 'user' ? (
                    <div key={m.id} className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-[14px] text-white dark:bg-card-d dark:text-ink-d">
                        {m.text}
                      </div>
                    </div>
                  ) : (
                    <div key={m.id} className="max-w-[92%]">
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-claret">
                        <JollyMark size={13} />
                        <span>Jolly</span>
                      </div>
                      <div className="text-[14.5px] leading-relaxed text-ink/90 dark:text-ink-d/90">
                        {m.text}
                        {streaming && !m.text.endsWith('.') && m.id === messages[messages.length - 1].id && (
                          <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-claret align-middle" />
                        )}
                      </div>
                      {m.citations && m.citations.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {m.citations.map((c, i) => (
                            <CitationChip key={i} c={c} onClick={setSource} />
                          ))}
                        </div>
                      )}
                    </div>
                  ),
                )}
                <div ref={endRef} />
              </div>
            )}
          </div>
        </div>

        {/* Composer */}
        <div className="border-t border-hair px-5 py-4 md:px-8 dark:border-hair-d">
          <div className="mx-auto max-w-3xl">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {SCOPES.map((s) => (
                <button
                  key={s}
                  onClick={() => toggleScope(s)}
                  className={`rounded-full border px-2.5 py-1 text-[11.5px] transition-colors ${
                    scopes.includes(s)
                      ? 'border-claret/40 bg-claret/10 text-claret'
                      : 'border-hair text-faint hover:text-muted dark:border-hair-d'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex items-end gap-2 rounded-xl border border-hair bg-white p-2 dark:border-hair-d dark:bg-card-d">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send(draft)
                  }
                }}
                rows={1}
                placeholder="Ask about your matter, a statute, or a point of law…"
                className="max-h-32 flex-1 resize-none bg-transparent px-2 py-1.5 text-[14px] text-ink outline-none dark:text-ink-d"
              />
              <Btn onClick={() => send(draft)} size="sm" className="mb-0.5">
                {streaming ? '…' : 'Ask'}
              </Btn>
            </div>
            <p className="mt-2 text-center text-[11px] text-faint">
              Jolly can be wrong. Verify citations before relying on them.
            </p>
          </div>
        </div>
      </div>

      {/* Source panel */}
      {source && (
        <SourcePanel citation={source} onClose={() => setSource(null)} />
      )}
    </div>
  )
}

function SourcePanel({ citation, onClose }: { citation: Citation; onClose: () => void }) {
  const cse = citation.kind === 'case' ? caseById(citation.sourceId ?? '') : null
  const st = citation.kind === 'statute' ? statuteById(citation.sourceId ?? '') : null
  return (
    <aside className="hidden w-[360px] shrink-0 overflow-y-auto border-l border-hair bg-paper/40 dark:border-hair-d dark:bg-card-d lg:block">
      <div className="flex items-center justify-between border-b border-hair px-5 py-3.5 dark:border-hair-d">
        <span className="text-[11px] uppercase tracking-[0.14em] text-faint">Source</span>
        <button onClick={onClose} aria-label="Close" className="rounded p-1 text-faint transition-colors hover:text-claret"><Icon name="x" className="h-4 w-4" /></button>
      </div>
      <div className="px-5 py-5">
        {cse && (
          <>
            <div className="font-serif text-[18px] leading-snug text-ink dark:text-ink-d">{cse.parties}</div>
            <div className="mt-1 text-[13px] text-claret">{cse.citation}</div>
            <div className="mt-1 text-[12px] text-faint">{cse.court} · {cse.year} · cited by {cse.citedByCount.toLocaleString('en-IN')}</div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-ink/85 dark:text-ink-d/85"><span className="font-medium">Held: </span>{cse.held}</p>
            <div className="mt-4 space-y-3">
              {cse.keyParas.map((p) => (
                <div key={p.no} className="rounded-lg border-l-2 border-claret/40 bg-white/60 py-2 pl-3 pr-2 text-[13px] text-ink/80 dark:bg-canvas-d dark:text-ink-d/80">
                  <span className="font-medium text-claret">{p.no}</span> {p.text}
                </div>
              ))}
            </div>
            <div className="mt-4 text-[11px] uppercase tracking-[0.12em] text-faint">Statutes referred</div>
            <div className="mt-1.5 space-y-1 text-[12.5px] text-muted dark:text-muted-d">
              {cse.statutesReferred.map((s) => <div key={s}>{s}</div>)}
            </div>
          </>
        )}
        {st && (
          <>
            <div className="text-[12px] text-faint">{st.act}</div>
            <div className="mt-1 font-serif text-[19px] text-ink dark:text-ink-d">{st.section} — {st.title}</div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-ink/85 dark:text-ink-d/85">{st.text}</p>
            <div className="mt-4 text-[11px] uppercase tracking-[0.12em] text-faint">Cross-references</div>
            <div className="mt-1.5 space-y-1 text-[12.5px] text-muted dark:text-muted-d">
              {st.crossRefs.map((r) => <div key={r}>{r}</div>)}
            </div>
          </>
        )}
        {!cse && !st && (
          <div className="text-[13px] text-faint">Source detail unavailable for this citation.</div>
        )}
      </div>
    </aside>
  )
}
