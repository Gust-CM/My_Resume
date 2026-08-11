'use client'

import { useInView } from 'react-intersection-observer'

/**
 * `useReveal` — wraps `react-intersection-observer` with sensible defaults
 * for the "fade-in on scroll" pattern used across the portfolio.
 *
 * @param threshold - 0-1 — what fraction must be visible to trigger.
 * @param once      - When true, animation only runs the first time.
 */
export function useReveal(threshold = 0.15, once = true) {
  const { ref, inView } = useInView({ threshold, triggerOnce: once })
  return { ref, inView }
}
