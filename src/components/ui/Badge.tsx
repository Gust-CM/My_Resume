import { cn } from '@/lib/utils/cn'
import type { HTMLAttributes } from 'react'

/**
 * `Badge` — small uppercase chip used for tags, statuses, and categories.
 *
 * Tone signals semantic meaning: `default` (neutral), `accent` (cyan),
 * `success` (emerald), `warning` (amber), `info` (violet).
 */

type Tone = 'default' | 'accent' | 'success' | 'warning' | 'info'

const tones: Record<Tone, string> = {
  default: 'border-white/10 bg-white/[0.03] text-graphite-100',
  accent: 'border-accent/30 bg-accent/[0.08] text-accent-300',
  success: 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300',
  warning: 'border-amber-400/30 bg-amber-400/[0.08] text-amber-300',
  info: 'border-violet-400/30 bg-violet-400/[0.08] text-violet-300'
}

type BadgeProps = {
  tone?: Tone
} & HTMLAttributes<HTMLSpanElement>

export function Badge({ tone = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5',
        'text-[10px] font-mono uppercase tracking-[0.18em]',
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

/**
 * `PulseBadge` — Badge variant with a small breathing dot, used for
 * "Live" / "Available" status indicators.
 */
export function PulseBadge({
  tone = 'success',
  className,
  children
}: BadgeProps) {
  const colorClass = tone === 'success' ? 'bg-emerald-400' : 'bg-accent'
  return (
    <Badge tone={tone} className={className}>
      <span className="relative inline-flex h-1.5 w-1.5">
        <span
          className={cn('absolute inline-flex h-full w-full animate-ping rounded-full opacity-75', colorClass)}
        />
        <span className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', colorClass)} />
      </span>
      {children}
    </Badge>
  )
}
