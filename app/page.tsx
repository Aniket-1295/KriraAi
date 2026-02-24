import { Header } from '@/components/header'
import { Hero } from '@/components/sections/hero'
import { ScrollStory } from '@/components/sections/scroll-story'
import { Services } from '@/components/sections/services'
import { Demo } from '@/components/sections/demo'
import { Trust } from '@/components/sections/trust'
import { Performance } from '@/components/sections/performance'
import { CTA } from '@/components/sections/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full bg-background">
      <Header />
      <Hero />
      <ScrollStory />
      <Services />
      <Demo />
      <Trust />
      <Performance />
      <CTA />
      <Footer />
    </main>
  )
}
