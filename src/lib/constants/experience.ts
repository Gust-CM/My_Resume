/**
 * Professional experience timeline.
 *
 * Ordered newest → oldest. The timeline component reads `current: true`
 * to flag the active role.
 */

export type ExperienceItem = {
  id: string
  role: string
  company: string
  location: string
  start: string
  end: string | 'Present'
  current?: boolean
  summary: string
  highlights: string[]
  stack: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'kfc-bi-lead',
    role: 'Business Intelligence & Automation Engineer',
    company: 'KFC Costa Rica',
    location: 'San José, Costa Rica',
    start: '2023',
    end: 'Present',
    current: true,
    summary:
      'Own the BI and automation stack across operations, HR, and finance — from data modeling to executive dashboards to enterprise workflow automation.',
    highlights: [
      'Designed and shipped the company-wide sales dashboard adopted by 40+ executives.',
      'Built the HR climate analytics platform, cutting report-prep time by 92%.',
      'Architected 40+ Power Automate workflows replacing recurring manual work.',
      'Introduced AI-augmented audit pipelines with vision models.'
    ],
    stack: ['Power BI', 'SQL Server', 'Power Automate', 'Python', 'Azure', 'OpenAI']
  },
  {
    id: 'software-engineer',
    role: 'Software Engineer',
    company: 'Intelectiva Costa Rica',
    location: 'San José, Costa Rica',
    start: '2021',
    end: '2023',
    summary:
      'Built internal tools, data integrations, and customer-facing software products with a focus on automation and analytics.',
    highlights: [
      'Engineered Flutter mobile apps for field operations teams.',
      'Built REST APIs and data integrations across enterprise systems.',
      'Implemented automated reporting pipelines reducing weekly toil.',
      'Mentored junior developers on clean architecture and testing.'
    ],
    stack: ['Flutter', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker']
  },
  {
    id: 'analyst',
    role: 'Data Analyst',
    company: 'Earlier roles',
    location: 'Costa Rica',
    start: '2019',
    end: '2021',
    summary:
      'Started in analytics — SQL, dashboarding, and operational reporting — laying the foundation for a BI-first engineering practice.',
    highlights: [
      'Owned weekly executive reporting cycles end-to-end.',
      'Built the first generation of self-service dashboards.',
      'Migrated reporting from spreadsheets to a governed data model.'
    ],
    stack: ['SQL', 'Power BI', 'Excel / VBA', 'Python']
  }
]
