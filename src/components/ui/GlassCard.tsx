'use client'

import { forwardRef, type HTMLAttributes } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

/**
 * `GlassCard` — the workhorse container for sections.
 *
 * Applies the glassmorphic surface, subtle inner highlight, and (optionally)
 * a hover tilt for interactive cards. Use the `interactive` prop on cards
 * that users can click; use `static` styling otherwise.
 */

type GlassCardProps = {
  interactive?: boolean
  /** Adds a soft accent border glow on hover. */
  glow?: boolean
} & HTMLMotionProps<'div'>

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, interactive, glow, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={
          interactive
            ? { y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }
            : undefined
        }
        className={cn(
          'group relative overflow-hidden rounded-2xl',
          'bg-gradient-to-b from-white/[0.04] to-white/[0.01]',
          'border border-white/[0.07] backdrop-blur-xl shadow-executive',
          interactive && 'cursor-pointer',
          glow &&
            'before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-accent/0 before:via-accent/0 before:to-electric/0 hover:before:from-accent/10 hover:before:to-electric/10 before:transition-all before:duration-500 before:pointer-events-none',
          className
        )}
        {...props}
      >
        {/* Inner top highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        {children}
      </motion.div>
    )
  }
)
GlassCard.displayName = 'GlassCard'

/**
 * `StaticCard` — non-motion variant for places where animation isn't desired
 * (e.g. inside an already-animated parent) or for SSR-stable content.
 */
export function StaticCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl',
        'bg-gradient-to-b from-white/[0.04] to-white/[0.01]',
        'border border-white/[0.07] backdrop-blur-xl shadow-executive',
        className
      )}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      {children}
    </div>
  )
}
