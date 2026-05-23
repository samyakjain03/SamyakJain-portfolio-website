"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote } from 'lucide-react'

const endorsements = [
  {
    quote: "Roomzy's rapid progress and operational milestones are impressive. The business model shows massive potential in the student housing space.",
    author: 'Ritesh Agarwal',
    title: 'Founder & CEO, OYO Rooms',
    color: '#f85149',
    initials: 'RA',
  },
  {
    quote: 'Samyak showcased an elite ability to navigate high-stakes investor interactions while presenting a compelling vision for the future of PropTech.',
    author: 'Aman Gupta',
    title: 'boAt Lifestyle Founder & Shark Tank India Investor',
    color: '#58a6ff',
    initials: 'AG',
  },
  {
    quote: "Selected for McKinsey & Company's highly competitive global learning program, dedicated to equipping young leaders with world-class frameworks in strategic thinking, resilience, and complex problem-solving.",
    author: 'McKinsey & Company',
    title: 'McKinsey Forward Program',
    color: '#3fb950',
    initials: 'MC',
  },
]

export function Endorsements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="endorsements" className="py-24 px-6" ref={ref}>
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#f0f6fc]">
              Ecosystem Validations & High-Profile Endorsements
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full mx-auto" />
          </div>

          {/* Endorsements */}
          <div className="grid md:grid-cols-3 gap-8">
            {endorsements.map((endorsement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="h-full p-8 rounded-lg border border-[#30363d] bg-[#161b22] card-hover"
                >
                  {/* Quote Icon */}
                  <div
                    className="absolute -top-4 left-8 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: endorsement.color }}
                  >
                    <Quote size={16} className="text-[#0d1117]" />
                  </div>

                  <div className="pt-4 space-y-6">
                    {/* Quote */}
                    <p className="text-[#8b949e] leading-relaxed italic">
                      &ldquo;{endorsement.quote}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-[#0d1117]"
                        style={{ backgroundColor: endorsement.color }}
                      >
                        {endorsement.initials}
                      </div>
                      <div>
                        <div className="font-semibold text-[#f0f6fc]">
                          {endorsement.author}
                        </div>
                        <div className="text-sm text-[#8b949e]">
                          {endorsement.title}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
