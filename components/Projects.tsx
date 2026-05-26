"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Layers, TrendingUp, Calculator, Brain, Sparkles } from 'lucide-react'

const projects = [
  {
    title: 'Roomzy Intelligence Lab',
    description: 'Architecting the transition of Roomzy from a standard housing aggregator into a holistic student development platform, utilizing advanced market disruption playbooks.',
    techStack: ['Product Strategy', 'Market Research', 'SaaS'],
    icon: Layers,
    color: '#58a6ff',
    gradient: 'from-[#58a6ff]/20 to-[#58a6ff]/5',
  },
  {
    title: 'Roomzy PMS (SaaS)',
    description: 'Developing a robust, multi-tenant property management software featuring specialized tech dashboards designed specifically for hostel owners and administrators.',
    techStack: ['SaaS', 'Product Management', 'Dashboard UI'],
    icon: TrendingUp,
    color: '#a371f7',
    gradient: 'from-[#a371f7]/20 to-[#a371f7]/5',
  },
  {
    title: 'Hive',
    description: 'Engineered the comprehensive financial modeling, unit economics, and business proposal for a state-of-the-art 80-bed pilot hostel facility.',
    techStack: ['Financial Modeling', 'Business Strategy', 'Unit Economics'],
    icon: Calculator,
    color: '#3fb950',
    gradient: 'from-[#3fb950]/20 to-[#3fb950]/5',
  },
  {
    title: 'Campus Leaders',
    description: 'Campus Leaders is Roomzy’s student ambassador and leadership program focused on building a strong student-driven ecosystem across colleges and universities, sims to empowers students through leadership opportunities, networking, community building, and real-world startup exposure while driving organic brand growth and campus engagement.',
    techStack: ['LLM Prompt Engineering', 'AI', 'Data Analysis'],
    icon: Brain,
    color: '#d29922',
    gradient: 'from-[#d29922]/20 to-[#d29922]/5',
  },
  {
    title: 'McKinsey Forward Program',
    description: 'Selected for McKinsey & Company\'s highly competitive global learning program dedicated to equipping young leaders with world-class frameworks in strategic thinking, adaptive leadership, and complex problem-solving. Collaborating with a global cohort of exceptional young leaders.',
    techStack: ['Strategic Thinking', 'Leadership', 'Global Program', 'McKinsey'],
    icon: Sparkles,
    color: '#f85149',
    gradient: 'from-[#f85149]/20 to-[#f85149]/5',
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-24 px-6" ref={ref}>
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
              Projects & Initiatives
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full" />
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group relative p-6 rounded-lg border border-[#30363d] bg-[#161b22] overflow-hidden card-hover"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${project.color}15` }}
                  >
                    <project.icon size={24} style={{ color: project.color }} />
                  </div>

                  {/* Title */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink
                      size={18}
                      className="text-[#8b949e] group-hover:text-[#58a6ff] transition-colors opacity-0 group-hover:opacity-100"
                    />
                  </div>

                  {/* Description */}
                  <p className="text-[#8b949e] text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full border border-[#30363d] bg-[#0d1117] text-[#8b949e]"
                      >
                        {tech}
                      </span>
                    ))}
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
