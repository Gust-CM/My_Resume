'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

/**
 * `AnimatedCounter` — eases a numeric value from 0 → target the first
 * time the element scrolls into view. Used for the executive KPI tiles.
 *
 * Uses requestAnimationFrame + an ease-out cubic curve. Honours the
 * user's reduced-motion preference by snapping straight to the target.
 */

type AnimatedCounterProps = {
  value: number
  duration?: number // ms
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function AnimatedCounter({
  value,
  duration = 1600,
  decimals = 0,
  prefix,
  suffix,
  className
}: AnimatedCounterProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const [display, setDisplay] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!inView || startedRef.current) return

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) {
      setDisplay(value)
      startedRef.current = true
      return
    }

    startedRef.current = true
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(value * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
      else setDisplay(value)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, duration])

  const formatted = display.toLocaleString(undefined, {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals
  })

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
