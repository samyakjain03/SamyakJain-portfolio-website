"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Calendar, Building2 } from 'lucide-react'

const experiences = [
  {
    role: 'Co-Founder & CEO',
    company: 'Roomzy',
    date: 'February 2024 – Present',
    location: 'Jaipur, India',
    description: [
      'Successfully launched and scaled operations across Jaipur, Indore, and Bhopal, fundamentally disrupting local student housing markets',
      'Orchestrated partnerships with 120+ verified properties, listing over 150 hostels, PGs, and flats',
      'Leading end-to-end product development, go-to-market strategies, and user acquisition through targeted campus launches',
      'Designed and launched the Roomzy Community Programme to foster a student-run ecosystem focused on skill-building',
    ],
    color: '#58a6ff',
  },
  {
    role: 'Director & Program Head',
    company: 'Mission Manobal',
    date: '2025 – Present',
    location: 'Rajasthan, India',
    description: [
      'Leading a prominent state-level initiative dedicated to youth empowerment and mental well-being',
      'Collaborating closely with state government bodies to scale awareness campaigns and resilience programs across Rajasthan',
    ],
    color: '#a371f7',
  },
  {
    role: 'Community Finance Officer (CFO)',
    company: 'JECRC Incubation Centre (JIC)',
    date: 'October 2024 – Present',
    location: 'Jaipur, India',
    description: [
      'Managing corporate finance, cross-functional budgeting, and strategic resource allocation',
      'Coordinating multi-disciplinary teams across design, outreach, and operations while driving strategic partnerships',
    ],
    color: '#3fb950',
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 px-6 bg-[#0d1117]/50" ref={ref}>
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
              Experience
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[#30363d] transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full border-4 transform -translate-x-1/2 z-10"
                    style={{
                      backgroundColor: '#0d1117',
                      borderColor: exp.color,
                      boxShadow: `0 0 20px ${exp.color}40`,
                    }}
                  />

                  {/* Content Card */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-8 md:pl-0`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-[#f0f6fc]">{exp.role}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Building2 size={16} className="text-[#8b949e]" />
                            <span style={{ color: exp.color }} className="font-medium">
                              {exp.company}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-[#8b949e]">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{exp.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                            <span style={{ color: exp.color }} className="mt-1.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
