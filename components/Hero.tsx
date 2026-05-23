"use client"

import { motion } from 'framer-motion'
import { ArrowDown, Briefcase, Mail, Sparkles } from 'lucide-react'

export function Hero() {
  const name = "Samyak Jain"
  const roles = [
    { text: "Co-Founder & CEO", highlight: "Roomzy", color: "#58a6ff" },
    { text: "Program Head", highlight: "Mission Manobal", color: "#a371f7" },
  ]
  const tagline = "Building scalable PropTech solutions while driving youth empowerment and mental well-being initiatives across India"

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div className="max-w-[1100px] mx-auto w-full text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#30363d] bg-[#161b22]/80 backdrop-blur-sm text-sm mb-8"
        >
          <motion.span 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-[#3fb950]" 
          />
          <span className="text-[#8b949e]">Open to opportunities</span>
          <Sparkles size={14} className="text-[#d29922]" />
        </motion.div>

        {/* Name with Split Animation */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              duration: 1, 
              ease: [0.19, 1, 0.22, 1],
              delay: 0.2 
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            <span className="gradient-text">{name}</span>
          </motion.h1>
        </div>

        {/* Roles with Stagger Animation */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 mb-8">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.6 + index * 0.2,
                ease: [0.19, 1, 0.22, 1]
              }}
              className="flex items-center gap-2 text-lg md:text-xl"
            >
              <span className="text-[#8b949e]">{role.text}</span>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.2, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="font-semibold px-3 py-1 rounded-full border"
                style={{ 
                  color: role.color, 
                  borderColor: `${role.color}40`,
                  background: `${role.color}10`
                }}
              >
                {role.highlight}
              </motion.span>
              {index === 0 && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="hidden md:inline text-[#30363d] text-2xl"
                >
                  |
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Tagline with Word Animation */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-xl text-[#8b949e] leading-relaxed max-w-2xl mx-auto mb-10 text-pretty"
        >
          {tagline.split(' ').map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ 
                delay: 1.4 + index * 0.04,
                duration: 0.5,
                ease: [0.19, 1, 0.22, 1]
              }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#58a6ff] text-[#0d1117] font-semibold rounded-xl hover:bg-[#79b8ff] transition-all duration-300 shadow-lg shadow-[#58a6ff]/20"
          >
            <Briefcase size={18} />
            <span>View My Work</span>
            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              className="group-hover:translate-x-1 transition-transform"
            >
              →
            </motion.span>
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2, borderColor: '#58a6ff' }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#30363d] text-[#f0f6fc] font-semibold rounded-xl hover:bg-[#21262d] transition-all duration-300"
          >
            <Mail size={18} />
            <span>Get In Touch</span>
          </motion.a>
        </motion.div>

        {/* Stats with Counter Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { value: "150+", label: "Property Partners", color: "#58a6ff" },
            { value: "3", label: "Cities Launched", color: "#a371f7" },
            { value: "6+", label: "National Awards", color: "#3fb950" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className="text-center cursor-default"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.5 + index * 0.1, type: "spring", stiffness: 200 }}
                className="text-4xl md:text-5xl font-bold mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-[#8b949e]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-[#8b949e] hover:text-[#58a6ff] transition-colors cursor-pointer"
        >
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  )
}
