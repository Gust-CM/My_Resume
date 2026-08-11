import { Github, Linkedin, Mail } from 'lucide-react'
import { PERSONAL, SOCIALS } from '@/lib/constants/personal'
import { GradientOrbs } from '@/components/effects/GradientOrbs'

/**
 * `Footer` — slim signing-off footer.
 * Re-states identity, key socials, and a copyright line.
 */
export function Footer() {
  const year = 2026

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-900">
      <GradientOrbs placement="footer" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-electric grid place-items-center font-mono text-xs font-bold text-ink">
                {PERSONAL.initials}
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  {PERSONAL.name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-graphite-300">
                  {PERSONAL.role}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-graphite-300 leading-relaxed">
              {PERSONAL.philosophy}
            </p>
          </div>

          {/* Sitemap */}
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite-400">
              Sitemap
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-graphite-200">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#skills" className="hover:text-white">Skills</a></li>
              <li><a href="#projects" className="hover:text-white">Projects</a></li>
              <li><a href="#experience" className="hover:text-white">Experience</a></li>
              <li><a href="#certifications" className="hover:text-white">Certifications</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite-400">
              Connect
            </div>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a
                href={SOCIALS.email.href}
                className="inline-flex items-center gap-2 text-graphite-200 hover:text-white"
              >
                <Mail className="h-4 w-4" /> {SOCIALS.email.handle}
              </a>
              <a
                href={SOCIALS.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-graphite-200 hover:text-white"
              >
                <Linkedin className="h-4 w-4" /> {SOCIALS.linkedin.handle}
              </a>
              <a
                href={SOCIALS.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-graphite-200 hover:text-white"
              >
                <Github className="h-4 w-4" /> {SOCIALS.github.handle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 hairline" />

        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-graphite-400">
          <span>
            © {year} {PERSONAL.name}. Crafted with intent.
          </span>
          <span className="font-mono uppercase tracking-[0.2em]">
            Designed & engineered in {PERSONAL.location}
          </span>
        </div>
      </div>
    </footer>
  )
}
