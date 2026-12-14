import { useId, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiSend } from 'react-icons/fi'
import { contact, profile, socials } from '../data/portfolio'
import { Button } from './ui/Button'
import { CopyButton } from './ui/CopyButton'
import { MagneticButton } from './ui/MagneticButton'
import { SectionHeading } from './ui/SectionHeading'
import { SocialIcon } from './SocialIcon'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (values.message.trim().length < 10) errors.message = 'Write at least 10 characters so I know what you need.'
  return errors
}

function Field({ id, label, error, as = 'input', ...props }) {
  const Comp = as
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <Comp
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={clsx(
          'mt-2 block w-full rounded-sm border bg-paper px-3.5 py-3 text-base text-ink placeholder:text-ink-soft/80 focus-visible:outline-none',
          error ? 'border-rose-600 dark:border-rose-400' : 'border-rule focus-visible:border-accent',
          as === 'textarea' && 'min-h-36 resize-y',
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </p>
      )}
    </div>
  )
}

function SuccessMark() {
  return (
    <svg viewBox="0 0 52 52" className="size-16" aria-hidden>
      <motion.rect x="2" y="2" width="48" height="48" fill="none" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
      <motion.path d="M15 27l7 7 15-16" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="square" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.35 }} />
    </svg>
  )
}

export function Contact() {
  const uid = useId()
  const [values, setValues] = useState({ name: '', email: '', message: '', _gotcha: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (touched[e.target.name]) setErrors(validate(next))
  }
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errs).length) return
    if (values._gotcha) return // bot filled the hidden field

    if (!contact.formspreeId) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
      })
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
      setStatus('sent')
      setValues({ name: '', email: '', message: '', _gotcha: '' })
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-gutter py-section">
      <SectionHeading id="contact-title" title={contact.heading} intro={contact.intro} />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* Direct */}
        <div>
          <p className="text-sm font-semibold text-ink-soft">Email me directly</p>
          <div className="mt-2 flex items-center gap-1">
            <a href={`mailto:${profile.email}`} className="text-xl font-extrabold tracking-tight underline decoration-rule decoration-2 underline-offset-[6px] transition-colors [overflow-wrap:anywhere] hover:text-accent hover:decoration-accent xl:text-2xl">
              {profile.email}
            </a>
            <CopyButton text={profile.email} label="Copy email address" />
          </div>

          <p className="mt-10 text-sm font-semibold text-ink-soft">Elsewhere</p>
          <ul className="mt-2 divide-y divide-rule border-y border-rule">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group flex min-h-14 items-center justify-between gap-3 transition-colors hover:text-accent">
                  <span className="flex items-center gap-3 font-semibold">
                    <SocialIcon name={s.icon} />
                    {s.label}
                  </span>
                  <FiArrowUpRight aria-hidden className="text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
          {profile.resume && (
            <Button href={profile.resume} variant="outline" className="mt-8" download>
              Download résumé (PDF)
            </Button>
          )}
        </div>

        {/* Form */}
        <div className="relative rounded-sm border border-rule bg-sheet p-5 sm:p-8">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-[26rem] flex-col items-start justify-center" role="status">
                <SuccessMark />
                <h3 className="mt-6 text-3xl font-black tracking-tight wdth-expanded">Message sent</h3>
                <p className="mt-2 text-ink-soft">Thanks. I’ll reply to your email soon.</p>
                <Button variant="ghost" className="mt-6 -ml-5" onClick={() => setStatus('idle')}>
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id={`${uid}-name`} name="name" label="Name" autoComplete="name" value={values.name} onChange={onChange} onBlur={onBlur} error={touched.name && errors.name} />
                  <Field id={`${uid}-email`} name="email" type="email" label="Email" autoComplete="email" inputMode="email" value={values.email} onChange={onChange} onBlur={onBlur} error={touched.email && errors.email} />
                </div>
                <Field
                  id={`${uid}-message`}
                  as="textarea"
                  name="message"
                  label="What are you building?"
                  placeholder="A few lines about the project, timeline and stack"
                  value={values.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  error={touched.message && errors.message}
                />
                {/* Honeypot: hidden from people, tempting to bots */}
                <input type="text" name="_gotcha" value={values._gotcha} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

                {status === 'error' && (
                  <p role="alert" className="rounded-sm border border-rose-600/40 bg-rose-600/10 px-3.5 py-3 text-sm text-rose-800 dark:text-rose-200">
                    {contact.formspreeId
                      ? 'The message didn’t send. Check your connection and try again, or email me directly.'
                      : 'The contact form isn’t connected yet. Email me directly using the address on this page.'}
                  </p>
                )}

                <MagneticButton>
                  <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
                    <FiSend aria-hidden />
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </Button>
                </MagneticButton>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
