"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Rocket, Users, Brain, BarChart3 } from 'lucide-react'

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [expanded, setExpanded] = useState(false)

  const focusAreas = [
    {
      icon: Rocket,
      title: 'Entrepreneurship',
      description: 'Building Roomzy from the ground up with 150+ property partners across 3 cities.',
      color: '#58a6ff',
    },
    {
      icon: Users,
      title: 'Social Impact',
      description: 'Leading youth empowerment initiatives across Rajasthan with government collaboration.',
      color: '#a371f7',
    },
    {
      icon: Brain,
      title: 'AI Integration',
      description: 'Leveraging LLMs to optimize operational pipelines and automate processes.',
      color: '#3fb950',
    },
    {
      icon: BarChart3,
      title: 'Product Management',
      description: 'End-to-end SaaS product development with user research and GTM strategy.',
      color: '#d29922',
    },
  ]

  return (
    <section id="about" className="py-32 px-6" ref={ref}>
      <div className="max-w-[900px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-[#58a6ff] text-sm font-mono tracking-wider uppercase mb-4 block"
          >
            01 / About
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight"
          >
            Building the future of
            <br />
            <span className="bg-gradient-to-r from-[#58a6ff] via-[#a371f7] to-[#3fb950] bg-clip-text text-transparent">
              student living
            </span>
          </motion.h2>
        </motion.div>

        {/* Bio Content */}
        <div className="space-y-8">
          {/* Main Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="relative"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#58a6ff] to-[#a371f7] rounded-full" />
            <div className="pl-8">
              <p className="text-xl md:text-2xl text-[#c9d1d9] leading-relaxed font-light">
                {"Hi, I'm"} <span className="text-[#f0f6fc] font-semibold">Samyak Jain</span> an entrepreneur building scalable technology with real-world problems and impact-driven ecosystems.
              </p>
            </div>
          </motion.div>

          {/* Description Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="grid md:grid-cols-2 gap-6"
          >
            <div className="p-6 rounded-xl bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff]/50 transition-colors duration-300">
              <h3 className="text-[#58a6ff] font-semibold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#58a6ff]" />
                Roomzy
              </h3>
              <p className="text-[#8b949e] leading-relaxed">
                As Co-Founder & CEO, I am reimagining the student housing ecosystem in India by building transparent, efficient, and tech-enabled living experiences designed for the next generation of students and institutions.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#161b22] border border-[#30363d] hover:border-[#a371f7]/50 transition-colors duration-300">
              <h3 className="text-[#a371f7] font-semibold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#a371f7]" />
                Mission Manobal
              </h3>
              <p className="text-[#8b949e] leading-relaxed">
                A statewide initiative focused on youth empowerment and mental wellbeing and as Program Head, I spearhead youth empowerment, psychological resilience initiatives nd creating meaningful social impact through community-driven efforts across Rajasthan.
              </p>
            </div>
          </motion.div>

          {/* Expandable Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <p className="text-[#8b949e] leading-relaxed text-lg">
              My journey is driven by innovation, leadership, and the ambition to build products that create long-term impact. Beyond entrepreneurship, I have served as a CFO & Community Finance Officer at JIC, where I managed corporate finance, strategic budgeting, and resource allocation across multiple verticals.
            </p>
            
            <motion.div
              initial={false}
              animate={{ 
                height: expanded ? 'auto' : 0,
                opacity: expanded ? 1 : 0,
                marginTop: expanded ? 24 : 0,
              }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-6">
                <p className="text-[#8b949e] leading-relaxed">
                  My role involved coordinating cross-functional teams spanning design, outreach, operations, and growth while fostering high-value partnerships and organizational collaboration. These experiences strengthened my ability to combine financial strategy with operational execution in fast-paced, impact-driven environments.
                </p>
                <p className="text-[#8b949e] leading-relaxed">
                 I strongly believe in execution, resilience, and building meaningful collaborations that solve practical challenges at scale. My journey is defined by a relentless drive to solve complex systemic problems through technology, business strategy, and community leadership. Whether it is building scalable SaaS infrastructure, driving operational and financial systems, or leveraging advanced GenAI and emerging technologies, my focus remains the same creating sustainable ecosystems and scalable solutions that generate meaningful real-world impact.
                </p>
              </div>
            </motion.div>

            <motion.button
              onClick={() => setExpanded(!expanded)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 text-[#58a6ff] hover:text-[#79b8ff] transition-colors font-medium group"
            >
              {expanded ? (
                <>
                  Show less 
                  <ChevronUp size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                </>
              ) : (
                <>
                  Read more 
                  <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
                </>
              )}
            </motion.button>
          </motion.div>
        </div>

        {/* Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-20"
        >
          <h3 className="text-sm font-mono text-[#8b949e] uppercase tracking-wider mb-8">
            Focus Areas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group p-5 rounded-xl bg-[#161b22] border border-[#30363d] hover:border-[#30363d] transition-all duration-300 cursor-default"
                style={{ 
                  boxShadow: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = area.color + '50'
                  e.currentTarget.style.boxShadow = `0 0 20px ${area.color}15`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#30363d'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${area.color}15` }}
                >
                  <area.icon size={20} style={{ color: area.color }} />
                </div>
                <h4 className="text-[#f0f6fc] font-medium mb-2 text-sm">{area.title}</h4>
                <p className="text-[#8b949e] text-xs leading-relaxed">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
