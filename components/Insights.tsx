"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lightbulb, TrendingUp, Sparkles } from 'lucide-react'

const insights = [
  {
    title: 'On Strategic Growth',
    quote: "Scaling a startup requires more than just a good product; it requires the right mental frameworks. Being selected for the McKinsey Forward program has been a phenomenal milestone. The opportunity to refine my approach to strategic thinking, adaptive leadership, and problem-solving alongside a global cohort is directly impacting how we build the future at Roomzy. Great products are built on great strategy.",
    icon: TrendingUp,
    color: '#58a6ff',
  },
  {
    title: 'On PropTech & Student Housing',
    quote: "Student housing in Tier-2 cities has been plagued by a lack of transparency for too long. At Roomzy, we aren't just giving students a place to sleep—we are building an ecosystem of trust. By successfully launching operations across Jaipur, Indore, and Bhopal, and securing over 120 verified property partnerships, we are proving that the future of PropTech must be student-first.",
    icon: Lightbulb,
    color: '#a371f7',
  },
  {
    title: 'On AI Integration in Business',
    quote: "AI is no longer a buzzword; it is an operational imperative. From running comparative data audits on market trends to designing complex investor-ready pitch decks, leveraging advanced LLM prompt engineering has allowed us to punch far above our weight class. Founders who master AI integration today will dictate the markets of tomorrow.",
    icon: Sparkles,
    color: '#3fb950',
  },
]

export function Insights() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="insights" className="py-24 px-6" ref={ref}>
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
              Insights & Thought Leadership
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full" />
          </div>

          {/* Insights */}
          <div className="space-y-6">
            {insights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.01 }}
                className="relative p-8 rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden group card-hover"
              >
                {/* Background Gradient */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${insight.color}10 0%, transparent 50%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col md:flex-row gap-6">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: `${insight.color}15` }}
                  >
                    <insight.icon size={28} style={{ color: insight.color }} />
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3
                      className="text-xl font-semibold"
                      style={{ color: insight.color }}
                    >
                      {insight.title}
                    </h3>
                    <p className="text-[#8b949e] leading-relaxed">
                      &ldquo;{insight.quote}&rdquo;
                    </p>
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
