import {
  BarChart3,
  Users,
  FileText,
  Eye,
  Smartphone,
  type LucideIcon
} from 'lucide-react'

/**
 * Featured project catalog.
 *
 * Each project has both a compact card representation and an expandable
 * details payload (architecture, impact, technologies, metrics).
 */

export type ProjectMetric = {
  label: string
  value: string
}

export type Project = {
  id: string
  title: string
  category: string
  summary: string
  description: string
  icon: LucideIcon
  /** Screenshot or hero illustration. Falls back to a generated dashboard mock. */
  image?: string
  technologies: string[]
  architecture: string[]
  impact: string[]
  metrics: ProjectMetric[]
  status: 'Live' | 'In Production' | 'Internal Tool' | 'R&D'
  year: string
  accent: 'cyan' | 'blue' | 'violet' | 'emerald' | 'amber'
}

export const PROJECTS: Project[] = [
  {
    id: 'kfc-sales-dashboard',
    title: 'KFC Sales Dashboard',
    category: 'Executive BI',
    summary:
      'Real-time multi-store sales intelligence for KFC Costa Rica. From POS to executive KPIs in under 5 minutes.',
    description:
      'A full-stack executive dashboard consolidating POS data across the national restaurant network. Built for the C-suite, district managers, and operations — same data model, different views, all governed.',
    icon: BarChart3,
    technologies: ['Power BI', 'SQL Server', 'DAX', 'Power Query', 'Azure Data Factory'],
    architecture: [
      'POS systems push to a staging warehouse on Azure SQL.',
      'Power Query handles incremental refresh and conformed dimensions.',
      'Star schema with semantic model designed for sub-second slicing.',
      'Row-level security per district + KPI gating per role.'
    ],
    impact: [
      'Cut sales-reporting cycle from 2 days to <5 minutes.',
      'Adopted by 40+ executives, district managers, and store leaders.',
      'Surfaces underperforming SKUs and stores within the same business day.'
    ],
    metrics: [
      { label: 'Refresh time', value: '< 5 min' },
      { label: 'Stores covered', value: '60+' },
      { label: 'Daily active users', value: '40+' },
      { label: 'Manual reports replaced', value: '12' }
    ],
    status: 'In Production',
    year: '2024',
    accent: 'cyan'
  },
  {
    id: 'hr-climate-analytics',
    title: 'HR Climate Analytics',
    category: 'People Analytics',
    summary:
      'A people analytics platform that turns climate surveys into actionable retention and engagement signals.',
    description:
      'Replaces static survey PDFs with an interactive HR analytics workspace. Sentiment, theme clustering, demographic deltas, and trendlines — all benchmarked against historical waves.',
    icon: Users,
    technologies: ['Power BI', 'Python', 'NLP', 'SQL', 'DAX'],
    architecture: [
      'Survey ingestion pipeline normalizes responses into a unified schema.',
      'Python NLP layer extracts themes and sentiment from open-text answers.',
      'Power BI semantic model with hierarchical drill from company → area → team.',
      'Comparative analytics across survey waves with statistical deltas.'
    ],
    impact: [
      'Gave HR leadership real-time visibility into engagement health.',
      'Enabled root-cause analysis at the team level — not just company-wide.',
      'Reduced report-prep time after each climate wave from 3 weeks to 2 days.'
    ],
    metrics: [
      { label: 'Survey waves processed', value: '8' },
      { label: 'Employees analyzed', value: '3,000+' },
      { label: 'Themes auto-detected', value: '24' },
      { label: 'Time-to-insight saved', value: '92%' }
    ],
    status: 'In Production',
    year: '2024',
    accent: 'violet'
  },
  {
    id: 'automated-hr-letters',
    title: 'Automated HR Letters System',
    category: 'Workflow Automation',
    summary:
      'Self-service HR letter generation: employees request, the system signs and delivers in seconds.',
    description:
      'Eliminates the manual letter-generation workflow that previously consumed HR business partner time. Templates, dynamic data, digital signatures, and delivery — fully automated.',
    icon: FileText,
    technologies: [
      'Power Automate',
      'SharePoint',
      'Forms',
      'Word Templating',
      'Outlook API'
    ],
    architecture: [
      'Employee submits request via a branded Microsoft Form.',
      'Power Automate flow pulls validated employee data from the HRIS.',
      'Dynamic Word template generates the letter; PDF is signed and stored.',
      'Delivery via email + SharePoint archive with audit trail.'
    ],
    impact: [
      'Reduced letter turnaround from days to under 60 seconds.',
      'Freed HR business partners from ~400 manual letters per month.',
      'Audit trail eliminated lost-letter and version-control disputes.'
    ],
    metrics: [
      { label: 'Turnaround', value: '< 60s' },
      { label: 'Letters / month', value: '400+' },
      { label: 'HRBP hours saved / mo', value: '60+' },
      { label: 'Error rate', value: '~ 0%' }
    ],
    status: 'Live',
    year: '2024',
    accent: 'blue'
  },
  {
    id: 'ai-vision-project',
    title: 'AI Vision Project',
    category: 'Applied AI',
    summary:
      'Computer-vision pipeline for visual auditing of operational standards across retail stores.',
    description:
      'Stores upload photos; a vision model evaluates compliance against brand and operational standards, producing a scored, structured report routed back to district managers.',
    icon: Eye,
    technologies: ['Python', 'OpenAI Vision', 'FastAPI', 'PostgreSQL', 'React'],
    architecture: [
      'FastAPI service receives image batches and metadata from the field app.',
      'Vision LLM evaluates against a structured rubric (brand, safety, layout).',
      'Scores are written to Postgres; structured outputs feed a Power BI mart.',
      'District managers receive a scored report with annotated findings.'
    ],
    impact: [
      'Replaced manual store audits with consistent AI-scored evaluations.',
      'Standardized rubric across the network — no inter-rater variance.',
      'Enabled trendlines per store, per category, over time.'
    ],
    metrics: [
      { label: 'Audit time', value: '−80%' },
      { label: 'Stores piloted', value: '20' },
      { label: 'Categories scored', value: '12' },
      { label: 'Avg rubric items', value: '45' }
    ],
    status: 'R&D',
    year: '2025',
    accent: 'amber'
  },
  {
    id: 'flutter-reporting-app',
    title: 'Flutter Reporting App',
    category: 'Mobile Engineering',
    summary:
      'Cross-platform field-reporting app delivering KPIs and operational reports to managers on the move.',
    description:
      'A Flutter mobile app that gives district managers and store leaders portable access to executive KPIs, with offline-first capture for field reports.',
    icon: Smartphone,
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'SQLite'],
    architecture: [
      'Flutter app with shared design system across iOS and Android.',
      'Offline-first persistence layer with sync queue on reconnect.',
      'JWT-secured REST API into the central data warehouse.',
      'Push notifications for KPI threshold breaches.'
    ],
    impact: [
      'Gave field leaders real-time KPI access — no laptop required.',
      'Captured operational reports at the source, eliminating re-entry.',
      'Improved data freshness from end-of-week to end-of-day.'
    ],
    metrics: [
      { label: 'Platforms', value: 'iOS + Android' },
      { label: 'Active managers', value: '30+' },
      { label: 'Offline reports / wk', value: '120+' },
      { label: 'Data freshness', value: '+5x' }
    ],
    status: 'In Production',
    year: '2025',
    accent: 'emerald'
  }
]
