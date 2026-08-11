import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { PERSONAL } from '@/lib/constants/personal'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

/**
 * Typography stack:
 * - Inter:        Body and UI text (high-legibility, geometric sans).
 * - Space Grotesk: Display headlines (editorial, executive feel).
 * - JetBrains Mono: Monospace details (code, KPI labels, chips).
 *
 * Loaded via next/font for zero CLS and optimal performance.
 */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap'
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap'
})

/**
 * SEO metadata. Open Graph + Twitter Card configured for richest previews.
 */
export const metadata: Metadata = {
  metadataBase: new URL(PERSONAL.siteUrl),
  title: {
    default: `${PERSONAL.name} — ${PERSONAL.role}`,
    template: `%s — ${PERSONAL.name}`
  },
  description: PERSONAL.tagline,
  keywords: [
    'Business Intelligence',
    'Data Analytics',
    'Automation Engineer',
    'HR Analytics',
    'Power BI',
    'Python',
    'AI',
    'Dashboard',
    'KFC',
    PERSONAL.name
  ],
  authors: [{ name: PERSONAL.name, url: PERSONAL.siteUrl }],
  creator: PERSONAL.name,
  openGraph: {
    type: 'website',
    title: `${PERSONAL.name} — ${PERSONAL.role}`,
    description: PERSONAL.tagline,
    url: PERSONAL.siteUrl,
    siteName: PERSONAL.name,
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL.name} — ${PERSONAL.role}`,
    description: PERSONAL.tagline
  },
  robots: { index: true, follow: true }
}

export const viewport: Viewport = {
  themeColor: '#05060A',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1
}

/**
 * Root layout — sets fonts, semantic skeleton, and global chrome.
 * Navbar and Footer wrap every page; main content renders as children.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}
    >
      <body className="bg-ink text-graphite-100 antialiased selection:bg-accent/30">
        {/* Skip-to-content link for keyboard / screen-reader users */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
                     focus:z-[100] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2
                     focus:text-ink focus:font-medium"
        >
          Skip to content
        </a>

        <Navbar />
        <main id="main" className="relative min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
