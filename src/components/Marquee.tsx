import { TECH_MARQUEE } from '../data'

export default function Marquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE]
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee gap-12">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap font-display text-xl font-medium text-slate-500 transition-colors hover:text-accent-soft"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
