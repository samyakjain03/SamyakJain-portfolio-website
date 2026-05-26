"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Layers, TrendingUp, Calculator, Brain, Sparkles, Activity } from 'lucide-react'

// We added a 'span' property to map out the exact geometry of the Bento Box
const projects = [
  {
    title: 'Roomzy Intelligence Lab',
    description: 'Architecting the transition of Roomzy from a standard housing aggregator into a holistic student development platform, utilizing advanced market disruption playbooks.',
    techStack: ['Product Strategy', 'Market Research', 'SaaS'],
    icon: Layers,
    color: '#58a6ff',
    gradient: 'from-[#58a6ff]/20 to-[#58a6ff]/5',
    span: 'md:col-span-2', // Wide main feature
    sysCode: 'SYS.MOD_01'
  },
  {
    title: 'Roomzy PMS (SaaS)',
    description: 'Developing a robust, multi-tenant property management software featuring specialized tech dashboards designed specifically for hostel owners and administrators.',
    techStack: ['SaaS', 'Product Management', 'Dashboard UI'],
    icon: TrendingUp,
    color: '#a371f7',
    gradient: 'from-[#a371f7]/20 to-[#a371f7]/5',
    span: 'md:col-span-1', // Standard sidebar
    sysCode: 'SYS.MOD_02'
  },
  {
    title: 'Hive',
    description: 'Engineered the comprehensive financial modeling, unit economics, and business proposal for a state-of-the-art 80-bed pilot hostel facility.',
    techStack: ['Financial Modeling', 'Strategy', 'Unit Economics'],
    icon: Calculator,
    color: '#3fb950',
    gradient: 'from-[#3fb950]/20 to-[#3fb950]/5',
    span: 'md:col-span-1', // Standard block
    sysCode: 'FIN.CALC_03'
  },
  {
    title: 'Campus Leaders',
    description: 'Roomzy’s student ambassador program building a strong student-driven ecosystem across colleges. Empowers students through leadership, networking, and real-world startup exposure while driving organic brand growth.',
    techStack: ['Prompt Engineering', 'AI', 'Data Analysis'],
    icon: Brain,
    color: '#d29922',
    gradient: 'from-[#d29922]/20 to-[#d29922]/5',
    span: 'md:col-span-2', // Wide secondary feature
    sysCode: 'AI.CORE_04'
  },
  {
    title: 'McKinsey Forward Program',
    description: 'Selected for McKinsey & Company\'s highly competitive global learning program dedicated to equipping young leaders with world-class frameworks in strategic thinking, adaptive leadership, and complex problem-solving.',
    techStack: ['Strategic Thinking', 'Adaptive Leadership', 'Global Program'],
    icon: Sparkles,
    color: '#f85149',
    gradient: 'from-[#f85149]/20 to-[#f85149]/5',
    span: 'md:col-span-3', // Massive full-width banner
    sysCode: 'GLOBAL.CLR_05'
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden" ref={ref}>
      
      {/* Background Architectural Gridlines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-[1280px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <Activity size={16} className="text-[#58a6ff] animate-pulse" />
              <span className="font-mono text-xs text-[#58a6ff] tracking-[0.2em] uppercase">
                Active_Deployments
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#f0f6fc] tracking-tighter hover-glitch">
              Projects & Initiatives
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full shadow-[0_0_15px_rgba(88,166,255,0.5)]" />
          </div>

          {/* Interlocking Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                whileHover={{ y: -5 }}
                // Uses the specific column span from our array, with deep glassmorphism
                className={`group relative p-8 rounded-3xl border border-[#30363d] bg-[#0d1117]/60 backdrop-blur-xl overflow-hidden cyber-card-glow ${project.span}`}
                style={{
                  boxShadow: `0 0 0 1px ${project.color}00 transition-all duration-300`,
                }}
              >
                {/* Ambient Hover Gradient behind the card */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
                />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  
                  {/* Top Section: Icon & Terminal Code */}
                  <div className="flex items-start justify-between mb-8">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center border transition-colors duration-300"
                      style={{ backgroundColor: `${project.color}15`, borderColor: `${project.color}30` }}
                    >
                      <project.icon size={28} style={{ color: project.color }} />
                    </div>
                    
                    <div className="flex flex-col items-end">
                      <ExternalLink
                        size={20}
                        className="text-[#8b949e] group-hover:text-[#f0f6fc] transition-colors mb-2 cursor-pointer"
                      />
                      <span className="font-mono text-[10px] tracking-widest text-[#8b949e] group-hover:text-white transition-colors uppercase">
                        {project.sysCode}
                      </span>
                    </div>
                  </div>

                  {/* Middle Section: Title & Description */}
                  <div>
                    <h3 
                      className="text-2xl font-bold text-[#f0f6fc] mb-3 transition-colors duration-300"
                      style={{ textShadow: `0 0 20px ${project.color}00` }}
                    >
                      <span className="group-hover:text-transparent group-hover:bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, #f0f6fc, ${project.color})` }}>
                        {project.title}
                      </span>
                    </h3>
                    <p className="text-[#8b949e] text-sm md:text-base leading-relaxed mb-8">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Section: Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#30363d] bg-[#161b22] text-[#c9d1d9] group-hover:border-opacity-50 transition-colors"
                        style={{ groupHover: { borderColor: project.color } } as any}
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
