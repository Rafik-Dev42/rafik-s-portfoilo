import { motion } from 'framer-motion'
import Section from './Section'
import { fadeUp, stagger } from '../animations'
import { TIMELINE } from '../data'

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Turning complex problems into simple, elegant products."
      subtitle="I care deeply about craft — from clean architecture under the hood to the tiny animations that make an interface feel alive."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-5 text-slate-400"
        >
          <motion.p variants={fadeUp}>
            I&apos;m a developer with a designer&apos;s eye and an engineer&apos;s discipline. Over the
            past few years I&apos;ve helped startups and studios ship products that are fast,
            accessible, and genuinely delightful to use.
          </motion.p>
          <motion.p variants={fadeUp}>
            My toolkit centers on the modern web — React, TypeScript, and Node — but I&apos;m always
            learning. When I&apos;m not coding, you&apos;ll find me exploring motion design,
            contributing to open source, or refining my keyboard setup.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
            {['Problem solver', 'Detail obsessed', 'Team player', 'Fast learner'].map((trait) => (
              <span
                key={trait}
                className="glass rounded-full px-4 py-2 text-sm font-medium text-slate-200"
              >
                {trait}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* timeline */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative space-y-6 before:absolute before:left-2 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent"
        >
          {TIMELINE.map((item) => (
            <motion.div key={item.role} variants={fadeUp} className="relative pl-10">
              <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-accent shadow-[0_0_0_4px_rgba(109,94,252,0.2)]" />
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-soft">
                {item.period}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.role}</h3>
              <p className="text-sm text-slate-500">{item.org}</p>
              <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
