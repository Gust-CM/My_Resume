'use client'

import { motion } from 'framer-motion'
import {
  BarChart3,
  Bot,
  Users,
  Code2,
  Workflow,
  Lightbulb,
  type LucideIcon
} from 'lucide-react'
import { PERSONAL } from '@/lib/constants/personal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop } from '@/components/effects/GridBackdrop'

/**
 * `About` — narrative + capability pillars.
 *
 * Layout:
 *   - Left:  the human bio (3 paragraphs, philosophy callout)
 *   - Right: a grid of 6 capability tiles communicating breadth
 *
 * Tile language is intentionally executive-friendly — what the work
 * unlocks, not the technology underneath.
 */

type Pillar = {
  icon: LucideIcon
  title: string
  body: string
}

const PILLARS: Pillar[] = [
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    body:
      'Governed data models, executive dashboards, and KPI systems that leadership actually trusts.'
  },
  {
    icon: Workflow,
    title: 'Data Analytics',
    body:
      'Operational, financial, and behavioral analysis — from SQL to semantic models to insight.'
  },
  {
    icon: Bot,
    title: 'Automation',
    body:
      'Workflow engineering across Power Automate, Python, and APIs to eliminate recurring toil.'
  },
  {
    icon: Users,
    title: 'HR Analytics',
    body:
      'Climate, engagement, attrition, and people-flow analytics to inform retention strategy.'
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    body:
      'Production code: TypeScript, Python, Flutter — built like a product, not a script.'
  },
  {
    icon: Lightbulb,
    title: 'Systems Thinking',
    body:
      'I model the whole pipeline: incentives, data, tooling, adoption. The dashboard is the last 10%.'
  }
]

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
    >
      <GradientOrbs />
      <GridBackdrop variant="muted" />

      <div className="section-container">
        <SectionHeading
          eyebrow="01 — About"
          title="Engineering the bridge between data and decisions."
          lede="I work at the seam where data, software, and operations meet — building the analytics and automations that make modern businesses move faster."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Bio + philosophy */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {PERSONAL.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="text-graphite-200 leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Philosophy callout */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-2 surface-card p-6"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent-300 mb-2">
                Operating philosophy
              </div>
              <p className="font-display text-xl text-white leading-snug">
                &ldquo;{PERSONAL.philosophy}&rdquo;
              </p>
            </motion.div>
          </div>

          {/* Pillars grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                >
                  <GlassCard interactive glow className="h-full p-6">
                    <div className="flex items-start gap-4">
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-electric/10 border border-accent/20">
                        <p.icon className="h-5 w-5 text-accent-300" />
                      </div>
                      <div>
                        <div className="font-display text-base font-semibold text-white">
                          {p.title}
                        </div>
                        <p className="mt-1.5 text-sm text-graphite-300 leading-relaxed">
                          {p.body}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
