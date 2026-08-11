/**
 * Professional certifications.
 *
 * Each item renders as an animated certification card with issuer,
 * vintage, and (optional) verification URL.
 */

export type Certification = {
  id: string
  title: string
  issuer: string
  year: string
  credentialId?: string
  url?: string
  /** Used to colour the card accent. */
  category: 'data' | 'cloud' | 'automation' | 'ai' | 'engineering'
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'pl-300',
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    year: '2024',
    credentialId: 'PL-300',
    category: 'data'
  },
  {
    id: 'pl-900',
    title: 'Microsoft Power Platform Fundamentals',
    issuer: 'Microsoft',
    year: '2023',
    credentialId: 'PL-900',
    category: 'automation'
  },
  {
    id: 'az-900',
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    year: '2023',
    credentialId: 'AZ-900',
    category: 'cloud'
  },
  {
    id: 'dp-900',
    title: 'Microsoft Azure Data Fundamentals',
    issuer: 'Microsoft',
    year: '2023',
    credentialId: 'DP-900',
    category: 'data'
  },
  {
    id: 'ai-fundamentals',
    title: 'AI Engineering & Applied LLMs',
    issuer: 'DeepLearning.AI',
    year: '2025',
    category: 'ai'
  },
  {
    id: 'sw-eng',
    title: 'Software Engineering — Computer Science Degree',
    issuer: 'Universidad Nacional',
    year: '2021',
    category: 'engineering'
  }
]
