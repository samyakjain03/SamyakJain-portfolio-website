"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Rocket, Users, Brain, BarChart3 } from 'lucide-react'

// Line-by-line animation variants (Thieb.co style)
const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
}

// Card stagger variants
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.5,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
}

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [expanded, setExpanded] = useState(false)

  const focusAreas = [
    {
      icon: Rocket,
      title: 'Entrepreneurship',
      description: 'Building Roomzy from the ground up. Expanded across 3 cities with 150+ properties, creating a transparent student housing ecosystem. Led product development, go-to-market strategy, and community building initiatives.',
      color: '#58a6ff',
    },
    {
      icon: Users,
      title: 'Social Impact',
      description: 'Driving state-level youth empowerment and mental well-being initiatives as Program Head of Mission Manobal, in collaboration with Rajasthan Youth Board and state government bodies.',
      color: '#a371f7',
    },
    {
      icon: Brain,
      title: 'AI Integration',
      description: 'Leveraging advanced LLM prompt engineering to optimize operational pipelines and automate processes.',
      color: '#3fb950',
    },
    {
      icon: BarChart3,
      title: 'Product Management',
      description: 'End-to-end product development for Roomzy\'s SaaS platform, user research, go-to-market strategy, and feature prioritization driving 150+ listings.',
      color: '#d29922',
    },
  ]

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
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
              About Me
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 80 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`lg:col-span-2 space-y-6 ${!expanded ? 'pb-2' : ''}`}
            >
              {/* Name Introduction */}
              <motion.p
                custom={0}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={lineVariants}
                className="text-2xl font-semibold text-[#f0f6fc]"
              >
                {"Hi, I'm Samyak Jain."}
              </motion.p>

              {/* First Paragraph - Always Visible */}
              <motion.p
                custom={1}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={lineVariants}
                className="text-lg text-[#8b949e] leading-relaxed"
              >
                I am a visionary entrepreneur bridging the gap between scalable technology and real-world problems. As the Co-Founder and CEO of Roomzy, I am building the future of student housing ecosystems in India. Alongside my entrepreneurial ventures, I serve as the Program Head of Mission Manobal, spearheading youth empowerment and psychological resilience initiatives across Rajasthan.
              </motion.p>

              {/* Second Paragraph - Always Visible */}
              <motion.p
                custom={2}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={lineVariants}
                className="text-[#8b949e] leading-relaxed"
              >
                As the Community Finance Officer (CFO) at JECRC Incubation Centre, I manage corporate finance, cross-functional budgeting, and strategic resource allocation for multiple startup ventures. I coordinate multi-disciplinary teams across design, outreach, and operations while driving high-value strategic partnerships.
              </motion.p>

              {/* Expandable Section */}
              <motion.div
                initial={false}
                animate={{ 
                  height: expanded ? 'auto' : 0,
                  opacity: expanded ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pb-4">
                  <p className="text-[#8b949e] leading-relaxed">
                    I have organized and led major entrepreneurial events including Under 25 BECon, featuring 50+ student founders, 10+ industry speakers, and 200+ attendees. I have also managed multiple campus launch events for Roomzy across Jaipur, Indore, and Bhopal, student mentorship programs connecting 100+ aspiring entrepreneurs, and startup pitch competitions with Rs.50,000+ in prize money.
                  </p>
                  <p className="text-[#8b949e] leading-relaxed">
                    My journey is defined by a relentless drive to solve complex, systemic problems through technology and community leadership. Whether I am mapping out SaaS infrastructure, driving financial strategy, or leveraging advanced GenAI prompting to optimize operational pipelines, my goal remains the same: building systems that scale impact.
                  </p>
                </div>
              </motion.div>

              <motion.button
                onClick={() => setExpanded(!expanded)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor={expanded ? "Less" : "More"}
                className="inline-flex items-center gap-2 text-[#58a6ff] hover:text-[#79b8ff] transition-colors font-medium"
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
              </motion.button>
            </motion.div>

            {/* Focus Area Cards */}
            <motion.div className="space-y-4">
              {focusAreas.map((area, index) => (
                <motion.div
                  key={area.title}
                  custom={index}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  variants={cardVariants}
                  whileHover={{ scale: 1.02, y: -4 }}
                  data-cursor="View"
                  className="p-6 rounded-lg border border-[#30363d] bg-[#161b22] card-hover"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${area.color}15` }}
                  >
                    <area.icon size={24} style={{ color: area.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2">{area.title}</h3>
                  <p className="text-sm text-[#8b949e] leading-relaxed">{area.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
