'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedCounter } from './AnimatedCounter'
import { cn } from '@/lib/utils/cn'

/**
 * `KPICard` — the executive metric tile that floats in the Hero and
 * is reused inside project cards.
 *
 * Designed to look like a Power BI / Tableau KPI card:
 * uppercase mono label, oversized animated number, and a
 * subtle "trend" affordance.
 */

type KPICardProps = {
  label: string
  value: number
  suffix?: string
  description?: string
  delta?: string
  className?: string
  /** Vertical drift amount, used to give the floating Hero KPIs slight parallax. */
  floatDelay?: number
}

export function KPICard({
  label,
  value,
  suffix,
  description,
  delta,
  className,
  floatDelay = 0
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: floatDelay,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ y: -4 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl p-5 md:p-6',
        'bg-gradient-to-b from-white/[0.05] to-white/[0.01]',
        'border border-white/10 backdrop-blur-xl',
        'shadow-executive transition-shadow duration-500 hover:shadow-glow',
        className
      )}
    >
      {/* Top highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-60"
      />
      {/* Background scan glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/0 via-electric/0 to-accent/0 opacity-0 transition-opacity duration-500 group-hover:opacity-20"
      />

      <div className="flex items-start justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite-300">
          {label}
        </span>
        {delta && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-mono text-emerald-300">
            <ArrowUpRight className="h-3 w-3" />
            {delta}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-1">
        <span className="font-display text-4xl md:text-5xl font-semibold text-white tracking-tight">
          <AnimatedCounter value={value} suffix={suffix} />
        </span>
      </div>

      {description && (
        <p className="mt-2 text-xs text-graphite-300 leading-relaxed">
          {description}
        </p>
      )}

      {/* Mini sparkline visual — pure CSS approximation */}
      <div className="mt-4 flex h-6 items-end gap-0.5">
        {[40, 55, 35, 65, 50, 70, 60, 78, 72, 88, 82, 95].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-accent/40 to-accent/80"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </motion.div>
  )
}
