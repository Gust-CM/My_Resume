'use client'

import { motion } from 'framer-motion'
import { SKILL_CATEGORIES, type SkillCategory } from '@/lib/constants/skills'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop } from '@/components/effects/GridBackdrop'
import { cn } from '@/lib/utils/cn'

/**
 * `Skills` — five capability categories, each rendered as a glass card
 * with an animated proficiency bar per skill.
 *
 * The bar uses `transform: scaleX` driven by Framer Motion so the
 * animation is GPU-accelerated.
 *
 * Accent color per category is controlled by `accent` and resolved
 * by `accentClass()`.
 */

const accentClass = (accent: SkillCategory['accent']) => {
  switch (accent) {
    case 'cyan':
      return {
        ring: 'border-accent/30',
        chip: 'from-accent/30 to-accent/5',
        text: 'text-accent-300',
        bar: 'from-accent-400 to-electric-500'
      }
    case 'blue':
      return {
        ring: 'border-electric/30',
        chip: 'from-electric/30 to-electric/5',
        text: 'text-electric-400',
        bar: 'from-electric-500 to-accent-400'
      }
    case 'violet':
      return {
        ring: 'border-violet-400/30',
        chip: 'from-violet-400/30 to-violet-400/5',
        text: 'text-violet-300',
        bar: 'from-violet-400 to-fuchsia-400'
      }
    case 'emerald':
      return {
        ring: 'border-emerald-400/30',
        chip: 'from-emerald-400/30 to-emerald-400/5',
        text: 'text-emerald-300',
        bar: 'from-emerald-400 to-teal-400'
      }
    case 'amber':
      return {
        ring: 'border-amber-400/30',
        chip: 'from-amber-400/30 to-amber-400/5',
        text: 'text-amber-300',
        bar: 'from-amber-400 to-orange-400'
      }
  }
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden">
      <GradientOrbs />
      <GridBackdrop variant="muted" />

      <div className="section-container">
        <SectionHeading
          eyebrow="02 — Skills"
          title="A wide stack, focused on outcomes."
          lede="Five disciplines that compound: from raw data to autonomous workflows, from product-grade code to executive-grade communication."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const styles = accentClass(cat.accent)
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
              >
                <GlassCard
                  glow
                  className={cn('h-full p-6 hover:border-white/[0.12]', styles.ring)}
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-xl border bg-gradient-to-br',
                        styles.chip,
                        styles.ring
                      )}
                    >
                      <cat.icon className={cn('h-5 w-5', styles.text)} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {cat.title}
                      </h3>
                      <p className="mt-1 text-xs text-graphite-300 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {cat.skills.map((s) => (
                      <li key={s.name}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-graphite-100">{s.name}</span>
                          <span className="font-mono text-graphite-400">
                            {s.level}
                          </span>
                        </div>
                        <div className="h-1 rounded-full bg-white/[0.05] overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: s.level / 100 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1.1,
                              ease: [0.16, 1, 0.3, 1]
                            }}
                            style={{ transformOrigin: '0 50%' }}
                            className={cn(
                              'h-full rounded-full bg-gradient-to-r',
                              styles.bar
                            )}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
