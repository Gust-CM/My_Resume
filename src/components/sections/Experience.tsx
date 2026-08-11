'use client'

import { motion } from 'framer-motion'
import { MapPin, Briefcase } from 'lucide-react'
import { EXPERIENCE } from '@/lib/constants/experience'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge, PulseBadge } from '@/components/ui/Badge'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop } from '@/components/effects/GridBackdrop'

/**
 * `Experience` — vertical timeline.
 *
 * Each role is a node on a single accent rail; the active role has a
 * pulsing dot. On mobile, the rail collapses gracefully — content stacks
 * with the rail running along the left edge.
 */

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden">
      <GradientOrbs />
      <GridBackdrop variant="muted" />

      <div className="section-container">
        <SectionHeading
          eyebrow="04 — Experience"
          title="A career compounding around data and systems."
          lede="From analytics foundations to lead BI & automation engineer — every role expanded the surface area between technology and operations."
        />

        <div className="relative">
          {/* The accent rail */}
          <div
            aria-hidden
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent md:-translate-x-1/2"
          />

          <ol className="relative space-y-12 md:space-y-16">
            {EXPERIENCE.map((item, i) => {
              const onLeft = i % 2 === 0
              return (
                <li
                  key={item.id}
                  className="relative md:grid md:grid-cols-2 md:gap-12 items-start"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 z-10 grid place-items-center"
                  >
                    <span className="relative inline-flex h-3.5 w-3.5">
                      {item.current && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70 opacity-60" />
                      )}
                      <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-ink" />
                    </span>
                  </span>

                  {/* Spacer for desktop alternating layout */}
                  {!onLeft && <div className="hidden md:block" />}

                  {/* Content card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={`pl-12 md:pl-0 ${onLeft ? 'md:pr-10' : 'md:pl-10'}`}
                  >
                    <GlassCard glow className="p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-300">
                          {item.start} — {item.end}
                        </span>
                        {item.current ? (
                          <PulseBadge>Current</PulseBadge>
                        ) : (
                          <Badge tone="default">Past</Badge>
                        )}
                      </div>

                      <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-graphite-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5 text-accent-300" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-accent-300" />
                          {item.location}
                        </span>
                      </div>

                      <p className="mt-4 text-graphite-200 leading-relaxed">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {item.highlights.map((h, idx) => (
                          <li
                            key={idx}
                            className="flex gap-3 text-sm text-graphite-200"
                          >
                            <span className="mt-2 inline-block h-1 w-1 rounded-full flex-none bg-accent" />
                            <span className="leading-relaxed">{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.stack.map((s) => (
                          <span key={s} className="chip">{s}</span>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>

                  {/* Spacer for desktop alternating layout */}
                  {onLeft && <div className="hidden md:block" />}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
