'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

/**
 * `MiniChart` — pure-SVG mini visualization used inside the Hero's
 * "executive dashboard" mockup and inside project cards.
 *
 * Two variants:
 *   - "line" : a smoothed area line chart with gradient fill
 *   - "bars" : an animated bar chart
 *
 * No external chart library is needed — the goal is brand-true
 * decoration, not interactive analytics.
 */

const linePoints = [12, 24, 18, 32, 28, 42, 38, 56, 48, 66, 60, 78, 72, 90]
const barPoints = [30, 55, 38, 70, 50, 82, 64, 78]

type Props = {
  variant?: 'line' | 'bars'
  className?: string
}

export function MiniChart({ variant = 'line', className }: Props) {
  if (variant === 'bars') {
    return (
      <svg
        viewBox="0 0 200 100"
        className={cn('w-full h-full', className)}
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {barPoints.map((h, i) => {
          const x = (i / barPoints.length) * 200 + 4
          const width = 200 / barPoints.length - 8
          return (
            <motion.rect
              key={i}
              x={x}
              width={width}
              rx={2}
              initial={{ y: 100, height: 0 }}
              whileInView={{ y: 100 - h, height: h }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1]
              }}
              fill="url(#barGrad)"
            />
          )
        })}
      </svg>
    )
  }

  // line variant — build a path string from the points array
  const w = 200
  const h = 100
  const stepX = w / (linePoints.length - 1)
  const max = Math.max(...linePoints)
  const min = Math.min(...linePoints)
  const norm = (v: number) =>
    h - ((v - min) / (max - min)) * (h - 12) - 6 // 6px top/bottom padding
  const linePath = linePoints
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * stepX} ${norm(v)}`)
    .join(' ')
  const areaPath = `${linePath} L ${w} ${h} L 0 ${h} Z`

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={cn('w-full h-full', className)}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d={areaPath}
        fill="url(#lineGrad)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke="#67E8F9"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />
    </svg>
  )
}
