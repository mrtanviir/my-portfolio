import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { socials } from '../components/Chrome'
import { ArrowUpRight } from '../components/Icons'
import { Page } from '../components/Page'
import { DrawLine, EASE, FadeUp, Magnetic, SplitHeading } from '../components/ui/Reveal'
import { contactInterests, site } from '../data/site'
import { ParticleWave, Scene3D } from '../three'

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    interest: '',
    message: '',
    consent: false,
  })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError(null)
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          company: form.company || 'N/A',
          interest: form.interest,
          message: form.message,
          _subject: `New Portfolio Message from ${form.firstName} ${form.lastName}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!res.ok) throw new Error('Failed to send message')
      setSent(true)
    } catch {
      setError(`Could not send automatically right now. Please email directly at ${site.email}.`)
    } finally {
      setSending(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <Page title={`Contact — ${site.name}`}>
      <section className="relative overflow-hidden pt-36 pb-28 md:pt-44 md:pb-40">
        <Scene3D className="pointer-events-none absolute inset-0 opacity-45">
          {(active) => <ParticleWave active={active} />}
        </Scene3D>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[55vh]"
          style={{
            background:
              'radial-gradient(60% 50% at 15% 15%, rgba(22,94,32,0.45), transparent 70%), linear-gradient(180deg, rgba(11,40,16,0.3), transparent)',
          }}
        />

        <div className="container-x relative">
          <p className="eyebrow mb-5">04 / Contact</p>
          <SplitHeading top="Start a" italic="project." className="text-[clamp(3rem,7.5vw,7rem)]" as="h1" />

          <DrawLine className="mt-12" />

          <div className="mt-14 grid gap-16 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="border border-accent/40 bg-accent/10 p-10 backdrop-blur-md"
                  >
                    <p className="eyebrow text-accent">Message received</p>
                    <h2 className="display mt-4 text-3xl md:text-4xl">
                      Thank you, <span className="italic-serif">{form.firstName || 'friend'}.</span>
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                      Your message has been sent directly to <span className="text-white">{site.email}</span>. I&apos;ll get
                      back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false)
                        setForm({ firstName: '', lastName: '', company: '', email: '', interest: '', message: '', consent: false })
                      }}
                      className="btn-ghost mt-8"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs text-white/65" htmlFor="firstName">
                          First name *
                        </label>
                        <input
                          id="firstName"
                          autoComplete="given-name"
                          required
                          value={form.firstName}
                          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                          placeholder="Tanvir"
                          className="field"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs text-white/65" htmlFor="lastName">
                          Last name *
                        </label>
                        <input
                          id="lastName"
                          autoComplete="family-name"
                          required
                          value={form.lastName}
                          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                          placeholder="Hasan"
                          className="field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-white/65" htmlFor="company">
                        Company / project name
                      </label>
                      <input
                        id="company"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Orbit Labs"
                        className="field"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-white/65" htmlFor="email">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="field"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-white/65" htmlFor="interest">
                        Area of interest *
                      </label>
                      <select
                        id="interest"
                        required
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="field bg-night"
                      >
                        <option value="" disabled>
                          Select an area of interest
                        </option>
                        {contactInterests.map((opt) => (
                          <option key={opt} value={opt} className="bg-ink text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-white/65" htmlFor="message">
                        Your message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="A few words about your idea, timeline or what brings you here..."
                        className="field resize-y"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 text-xs text-white/55">
                      <input
                        type="checkbox"
                        required
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-0.5 accent-accent"
                      />
                      <span>
                        I agree to my information being used to respond to my enquiry, in accordance with the{' '}
                        <Link to="/legal" className="text-accent underline underline-offset-2">
                          privacy policy
                        </Link>
                        . *
                      </span>
                    </label>

                    {error && (
                      <p className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                        {error}
                      </p>
                    )}

                    <Magnetic>
                      <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">
                        {sending ? 'Sending...' : 'Send message'} <ArrowUpRight />
                      </button>
                    </Magnetic>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Direct contact details */}
            <FadeUp delay={0.15} className="space-y-10 lg:col-span-4 lg:col-start-9">
              <div>
                <p className="eyebrow mb-3">Direct email</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex items-center gap-2 text-xl text-white transition-colors hover:text-accent"
                >
                  <span className="link-underline">{site.email}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </button>
                <p className="mt-2 text-xs text-accent">{copied ? 'Copied to clipboard!' : 'Click to copy email'}</p>
              </div>

              <div>
                <p className="eyebrow mb-3">Phone</p>
                <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2 text-lg text-white/85 hover:text-accent">
                  {site.phone} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div>
                <p className="eyebrow mb-3">Location</p>
                <p className="text-sm text-white/75">{site.location}</p>
              </div>

              <div>
                <p className="eyebrow mb-3">Availability</p>
                <div className="inline-flex items-center gap-2 text-sm text-white/80">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {site.availability}
                </div>
              </div>

              <div>
                <p className="eyebrow mb-4">Elsewhere</p>
                <div className="flex gap-3">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-white/80 transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </Page>
  )
}
