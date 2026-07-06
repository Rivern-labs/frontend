import { useState } from 'react'
import { PageHeader, PageBody, Card, Btn, Tag, VerdictPill } from '../components/ui'
import { Icon } from '../components/icons'
import { inr } from '../data/mock'

const TABS = ['Profile', 'Firm & Users', 'Billing', 'Security'] as const
type TabT = (typeof TABS)[number]

const USERS = [
  { name: 'You', email: 'demo@jolly.legal', role: 'Admin' },
  { name: 'Adv. Ananya Reddy', email: 'ananya@khaitanvarma.in', role: 'Partner' },
  { name: 'Vikram Nair', email: 'vikram@meridian.co.in', role: 'Member' },
  { name: 'Rohit Sharma', email: 'rohit@khaitanvarma.in', role: 'Associate' },
]

const PLANS = [
  { name: 'Chamber', price: 4999, per: 'user / month', feats: ['Assistant & Research', 'Drafting', '5 GB Library', 'Email support'], current: false },
  { name: 'Firm', price: 8499, per: 'user / month', feats: ['Everything in Chamber', 'Agents & Workflows', 'Contract Review', 'Shared Spaces', 'SSO & audit logs'], current: true },
  { name: 'Enterprise', price: 0, per: 'custom', feats: ['Everything in Firm', 'Data residency options', 'Dedicated support', 'DPDP DPA & security review'], current: false },
]

export default function Settings() {
  const [tab, setTab] = useState<TabT>('Profile')

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your profile, firm, billing, and security." />
      <div className="border-b border-hair px-6 dark:border-hair-d md:px-8">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap border-b-2 px-3 py-3 text-[13px] transition-colors ${tab === t ? 'border-claret font-medium text-claret' : 'border-transparent text-muted hover:text-ink dark:text-muted-d'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <PageBody className="mx-auto max-w-4xl">
        {tab === 'Profile' && (
          <Card className="max-w-xl p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-claret/15 text-[20px] font-semibold text-claret">A</div>
              <div>
                <div className="text-[15px] font-medium text-ink dark:text-ink-d">Demo Advocate</div>
                <div className="text-[13px] text-muted dark:text-muted-d">demo@jolly.legal · Bar Council of India</div>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[['Full name', 'Demo Advocate'], ['Enrolment No.', 'D/1234/2018'], ['Primary court', 'Delhi High Court'], ['Practice area', 'Arbitration']].map(([k, v]) => (
                <label key={k} className="block">
                  <span className="text-[12.5px] font-medium text-muted dark:text-muted-d">{k}</span>
                  <input defaultValue={v} className="mt-1.5 w-full rounded-lg border border-hair bg-white px-3 py-2 text-[13.5px] text-ink outline-none focus:border-claret dark:border-hair-d dark:bg-card-d dark:text-ink-d" />
                </label>
              ))}
            </div>
            <Btn className="mt-6">Save changes</Btn>
          </Card>
        )}

        {tab === 'Firm & Users' && (
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-hair px-5 py-3.5 dark:border-hair-d">
              <div className="text-[13.5px] font-medium text-ink dark:text-ink-d">Khaitan Varma & Co. · {USERS.length} members</div>
              <Btn size="sm">Invite member</Btn>
            </div>
            <table className="w-full text-left text-[13px]">
              <tbody className="divide-y divide-hair dark:divide-hair-d">
                {USERS.map((u) => (
                  <tr key={u.email}>
                    <td className="px-5 py-3">
                      <div className="text-ink dark:text-ink-d">{u.name}</div>
                      <div className="text-[11.5px] text-faint">{u.email}</div>
                    </td>
                    <td className="px-5 py-3 text-right"><Tag tone="court">{u.role}</Tag></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {tab === 'Billing' && (
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((p) => (
              <Card key={p.name} className={`flex flex-col p-6 ${p.current ? 'ring-2 ring-claret' : ''}`}>
                <div className="flex items-center justify-between">
                  <div className="font-serif text-[18px] text-ink dark:text-ink-d">{p.name}</div>
                  {p.current && <Tag tone="claret">Current</Tag>}
                </div>
                <div className="mt-3">
                  {p.price ? (
                    <><span className="font-serif text-[28px] text-ink dark:text-ink-d">{inr(p.price)}</span><span className="text-[12px] text-faint"> / {p.per}</span></>
                  ) : (
                    <span className="font-serif text-[24px] text-ink dark:text-ink-d">Let’s talk</span>
                  )}
                </div>
                <ul className="mt-4 flex-1 space-y-2 text-[13px] text-muted dark:text-muted-d">
                  {p.feats.map((f) => <li key={f} className="flex items-start gap-2"><Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-claret" />{f}</li>)}
                </ul>
                <Btn variant={p.current ? 'outline' : 'solid'} className="mt-5 w-full">{p.current ? 'Manage plan' : p.price ? 'Upgrade' : 'Contact sales'}</Btn>
              </Card>
            ))}
          </div>
        )}

        {tab === 'Security' && (
          <div className="space-y-4">
            <Card className="p-6">
              <div className="mb-4 text-[11px] uppercase tracking-[0.14em] text-faint">Data protection</div>
              <div className="space-y-3">
                {[['Data residency', 'India (Mumbai region)', 'ok'], ['Model training on your data', 'Disabled', 'ok'], ['DPDP Act, 2023 posture', 'Data Fiduciary obligations mapped', 'ok'], ['Encryption', 'AES-256 at rest · TLS 1.3 in transit', 'ok']].map(([k, v, verd]) => (
                  <div key={k} className="flex items-center justify-between gap-4 text-[13.5px]">
                    <span className="text-muted dark:text-muted-d">{k}</span>
                    <span className="flex items-center gap-2 text-right text-ink dark:text-ink-d">{v}<VerdictPill v={verd as 'ok'} label="On" /></span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <div className="mb-4 text-[11px] uppercase tracking-[0.14em] text-faint">Access</div>
              <div className="space-y-3 text-[13.5px]">
                {[['SAML SSO', 'Configured'], ['IP allow-listing', '3 ranges'], ['Audit log', 'Enabled · exportable'], ['Two-factor authentication', 'Required for all members']].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-muted dark:text-muted-d">{k}</span>
                    <span className="text-ink dark:text-ink-d">{v}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </PageBody>
    </>
  )
}
