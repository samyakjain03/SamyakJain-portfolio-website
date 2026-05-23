"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Calendar, Building2, ExternalLink } from 'lucide-react'
import Link from 'next/link'

const experiences = [
  {
    role: 'Co-Founder & CEO',
    company: 'Roomzy',
    companyUrl: 'https://roomzy.co.in/',
    date: 'February 2024 - Present',
    location: 'Jaipur, India',
    description: [
      'Successfully launched and scaled operations across Jaipur, Indore, and Bhopal, fundamentally disrupting local student housing markets',
      'Orchestrated partnerships with 150+ verified properties, listing hostels, PGs, and flats',
      'Leading end-to-end product development, go-to-market strategies, and user acquisition through targeted campus launches',
      'Designed and launched the Roomzy Community Programme to foster a student-run ecosystem focused on skill-building',
    ],
    color: '#58a6ff',
  },
  {
    role: 'Director & Program Head',
    company: 'Mission Manobal',
    companyUrl: null,
    date: '2025 - Present',
    location: 'Rajasthan, India',
    description: [
      'Leading a prominent state-level initiative dedicated to youth empowerment and mental well-being',
      'Collaborating closely with Rajasthan Youth Board and state government bodies to scale awareness campaigns and resilience programs across Rajasthan',
    ],
    color: '#a371f7',
  },
  {
    role: 'Community Finance Officer (CFO)',
    company: 'JECRC Incubation Centre (JIC)',
    companyUrl: null,
    date: 'October 2024 - Present',
    location: 'Jaipur, India',
    description: [
      'Managing corporate finance, cross-functional budgeting, and strategic resource allocation',
      'Coordinating multi-disciplinary teams across design, outreach, and operations while driving strategic partnerships',
    ],
    color: '#3fb950',
  },
]

// Card stagger variants (Thieb.co style)
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
}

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
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-semibold text-[#f0f6fc]"
            >
              Experience
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 80 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full"
            />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[#30363d] transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  variants={cardVariants}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.3 }}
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
                      data-cursor="View"
                      className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-[#f0f6fc]">{exp.role}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Building2 size={16} className="text-[#8b949e]" />
                            {exp.companyUrl ? (
                              <Link
                                href={exp.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-cursor="Visit"
                                className="font-medium hover:underline transition-all inline-flex items-center gap-1 group"
                                style={{ color: exp.color }}
                              >
                                {exp.company}
                                <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                              </Link>
                            ) : (
                              <span style={{ color: exp.color }} className="font-medium">
                                {exp.company}
                              </span>
                            )}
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

                      {/* Roomzy CTA */}
                      {exp.companyUrl && (
                        <Link
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Visit"
                          className="inline-flex items-center gap-2 mt-4 text-sm font-medium hover:underline transition-all group"
                          style={{ color: exp.color }}
                        >
                          Find your favorite homes at Roomzy
                          <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      )}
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
