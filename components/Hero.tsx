"use client"

import { motion } from 'framer-motion'
import { ArrowDown, Briefcase, Mail } from 'lucide-react'
import Image from 'next/image'

// Thieb.co-style character reveal animation
const charVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5 + i * 0.03,
      duration: 0.4,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
}

// Word stagger animation
const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 2.2 + i * 0.05,
      duration: 0.4,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
}

export function Hero() {
  const headline = "Co-Founder & CEO Roomzy | Program Head Mission Manobal"
  const subheadline = "Building scalable PropTech solutions while driving youth empowerment and mental well-being initiatives across India"

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-16 overflow-hidden">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#30363d] bg-[#161b22] text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#3fb950] animate-pulse" />
              <span className="text-[#8b949e]">Open to opportunities</span>
            </motion.div>

            {/* Main Headline - Character-by-Character Reveal */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
              <span className="gradient-text text-balance inline-block">
                {headline.split('').map((char, index) => (
                  <motion.span
                    key={index}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    variants={charVariants}
                    className="inline-block"
                    style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Subheadline - Word-by-Word Stagger */}
            <p className="text-lg md:text-xl text-[#8b949e] leading-relaxed max-w-2xl text-pretty">
              {subheadline.split(' ').map((word, index) => (
                <motion.span
                  key={index}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                data-cursor="View"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#58a6ff] text-[#0d1117] font-semibold rounded-md hover:bg-[#79b8ff] transition-colors"
              >
                <Briefcase size={18} />
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                data-cursor="Contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#30363d] text-[#f0f6fc] font-semibold rounded-md hover:bg-[#21262d] hover:border-[#8b949e] transition-all"
              >
                <Mail size={18} />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5, duration: 0.5 }}
              className="flex flex-wrap gap-8 pt-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.6, duration: 0.4 }}
              >
                <div className="text-3xl font-bold text-[#58a6ff]">150+</div>
                <div className="text-sm text-[#8b949e]">Property Partners</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.7, duration: 0.4 }}
              >
                <div className="text-3xl font-bold text-[#a371f7]">3</div>
                <div className="text-sm text-[#8b949e]">Cities Launched</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.8, duration: 0.4 }}
              >
                <div className="text-3xl font-bold text-[#3fb950]">6+</div>
                <div className="text-sm text-[#8b949e]">National Awards</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Animated Rings */}
            <div className="relative w-[450px] h-[450px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-2 border-[#30363d] rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 border-2 border-dashed border-[#58a6ff]/30 rounded-full"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-16 border-2 border-[#a371f7]/30 rounded-full"
              />
              
              {/* Profile Photo */}
              <div className="absolute inset-[50px] rounded-2xl border-2 border-[#333333] overflow-hidden bg-[#1a1a1a]">
                <Image
                  src="/images/samyak-jain.jpeg"
                  alt="Samyak Jain - Co-Founder & CEO at Roomzy"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-10 px-3 py-1.5 bg-[#161b22] border border-[#30363d] rounded-full text-sm text-[#58a6ff]"
              >
                PropTech
              </motion.div>
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-10 left-0 px-3 py-1.5 bg-[#161b22] border border-[#30363d] rounded-full text-sm text-[#a371f7]"
              >
                McKinsey Forward
              </motion.div>
              <motion.div
                animate={{ y: [-5, 15, -5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-20 left-0 px-3 py-1.5 bg-[#161b22] border border-[#30363d] rounded-full text-sm text-[#3fb950]"
              >
                IIT Finalist
              </motion.div>
              <motion.div
                animate={{ y: [5, -15, 5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-20 right-0 px-3 py-1.5 bg-[#161b22] border border-[#30363d] rounded-full text-sm text-[#d29922]"
              >
                CEO Roomzy
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-[#8b949e]"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
