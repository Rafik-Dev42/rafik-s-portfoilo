import { motion } from 'framer-motion'
import Section from './Section'
import { fadeUp, stagger } from '../animations'
import { PROJECTS } from '../data'

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects I'm proud of."
      subtitle="A few things I've designed and built recently. Each one taught me something new."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-6 sm:grid-cols-2"
      >
        {PROJECTS.map((project) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-accent/40"
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${project.accent}`}
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
                <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full border border-white/10 text-slate-300 transition-all group-hover:border-accent/50 group-hover:text-white">
                  ↗
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4 text-sm font-semibold">
                {project.live && (
                  <a href={project.live} className="text-accent-soft hover:text-white">
                    Live demo
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} className="text-slate-400 hover:text-white">
                    Source
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
