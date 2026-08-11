'use client'

import { motion } from 'framer-motion'
import { Award, ShieldCheck, ExternalLink } from 'lucide-react'
import { CERTIFICATIONS, type Certification } from '@/lib/constants/certifications'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop } from '@/components/effects/GridBackdrop'
import { cn } from '@/lib/utils/cn'

/**
 * `Certifications` — animated grid of credential cards.
 *
 * Each card is a "credential plate" style component:
 *   - corner ribbon for category
 *   - large monogram badge
 *   - issuer + year + credential ID
 *
 * On hover, the card lifts and the corner shimmer activates.
 */

const categoryStyle = (cat: Certification['category']) => {
  switch (cat) {
    case 'data':
      return { color: 'text-accent-300', ring: 'border-accent/30', glow: 'shadow-glow' }
    case 'cloud':
      return {
        color: 'text-electric-400',
        ring: 'border-electric/30',
        glow: 'shadow-[0_0_40px_-10px_rgba(59,130,246,0.4)]'
      }
    case 'automation':
      return {
        color: 'text-violet-300',
        ring: 'border-violet-400/30',
        glow: 'shadow-[0_0_40px_-10px_rgba(167,139,250,0.4)]'
      }
    case 'ai':
      return {
        color: 'text-amber-300',
        ring: 'border-amber-400/30',
        glow: 'shadow-[0_0_40px_-10px_rgba(251,191,36,0.4)]'
      }
    case 'engineering':
      return {
        color: 'text-emerald-300',
        ring: 'border-emerald-400/30',
        glow: 'shadow-[0_0_40px_-10px_rgba(52,211,153,0.4)]'
      }
  }
}

export function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden">
      <GradientOrbs />
      <GridBackdrop variant="muted" />

      <div className="section-container">
        <SectionHeading
          eyebrow="05 — Certifications"
          title="Credentials backing the practice."
          lede="Continuous learning across Microsoft data & cloud, automation, applied AI, and software engineering."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, i) => {
            const styles = categoryStyle(cert.category)
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
              >
                <GlassCard
                  interactive
                  className={cn(
                    'relative p-6 h-full hover:border-white/[0.15]',
                    styles.ring
                  )}
                >
                  {/* Decorative corner */}
                  <div
                    aria-hidden
                    className={cn(
                      'absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border bg-gradient-to-br from-white/[0.04] to-transparent',
                      styles.ring
                    )}
                  >
                    <ShieldCheck className={cn('h-4 w-4', styles.color)} />
                  </div>

                  {/* Badge monogram */}
                  <div className="mb-6 inline-flex">
                    <div
                      className={cn(
                        'relative grid h-14 w-14 place-items-center rounded-2xl border bg-gradient-to-br from-white/[0.05] to-white/[0.01]',
                        styles.ring,
                        styles.glow
                      )}
                    >
                      <Award className={cn('h-6 w-6', styles.color)} />
                    </div>
                  </div>

                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite-400 mb-1">
                    {cert.issuer} · {cert.year}
                  </div>
                  <h3 className="font-display text-base md:text-lg font-semibold text-white leading-snug">
                    {cert.title}
                  </h3>

                  <div className="mt-5 flex items-center justify-between">
                    {cert.credentialId ? (
                      <span className="chip font-mono">{cert.credentialId}</span>
                    ) : (
                      <span className="chip">Credential</span>
                    )}
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-graphite-300 hover:text-white"
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
