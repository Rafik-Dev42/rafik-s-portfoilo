import { motion } from 'framer-motion'
import Section from './Section'
import { fadeUp, stagger } from '../animations'
import { SKILLS } from '../data'

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills & tools"
      title="What I work with."
      subtitle="The technologies I reach for to ship reliable, high-performance products."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-x-10 gap-y-8 sm:grid-cols-2"
      >
        {SKILLS.map((skill) => (
          <motion.div key={skill.name} variants={fadeUp}>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-medium text-slate-200">{skill.name}</span>
              <span className="text-sm text-slate-500">{skill.level}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-accent to-cyan-glow"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
