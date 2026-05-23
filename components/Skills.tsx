"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Cpu, Code, Video } from 'lucide-react'

const skillCategories = [
  {
    title: 'Business & Strategy',
    icon: Briefcase,
    color: '#58a6ff',
    skills: [
      'Go-to-Market Strategy',
      'Product Management',
      'Financial Modeling',
      'Stakeholder Negotiation',
      'B2B Partnerships',
      'Public Speaking',
      'Investor Pitching',
    ],
  },
  {
    title: 'Artificial Intelligence',
    icon: Cpu,
    color: '#a371f7',
    skills: [
      'Advanced LLM Prompt Engineering',
      'ChatGPT',
      'Claude',
      'Gemini',
      'Data Analysis',
      'Prompt Optimization',
    ],
  },
  {
    title: 'Development & Design',
    icon: Code,
    color: '#3fb950',
    skills: ['SQL', 'Figma', 'Google AI Studio'],
  },
  {
    title: 'Creative Content',
    icon: Video,
    color: '#d29922',
    skills: ['Sora', 'CapCut', 'Microsoft Clipchamp'],
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 px-6 bg-[#0d1117]/50" ref={ref}>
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
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full" />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <category.icon size={20} style={{ color: category.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#f0f6fc]">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.1 + i * 0.05, duration: 0.3 }}
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: `${category.color}20`,
                        borderColor: category.color,
                      }}
                      className="px-3 py-1.5 text-sm rounded-full border border-[#30363d] bg-[#0d1117] text-[#8b949e] transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
