"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navLinks = ['About', 'Experience', 'Projects', 'Awards', 'Skills']

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
    >
      <div className="flex items-center justify-between px-4 py-3 bg-[#0d1117]/60 backdrop-blur-2xl border border-[#30363d] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        
        {/* Left: Identity */}
        <Link href="/#top" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#30363d] group-hover:border-[#58a6ff] transition-colors duration-300">
            <img 
              src="/images/profile.jpeg"
              alt="Samyak Jain" 
              className="w-10 h-10 rounded-full object-cover border border-[#30363d]"
            />
          </div>
          <span className="font-bold text-[#f0f6fc] tracking-wide">Samyak Jain</span>
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link} href={`/#${link.toLowerCase()}`} className="px-4 py-2 text-sm font-medium text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#161b22] rounded-full transition-all duration-300">
              {link}
            </Link>
          ))}
        </div>

        {/* Right: Desktop Action */}
        <div className="hidden md:block">
          <Link href="/#contact" className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-full hover:bg-[#58a6ff] hover:text-[#0d1117] transition-all duration-300">
            Contact
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button className="md:hidden p-2 text-[#f0f6fc]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2 bg-[#0d1117]/90 backdrop-blur-xl border border-[#30363d] rounded-3xl overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <Link key={link} href={`/#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="px-4 py-3 text-center text-[#f0f6fc] hover:bg-[#161b22] rounded-xl">
                  {link}
                </Link>
              ))}
              <Link href="/#contact" onClick={() => setIsOpen(false)} className="mt-2 px-4 py-3 text-center bg-[#58a6ff] text-[#0d1117] font-bold rounded-xl">
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
