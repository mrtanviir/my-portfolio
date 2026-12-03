import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Page } from '../components/Page'
import { DrawLine, EASE, SplitHeading } from '../components/ui/Reveal'
import { site } from '../data/site'

type Tab = 'legal' | 'privacy'

const legalRows = [
  {
    label: 'Website publisher',
    body: [
      `Owner and publisher: ${site.fullName} (${site.name})`,
      'Status: Independent Creative Developer & Designer',
      `Location: ${site.location}`,
      `Contact: ${site.email} · ${site.phone}`,
    ],
  },
  {
    label: 'Hosting',
    body: [
      'This website is designed to be hosted on modern edge infrastructure (e.g. Vercel / Netlify / Cloudflare Pages).',
      'Replace this section with your hosting provider details before production launch.',
    ],
  },
  {
    label: 'Design & credits',
    body: [
      `Art direction, design, development and visuals: ${site.fullName}.`,
      'Trademarks, typefaces and other resources remain the property of their respective owners.',
    ],
  },
  {
    label: 'Intellectual property',
    body: [
      'The website, including its text, visuals, logos, 3D scenes and code, is protected by applicable copyright laws.',
      'Reproduction, public display or modification without prior written permission is prohibited.',
    ],
  },
  {
    label: 'Website access',
    body: [
      'The website is available 24 hours a day, seven days a week, except in cases of force majeure, outages or scheduled maintenance.',
    ],
  },
]

const privacyRows = [
  {
    label: 'Data collected',
    body: [
      'The contact form collects your first and last name, email address, area of interest, message and, if provided, company or project name. This information is used solely to respond to your enquiry.',
      'You can also contact me directly by email or phone.',
    ],
  },
  {
    label: 'Storage & retention',
    body: [
      'Enquiries are kept only for as long as necessary to follow up on your project or maintain an ongoing working relationship.',
      'Personal data is never sold or shared with third parties for marketing purposes.',
    ],
  },
  {
    label: 'Your rights',
    body: [
      `You may request access to, correction of, or deletion of your personal data at any time by writing to ${site.email}.`,
    ],
  },
  {
    label: 'Policy updates',
    body: [
      'This privacy policy may be updated periodically to reflect changes to the website or applicable regulations.',
    ],
  },
]

export default function Legal() {
  const [tab, setTab] = useState<Tab>('legal')
  const rows = tab === 'legal' ? legalRows : privacyRows

  return (
    <Page title={`Legal & Privacy — ${site.name}`}>
      <section className="relative pt-36 pb-28 md:pt-44 md:pb-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[50vh]"
          style={{
            background:
              'radial-gradient(60% 50% at 20% 10%, rgba(22,94,32,0.4), transparent 70%), linear-gradient(180deg, rgba(11,40,16,0.25), transparent)',
          }}
        />

        <div className="container-x relative">
          <p className="eyebrow mb-5">{site.name} / Information</p>
          <SplitHeading
            top={tab === 'legal' ? 'Legal' : 'Privacy'}
            italic={tab === 'legal' ? 'notice.' : 'policy.'}
            className="text-[clamp(2.8rem,6.5vw,5.5rem)]"
            as="h1"
          />

          <div className="mt-8 flex gap-2">
            {(
              [
                ['legal', 'Legal notice'],
                ['privacy', 'Privacy policy'],
              ] as const
            ).map(([key, label]) => {
              const active = tab === key
              return (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    active ? 'bg-white font-medium text-ink' : 'border border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <DrawLine className="mt-12" />

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="divide-y divide-white/10"
            >
              {rows.map((row) => (
                <div key={row.label} className="grid gap-6 py-10 md:grid-cols-12">
                  <h2 className="text-sm font-medium text-white md:col-span-4">{row.label}</h2>
                  <div className="space-y-3 text-sm leading-relaxed text-white/60 md:col-span-8">
                    {row.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </Page>
  )
}
