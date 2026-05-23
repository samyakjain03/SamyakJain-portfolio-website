"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Rocket, Users, Brain, BarChart3 } from 'lucide-react'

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
                I am bridging the gap between scalable technology and real-world problems. As the Co-Founder and CEO of Roomzy, I am building the future of student housing ecosystems in India. Alongside my entrepreneurial ventures, I serve as the Program Head of Mission Manobal, spearheading youth empowerment and psychological resilience initiatives across Rajasthan.
              </p>

              {/* Expandable Section */}
              <motion.div
                initial={false}
                animate={{ height: expanded ? 'auto' : 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pb-4">
                  <p className="text-[#8b949e] leading-relaxed">
                    My journey is defined by a relentless drive to solve complex, systemic problems through technology and community leadership. As the Co-Founder and CEO of Roomzy, I am transforming the fragmented student accommodation market in Tier-2 cities into a transparent, verified, and tech-driven ecosystem. Under my leadership, Roomzy has rapidly expanded across Jaipur, Indore, and Bhopal, and gained validation from some of the biggest names in the Indian startup ecosystem.
                  </p>
                  <p className="text-[#8b949e] leading-relaxed">
                    Beyond the boardroom, I am deeply committed to social governance. As the Program Head of Mission Manobal, I work directly with government bodies to architect state-level youth empowerment and mental well-being campaigns. Whether I am mapping out SaaS infrastructure, driving financial strategy as the CFO of JIC, or leveraging advanced GenAI prompting to optimize operational pipelines, my goal remains the same: building systems that scale impact.
                  </p>
                  
                  {/* CFO & JIC Events Section */}
                  <div className="mt-6 p-6 rounded-lg border border-[#30363d] bg-[#161b22]/50">
                    <h4 className="text-lg font-semibold text-[#f0f6fc] mb-3">CFO Role at JECRC Incubation Centre (JIC):</h4>
                    <p className="text-[#8b949e] leading-relaxed mb-4">
                      As the Community Finance Officer (CFO) at JECRC Incubation Centre, I manage corporate finance, cross-functional budgeting, and strategic resource allocation for multiple startup ventures. I coordinate multi-disciplinary teams across design, outreach, and operations while driving high-value strategic partnerships.
                    </p>
                    
                    <h4 className="text-lg font-semibold text-[#f0f6fc] mb-3">Key Events Conducted at JIC:</h4>
                    <ul className="space-y-3 text-[#8b949e]">
                      <li className="flex items-start gap-2">
                        <span className="text-[#58a6ff] mt-1">•</span>
                        <span><strong className="text-[#f0f6fc]">Under 25 BECon:</strong> Organized and led this entrepreneurial summit featuring 50+ student founders, 10+ industry speakers, and 200+ attendees. Managed end-to-end execution including speaker coordination, sponsorship acquisition, and event logistics.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#58a6ff] mt-1">•</span>
                        <span>Multiple campus launch events for Roomzy across Jaipur, Indore, and Bhopal</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#58a6ff] mt-1">•</span>
                        <span>Student mentorship programs connecting 100+ aspiring entrepreneurs with industry veterans</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#58a6ff] mt-1">•</span>
                        <span>Startup pitch competitions with Rs.50,000+ in prize money</span>
                      </li>
                    </ul>
                  </div>
                </div>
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

            {/* Highlights - Now 4 Cards */}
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

              <div className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover">
                <div className="w-12 h-12 rounded-lg bg-[#d29922]/10 flex items-center justify-center mb-4">
                  <BarChart3 className="text-[#d29922]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">Product Management</h3>
                <p className="text-sm text-[#8b949e]">End-to-end product development for Roomzy&apos;s SaaS platform, user research, go-to-market strategy, and feature prioritization driving 150+ listings.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
