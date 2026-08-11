'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Sparkles,
  Activity,
  Database,
  TrendingUp
} from 'lucide-react'
import { PERSONAL } from '@/lib/constants/personal'
import { HERO_KPIS } from '@/lib/constants/kpis'
import { TOOLING_MARQUEE } from '@/lib/constants/skills'
import { ParticleField } from '@/components/effects/ParticleField'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop, ScanLine } from '@/components/effects/GridBackdrop'
import { MiniChart } from '@/components/effects/MiniChart'
import { KPICard } from '@/components/ui/KPICard'
import { LinkButton } from '@/components/ui/Button'
import { PulseBadge } from '@/components/ui/Badge'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

/**
 * `Hero` — top-of-page premium hero.
 *
 * Layout:
 *   - Two-column on desktop: copy + CTA on the left,
 *     floating "executive dashboard" mockup on the right.
 *   - Single column on mobile, KPIs stacked beneath the headline.
 *
 * Background:
 *   - GradientOrbs (ambient color)
 *   - GridBackdrop (cyber grid)
 *   - ParticleField (drifting nodes)
 *   - ScanLine (subtle drifting line)
 *
 * The right-side "dashboard preview" mockup is composed from MiniChart
 * + KPI tiles + a fake table — a small in-page product demo that
 * signals what the engineer actually ships.
 */

const SCROLL_TARGET = '#about'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen overflow-hidden pt-24 md:pt-32 pb-24"
    >
      {/* Background composition */}
      <GradientOrbs placement="hero" />
      <GridBackdrop variant="dense" />
      <ParticleField className="absolute inset-0 -z-10 opacity-70" />
      <ScanLine className="opacity-40" />

      {/* Top noise & vignette for premium texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 px-6 md:px-10 lg:px-12">
        {/* ---- LEFT: copy + CTAs + KPIs ---- */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6"
          >
            <PulseBadge>{PERSONAL.availability}</PulseBadge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-xl font-semibold tracking-tight"
          >
            <span className="text-gradient">Business Intelligence,</span>
            <br />
            <span className="text-white">engineered for impact.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-lg md:text-xl text-graphite-200 leading-relaxed"
          >
            I&apos;m {PERSONAL.name} — a{' '}
            <span className="text-white">{PERSONAL.role}</span>{' '}
            who designs the data, dashboards, and automations that turn
            operations into a measurable advantage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#projects" size="lg">
              View featured work
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton href={PERSONAL.resumeUrl} variant="secondary" size="lg" external>
              <Download className="h-4 w-4" />
              Download résumé
            </LinkButton>
          </motion.div>

          {/* KPI strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl"
          >
            {HERO_KPIS.map((kpi, i) => (
              <KPICard
                key={kpi.label}
                label={kpi.label}
                value={kpi.value}
                suffix={kpi.suffix}
                floatDelay={0.1 * i}
              />
            ))}
          </motion.div>

          {/* Tooling marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 max-w-2xl"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite-400 mb-3">
              Stack I ship with
            </div>
            <div className="relative overflow-hidden mask-bottom-fade">
              <div className="flex w-max gap-3 animate-marquee">
                {[...TOOLING_MARQUEE, ...TOOLING_MARQUEE].map((tool, i) => (
                  <span
                    key={`${tool}-${i}`}
                    className="chip whitespace-nowrap"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ---- RIGHT: dashboard mockup ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  )
}

/**
 * `DashboardMock` — the in-page executive dashboard preview.
 *
 * Pure presentational composition. Designed to look like a real Power BI /
 * analytics product surface so the Hero communicates competence at a glance.
 */
function DashboardMock() {
  return (
    <div className="relative perspective-1200">
      {/* glow behind the panel */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-3xl bg-accent/10 blur-3xl"
      />

      <motion.div
        initial={{ rotateX: 8, rotateY: -6 }}
        whileHover={{ rotateX: 4, rotateY: -3 }}
        transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-4 backdrop-blur-2xl shadow-executive"
      >
        {/* Title bar */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-300">
              executive_dashboard / live
            </span>
          </div>
          <span className="chip-accent">
            <Activity className="h-3 w-3" /> Live
          </span>
        </div>

        {/* Top KPI row */}
        <div className="grid grid-cols-3 gap-2">
          <DashboardTile
            label="Revenue"
            value={4.82}
            suffix="M"
            decimals={2}
            delta="+12.4%"
            icon={TrendingUp}
          />
          <DashboardTile
            label="Tickets"
            value={148_320}
            delta="+6.1%"
            icon={Database}
          />
          <DashboardTile
            label="Auto. rate"
            value={92}
            suffix="%"
            delta="+3pp"
            icon={Sparkles}
          />
        </div>

        {/* Chart row */}
        <div className="mt-2 grid grid-cols-3 gap-2">
          <div className="col-span-2 surface-card p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-300">
                Revenue · last 14d
              </span>
              <span className="text-[10px] text-emerald-300">+18.6%</span>
            </div>
            <div className="h-24">
              <MiniChart variant="line" />
            </div>
          </div>
          <div className="surface-card p-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-300 mb-2">
              By segment
            </div>
            <div className="h-24">
              <MiniChart variant="bars" />
            </div>
          </div>
        </div>

        {/* Table row */}
        <div className="mt-2 surface-card p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-300">
              Top stores
            </span>
            <span className="text-[10px] text-graphite-400">avg ticket</span>
          </div>
          <ul className="space-y-1.5 text-xs">
            {[
              { name: 'Store · San José Centro', value: '$12.40' },
              { name: 'Store · Escazú', value: '$11.85' },
              { name: 'Store · Heredia', value: '$10.92' }
            ].map((row) => (
              <li
                key={row.name}
                className="flex items-center justify-between rounded-lg bg-white/[0.02] px-3 py-1.5"
              >
                <span className="text-graphite-100">{row.name}</span>
                <span className="font-mono text-accent-300">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  )
}

/**
 * Compact KPI tile used inside the in-Hero dashboard mockup.
 * Smaller than the standalone `KPICard` and tuned for the mock surface.
 */
function DashboardTile({
  label,
  value,
  suffix,
  decimals,
  delta,
  icon: Icon
}: {
  label: string
  value: number
  suffix?: string
  decimals?: number
  delta?: string
  icon: typeof Sparkles
}) {
  return (
    <div className="surface-card p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-300">
          {label}
        </span>
        <Icon className="h-3.5 w-3.5 text-accent-300" />
      </div>
      <div className="mt-1 font-display text-xl font-semibold text-white">
        <AnimatedCounter value={value} decimals={decimals} suffix={suffix} />
      </div>
      {delta && (
        <div className="mt-1 text-[10px] text-emerald-300 font-mono">
          {delta}
        </div>
      )}
    </div>
  )
}
