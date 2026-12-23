import React, { useState } from 'react'

// Edit these to your real details.
const contactInfo = {
  email: 'mohammedasiq4001@gmail.com',
  location: 'Madurai, TamilNadu',
  availability: 'Available for full-time, remote, and hybrid roles.',
}

const socials = [
  { name: 'GitHub', href: 'https://github.com/asiq-developer' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/mohammed-asiq-35ab0a243' },
]

// Paste your Formspree endpoint here (see the steps below).
const FORMSPREE_URL = 'https://formspree.io/f/mkjbqknw'

const initialForm = { name: '', email: '', subject: '', message: '' }

const sendMessage = async (data) => {
  const res = await fetch(FORMSPREE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...data,
      _subject: `Portfolio: ${data.subject}`,
    }),
  })

  if (!res.ok) {
    throw new Error('Failed to send message')
  }

  return res.json()
}

const fieldClass =
  'w-full rounded-xl border border-line bg-page px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

const Contact = () => {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await sendMessage(form)
      setForm(initialForm)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id='contact'>
    <main className="min-h-screen bg-slate-950 px-6 pt-32 pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-12 md:mb-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Contact
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-none tracking-tight text-ink sm:text-6xl md:text-7xl">
            Let's talk<span className="italic text-brand">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Have a project, a role, or just a question? Send a message and I'll
            get back to you as soon as I can.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-5">
          {/* Info */}
          <aside className="flex flex-col gap-4 md:col-span-2">
            <div className="rounded-3xl border border-line bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Email</p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="mt-2 block break-all font-serif text-xl text-ink transition-colors hover:text-brand"
              >
                {contactInfo.email}
              </a>
            </div>

            <div className="rounded-3xl border border-line bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Location</p>
              <p className="mt-2 font-serif text-xl text-ink">{contactInfo.location}</p>
            </div>

            <div className="rounded-3xl border border-line bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Availability</p>
              <p className="mt-2 flex items-start gap-3 text-ink">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-success" />
                {contactInfo.availability}
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Elsewhere</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink transition-colors hover:text-brand"
                    >
                      {s.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-line bg-card p-7 md:col-span-3 md:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-muted">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-muted">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="subject" className="mb-2 block text-sm text-muted">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className={fieldClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about what you have in mind."
                  className={`${fieldClass} resize-y`}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full bg-brand px-7 py-3 font-medium text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>

              <p aria-live="polite" className="min-h-[1.5rem] text-sm">
                {status === 'sent' && <span className="text-success">Message sent. Thanks!</span>}
                {status === 'error' && (
                  <span className="text-danger">Something went wrong. Please try again.</span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
    </section>
  )
}

export default Contact
