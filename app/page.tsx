"use client"

import { StarBackground } from '@/components/StarBackground'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Experience } from '@/components/Experience'
import { Projects } from '@/components/Projects'
import { Awards } from '@/components/Awards'
import { Skills } from '@/components/Skills'
import { Insights } from '@/components/Insights'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'
import { PageTransition } from '@/components/PageTransition'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <PageTransition>
        <main className="relative min-h-screen bg-[#0d1117] overflow-x-hidden">
          <StarBackground />
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Awards />
          <Skills />
          <Insights />
          <Contact />
          <Footer />
        </main>
      </PageTransition>
    </>
  )
}
