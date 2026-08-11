import {
  BarChart3,
  Bot,
  Code2,
  Cpu,
  LineChart,
  Sparkles,
  Database,
  Workflow,
  type LucideIcon
} from 'lucide-react'

/**
 * Skills grouped by domain category.
 *
 * Each category renders as its own card with a header icon. `level` is a
 * 0-100 proficiency hint used by the radial / bar visuals.
 */

export type Skill = {
  name: string
  level: number // 0-100
}

export type SkillCategory = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  accent: 'cyan' | 'blue' | 'violet' | 'emerald' | 'amber'
  skills: Skill[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-bi',
    title: 'Data & BI',
    description: 'Modeling, dashboarding, and executive analytics.',
    icon: BarChart3,
    accent: 'cyan',
    skills: [
      { name: 'Power BI', level: 95 },
      { name: 'DAX', level: 90 },
      { name: 'SQL Server', level: 92 },
      { name: 'Data Modeling', level: 90 },
      { name: 'ETL / Power Query', level: 88 },
      { name: 'Looker Studio', level: 80 }
    ]
  },
  {
    id: 'automation',
    title: 'Automation',
    description: 'Workflow engineering for back-office operations.',
    icon: Workflow,
    accent: 'blue',
    skills: [
      { name: 'Power Automate', level: 95 },
      { name: 'Python Scripting', level: 92 },
      { name: 'RPA Design', level: 88 },
      { name: 'API Integrations', level: 90 },
      { name: 'Webhooks & Schedulers', level: 85 },
      { name: 'Document Generation', level: 92 }
    ]
  },
  {
    id: 'development',
    title: 'Development',
    description: 'Full-stack engineering with a product mindset.',
    icon: Code2,
    accent: 'violet',
    skills: [
      { name: 'TypeScript / React', level: 88 },
      { name: 'Next.js', level: 85 },
      { name: 'Flutter / Dart', level: 86 },
      { name: 'Node.js', level: 82 },
      { name: 'Python (FastAPI)', level: 84 },
      { name: 'Git / CI-CD', level: 88 }
    ]
  },
  {
    id: 'business-strategy',
    title: 'Business Strategy',
    description: 'Translating analytics into operating leverage.',
    icon: LineChart,
    accent: 'emerald',
    skills: [
      { name: 'KPI Architecture', level: 95 },
      { name: 'Operational Modeling', level: 90 },
      { name: 'HR Analytics', level: 92 },
      { name: 'Process Re-engineering', level: 88 },
      { name: 'Stakeholder Comms', level: 90 },
      { name: 'Data Storytelling', level: 92 }
    ]
  },
  {
    id: 'ai-innovation',
    title: 'AI & Innovation',
    description: 'Applied AI for vision, language, and automation.',
    icon: Sparkles,
    accent: 'amber',
    skills: [
      { name: 'LLM Integration', level: 88 },
      { name: 'Prompt Engineering', level: 92 },
      { name: 'Computer Vision', level: 80 },
      { name: 'OpenAI / Claude APIs', level: 90 },
      { name: 'Vector Search / RAG', level: 82 },
      { name: 'AI Workflow Design', level: 88 }
    ]
  }
]

/** Tooling marquee — small icons that scroll under the hero. */
export const TOOLING_MARQUEE = [
  'Power BI',
  'Python',
  'SQL Server',
  'TypeScript',
  'Next.js',
  'Flutter',
  'Power Automate',
  'Azure',
  'OpenAI',
  'Claude',
  'FastAPI',
  'PostgreSQL',
  'Looker Studio',
  'Git',
  'Docker',
  'React'
] as const

/** Icon map exported for places that want a quick lookup. */
export const SKILL_ICONS: Record<string, LucideIcon> = {
  data: BarChart3,
  automation: Bot,
  development: Code2,
  strategy: LineChart,
  ai: Sparkles,
  systems: Cpu,
  db: Database
}
