'use client'

import { forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

/**
 * `Button` — the portfolio's CTA primitive.
 *
 * Variants:
 *   - primary  : Cyan accent, glowing hover, used for main CTAs.
 *   - secondary: Glassmorphic outline, used for tertiary actions.
 *   - ghost    : Borderless, subtle hover — for inline actions.
 *
 * Sizes:
 *   - md (default), lg.
 *
 * The button is built on `motion.button` so subtle press scale is consistent.
 */

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: [
    'group relative overflow-hidden',
    'bg-gradient-to-r from-accent-400 to-electric-500 text-ink',
    'shadow-glow hover:shadow-glow-lg',
    'transition-shadow duration-300'
  ].join(' '),
  secondary: [
    'glass text-graphite-100 hover:text-white',
    'hover:border-accent/40 hover:bg-white/[0.06]',
    'transition-all duration-300'
  ].join(' '),
  ghost:
    'text-graphite-100 hover:text-white transition-colors duration-200'
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-7 text-base'
}

type ButtonOwnProps = {
  variant?: Variant
  size?: Size
  asChild?: false
} & HTMLMotionProps<'button'>

export const Button = forwardRef<HTMLButtonElement, ButtonOwnProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        whileHover={{ y: -1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink',
          'disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {/* Shimmer for the primary variant */}
        {variant === 'primary' && (
          <span
            aria-hidden
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
        )}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </motion.button>
    )
  }
)
Button.displayName = 'Button'

/**
 * `LinkButton` — the same styling, but rendered as an anchor tag.
 * Use this when the action navigates rather than mutates state.
 *
 * Pass `external` to open in a new tab with safe rel attributes.
 */
type LinkButtonProps = Omit<HTMLMotionProps<'a'>, 'href'> & {
  variant?: Variant
  size?: Size
  href: string
  external?: boolean
}

export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  external,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight overflow-hidden',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {variant === 'primary' && (
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.a>
  )
}
