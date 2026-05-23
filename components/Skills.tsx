"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'Business & Strategy',
    description: '7 years of entrepreneurial experience driving growth and strategy',
    progress: 90,
    skills: [
      { emoji: '📈', name: 'Go-to-Market Strategy' },
      { emoji: '🎯', name: 'Product Management' },
      { emoji: '💰', name: 'Financial Modeling' },
      { emoji: '🤝', name: 'Stakeholder Negotiation' },
      { emoji: '🏢', name: 'B2B Partnerships' },
      { emoji: '🎤', name: 'Public Speaking' },
      { emoji: '💼', name: 'Investor Pitching' },
    ],
  },
  {
    title: 'Artificial Intelligence',
    description: 'Advanced LLM integration and prompt engineering for business optimization',
    progress: 85,
    skills: [
      { emoji: '🤖', name: 'Advanced LLM Prompt Engineering' },
      { emoji: '💬', name: 'ChatGPT' },
      { emoji: '🧠', name: 'Claude' },
      { emoji: '🔮', name: 'Gemini' },
      { emoji: '📊', name: 'Data Analysis' },
      { emoji: '⚡', name: 'Prompt Optimization' },
    ],
  },
  {
    title: 'Development & Design',
    description: 'Technical tools for product development and visual design',
    progress: 70,
    skills: [
      { emoji: '💻', name: 'SQL' },
      { emoji: '🎨', name: 'Figma' },
      { emoji: '🎬', name: 'Google AI Studio' },
      { emoji: '🔧', name: 'Notion' },
      { emoji: '📱', name: 'Webflow' },
    ],
  },
  {
    title: 'Creative Content & Marketing',
    description: 'Content creation and marketing tools for brand building',
    progress: 75,
    skills: [
      { emoji: '🎥', name: 'Sora' },
      { emoji: '✂️', name: 'CapCut' },
      { emoji: '🎬', name: 'Microsoft Clipchamp' },
      { emoji: '📸', name: 'Canva' },
      { emoji: '📱', name: 'Social Media Marketing' },
    ],
  },
  {
    title: 'Leadership & Operations',
    description: 'Team management, event execution, and operational excellence',
    progress: 88,
    skills: [
      { emoji: '👥', name: 'Team Leadership' },
      { emoji: '📅', name: 'Event Management' },
      { emoji: '🎯', name: 'Strategic Planning' },
      { emoji: '📢', name: 'Community Building' },
      { emoji: '🔄', name: 'Operations Management' },
      { emoji: '💡', name: 'Problem Solving' },
    ],
  },
  {
    title: 'Entrepreneurship & Venture Building',
    description: 'End-to-end startup building from ideation to scaling',
    progress: 92,
    skills: [
      { emoji: '🚀', name: 'Startup Strategy' },
      { emoji: '📊', name: 'Market Research' },
      { emoji: '💡', name: 'Ideation & Validation' },
      { emoji: '🏗️', name: 'Product-Market Fit' },
      { emoji: '📈', name: 'Growth Hacking' },
      { emoji: '🤝', name: 'Fundraising' },
    ],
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

          {/* Skills Grid - 2 columns */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.02, 
                  borderColor: '#58a6ff',
                  backgroundColor: '#222222',
                }}
                className="p-8 rounded-2xl border border-[#222222] bg-[#1a1a1a] transition-all duration-300 hover:shadow-[0_0_30px_rgba(88,166,255,0.15)]"
              >
                {/* Category Title */}
                <h3 className="text-2xl font-bold text-[#f0f6fc] mb-2">
                  {category.title}
                </h3>

                {/* Description */}
                <p className="text-base text-[#a0a0a0] mb-6">
                  {category.description}
                </p>

                {/* Skills Grid - 2 columns inside card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.15 + i * 0.08, duration: 0.3 }}
                      className="px-4 py-2.5 text-sm rounded-full bg-[#222222] text-[#e6e6e6] flex items-center gap-2"
                    >
                      <span>{skill.emoji}</span>
                      <span>{skill.name}</span>
                    </motion.span>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#a0a0a0]">Expertise</span>
                    <span className="text-[#f0f6fc] font-medium">{category.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-[#333333] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${category.progress}%` } : {}}
                      transition={{ delay: index * 0.15 + 0.5, duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#58a6ff] to-[#a371f7]"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
