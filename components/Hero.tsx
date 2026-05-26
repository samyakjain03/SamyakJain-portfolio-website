"use client"

import { motion } from 'framer-motion'
import { ArrowDown, Briefcase, Mail } from 'lucide-react'
import MagneticButton from './MagneticButton' // Imports your new physics button

export function Hero() {
  const name = "Samyak Jain"
  const roles = [
    { text: "Co-Founder & CEO", highlight: "Roomzy", color: "#58a6ff" },
    { text: "Program Head", highlight: "Mission Manobal", color: "#a371f7" },
  ]
  const tagline = "Building scalable PropTech solutions while driving youth empowerment and mental well-being initiatives across India"

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      
      {/* FUTURISTIC AMBIENT BACKGROUND ORB */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none blur-[100px] -z-10"
        style={{
          background: "conic-gradient(from 90deg, rgba(88,166,255,0.2), rgba(163,113,247,0.3), rgba(63,185,80,0.1), rgba(88,166,255,0.2))"
        }}
      />

      <div className="max-w-[1100px] mx-auto w-full text-center relative z-10">
        
        {/* Name with Split Animation & Glitch Effect */}
        <div className="overflow-hidden mb-6 py-2">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              duration: 1, 
              ease: [0.19, 1, 0.22, 1],
              delay: 0.2 
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight hover-glitch cursor-default"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#58a6ff] via-[#a371f7] to-[#58a6ff] animate-gradient-x">
              {name}
            </span>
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
              className="flex items-center gap-2 text-lg md:text-xl group cursor-default"
            >
              <span className="text-[#8b949e] group-hover:text-[#c9d1d9] transition-colors">{role.text}</span>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.2, duration: 0.5 }}
                className="font-semibold px-3 py-1 rounded-full border cyber-card-glow relative overflow-hidden"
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
          className="text-lg md:text-xl text-[#8b949e] leading-relaxed max-w-2xl mx-auto mb-12 text-pretty"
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
              className="inline-block mr-[0.3em] hover:text-[#f0f6fc] transition-colors duration-300"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        {/* CTA Buttons wrapped in Magnetic Physics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="group flex items-center gap-2 px-8 py-4 bg-[#58a6ff] text-[#0d1117] font-semibold rounded-xl hover:bg-[#79b8ff] transition-all duration-300 shadow-[0_0_20px_rgba(88,166,255,0.3)] w-full h-full"
            >
              <Briefcase size={18} />
              <span>View My Work</span>
              <span className="group-hover:translate-x-1 transition-transform delay-75">
                →
              </span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 border-2 border-[#30363d] text-[#f0f6fc] font-semibold rounded-xl hover:bg-[#21262d] hover:border-[#a371f7] hover:shadow-[0_0_20px_rgba(163,113,247,0.2)] transition-all duration-300 w-full h-full"
            >
              <Mail size={18} />
              <span>Get In Touch</span>
            </a>
          </MagneticButton>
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
          className="flex flex-col items-center gap-2 text-[#8b949e] hover:text-[#58a6ff] hover-glitch transition-colors cursor-pointer"
        >
          <span className="text-sm tracking-widest uppercase font-mono">Scroll to explore</span>
          <ArrowDown size={20} className="animate-pulse" />
        </motion.a>
      </motion.div>
    </section>
  )
}
this is my hero.tsx code 
