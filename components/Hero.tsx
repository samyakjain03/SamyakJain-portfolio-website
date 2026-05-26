"use client"

import { motion } from 'framer-motion'
import { ArrowDown, Briefcase, Mail, Activity } from 'lucide-react'
import MagneticButton from './MagneticButton' 

export function Hero() {
  const name = "Samyak Jain"
  const roles = [
    { text: "Co-Founder & CEO", highlight: "Roomzy", color: "#58a6ff" },
    { text: "Program Head", highlight: "Mission Manobal", color: "#a371f7" },
  ]
  const tagline = "Building scalable PropTech solutions while driving youth empowerment and mental well-being initiatives across India"

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      
      {/* 1. ARCHITECTURAL BACKGROUND: Gridlines + Deep Volumetric Orb */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none blur-[120px] -z-10"
        style={{
          background: "radial-gradient(circle, rgba(88,166,255,0.15) 0%, rgba(163,113,247,0.15) 50%, transparent 100%)"
        }}
      />

      <div className="max-w-[1100px] mx-auto w-full text-center relative z-10">
        
        {/* 2. SYSTEM STATUS INDICATOR: Adds a living, breathing tech feel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#3fb950]/30 bg-[#3fb950]/10 backdrop-blur-md shadow-[0_0_15px_rgba(63,185,80,0.1)]">
            <Activity size={14} className="text-[#3fb950] animate-pulse" />
            <span className="text-[#3fb950] text-[10px] font-mono tracking-widest uppercase">
              System_Online :: Ready
            </span>
          </div>
        </motion.div>

        {/* 3. UPGRADED TYPOGRAPHY: Massive Name with Premium Gradient */}
        <div className="overflow-hidden mb-8 py-2">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter cursor-default drop-shadow-2xl"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-[#f0f6fc] to-[#8b949e]">
              {name}
            </span>
          </motion.h1>
        </div>

        {/* 4. GLASSMORPHIC BADGES: Replaces flat text with glowing UI elements */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-10">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.2, ease: [0.19, 1, 0.22, 1] }}
              className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-[#0d1117]/60 backdrop-blur-xl border border-[#30363d] shadow-lg group cursor-default"
            >
              <span className="text-[#8b949e] text-sm md:text-base font-medium group-hover:text-[#c9d1d9] transition-colors">{role.text}</span>
              <span
                className="font-bold text-sm md:text-base px-3 py-1 rounded-lg relative overflow-hidden"
                style={{ color: role.color, background: `${role.color}15` }}
              >
                {role.highlight}
              </span>
            </motion.div>
          ))}
        </div>

        {/* 5. TAGLINE: Kept your perfect word-by-word animation */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-2xl text-[#8b949e] font-light leading-relaxed max-w-3xl mx-auto mb-16 text-pretty"
        >
          {tagline.split(' ').map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 1.4 + index * 0.04, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="inline-block mr-[0.3em] hover:text-[#f0f6fc] hover:scale-105 transition-all duration-300"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        {/* 6. NEXT-GEN BUTTONS: Kept Magnetic wrapper, upgraded styling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#58a6ff] to-[#3b82f6] text-[#0d1117] font-bold tracking-wide rounded-2xl hover:shadow-[0_0_30px_rgba(88,166,255,0.4)] transition-all duration-300 w-full sm:w-auto min-w-[200px]"
            >
              <Briefcase size={20} />
              <span>Deployments</span>
              <span className="group-hover:translate-x-1 transition-transform delay-75">→</span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#contact"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-[#0d1117]/80 backdrop-blur-xl border border-[#30363d] text-[#f0f6fc] font-bold tracking-wide rounded-2xl hover:bg-[#161b22] hover:border-[#a371f7] hover:shadow-[0_0_30px_rgba(163,113,247,0.2)] transition-all duration-300 w-full sm:w-auto min-w-[200px]"
            >
              <Mail size={20} className="text-[#8b949e] group-hover:text-[#a371f7] transition-colors" />
              <span>Initialize Contact</span>
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3 text-[#8b949e] hover:text-[#f0f6fc] transition-colors cursor-pointer"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase font-mono">Descend</span>
          <ArrowDown size={18} className="text-[#58a6ff] animate-pulse" />
        </motion.a>
      </motion.div>
    </section>
  )
}
