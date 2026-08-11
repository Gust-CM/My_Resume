'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { PROJECTS, type Project } from '@/lib/constants/projects'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge, PulseBadge } from '@/components/ui/Badge'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop } from '@/components/effects/GridBackdrop'
import { MiniChart } from '@/components/effects/MiniChart'
import { cn } from '@/lib/utils/cn'

/**
 * `Projects` — featured project showcase.
 *
 * Each card has two states:
 *   1. Collapsed (default): preview, summary, metrics row, tech chips.
 *   2. Expanded:            architecture bullets, full impact list.
 *
 * Cards alternate left/right framing on desktop for editorial rhythm.
 */

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden">
      <GradientOrbs />
      <GridBackdrop variant="muted" />

      <div className="section-container">
        <SectionHeading
          eyebrow="03 — Featured work"
          title="Projects that moved real numbers."
          lede="A curated cross-section: executive analytics, automation systems, applied AI, and a cross-platform mobile product. Every project shipped to real users."
        />

        <div className="grid grid-cols-1 gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * `ProjectCard` — a single project tile.
 *
 * Expansion is local state with AnimatePresence + animated height.
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const flipped = index % 2 === 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassCard glow className="overflow-hidden">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 p-6 md:p-8',
            flipped && 'lg:[direction:rtl]'
          )}
        >
          {/* Visual */}
          <div className="lg:col-span-5 [direction:ltr]">
            <ProjectVisual project={project} />
          </div>

          {/* Content */}
          <div className="lg:col-span-7 flex flex-col [direction:ltr]">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge tone="accent">{project.category}</Badge>
              {project.status === 'Live' || project.status === 'In Production' ? (
                <PulseBadge>{project.status}</PulseBadge>
              ) : (
                <Badge tone="info">{project.status}</Badge>
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-400">
                {project.year}
              </span>
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-semibold text-white">
              {project.title}
            </h3>

            <p className="mt-3 text-graphite-200 leading-relaxed">
              {project.summary}
            </p>

            {/* Metrics grid */}
            <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-2">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-graphite-400">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-white">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Tech chips */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            {/* Expandable details */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <DetailColumn
                      title="Architecture"
                      items={project.architecture}
                    />
                    <DetailColumn
                      title="Impact"
                      items={project.impact}
                      accent
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-4 py-2 text-xs font-medium text-graphite-100 hover:text-white transition-colors"
                aria-expanded={expanded}
              >
                {expanded ? 'Hide details' : 'See architecture & impact'}
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-300',
                    expanded && 'rotate-180'
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}

/**
 * `ProjectVisual` — a stylised "screenshot" tile for the project.
 *
 * We generate the visual from primitives rather than ship raster images,
 * so the visuals scale infinitely, remain on-brand, and don't ship MB
 * of assets. Each project gets a distinctive variation.
 */
function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[5/4] rounded-2xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 overflow-hidden">
      {/* Tinted accent overlay per project */}
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 opacity-30 mix-blend-screen',
          project.accent === 'cyan' && 'bg-accent/40',
          project.accent === 'blue' && 'bg-electric/40',
          project.accent === 'violet' && 'bg-violet-500/40',
          project.accent === 'emerald' && 'bg-emerald-500/40',
          project.accent === 'amber' && 'bg-amber-500/40'
        )}
      />
      <div aria-hidden className="absolute inset-0 bg-grid-dense opacity-30" />

      {/* Inner "screen" */}
      <div className="relative h-full w-full p-4 md:p-5 flex flex-col gap-3">
        {/* Title bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-md bg-white/[0.06] border border-white/10">
              <project.icon className="h-3.5 w-3.5 text-white/90" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-200 truncate">
              {project.id}
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-white/60" />
        </div>

        {/* "Chart" preview */}
        <div className="flex-1 rounded-xl border border-white/[0.08] bg-ink/40 p-3">
          <div className="h-full w-full">
            <MiniChart variant={project.accent === 'amber' ? 'bars' : 'line'} />
          </div>
        </div>

        {/* Mini-rows */}
        <div className="grid grid-cols-3 gap-1.5">
          {project.metrics.slice(0, 3).map((m) => (
            <div
              key={m.label}
              className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1.5"
            >
              <div className="font-mono text-[8px] uppercase tracking-[0.15em] text-graphite-400 truncate">
                {m.label}
              </div>
              <div className="text-[10px] font-semibold text-white truncate">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DetailColumn({
  title,
  items,
  accent
}: {
  title: string
  items: string[]
  accent?: boolean
}) {
  return (
    <div>
      <div
        className={cn(
          'font-mono text-[10px] uppercase tracking-[0.25em] mb-3',
          accent ? 'text-accent-300' : 'text-graphite-400'
        )}
      >
        {title}
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm text-graphite-200">
            <span
              className={cn(
                'mt-2 inline-block h-1 w-1 rounded-full flex-none',
                accent ? 'bg-accent' : 'bg-graphite-400'
              )}
            />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
