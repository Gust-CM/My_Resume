'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  MapPin,
  Sparkles
} from 'lucide-react'
import { PERSONAL, SOCIALS } from '@/lib/constants/personal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { PulseBadge } from '@/components/ui/Badge'
import { GradientOrbs } from '@/components/effects/GradientOrbs'
import { GridBackdrop } from '@/components/effects/GridBackdrop'

/**
 * `Contact` — collaboration CTA + form + direct channels.
 *
 * Form behavior:
 *   - Client-side validation only (no backend in this template).
 *   - On submit, opens the user's mail client with a pre-filled draft.
 *   - Renders a success state in-place for tactile feedback.
 *
 * The right column lists direct channels (email, LinkedIn, GitHub) so
 * the form is one option among many — minimizing friction for visitors
 * who'd rather just click and connect.
 */

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

const INITIAL: FormState = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)

  const onChange = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = (): boolean => {
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = 'Required'
    if (!form.email.trim()) next.email = 'Required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Invalid email'
    if (!form.message.trim() || form.message.trim().length < 12)
      next.message = 'A few more words, please'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    const subject = encodeURIComponent(form.subject || `Collaboration inquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Hi ${PERSONAL.shortName},\n\n${form.message}\n\n— ${form.name}\n${form.email}`
    )
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden">
      <GradientOrbs />
      <GridBackdrop variant="muted" />

      <div className="section-container">
        <SectionHeading
          eyebrow="06 — Contact"
          title="Let's build the operating layer."
          lede="Looking for a senior BI & Automation partner? I'm open to selective full-time roles, advisory work, and high-leverage automation projects."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <GlassCard className="lg:col-span-7 p-6 md:p-8" glow>
            {sent ? (
              <SuccessState onReset={() => { setForm(INITIAL); setSent(false) }} />
            ) : (
              <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={onChange('name')}
                  error={errors.name}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange('email')}
                  error={errors.email}
                  required
                />
                <Field
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange('subject')}
                  className="md:col-span-2"
                  placeholder="What are we exploring?"
                />
                <TextField
                  label="Message"
                  name="message"
                  value={form.message}
                  onChange={onChange('message')}
                  error={errors.message}
                  className="md:col-span-2"
                  placeholder="Tell me about your team, the problem, and the outcome you're aiming for."
                  required
                />
                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 mt-2">
                  <p className="text-xs text-graphite-400">
                    Submitting opens your mail client with a pre-filled draft.
                  </p>
                  <Button type="submit" size="lg">
                    Send message
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </GlassCard>

          {/* Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <GlassCard glow className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/15 to-transparent">
                  <Sparkles className="h-4 w-4 text-accent-300" />
                </div>
                <div>
                  <div className="font-display text-lg font-semibold text-white">
                    Open to collaboration
                  </div>
                  <PulseBadge>{PERSONAL.availability}</PulseBadge>
                </div>
              </div>
              <p className="text-sm text-graphite-200 leading-relaxed">
                I partner best with operators, founders, and exec teams who
                already feel the pain — and want a data + automation layer
                that actually changes outcomes.
              </p>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-graphite-400 mb-4">
                Direct channels
              </div>
              <ul className="space-y-3">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={SOCIALS.email.handle}
                  href={SOCIALS.email.href}
                />
                <ContactRow
                  icon={Linkedin}
                  label="LinkedIn"
                  value={SOCIALS.linkedin.handle}
                  href={SOCIALS.linkedin.href}
                  external
                />
                <ContactRow
                  icon={Github}
                  label="GitHub"
                  value={SOCIALS.github.handle}
                  href={SOCIALS.github.href}
                  external
                />
                <ContactRow
                  icon={MapPin}
                  label="Location"
                  value={PERSONAL.location}
                />
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== sub-components ===================== */

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required,
  error,
  className,
  placeholder
}: {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  required?: boolean
  error?: string
  className?: string
  placeholder?: string
}) {
  return (
    <label className={`block ${className ?? ''}`}>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-400">
        {label}{required && <span className="text-accent ml-1">*</span>}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-graphite-400 focus:border-accent/50 focus:bg-white/[0.05] focus:outline-none transition-colors"
      />
      {error && <span className="mt-1 inline-block text-[11px] text-red-300">{error}</span>}
    </label>
  )
}

function TextField({
  label,
  name,
  value,
  onChange,
  required,
  error,
  className,
  placeholder
}: {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  required?: boolean
  error?: string
  className?: string
  placeholder?: string
}) {
  return (
    <label className={`block ${className ?? ''}`}>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-400">
        {label}{required && <span className="text-accent ml-1">*</span>}
      </span>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={5}
        placeholder={placeholder}
        className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-graphite-400 focus:border-accent/50 focus:bg-white/[0.05] focus:outline-none transition-colors"
      />
      {error && <span className="mt-1 inline-block text-[11px] text-red-300">{error}</span>}
    </label>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external
}: {
  icon: typeof Mail
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const content = (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 hover:bg-white/[0.05] transition-colors">
      <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.04] text-accent-300">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite-400">
          {label}
        </div>
        <div className="text-sm text-white truncate">{value}</div>
      </div>
    </div>
  )

  if (!href) return <li>{content}</li>
  return (
    <li>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="block"
      >
        {content}
      </a>
    </li>
  )
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-10"
    >
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08]">
        <CheckCircle2 className="h-7 w-7 text-emerald-300" />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-white">
        Message drafted.
      </h3>
      <p className="mt-2 text-sm text-graphite-300 max-w-md mx-auto">
        Your mail client should have opened with a pre-filled message. If it
        didn&apos;t, just reach me directly at{' '}
        <a href={SOCIALS.email.href} className="text-accent-300 hover:text-accent">
          {SOCIALS.email.handle}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-graphite-100 hover:bg-white/[0.08]"
      >
        Write another
      </button>
    </motion.div>
  )
}
