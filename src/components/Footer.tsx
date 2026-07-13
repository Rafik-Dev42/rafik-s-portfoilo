import { NAV_LINKS, SOCIALS } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2 font-display font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-white">R</span>
          <span className="text-white">Rafik<span className="text-accent-soft">.</span></span>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-400 transition-colors hover:text-accent-soft"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <p className="container-x mt-8 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Rafik. Designed & built with React, Tailwind, and Framer Motion.
      </p>
    </footer>
  )
}
