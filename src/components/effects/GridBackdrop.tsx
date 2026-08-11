import { cn } from '@/lib/utils/cn'

/**
 * `GridBackdrop` — the dashboard-style grid + radial fade overlay.
 *
 * Provides the "executive dashboard" / "cyber" feel underneath sections.
 * Sits as an absolutely-positioned element so it can be safely composed
 * with `GradientOrbs` and `ParticleField`.
 *
 * Variants:
 *   - "default"  : 56px cells, soft fade
 *   - "dense"    : 28px cells, used for the Hero
 *   - "muted"    : extremely soft for deep sections
 */

type Variant = 'default' | 'dense' | 'muted'

export function GridBackdrop({
  variant = 'default',
  className
}: {
  variant?: Variant
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 mask-radial-fade',
        variant === 'dense' ? 'bg-grid-dense' : 'bg-grid',
        variant === 'muted' && 'opacity-50',
        className
      )}
    />
  )
}

/**
 * `ScanLine` — a single horizontal "data scan" line that drifts down
 * the page. Lightweight CSS animation, sits at low opacity over a section.
 */
export function ScanLine({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent animate-scan-line',
        className
      )}
    />
  )
}
