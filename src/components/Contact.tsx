import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from './Section'
import { fadeUp, stagger } from '../animations'
import { SOCIALS } from '../data'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's build something great."
      subtitle="Have a project in mind or just want to say hi? My inbox is always open."
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6"
        >
          <motion.p variants={fadeUp} className="text-lg text-slate-400">
            Whether you have a fully-formed idea or just a spark, I&apos;d love to hear about it.
            Let&apos;s turn it into something real.
          </motion.p>
          <motion.div variants={fadeUp} className="space-y-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="glass flex items-center justify-between rounded-xl px-5 py-4 transition-colors hover:border-accent/40"
              >
                <span className="font-medium text-slate-200">{s.label}</span>
                <span className="text-accent-soft">↗</span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="glass space-y-5 rounded-2xl p-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Jane Doe" />
            <Field label="Email" name="email" type="email" placeholder="jane@email.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="Project inquiry" />
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell me about your project..."
              className="w-full resize-none rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Send message
          </button>

          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl bg-emerald-500/15 px-4 py-3 text-center text-sm font-medium text-emerald-300"
              >
                Thanks! Your message has been sent. I&apos;ll be in touch soon. ✨
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </Section>
  )
}

type FieldProps = {
  label: string
  name: string
  type?: string
  placeholder?: string
}

function Field({ label, name, type = 'text', placeholder }: FieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
    </div>
  )
}
