/**
 * KPI cards rendered in the Hero section.
 *
 * Each KPI is a small executive metric that signals real-world impact.
 * Values use `unit` for affix rendering (h, %, x, etc.).
 */

export type KPI = {
  label: string
  value: number
  unit?: string
  suffix?: string
  description: string
}

export const HERO_KPIS: KPI[] = [
  {
    label: 'Automated workflows',
    value: 12,
    suffix: '+',
    description: 'Production automations live across HR, Ops & Finance'
  },
  {
    label: 'Hours saved / month',
    value: 1200,
    suffix: 'h',
    description: 'Recurring manual work eliminated by automation'
  },
  {
    label: 'Dashboards shipped',
    value: 10,
    suffix: '+',
    description: 'Executive dashboards adopted by leadership'
  },
  {
    label: 'Years engineering',
    value: 6,
    suffix: '+',
    description: 'Software, data, and automation engineering'
  }
]
