"use client"

import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 border-t border-[#30363d]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-2xl font-bold gradient-text">SJ</span>
            <p className="text-sm text-[#8b949e] flex items-center gap-1">
              Built with <Heart size={14} className="text-[#f85149]" /> by Samyak Jain
            </p>
            <p className="text-xs text-[#6e7681]">
              &copy; {currentYear} All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#8b949e]">
            <a href="#about" className="hover:text-[#f0f6fc] transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-[#f0f6fc] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[#f0f6fc] transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#f0f6fc] transition-colors">
              Contact
            </a>
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border border-[#30363d] bg-[#161b22] flex items-center justify-center text-[#8b949e] hover:text-[#f0f6fc] hover:border-[#58a6ff] transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>

        {/* Status Line */}
        <div className="mt-8 pt-8 border-t border-[#21262d]">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#6e7681]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3fb950] animate-pulse" />
              <span>Available for opportunities</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <span>Jaipur, Rajasthan, India</span>
            <span className="hidden sm:inline">•</span>
            <span>Co-Founder & CEO @ Roomzy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
