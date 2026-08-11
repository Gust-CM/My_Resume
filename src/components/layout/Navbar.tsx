'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL } from '@/lib/constants/personal'
import { useScrollProgress } from '@/lib/hooks/useScrollProgress'
import { cn } from '@/lib/utils/cn'

/**
 * `Navbar` — fixed top navigation bar.
 *
 * Behavior:
 *   - Transparent until the user scrolls — then frosted glass surface.
 *   - Tracks scroll progress, surfaced as a thin accent bar at the top.
 *   - Collapses into a slide-in panel on mobile.
 *   - Anchor links scroll smoothly via `html { scroll-behavior: smooth }`.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const progress = useScrollProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu when clicking a link
  const onNavClick = () => setOpen(false)

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-ink/70 backdrop-blur-2xl border-b border-white/[0.06]'
            : 'bg-transparent'
        )}
      >
        {/* Scroll progress bar */}
        <div className="absolute inset-x-0 top-0 h-px bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-accent to-electric"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10 lg:px-12 h-16 md:h-20"
          aria-label="Primary"
        >
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2"
            aria-label={`${PERSONAL.name} — home`}
          >
            <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-electric grid place-items-center font-mono text-xs font-bold text-ink">
              {PERSONAL.initials}
              <div className="absolute inset-0 rounded-lg ring-1 ring-white/20" />
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-sm font-semibold tracking-tight text-white">
                {PERSONAL.name}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-graphite-300">
                BI · Automation
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-1.5 backdrop-blur-xl">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-1.5 text-sm text-graphite-200 hover:text-white transition-colors hover:bg-white/[0.06]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-400 to-electric-500 px-4 py-2 text-sm font-medium text-ink shadow-glow hover:shadow-glow-lg transition-shadow"
            >
              Let's talk
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-graphite-100"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-ink/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-4 top-24 rounded-2xl glass-strong p-4"
            >
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={onNavClick}
                      className="block rounded-lg px-4 py-3 text-base text-graphite-100 hover:bg-white/[0.05] hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={onNavClick}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-accent-400 to-electric-500 px-4 py-3 text-sm font-medium text-ink"
              >
                Let's talk
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
