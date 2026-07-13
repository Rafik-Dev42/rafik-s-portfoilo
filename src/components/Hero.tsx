import { motion } from 'framer-motion'
import { fadeUp, stagger } from '../animations'
import { SOCIALS, STATS } from '../data'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* animated background blobs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-accent/30 blur-[120px]"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 25, 0], x: [0, -25, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-glow/20 blur-[120px]"
      />

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.span
            variants={fadeUp}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m Rafik.
            <br />
            I build{' '}
            <span className="gradient-text animate-gradient-pan">modern web</span>{' '}
            experiences.
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-slate-400">
            A full-stack developer specializing in fast, accessible, and beautifully animated
            interfaces. I turn ideas into products people love to use.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View my work
              <span aria-hidden>→</span>
            </a>
            <a href="#contact" className="btn-ghost">
              Get in touch
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-6">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-slate-400 transition-colors hover:text-accent-soft"
              >
                {s.label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* floating visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="animate-float">
            <div className="glass relative overflow-hidden rounded-3xl p-6">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/40 blur-2xl" />
              <div className="relative">
                <div className="mb-5 grid h-24 w-24 place-items-center rounded-2xl bg-gradient-to-br from-accent to-cyan-glow font-display text-4xl font-bold text-white shadow-xl">
                  R
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-3/4 rounded-full bg-white/20" />
                  <div className="h-3 w-1/2 rounded-full bg-white/10" />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {STATS.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                      <div className="font-display text-xl font-bold text-white">{stat.value}</div>
                      <div className="mt-1 text-[10px] uppercase tracking-wide text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-accent-soft"
          />
        </div>
      </motion.div>
    </section>
  )
}
