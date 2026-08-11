import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Experience } from '@/components/sections/Experience'
import { Certifications } from '@/components/sections/Certifications'
import { Contact } from '@/components/sections/Contact'

/**
 * Homepage — composition of every portfolio section in narrative order.
 *
 * Order is intentional:
 *   1. Hero            — headline + KPIs (the hook)
 *   2. About           — who, why, philosophy
 *   3. Skills          — capability breadth
 *   4. Featured Work   — proof
 *   5. Experience      — career arc
 *   6. Certifications  — credentials
 *   7. Contact         — close + CTA
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
    </>
  )
}
