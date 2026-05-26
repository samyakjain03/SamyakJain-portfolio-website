"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navLinks = ['About', 'Experience', 'Projects', 'Awards', 'Skills']

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      {/* Navbar Container */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#0d1117]/80 backdrop-blur-2xl border border-[#30363d] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        
        {/* Left: Hamburger Icon (Only shows on mobile) */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-[#f0f6fc]">
          <div className="space-y-1.5">
            <span className="block w-6 h-0.5 bg-current rounded-full" />
            <span className="block w-6 h-0.5 bg-current rounded-full" />
            <span className="block w-6 h-0.5 bg-current rounded-full" />
          </div>
        </button>

        {/* Center: Desktop Links (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link} href={`/#${link.toLowerCase()}`} className="px-4 py-2 text-sm font-medium text-[#8b949e] hover:text-[#f0f6fc] transition-colors">
              {link}
            </Link>
          ))}
        </div>

        {/* Right: Profile Image & Contact (Size Increased) */}
        <div className="flex items-center gap-4">
          <Link href="/#contact" className="hidden md:block px-5 py-2 text-xs font-bold uppercase text-[#58a6ff] bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-full hover:bg-[#58a6ff] hover:text-[#0d1117] transition-all">
            Contact
          </Link>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#30363d] shadow-lg">
            <img src="https://github.com/samyakjain03.png" alt="Samyak" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Mobile Expandable Menu (Only shows when clicked) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 bg-[#0d1117]/90 backdrop-blur-xl border border-[#30363d] rounded-3xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link key={link} href={`/#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-lg font-medium text-[#f0f6fc] border-b border-[#30363d] pb-2">
                  {link}
                </Link>
              ))}
              <Link href="/#contact" onClick={() => setIsOpen(false)} className="mt-2 w-full py-3 text-center bg-[#58a6ff] text-[#0d1117] font-bold rounded-xl">
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
