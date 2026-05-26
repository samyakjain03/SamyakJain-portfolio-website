"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navLinks = ['About', 'Experience', 'Projects', 'Awards', 'Skills']

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      {/* Container: Shared structure for all devices */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#0d1117]/80 backdrop-blur-2xl border border-[#30363d] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        
        {/* LEFT: Image (Always here) + Mobile Menu Icon */}
        <div className="flex items-center gap-3">
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-1 text-[#f0f6fc]">
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-current" />
              <span className="block w-5 h-0.5 bg-current" />
              <span className="block w-5 h-0.5 bg-current" />
            </div>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#30363d]">
            <img src="public/images/profile.jpeg" alt="Samyak" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* CENTER: Laptop Links (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link} href={`/#${link.toLowerCase()}`} className="px-4 py-2 text-sm font-medium text-[#8b949e] hover:text-[#f0f6fc] transition-colors">
              {link}
            </Link>
          ))}
        </div>

        {/* RIGHT: Contact Button (Laptop) */}
        <div className="flex items-center">
          <Link href="/#contact" className="px-5 py-2 text-xs font-bold uppercase text-[#58a6ff] bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-full hover:bg-[#58a6ff] hover:text-[#0d1117] transition-all">
            Contact
          </Link>
        </div>
      </div>

      {/* MOBILE EXPANDABLE MENU: Only renders below the navbar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2 bg-[#0d1117]/90 backdrop-blur-xl border border-[#30363d] rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <Link key={link} href={`/#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="px-4 py-3 text-base text-[#f0f6fc] border-b border-[#30363d] last:border-0">
                  {link}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
