"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Rocket, Users, Brain } from 'lucide-react'

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#f0f6fc]">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="lg:col-span-2 space-y-6"
            >
              <p className="text-lg text-[#8b949e] leading-relaxed">
                I am a 2nd-year B.Tech Information Technology student at JECRC Foundation bridging the gap between scalable technology and real-world problems. As the Co-Founder and CEO of Roomzy, I am building the future of student housing ecosystems in India. Alongside my entrepreneurial ventures, I serve as the Director and Program Head of Mission Manobal, spearheading youth empowerment and psychological resilience initiatives across Rajasthan.
              </p>

              {/* Expandable Section */}
              <motion.div
                initial={false}
                animate={{ height: expanded ? 'auto' : 0 }}
                className="overflow-hidden"
              >
                <p className="text-[#8b949e] leading-relaxed pb-4">
                  My journey is defined by a relentless drive to solve complex, systemic problems through technology and community leadership. As the Co-Founder and CEO of Roomzy, I am transforming the fragmented student accommodation market in Tier-2 cities into a transparent, verified, and tech-driven ecosystem. Under my leadership, Roomzy has rapidly expanded across Jaipur, Indore, and Bhopal, and gained validation from some of the biggest names in the Indian startup ecosystem.
                </p>
                <p className="text-[#8b949e] leading-relaxed">
                  Beyond the boardroom, I am deeply committed to social governance. As the Director and Program Head of Mission Manobal, I work directly with government bodies to architect state-level youth empowerment and mental well-being campaigns. Whether I am mapping out SaaS infrastructure, driving financial strategy as the CFO of JIC, or leveraging advanced GenAI prompting to optimize operational pipelines, my goal remains the same: building systems that scale impact.
                </p>
              </motion.div>

              <button
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-2 text-[#58a6ff] hover:text-[#79b8ff] transition-colors"
              >
                {expanded ? (
                  <>
                    Show less <ChevronUp size={18} />
                  </>
                ) : (
                  <>
                    Read more <ChevronDown size={18} />
                  </>
                )}
              </button>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-4"
            >
              <div className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover">
                <div className="w-12 h-12 rounded-lg bg-[#58a6ff]/10 flex items-center justify-center mb-4">
                  <Rocket className="text-[#58a6ff]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">Entrepreneurship</h3>
                <p className="text-sm text-[#8b949e]">Building Roomzy from 0 to 120+ properties across 3 cities</p>
              </div>

              <div className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover">
                <div className="w-12 h-12 rounded-lg bg-[#a371f7]/10 flex items-center justify-center mb-4">
                  <Users className="text-[#a371f7]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">Social Impact</h3>
                <p className="text-sm text-[#8b949e]">Leading state-level youth empowerment initiatives</p>
              </div>

              <div className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover">
                <div className="w-12 h-12 rounded-lg bg-[#3fb950]/10 flex items-center justify-center mb-4">
                  <Brain className="text-[#3fb950]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">AI Integration</h3>
                <p className="text-sm text-[#8b949e]">Leveraging advanced LLM prompt engineering for operations</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
