'use client'

import { useEffect, useRef } from 'react'

/**
 * `ParticleField` — lightweight canvas particle background.
 *
 * Drifting nodes connected by faint lines when within proximity threshold.
 * Mimics the "neural network" / "data mesh" aesthetic common in modern
 * analytics product pages.
 *
 * Implementation notes:
 *   - Single canvas, devicePixelRatio-aware for retina sharpness.
 *   - rAF render loop; pauses when document is hidden.
 *   - Particle count scales with viewport area but is capped for perf.
 *   - Respects `prefers-reduced-motion` by rendering a static frame.
 */

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

const COLOR = 'rgba(34, 211, 238,' // accent cyan, alpha appended at draw time
const LINK_DIST = 130
const MAX_PARTICLES = 90

export function ParticleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let stopped = false

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const seed = () => {
      const area = width * height
      const count = Math.min(
        MAX_PARTICLES,
        Math.max(30, Math.floor(area / 18000))
      )
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.4
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw nodes
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy

        // wrap
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `${COLOR} 0.55)`
        ctx.fill()
      }

      // Draw links between nearby nodes
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.35
            ctx.strokeStyle = `${COLOR} ${alpha})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      if (stopped) return
      draw()
      frame = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (document.hidden) {
        stopped = true
        cancelAnimationFrame(frame)
      } else if (stopped) {
        stopped = false
        loop()
      }
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    resize()
    if (!prefersReduced) loop()
    else draw() // single static frame

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={className}
    />
  )
}
