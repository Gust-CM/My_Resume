/**
 * Personal information & site-wide metadata.
 *
 * Single source of truth for name, role, contact info, and social links.
 * Update this file to re-skin the portfolio for a different individual.
 */

export const PERSONAL = {
  name: 'Jervis Calvo',
  shortName: 'J. Calvo',
  initials: 'JC',
  role: 'Business Intelligence & Automation Engineer',
  tagline:
    'I architect data systems, automate enterprise workflows, and turn business signals into measurable outcomes.',
  location: 'San José, Costa Rica',
  availability: 'Open to senior BI & Automation roles',
  email: 'jervis344.89@gmail.com',
  phone: '+506 0000 0000',
  siteUrl: 'https://jcalvo.dev',
  resumeUrl: '/resume.pdf',

  /** Short-form bio for the About section (≈ 3 paragraphs). */
  bio: [
    `I'm a Business Intelligence & Automation Engineer focused on turning operational data into a living advantage. I design executive dashboards, automate the workflows that drain teams, and build the data layer that makes decisions faster, cheaper, and more confident.`,
    `My work spans the full stack of enterprise analytics — from modeling and ETL, to KPI design, to interactive visualization and AI-augmented reporting. I treat BI as a product: opinionated, testable, observable, and built to ship.`,
    `I currently lead analytics and automation initiatives across retail operations, human resources, and finance — combining systems thinking with software engineering rigor to deliver tools that executives actually use.`
  ],

  /** Statement card used on the Hero / About sections. */
  philosophy:
    'Data is leverage. Automation is compound interest. The combination is how modern operators win.'
} as const

export const SOCIALS = {
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jervis-calvo-09b045254/',
    handle: '/in/jervis-calvo'
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/Gust-CM',
    handle: '@Gust-CM'
  },
  email: {
    label: 'Email',
    href: 'mailto:jervis344.89@gmail.com',
    handle: 'jervis344.89@gmail.com'
  }
} as const

/** Anchor navigation used by the Navbar. */
export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' }
] as const
