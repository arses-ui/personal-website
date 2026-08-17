'use client'

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import CodingActivity from '@/components/CodingActivity'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-warm-white">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <CodingActivity />
      <Experience />
      <Footer />
    </main>
  )
}
