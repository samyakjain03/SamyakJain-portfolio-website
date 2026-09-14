"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, Presentation, TrendingUp, Users, Sprout, Shield, Layers, Calculator, Brain, Sparkles } from "lucide-react";

const projects = [
  {
    title: 'Roomzy Intelligence Lab',
    description: 'Architecting the transition of Roomzy from a standard housing aggregator into a holistic student development platform, utilizing advanced market disruption playbooks.',
    techStack: ['Product Strategy', 'Market Research', 'SaaS'],
    liveLink: "https://roomzy-psi.vercel.app/",
    icon: Layers,
    color: '#58a6ff',
  },
  {
    title: 'Roomzy PMS (SaaS)',
    description: 'Developing a robust, multi-tenant property management software featuring specialized tech dashboards designed specifically for hostel owners and administrators.',
    techStack: ['SaaS', 'Product Management', 'Dashboard UI'],
    liveLink: "https://roomzypms.ai.studio/",
    icon: TrendingUp,
    color: '#a371f7',
  },
  {
    title: 'Hive',
    description: 'Engineered the comprehensive financial modeling, unit economics, and business proposal for a state-of-the-art 80-bed pilot hostel facility.',
    techStack: ['Financial Modeling', 'Business Strategy', 'Unit Economics'],
    icon: Calculator,
    color: '#3fb950',
  },
  {
    title: 'Campus Leaders',
    description: "Roomzy's student ambassador program building a strong student-driven ecosystem across colleges. Empowers students through leadership, networking, and real-world startup exposure while driving organic brand growth.",
    techStack: ['LLM Prompt Engineering', 'AI', 'Data Analysis'],
    icon: Brain,
    color: '#d29922',
  },
  {
    title: 'McKinsey Forward Program',
    description: 'Selected for McKinsey & Company\'s highly competitive global learning program dedicated to equipping young leaders with world-class frameworks in strategic thinking, adaptive leadership, and complex problem-solving.',
    techStack: ['Strategic Thinking', 'Leadership', 'Global Program', 'McKinsey'],
    icon: Sparkles,
    color: '#f85149',
  },
  {
    title: 'KrishiRakshak',
    description: 'A field-deployable, offline-first smart farming assistant using Edge AI and IoT sensor fusion for early disease and water stress detection.',
    techStack: ['Python', 'TensorFlow Lite', 'IoT Edge AI'],
  /*  liveLink: "https://krishirakshak.ai.studio/",
    githubLink: "",
   // pptLink: "https://your-ppt-link.com",*/
    icon: Sprout,
    color: '#10b981'
  },
  {
   title: 'ShieldX' ,
    description: 'An explainable provenance and root-cause verification engine for software supply chains. Detects evidence tampering and localizes faults without executing artifacts.',
    techStack: ['Python', 'Cryptography', 'Pytest'],
    /*liveLink: "https://your-shieldx-link.com",
    githubLink: "https://github.com/your-username/shieldx",
    //pptLink: "https://your-ppt-link.com",*/
    icon: Shield,
    color: '#3b82f6' // Blue 
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#f0f6fc]">Projects & Initiatives</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#58a6ff] to-[#a371f7] rounded-full" />
          </div>

        <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              
              // We define the card's inner content first so it stays clean
              const CardContent = (
                <div className="relative p-8 rounded-[15px] bg-[#0d1117] h-full cursor-pointer">
                  {/* Icon & External Link */}
                  <div className="flex justify-between items-start mb-6">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${project.color}10` }}
                    >
                      <project.icon size={24} style={{ color: project.color }} />
                    </div>
                    {/* Only show the hover icon IF a link actually exists */}
                    {project.liveLink && (
                      <ExternalLink size={18} className="text-[#8b949e] opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-[#f0f6fc] mb-3 group-hover:text-[#58a6ff] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#8b949e] text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs rounded-md bg-[#161b22] text-[#8b949e] border border-[#30363d]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-[#30363d] to-transparent hover:from-[#58a6ff]/50 hover:to-[#a371f7]/50 transition-all duration-500"
                >
                  {/* THE MAGIC: If a liveLink exists, wrap the card in a clickable anchor tag */}
                  {project.liveLink ? (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {CardContent}
                    </a>
                  ) : (
                    <div className="block h-full">
                      {CardContent}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
                <div className="relative p-8 rounded-[15px] bg-[#0d1117] h-full">
                  {/* Icon & External Link */}
                  <div className="flex justify-between items-start mb-6">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${project.color}10` }}
                    >
                      <project.icon size={24} style={{ color: project.color }} />
                    </div>
                    <ExternalLink size={18} className="text-[#8b949e] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-[#f0f6fc] mb-3 group-hover:text-[#58a6ff] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#8b949e] text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs rounded-md bg-[#161b22] text-[#8b949e] border border-[#30363d]">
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
