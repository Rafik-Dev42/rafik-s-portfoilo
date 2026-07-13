import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp, stagger } from '../animations'

type SectionProps = {
  id: string
  eyebrow?: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
}: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 sm:py-28 ${className}`}>
      <div className="container-x">
        {(eyebrow || title) && (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="mb-14 max-w-2xl"
          >
            {eyebrow && (
              <motion.p
                variants={fadeUp}
                className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-accent-soft"
              >
                {eyebrow}
              </motion.p>
            )}
            {title && (
              <motion.h2
                variants={fadeUp}
                className="font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p variants={fadeUp} className="mt-4 text-base text-slate-400 sm:text-lg">
                {subtitle}
              </motion.p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
