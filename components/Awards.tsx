"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Award, Star, Medal, Crown, Gem, Target } from 'lucide-react'

const awards = [
  {
    title: 'IIT Bombay Eureka',
    year: '2025',
    description: 'Pre-Zonal Round Winner | Zonal Finalist',
    icon: Trophy,
    color: '#d29922',
  },
  {
    title: 'National Entrepreneurship Challenge (NEC) @ IIT Bombay',
    year: '2025',
    description: 'National Finalist | Secured 4th National Rank. 6-month-long national competition at IIT Bombay.',
    icon: Target,
    color: '#f85149',
  },
  {
    title: 'IIT Delhi BECon I-Summits 2026',
    year: '2026',
    description: 'Officially shortlisted for National Finals | Representing Roomzy among top collegiate startups in India',
    icon: Award,
    color: '#58a6ff',
  },
  {
    title: 'IIT Roorkee E-Summit 2024',
    year: '2024',
    description: "Zonal Winner (2nd Place Ideastorm Jaipur) | National Finalist at North India's largest entrepreneurial fest",
    icon: Star,
    color: '#a371f7',
  },
  {
    title: 'IIT Patna Startup Showdown',
    year: '2024',
    description: 'Top 15 Finalist | Delivered live campus pitches to elite investors and industry leaders',
    icon: Medal,
    color: '#3fb950',
  },
  {
    title: 'Top 100 Youth of Rajasthan 2025',
    year: '2025',
    description: 'Recognized by Rajasthan State Government in Startup Youth Category for exceptional entrepreneurial contributions',
    icon: Crown,
    color: '#79c0ff',
  },
  {
    title: 'Rising Rajasthan Global Investment Summit 2024',
    year: '2024',
    description: "Represented Roomzy at one of Rajasthan's largest global investment platforms, networking with international policymakers and investors",
    icon: Gem,
    color: '#d2a8ff',
  },
]

// Card stagger variants (Thieb.co style)
const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
}

export function Awards() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="awards" className="py-24 px-6 bg-[#0d1117]/50" ref={ref}>
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-semibold text-[#f0f6fc]"
            >
              Awards & National Recognition
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 80 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full"
            />
          </div>

          {/* Awards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                custom={index}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                whileHover={{ scale: 1.05, y: -4 }}
                data-cursor="View"
                className="relative p-6 rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden group card-hover"
              >
                {/* Glow Effect */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${award.color}30 0%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Icon & Year */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-14 h-14 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${award.color}15` }}
                    >
                      <award.icon size={28} style={{ color: award.color }} />
                    </div>
                    <span 
                      className="text-sm font-medium px-3 py-1 rounded-full"
                      style={{ 
                        backgroundColor: `${award.color}15`,
                        color: award.color 
                      }}
                    >
                      {award.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">
                    {award.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#8b949e] leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
