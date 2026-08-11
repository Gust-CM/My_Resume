'use client'

import { cn } from '@/lib/utils/cn'

/**
 * `GradientOrbs` — soft blurred color blobs that drift behind sections.
 *
 * Pure CSS / Tailwind. Positions are tuned to give Hero / About sections
 * that "premium ambient" feel without resorting to heavy WebGL.
 *
 * Composition:
 *   - Two orbs (accent + electric) drifting on independent timings.
 *   - Heavy blur, low opacity, mix-blend-screen for additive glow.
 *
 * Position via the `placement` prop:
 *   - "hero"     — top-left + bottom-right
 *   - "section"  — corner-balanced for inline sections
 *   - "footer"   — bottom-centered, single low orb
 */

type Placement = 'hero' | 'section' | 'footer'

export function GradientOrbs({
  placement = 'section',
  className
}: {
  placement?: Placement
  className?: string
}) {
  if (placement === 'hero') {
    return (
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden',
          className
        )}
      >
        <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-accent/25 blur-[140px] animate-orb-float mix-blend-screen" />
        <div className="absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-electric/25 blur-[160px] animate-orb-float-slow mix-blend-screen" />
        <div className="absolute -bottom-32 left-1/3 h-[380px] w-[380px] rounded-full bg-violet-500/15 blur-[150px] animate-orb-float mix-blend-screen" />
      </div>
    )
  }

  if (placement === 'footer') {
    return (
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden',
          className
        )}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[340px] w-[640px] rounded-full bg-accent/15 blur-[160px] mix-blend-screen" />
      </div>
    )
  }

  // "section"
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className
      )}
    >
      <div className="absolute -top-20 right-0 h-[360px] w-[360px] rounded-full bg-accent/15 blur-[150px] animate-orb-float-slow mix-blend-screen" />
      <div className="absolute bottom-0 -left-20 h-[320px] w-[320px] rounded-full bg-electric/15 blur-[140px] animate-orb-float mix-blend-screen" />
    </div>
  )
}
