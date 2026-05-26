"use client"

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export function Projects() {
  const projects = [
    {
      title: "Roomzy Intelligence Lab",
      description: "Architecting the transition of Roomzy from a standard housing aggregator into a holistic student development platform, utilizing advanced market disruption playbooks.",
      tags: ["Product Strategy", "Market Research", "SaaS"],
      id: "SYS.MOD_01"
    },
    {
      title: "Roomzy PMS (SaaS)",
      description: "Developing a robust, multi-tenant property management software featuring specialized tech dashboards designed specifically for hostel owners and administrators.",
      tags: ["SaaS", "Product Management", "Dashboard UI"],
      id: "SYS.MOD_02"
    },
    {
      title: "Hive",
      description: "Engineered the comprehensive financial modeling, unit economics, and business proposal for a state-of-the-art 80-bed pilot hostel facility.",
      tags: ["Financial Modeling", "Unit Economics"],
      id: "FIN.CALC_03"
    },
    {
      title: "Campus Leaders",
      description: "Roomzy's student ambassador program building a strong student-driven ecosystem across colleges. Empowers students through leadership, networking, and real-world startup exposure while driving organic brand growth.",
      tags: ["Leadership", "Networking", "Brand Growth"],
      id: "AI.CORE_04"
    }
  ]

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#f0f6fc] mb-12">Projects & Initiatives</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-[#0d1117] border border-[#30363d] hover:border-[#58a6ff] transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[#58a6ff] font-mono text-xs">{project.id}</span>
                <ExternalLink size={16} className="text-[#8b949e] group-hover:text-[#f0f6fc]" />
              </div>
              
              <h3 className="text-xl font-bold text-[#f0f6fc] mb-3">{project.title}</h3>
              <p className="text-[#8b949e] leading-relaxed mb-6">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-md bg-[#161b22] text-[#8b949e] text-xs border border-[#30363d]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
