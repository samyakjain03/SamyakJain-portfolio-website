"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export function Navbar() {
  const navLinks = ['About', 'Experience', 'Projects', 'Awards', 'Skills']

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
    >
      <div className="flex items-center justify-between px-4 py-3 bg-[#0d1117]/60 backdrop-blur-2xl border border-[#30363d] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        
        {/* Left: Avatar & Identity - FIXED IMAGE RENDERING */}
        <Link href="#top" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#30363d] group-hover:border-[#58a6ff] transition-colors duration-300">
            {/* The 'object-cover' class guarantees the image never stretches or cuts off weirdly */}
            <img 
              src="public/images/WhatsApp Image 2026-05-23 at 4.10.37 PM.jpeg" // CHANGE THIS TO YOUR ACTUAL IMAGE PATH
              alt="Samyak Jain" 
              className="w-10 h-10 rounded-full object-cover border border-[#30363d]"
            />
          </div>
          <span className="font-bold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-colors tracking-wide">
            Samyak Jain
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-1 px-4">
          {navLinks.map((link) => (
            <Link 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="px-4 py-2 text-sm font-medium text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#161b22] rounded-full transition-all duration-300"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Right: Quick Action */}
        <div className="hidden md:block">
          <Link 
            href="#contact"
            className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-full hover:bg-[#58a6ff] hover:text-[#0d1117] transition-all duration-300 shadow-[0_0_15px_rgba(88,166,255,0.15)]"
          >
            Contact
          </Link>
        </div>

      </div>
    </motion.nav>
  )
}
