'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

/**
 * `SectionHeading` — consistent editorial header for every section.
 *
 * Pieces:
 *   - eyebrow: small uppercase tag (e.g. "01 — About")
 *   - title:   display headline (large)
 *   - lede:    optional supporting paragraph
 *
 * Animates in from below the first time it enters the viewport.
 */

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  lede?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'left',
  className
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'mb-14 md:mb-20 max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-5 inline-flex items-center gap-2',
            align === 'center' && 'mx-auto'
          )}
        >
          <span className="h-px w-8 bg-accent/60" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent-300">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-display text-display-lg font-semibold text-gradient">
        {title}
      </h2>
      {lede && (
        <p className="mt-5 text-lg text-graphite-200 leading-relaxed max-w-2xl">
          {lede}
        </p>
      )}
    </motion.div>
  )
}
